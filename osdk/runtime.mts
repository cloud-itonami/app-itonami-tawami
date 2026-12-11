import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  APP_PACKAGE_ID,
  BEST_USE_CLASSES,
  EXECUTION_PLANES,
  FLEX_TIERS,
  GREEN_CROSS_POLICY,
  MEASUREMENT_SOURCES,
  ONTOLOGY_API_NAME,
  OPERATION_STATUSES,
  PINNED_CLJS_TEXT_SHA256,
  PINNED_KOTOBA_CONSENT_CSS_SHA256,
  PINNED_KOTOBA_RUNTIME_SHA256,
  RESOURCE_CLASSES,
  REWARD_MECHANISMS,
  SOURCING_MODES,
  computeBestUse,
  computeEnergyCapacityKwh,
  computeFlexTier,
  computeFlexValue,
  computeResponsiveness,
  computeShiftability,
  computeTxCid,
  type EavtDatom,
  type ExecutionMode,
  type ResourceClass,
} from "./constants.mts";
import {
  $Actions,
  $Objects,
  $ontologyRid,
  appendFlexibilityTx,
  computeClassAggregate,
  prepareMioFlowClaim,
  recordTawamiVerification,
  registerFlexibilityAsset,
} from "./generated/dist/index.js";

const osdkDir = import.meta.dirname;

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const ONTOLOGY_RID = $ontologyRid;

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const TX_CID_RE = /^b[0-9a-f]{64}$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;

// G1 (map-not-dispatch), G2 (aggregate-first-no-person), G3 (no-trade-no-signal)
const G1_DISPATCH_PATTERNS: readonly RegExp[] = [
  /:tawami\/dispatch\b/i,
  /:tawami\/curtail-order\b/i,
  /\bdispatch[-_ ]?order\b/i,
  /\bcurtail[-_ ]?order\b/i,
];

const G2_PERSON_PATTERNS: readonly RegExp[] = [
  /:tawami\.person\//i,
  /\bpersonal[-_ ]?load[-_ ]?profile\b/i,
  /\bper[-_ ]?person\b/i,
  /\bperson[-_]?id\b/i,
];

const G3_TRADE_SIGNAL_PATTERNS: readonly RegExp[] = [
  /:tawami\/trade\b/i,
  /:tawami\/signal\b/i,
  /\bmarket[-_ ]?signal\b/i,
  /\btrade[-_ ]?order\b/i,
];

const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "private-key-pem", re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: "server-key-marker", re: /\b(?:server[_-]?key|api[_-]?secret|signing[_-]?key)\s*[:=]/i },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ValidationCriterion = {
  configuredFailureMessage?: string;
  result: "VALID" | "INVALID";
};

export type FoundryValidationResult = {
  result: "VALID" | "INVALID";
  submissionCriteria: ValidationCriterion[];
  parameters: Record<
    string,
    {
      result: "VALID" | "INVALID";
      evaluatedConstraints: Array<{ type: string; failureMessage?: string }>;
      required: boolean;
    }
  >;
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export type StoreSnapshot = {
  objects: Record<string, Record<string, StoredObject>>;
  ledgerHeadCid: string;
};

export type ActionBinding = {
  kind: "upsert";
  objectType:
    | "FlexibilityAsset"
    | "ResourceClassAggregate"
    | "FlexibilityLedgerTx"
    | "MioFlowClaim"
    | "TawamiBuildVerification";
  primaryKey: string;
};

export const ACTION_BINDINGS = {
  "register-flexibility-asset": {
    kind: "upsert",
    objectType: "FlexibilityAsset",
    primaryKey: "assetId",
  },
  "compute-class-aggregate": {
    kind: "upsert",
    objectType: "ResourceClassAggregate",
    primaryKey: "aggregateId",
  },
  "append-flexibility-tx": {
    kind: "upsert",
    objectType: "FlexibilityLedgerTx",
    primaryKey: "txId",
  },
  "prepare-mio-flow-claim": {
    kind: "upsert",
    objectType: "MioFlowClaim",
    primaryKey: "claimId",
  },
  "record-tawami-verification": {
    kind: "upsert",
    objectType: "TawamiBuildVerification",
    primaryKey: "verificationId",
  },
} as const satisfies Record<string, ActionBinding>;

export type ActionApiName = keyof typeof ACTION_BINDINGS;

export function assertSafeEndpoint(endpointUrl: string): URL {
  const parsed = new URL(endpointUrl);
  const host = parsed.hostname.toLowerCase();
  if (FORBIDDEN_HOST_RE.test(host)) {
    throw new Error(`OSDK_FORBIDDEN_HOST: ${host}`);
  }
  if (host !== "127.0.0.1" && host !== "localhost" && host !== "::1" && host !== "[::1]") {
    throw new Error(`OSDK_NON_LOOPBACK_REFUSED: ${endpointUrl}`);
  }
  if (parsed.port === String(GREEN_CROSS_POLICY.reservedPort)) {
    throw new Error(
      "OSDK_RESERVED_PORT_8788_REFUSED: never bind or mutate Yataverse OSDK port 8788",
    );
  }
  return parsed;
}

function canonicalizeValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalizeValue(item));
  }
  if (value !== null && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const child = (value as Record<string, unknown>)[key];
      if (child !== undefined) {
        sorted[key] = canonicalizeValue(child);
      }
    }
    return sorted;
  }
  return value;
}

export function computeActionDigest(
  actionApiName: string,
  parameters: Record<string, unknown>,
): string {
  const normalized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (
      key === "executionMode" ||
      key === "dryRunVerified" ||
      key === "validationDigest" ||
      key === "status"
    ) {
      continue;
    }
    if (value !== undefined) {
      normalized[key] = value;
    }
  }
  const canonical = JSON.stringify({
    actionApiName,
    parameters: canonicalizeValue(normalized),
  });
  return createHash("sha256").update(canonical).digest("hex");
}

function scanCharterText(text: string, fieldName: string, failures: string[]): void {
  for (const re of G1_DISPATCH_PATTERNS) {
    if (re.test(text)) {
      failures.push(
        `G1_MAP_NOT_DISPATCH_VIOLATION in "${fieldName}": dispatch/curtail orders are unrepresentable in tawami`,
      );
      break;
    }
  }
  for (const re of G2_PERSON_PATTERNS) {
    if (re.test(text)) {
      failures.push(
        `G2_AGGREGATE_FIRST_NO_PERSON_VIOLATION in "${fieldName}": per-person load profiles are unrepresentable in tawami`,
      );
      break;
    }
  }
  for (const re of G3_TRADE_SIGNAL_PATTERNS) {
    if (re.test(text)) {
      failures.push(
        `G3_NO_TRADE_NO_SIGNAL_VIOLATION in "${fieldName}": trade/market signals are unrepresentable in tawami`,
      );
      break;
    }
  }
  if (FORBIDDEN_HOST_RE.test(text)) {
    failures.push(`FORBIDDEN_GFTD_HOST in "${fieldName}"`);
  }
  for (const pattern of SECRET_LEAK_PATTERNS) {
    if (pattern.re.test(text)) {
      failures.push(`G7_NO_SERVER_KEY_SECRET_VIOLATION (${pattern.name}) in "${fieldName}"`);
    }
  }
}

function parseAndValidateDatoms(rawJson: string): {
  datoms: EavtDatom[];
  errors: string[];
} {
  const errors: string[] = [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return {
      datoms: [],
      errors: [`G4_KOTOBA_EAVT_INVALID_JSON: ${err instanceof Error ? err.message : String(err)}`],
    };
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    return {
      datoms: [],
      errors: ["G4_KOTOBA_EAVT_EMPTY: datomsJson must be a non-empty array of EAVT datoms"],
    };
  }
  const datoms: EavtDatom[] = [];
  let hasDerivedDatom = false;
  for (let idx = 0; idx < parsed.length; idx += 1) {
    const tuple = parsed[idx];
    if (!Array.isArray(tuple) || tuple.length !== 4) {
      errors.push(`G4_KOTOBA_EAVT_TUPLE_INVALID at index ${idx}: expected 4-tuple [":db/add", e, a, v]`);
      continue;
    }
    const [op, entity, attr, value] = tuple;
    if (op !== ":db/add" || typeof entity !== "string" || typeof attr !== "string") {
      errors.push(`G4_KOTOBA_EAVT_SHAPE_INVALID at index ${idx}`);
      continue;
    }
    if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") {
      errors.push(`G4_KOTOBA_EAVT_VALUE_INVALID at index ${idx}`);
      continue;
    }
    scanCharterText(entity, `datoms[${idx}].entity`, errors);
    scanCharterText(attr, `datoms[${idx}].attribute`, errors);
    if (typeof value === "string") {
      scanCharterText(value, `datoms[${idx}].value`, errors);
    }
    if (attr === ":tawami/derived" && value === true) {
      hasDerivedDatom = true;
    }
    datoms.push([":db/add", entity, attr, value]);
  }
  if (!hasDerivedDatom) {
    errors.push("G4_KOTOBA_EAVT_MISSING_DERIVED_FLAG: datoms must include [\":db/add\", _, \":tawami/derived\", true]");
  }
  return { datoms, errors };
}

function validateDomainParameters(
  actionApiName: ActionApiName,
  params: Record<string, unknown>,
  mode: ExecutionMode,
  ledgerHeadCid: string,
): string[] {
  const failures: string[] = [];
  const str = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : "");
  const num = (key: string) => (typeof params[key] === "number" ? (params[key] as number) : Number.NaN);

  const executionMode = str("executionMode");
  if (executionMode !== "VALIDATE_ONLY" && executionMode !== "VALIDATE_AND_EXECUTE") {
    failures.push(
      `executionMode must be VALIDATE_ONLY or VALIDATE_AND_EXECUTE (got "${executionMode}")`,
    );
  }
  if (executionMode !== mode) {
    failures.push(`executionMode parameter "${executionMode}" must match Foundry apply mode "${mode}"`);
  }

  // G7 + ADR-2608130100: observation-only, local-only, zero egress
  if (params.egressPermitted !== false) {
    failures.push(
      "G7_NO_SERVER_KEY_EGRESS_VIOLATION: egressPermitted must be false (observation-only, local-only, ADR-2608130100)",
    );
  }

  const status = str("status");
  if (!OPERATION_STATUSES.includes(status as (typeof OPERATION_STATUSES)[number])) {
    failures.push(`invalid status "${status}"`);
  }

  if (mode === "VALIDATE_AND_EXECUTE") {
    if (params.dryRunVerified !== true) {
      failures.push("DRY_RUN_REQUIRED: dryRunVerified must be true for VALIDATE_AND_EXECUTE");
    }
    if (!SHA256_HEX_RE.test(str("validationDigest"))) {
      failures.push("VALIDATION_DIGEST_INVALID: validationDigest must be 64 lowercase hex chars");
    }
  }

  // Scan ALL parameter keys and string values against G1/G2/G3/G6/G7 invariants
  for (const [key, val] of Object.entries(params)) {
    scanCharterText(key, `key:${key}`, failures);
    if (typeof val === "string") {
      scanCharterText(val, key, failures);
    }
  }

  if (actionApiName === "register-flexibility-asset") {
    const resourceClass = str("resourceClass") as ResourceClass;
    if (!RESOURCE_CLASSES.includes(resourceClass)) {
      failures.push(`invalid resourceClass "${resourceClass}"`);
    } else {
      const expectedAgg = `class:${resourceClass}`;
      if (str("aggregateId") !== expectedAgg) {
        failures.push(`aggregateId must be "${expectedAgg}" (got "${str("aggregateId")}")`);
      }
      const expectedBestUse = computeBestUse(resourceClass);
      if (str("bestUse") !== expectedBestUse) {
        failures.push(`bestUse for "${resourceClass}" must be "${expectedBestUse}" (got "${str("bestUse")}")`);
      }
    }

    const responseTimeMin = num("responseTimeMin");
    const durationMin = num("durationMin");
    const shiftableKw = num("shiftableKw");
    const advanceWindowH = num("advanceWindowH");
    const deferWindowH = num("deferWindowH");
    const availability = num("availability");

    if (!(responseTimeMin >= 0)) failures.push("responseTimeMin must be >= 0");
    if (!(durationMin > 0)) failures.push("durationMin must be > 0");
    if (!(shiftableKw > 0)) failures.push("shiftableKw must be > 0");
    if (!(advanceWindowH >= 0)) failures.push("advanceWindowH must be >= 0");
    if (!(deferWindowH >= 0)) failures.push("deferWindowH must be >= 0");
    if (!(availability >= 0 && availability <= 1)) failures.push("availability must be in [0, 1]");

    if (
      Number.isFinite(responseTimeMin) &&
      Number.isFinite(durationMin) &&
      Number.isFinite(shiftableKw) &&
      Number.isFinite(advanceWindowH) &&
      Number.isFinite(deferWindowH) &&
      Number.isFinite(availability)
    ) {
      const expectedResp = computeResponsiveness(responseTimeMin);
      const expectedCap = computeEnergyCapacityKwh(shiftableKw, durationMin);
      const expectedShift = computeShiftability(advanceWindowH, deferWindowH);
      const expectedFlex = computeFlexValue({
        shiftableKw,
        durationMin,
        availability,
        responseTimeMin,
        advanceWindowH,
        deferWindowH,
      });
      const expectedTier = computeFlexTier(responseTimeMin);

      if (Math.abs(num("responsiveness") - expectedResp) > 1e-6) {
        failures.push(`responsiveness mismatch: expected ${expectedResp}, got ${num("responsiveness")}`);
      }
      if (Math.abs(num("energyCapacityKwh") - expectedCap) > 1e-6) {
        failures.push(`energyCapacityKwh mismatch: expected ${expectedCap}, got ${num("energyCapacityKwh")}`);
      }
      if (Math.abs(num("shiftability") - expectedShift) > 1e-6) {
        failures.push(`shiftability mismatch: expected ${expectedShift}, got ${num("shiftability")}`);
      }
      if (Math.abs(num("flexValue") - expectedFlex) > 1e-4) {
        failures.push(`flexValue mismatch: expected ${expectedFlex}, got ${num("flexValue")}`);
      }
      if (str("tier") !== expectedTier) {
        failures.push(`tier mismatch: expected "${expectedTier}", got "${str("tier")}"`);
      }
    }

    const sourcing = str("sourcing");
    if (!SOURCING_MODES.includes(sourcing as (typeof SOURCING_MODES)[number])) {
      failures.push(`invalid sourcing "${sourcing}"`);
    }
    if (sourcing === "authoritative" && str("source").trim().length === 0) {
      failures.push("authoritative sourcing requires a non-empty source citation (G7 operator ingest)");
    }
  } else if (actionApiName === "compute-class-aggregate") {
    const resourceClass = str("resourceClass") as ResourceClass;
    if (!RESOURCE_CLASSES.includes(resourceClass)) {
      failures.push(`invalid resourceClass "${resourceClass}"`);
    } else {
      const expectedAgg = `class:${resourceClass}`;
      if (str("aggregateId") !== expectedAgg) {
        failures.push(`aggregateId must be "${expectedAgg}"`);
      }
      if (str("bestUse") !== computeBestUse(resourceClass)) {
        failures.push(`bestUse must be "${computeBestUse(resourceClass)}"`);
      }
    }
    const assetCount = num("assetCount");
    const targetAssetCount = num("targetAssetCount");
    const coverageGap = num("coverageGap");
    if (!Number.isInteger(assetCount) || assetCount < 0) {
      failures.push("assetCount must be a non-negative integer");
    }
    if (!Number.isInteger(targetAssetCount) || targetAssetCount < 1) {
      failures.push("targetAssetCount must be a positive integer");
    }
    if (
      Number.isInteger(assetCount) &&
      Number.isInteger(targetAssetCount) &&
      coverageGap !== Math.max(0, targetAssetCount - assetCount)
    ) {
      failures.push(
        `coverageGap mismatch: expected ${Math.max(0, targetAssetCount - assetCount)}, got ${coverageGap}`,
      );
    }
    if (!(num("totalFlexValue") >= 0)) {
      failures.push("totalFlexValue must be >= 0");
    }
    if (!(num("meanResponsiveness") >= 0 && num("meanResponsiveness") <= 1)) {
      failures.push("meanResponsiveness must be in [0, 1]");
    }
  } else if (actionApiName === "append-flexibility-tx") {
    if (params.derivedFlag !== true) {
      failures.push("G4_KOTOBA_EAVT_NATIVE_VIOLATION: derivedFlag must be true");
    }
    if (!SOURCING_MODES.includes(str("sourcing") as (typeof SOURCING_MODES)[number])) {
      failures.push(`invalid sourcing "${str("sourcing")}"`);
    }
    const prevCid = str("prevCid");
    if (prevCid !== ledgerHeadCid) {
      failures.push(
        `G4_KOTOBA_EAVT_CHAIN_VIOLATION: prevCid "${prevCid}" does not match current ledger head "${ledgerHeadCid}"`,
      );
    }
    const txCid = str("txCid");
    if (!TX_CID_RE.test(txCid)) {
      failures.push(`G4_KOTOBA_EAVT_CID_INVALID: txCid "${txCid}" must match /^b[0-9a-f]{64}$/`);
    }
    const { datoms, errors } = parseAndValidateDatoms(str("datomsJson"));
    failures.push(...errors);
    if (errors.length === 0) {
      if (num("datomCount") !== datoms.length) {
        failures.push(`G4_KOTOBA_EAVT_COUNT_MISMATCH: datomCount ${num("datomCount")} !== ${datoms.length}`);
      }
      const expectedCid = computeTxCid(datoms, prevCid);
      if (txCid !== expectedCid) {
        failures.push(
          `G4_KOTOBA_EAVT_CHAIN_VIOLATION: txCid mismatch (expected ${expectedCid}, got ${txCid})`,
        );
      }
    }
  } else if (actionApiName === "prepare-mio-flow-claim") {
    // G5 reciprocal-reward: cash === 0, non-monetary moyai reciprocity credit only
    if (typeof params.cash !== "number" || params.cash !== 0 || Object.is(params.cash, -0)) {
      failures.push(
        `G5_RECIPROCAL_REWARD_CASH_NONZERO: cash must be strictly 0 (got ${String(params.cash)})`,
      );
    }
    if (!REWARD_MECHANISMS.includes(str("rewardMechanism") as (typeof REWARD_MECHANISMS)[number])) {
      failures.push(
        `G5_RECIPROCAL_REWARD_MECHANISM_INVALID: rewardMechanism must be "moyai-reciprocity-credit" (got "${str("rewardMechanism")}")`,
      );
    }
    if (str("sourceActor") !== "tawami") {
      failures.push(`sourceActor must be "tawami" (got "${str("sourceActor")}")`);
    }
    if (!BEST_USE_CLASSES.includes(str("flowClass") as (typeof BEST_USE_CLASSES)[number])) {
      failures.push(`invalid flowClass "${str("flowClass")}"`);
    }
    if (!MEASUREMENT_SOURCES.includes(str("measurementSource") as (typeof MEASUREMENT_SOURCES)[number])) {
      failures.push(`invalid measurementSource "${str("measurementSource")}"`);
    }
    if (!(num("orderDeltaKwh") >= 0)) {
      failures.push("orderDeltaKwh must be >= 0");
    }
    const additionality = num("additionality");
    if (!(additionality > 0 && additionality <= 1)) {
      failures.push("additionality must be in (0, 1]");
    }
    const leakage = num("leakage");
    if (!(leakage >= 0 && leakage < 1)) {
      failures.push("leakage must be in [0, 1)");
    }
    if (!str("doubleCountKey").startsWith("tawami:")) {
      failures.push('doubleCountKey must start with "tawami:"');
    }
  } else if (actionApiName === "record-tawami-verification") {
    if (str("packageId") !== APP_PACKAGE_ID) {
      failures.push(`packageId must be "${APP_PACKAGE_ID}"`);
    }
    if (!EXECUTION_PLANES.includes(str("executionPlane") as (typeof EXECUTION_PLANES)[number])) {
      failures.push(`invalid executionPlane "${str("executionPlane")}"`);
    }
    if (!SHA256_HEX_RE.test(str("sdkSha256"))) {
      failures.push("sdkSha256 must be 64 lowercase hex chars");
    }
    if (str("runtimePinSha256") !== PINNED_KOTOBA_RUNTIME_SHA256) {
      failures.push("runtimePinSha256 does not match pinned app/vendor/PINS.json digest");
    }
    if (str("consentCssSha256") !== PINNED_KOTOBA_CONSENT_CSS_SHA256) {
      failures.push("consentCssSha256 does not match pinned app/vendor/PINS.json digest");
    }
    if (str("cljsTextPinSha256") !== PINNED_CLJS_TEXT_SHA256) {
      failures.push("cljsTextPinSha256 does not match pinned app/vendor/cljs/PINS.json digest");
    }
    if (!Number.isInteger(num("cljkSuitesPassed")) || num("cljkSuitesPassed") < 0) {
      failures.push("cljkSuitesPassed must be a non-negative integer");
    }
    if (params.zeroShellAndMjsVerified !== true) {
      failures.push("zeroShellAndMjsVerified must be true");
    }
    if (params.noServerKeyVerified !== true) {
      failures.push("G7_NO_SERVER_KEY_VIOLATION: noServerKeyVerified must be true");
    }
  }

  return failures;
}

type OntologyMetadataShape = {
  ontology: Record<string, unknown>;
  objectTypes: Record<
    string,
    {
      objectType: {
        apiName: string;
        primaryKey: string;
        titleProperty: string;
      };
    }
  >;
  actionTypes: Record<string, { apiName: string }>;
};

export interface TawamiOsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly requests: Array<{ method: string; path: string; body?: unknown }>;
  readonly getSnapshot: () => StoreSnapshot;
  readonly getLedgerHeadCid: () => string;
  readonly hasValidationTicket: (digest: string) => boolean;
}

export function createTawamiOsdkRuntime(options?: {
  metadataPath?: string;
  storagePath?: string;
  endpointUrl?: string;
  token?: string;
}): TawamiOsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18925";
  assertSafeEndpoint(endpointUrl);

  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataShape;

  const objects: Record<string, Record<string, StoredObject>> = {
    FlexibilityAsset: {},
    ResourceClassAggregate: {},
    FlexibilityLedgerTx: {},
    MioFlowClaim: {},
    TawamiBuildVerification: {},
  };
  let ledgerHeadCid = "";

  if (options?.storagePath && existsSync(options.storagePath)) {
    const saved = JSON.parse(readFileSync(options.storagePath, "utf8")) as StoreSnapshot;
    for (const [typeName, entries] of Object.entries(saved.objects ?? {})) {
      objects[typeName] = { ...(objects[typeName] ?? {}), ...entries };
    }
    if (typeof saved.ledgerHeadCid === "string") {
      ledgerHeadCid = saved.ledgerHeadCid;
    }
  }

  const persist = () => {
    if (!options?.storagePath) return;
    mkdirSync(dirname(options.storagePath), { recursive: true });
    const tmpPath = `${options.storagePath}.${process.pid}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects, ledgerHeadCid }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storagePath);
  };

  const validationTickets = new Map<string, { actionApiName: string; validatedAt: string }>();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const actionMetaByApiName = new Map<string, OntologyMetadataShape["actionTypes"][string]>();
  for (const [key, value] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, value);
    actionMetaByApiName.set(value.apiName, value);
  }

  const jsonResponse = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { "content-type": "application/json" },
    });

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(
      /^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/,
    );
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]);
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 100;
      let targetType = "";
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        targetType = objectSet.objectType;
        rows = Object.values(objects[targetType] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          targetType = inner.objectType;
          rows = Object.values(objects[targetType] ?? {});
        }
        const where = objectSet.where as { type?: string; field?: string; value?: unknown } | undefined;
        if (where?.type === "eq" && typeof where.field === "string") {
          rows = rows.filter((row) => row[where.field!] === where.value);
        }
      } else if (objectSet?.type === "searchAround") {
        const link = String(objectSet.link ?? "");
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        if (inner?.type === "static" && Array.isArray(inner.objects)) {
          for (const item of inner.objects) {
            if (typeof item === "string") filterIds.add(item);
          }
        }
        if (link === "assets") {
          rows = Object.values(objects.FlexibilityAsset ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.aggregateId ?? "")),
          );
        } else if (link === "ledgerTxs") {
          rows = Object.values(objects.FlexibilityLedgerTx ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.assetId ?? "")),
          );
        } else if (link === "mioClaims") {
          rows = Object.values(objects.MioFlowClaim ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.assetId ?? "")),
          );
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) => kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding: ActionBinding | undefined = resolvedApiName
        ? ACTION_BINDINGS[resolvedApiName]
        : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const domainFailures = validateDomainParameters(
        resolvedApiName,
        parameters,
        mode,
        ledgerHeadCid,
      );
      const digest = computeActionDigest(resolvedApiName, parameters);

      if (domainFailures.length > 0) {
        return jsonResponse({
          validation: {
            result: "INVALID",
            submissionCriteria: domainFailures.map((msg) => ({
              configuredFailureMessage: msg,
              result: "INVALID",
            })),
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }

      if (mode === "VALIDATE_ONLY") {
        validationTickets.set(digest, {
          actionApiName: resolvedApiName,
          validatedAt: new Date().toISOString(),
        });
        return jsonResponse({
          validation: {
            result: "VALID",
            submissionCriteria: [],
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }

      const ticket = validationTickets.get(digest);
      if (!ticket || ticket.actionApiName !== resolvedApiName) {
        return jsonResponse({
          validation: {
            result: "INVALID",
            submissionCriteria: [
              {
                configuredFailureMessage:
                  "VALIDATION_REQUIRED_BEFORE_EXECUTE: VALIDATE_ONLY dry-run must pass for the exact payload before VALIDATE_AND_EXECUTE",
                result: "INVALID",
              },
            ],
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }
      if (String(parameters.validationDigest ?? "") !== digest) {
        return jsonResponse({
          validation: {
            result: "INVALID",
            submissionCriteria: [
              {
                configuredFailureMessage:
                  "VALIDATION_DIGEST_MISMATCH: validationDigest does not match the VALIDATE_ONLY payload digest",
                result: "INVALID",
              },
            ],
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }
      validationTickets.delete(digest);

      const objMeta = metadata.objectTypes[binding.objectType].objectType;
      const titleProp = objMeta.titleProperty;
      const pk = String(parameters[binding.primaryKey]);
      const record: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = record;
      if (resolvedApiName === "append-flexibility-tx") {
        ledgerHeadCid = String(parameters.txCid);
      }
      persist();

      return jsonResponse({
        validation: { result: "VALID", submissionCriteria: [], parameters: {} },
        edits: {
          type: "edits",
          edits: [{ type: "addObject", primaryKey: pk, objectType: binding.objectType }],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse({ errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
  };

  const client = createClient(
    endpointUrl,
    $ontologyRid,
    async () => options?.token ?? "itonami-tawami-local-osdk-token",
    undefined,
    fetchImpl,
  );

  return {
    client,
    ontologyRid: $ontologyRid,
    endpointUrl,
    requests,
    getSnapshot: () => structuredClone({ objects, ledgerHeadCid }),
    getLedgerHeadCid: () => ledgerHeadCid,
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export type GovernedExecutionResult = {
  executionMode: ExecutionMode;
  actionApiName: ActionApiName;
  validationDigest: string;
  validationResult: "VALID" | "INVALID";
  executed: boolean;
  receiptId: string;
  failureMessages: string[];
};

const ACTION_DEF_BY_API_NAME = {
  "register-flexibility-asset": registerFlexibilityAsset,
  "compute-class-aggregate": computeClassAggregate,
  "append-flexibility-tx": appendFlexibilityTx,
  "prepare-mio-flow-claim": prepareMioFlowClaim,
  "record-tawami-verification": recordTawamiVerification,
} as const;

export async function runGovernedAction(
  runtime: TawamiOsdkRuntime,
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
): Promise<GovernedExecutionResult> {
  const actionDef = ACTION_DEF_BY_API_NAME[actionApiName];
  const digest = computeActionDigest(actionApiName, parameters);
  const receiptId = `rcpt-${actionApiName}-${digest.slice(0, 12)}`;

  const payload: Record<string, unknown> = {
    ...parameters,
    executionMode: mode,
    validationDigest:
      typeof parameters.validationDigest === "string" && parameters.validationDigest.length > 0
        ? parameters.validationDigest
        : digest,
  };

  const applyAction = runtime.client(actionDef as never) as unknown as {
    applyAction: (
      params: Record<string, unknown>,
      opts: { $validateOnly?: boolean; $returnEdits?: boolean },
    ) => Promise<
      | FoundryValidationResult
      | {
          validation?: FoundryValidationResult;
          type?: string;
        }
    >;
  };

  if (mode === "VALIDATE_ONLY") {
    const response = await applyAction.applyAction(payload, { $validateOnly: true });
    const validation: FoundryValidationResult =
      response && "result" in response
        ? response
        : response && "validation" in response && response.validation
          ? response.validation
          : {
              result: "INVALID",
              submissionCriteria: [
                {
                  result: "INVALID",
                  configuredFailureMessage: "MISSING_VALIDATION_RESPONSE",
                },
              ],
              parameters: {},
            };
    const failureMessages = (validation.submissionCriteria ?? [])
      .filter((c) => c.result === "INVALID")
      .map((c) => c.configuredFailureMessage ?? "validation failed");
    return {
      executionMode: "VALIDATE_ONLY",
      actionApiName,
      validationDigest: digest,
      validationResult: validation.result,
      executed: false,
      receiptId,
      failureMessages,
    };
  }

  try {
    const response = await applyAction.applyAction(payload, { $returnEdits: true });
    const validation: FoundryValidationResult | undefined =
      response && "result" in response
        ? response
        : response && "validation" in response
          ? response.validation
          : undefined;
    if (validation && validation.result === "INVALID") {
      const failureMessages = (validation.submissionCriteria ?? [])
        .filter((c) => c.result === "INVALID")
        .map((c) => c.configuredFailureMessage ?? "validation failed");
      return {
        executionMode: "VALIDATE_AND_EXECUTE",
        actionApiName,
        validationDigest: digest,
        validationResult: "INVALID",
        executed: false,
        receiptId,
        failureMessages,
      };
    }
    return {
      executionMode: "VALIDATE_AND_EXECUTE",
      actionApiName,
      validationDigest: digest,
      validationResult: "VALID",
      executed: true,
      receiptId,
      failureMessages: [],
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return {
      executionMode: "VALIDATE_AND_EXECUTE",
      actionApiName,
      validationDigest: digest,
      validationResult: "INVALID",
      executed: false,
      receiptId,
      failureMessages: [msg],
    };
  }
}

export { $Actions, $Objects, $ontologyRid, ONTOLOGY_API_NAME };
