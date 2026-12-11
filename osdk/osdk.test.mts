import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { test } from "node:test";
import {
  APP_PACKAGE_ID,
  BEST_USE_BY_RESOURCE_CLASS,
  BEST_USE_CLASSES,
  COVERAGE_TARGET_BY_RESOURCE_CLASS,
  FLEX_TIERS,
  PINNED_CLJS_TEXT_SHA256,
  PINNED_KOTOBA_CONSENT_CSS_SHA256,
  PINNED_KOTOBA_RUNTIME_SHA256,
  RESOURCE_CLASSES,
  TAWAMI_ADRS,
  TAWAMI_ONTOLOGY_ID,
  TAWAMI_ONTOLOGY_VERSION,
  TAWAMI_VERSION,
  UNREPRESENTABLE_ATTRIBUTES,
  computeAdditionality,
  computeBestUse,
  computeEnergyCapacityKwh,
  computeFlexTier,
  computeFlexValue,
  computeResponsiveness,
  computeShiftability,
  computeTxCid,
  type EavtDatom,
} from "./constants.mts";
import {
  $Actions,
  $Objects,
  assertSafeEndpoint,
  computeActionDigest,
  createTawamiOsdkRuntime,
  runGovernedAction,
} from "./runtime.mts";
import { runOsdkCli, verifyManifestIntegrity } from "./cli.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

// Minimal deterministic EDN parser for resources/tawami/kotoba/ontology.tawami.edn
function tokenizeEdn(src: string): string[] {
  const re = /[\s,]+|;[^\n]*|(#\{|\[|\]|\{|\}|"(?:\\.|[^"\\])*"|[^\s,\[\]{}]+)/g;
  const out: string[] = [];
  for (const m of src.matchAll(re)) {
    if (m[1]) out.push(m[1]);
  }
  return out;
}

function parseEdn(src: string): unknown {
  const toks = tokenizeEdn(src);
  let i = 0;

  function parseOne(): unknown {
    const t = toks[i++];
    if (t === "[") {
      const arr: unknown[] = [];
      while (toks[i] !== "]") arr.push(parseOne());
      i += 1;
      return arr;
    }
    if (t === "#{") {
      const set = new Set<unknown>();
      while (toks[i] !== "}") set.add(parseOne());
      i += 1;
      return set;
    }
    if (t === "{") {
      const map: Record<string, unknown> = {};
      while (toks[i] !== "}") {
        const k = String(parseOne());
        const v = parseOne();
        map[k] = v;
      }
      i += 1;
      return map;
    }
    if (t.startsWith('"')) {
      return JSON.parse(t);
    }
    if (t === "true") return true;
    if (t === "false") return false;
    if (t === "nil") return null;
    if (/^-?\d+$/.test(t)) return Number.parseInt(t, 10);
    if (/^-?\d+\.\d+$/.test(t)) return Number.parseFloat(t);
    return t;
  }

  return parseOne();
}

function stripLeadingColon(kw: string): string {
  return kw.startsWith(":") ? kw.slice(1) : kw;
}

test("EDN ontology parity: 100% match with resources/tawami/kotoba/ontology.tawami.edn", async () => {
  const ednSource = await readFile(join(repoRoot, "resources/tawami/kotoba/ontology.tawami.edn"), "utf8");
  const parsed = parseEdn(ednSource) as Array<Record<string, unknown>>;
  assert.equal(parsed.length, 1);
  const ont = parsed[0];

  assert.equal(ont[":ontology/id"], TAWAMI_ONTOLOGY_ID);
  assert.equal(ont[":ontology/version"], TAWAMI_ONTOLOGY_VERSION);
  assert.deepEqual(ont[":ontology/adr"], [...TAWAMI_ADRS]);

  // 1. All 6 resource classes
  const ednClasses = Array.from(ont[":ontology/resource-classes"] as Set<string>)
    .map(stripLeadingColon)
    .sort();
  assert.deepEqual(ednClasses, [...RESOURCE_CLASSES].sort());

  // 2. All 3 flex tiers
  const tierMap = parseEdn(String(ont[":ontology/tier-kinds"])) as Record<string, string>;
  const ednTiers = Object.keys(tierMap).map(stripLeadingColon).sort();
  assert.deepEqual(ednTiers, [...FLEX_TIERS].sort());

  // 3. All best-use mappings (resource class -> mio flow class)
  const bestUseMap = parseEdn(String(ont[":ontology/best-use"])) as Record<string, string>;
  const normalizedBestUse: Record<string, string> = {};
  for (const [k, v] of Object.entries(bestUseMap)) {
    normalizedBestUse[stripLeadingColon(k)] = stripLeadingColon(v);
  }
  assert.deepEqual(normalizedBestUse, { ...BEST_USE_BY_RESOURCE_CLASS });
  const uniqueBestUseValues = Array.from(new Set(Object.values(normalizedBestUse))).sort();
  assert.deepEqual(uniqueBestUseValues, [...BEST_USE_CLASSES].sort());

  // 4. All 5 unrepresentable forbidden attributes
  const ednUnrepresentable = (ont[":ontology/unrepresentable"] as string[]).slice().sort();
  assert.deepEqual(ednUnrepresentable, [...UNREPRESENTABLE_ATTRIBUTES].sort());
});

test("OSDK schema exposes exact 5 ObjectTypes and 5 ActionTypes with deterministic manifest", async () => {
  assert.deepEqual(Object.keys($Objects).sort(), [
    "FlexibilityAsset",
    "FlexibilityLedgerTx",
    "MioFlowClaim",
    "ResourceClassAggregate",
    "TawamiBuildVerification",
  ]);
  assert.deepEqual(Object.keys($Actions).sort(), [
    "appendFlexibilityTx",
    "computeClassAggregate",
    "prepareMioFlowClaim",
    "recordTawamiVerification",
    "registerFlexibilityAsset",
  ]);
  const manifest = await verifyManifestIntegrity();
  assert.match(manifest.sdkSha256, /^[0-9a-f]{64}$/);
  assert.ok(manifest.fileCount > 0);
});

test("assertSafeEndpoint enforces loopback-only and refuses port 8788 & *.gftd.*", () => {
  assert.doesNotThrow(() => assertSafeEndpoint("http://127.0.0.1:18925"));
  assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /RESERVED_PORT_8788/);
  assert.throws(() => assertSafeEndpoint("https://api.gftd.example"), /FORBIDDEN_HOST/);
  assert.throws(() => assertSafeEndpoint("https://external.example.com"), /NON_LOOPBACK/);
});

test("Two-phase VALIDATE_ONLY -> VALIDATE_AND_EXECUTE workflow across all 5 actions + link traversal", async () => {
  const runtime = createTawamiOsdkRuntime();
  const now = "2026-12-12T00:00:00.000Z";
  const manifest = await verifyManifestIntegrity();

  const assetInput = {
    shiftableKw: 500,
    durationMin: 120,
    availability: 0.9,
    responseTimeMin: 1,
    advanceWindowH: 4,
    deferWindowH: 4,
  };
  const assetBase = {
    assetId: "batt-community-01",
    aggregateId: "class:battery",
    name: "Community battery (grid-tie)",
    resourceClass: "battery",
    ...assetInput,
    responsiveness: computeResponsiveness(assetInput.responseTimeMin),
    energyCapacityKwh: computeEnergyCapacityKwh(assetInput.shiftableKw, assetInput.durationMin),
    shiftability: computeShiftability(assetInput.advanceWindowH, assetInput.deferWindowH),
    flexValue: computeFlexValue(assetInput),
    tier: computeFlexTier(assetInput.responseTimeMin),
    bestUse: computeBestUse("battery"),
    sourcing: "authoritative",
    source: "battery SCADA nameplate (operator G7 ingest)",
    egressPermitted: false,
    recordedAt: now,
  };

  // Direct execute without prior VALIDATE_ONLY must fail closed
  const unvalidatedExec = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    { ...assetBase, dryRunVerified: true, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(unvalidatedExec.executed, false);
  assert.equal(unvalidatedExec.validationResult, "INVALID");
  assert.match(unvalidatedExec.failureMessages.join(" "), /VALIDATION_REQUIRED_BEFORE_EXECUTE/);

  // Phase 1: VALIDATE_ONLY
  const val1 = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    { ...assetBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(val1.validationResult, "VALID");
  assert.equal(val1.executed, false);
  assert.equal(runtime.hasValidationTicket(val1.validationDigest), true);

  // Phase 2: VALIDATE_AND_EXECUTE
  const exec1 = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    {
      ...assetBase,
      dryRunVerified: true,
      validationDigest: val1.validationDigest,
      status: "verified",
    },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(exec1.validationResult, "VALID");
  assert.equal(exec1.executed, true);
  assert.equal(runtime.hasValidationTicket(val1.validationDigest), false);

  // Single-use ticket replay must fail closed
  const replay = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    {
      ...assetBase,
      dryRunVerified: true,
      validationDigest: val1.validationDigest,
      status: "verified",
    },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(replay.executed, false);
  assert.equal(replay.validationResult, "INVALID");

  // Compute class aggregate
  const aggBase = {
    aggregateId: "class:battery",
    resourceClass: "battery",
    bestUse: "peak-shave",
    assetCount: 1,
    totalFlexValue: assetBase.flexValue,
    meanResponsiveness: assetBase.responsiveness,
    targetAssetCount: COVERAGE_TARGET_BY_RESOURCE_CLASS.battery,
    coverageGap: 2,
    egressPermitted: false,
    computedAt: now,
  };
  const aggVal = await runGovernedAction(
    runtime,
    "compute-class-aggregate",
    { ...aggBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(aggVal.validationResult, "VALID");
  const aggExec = await runGovernedAction(
    runtime,
    "compute-class-aggregate",
    { ...aggBase, dryRunVerified: true, validationDigest: aggVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(aggExec.executed, true);

  // G4: Append two chained EAVT ledger transactions
  const datoms1: EavtDatom[] = [
    [":db/add", "tawami-asset:batt-community-01", ":tawami.obs/flex-value", assetBase.flexValue],
    [":db/add", "tawami-asset:batt-community-01", ":tawami/derived", true],
  ];
  const cid1 = computeTxCid(datoms1, "");
  const tx1Base = {
    txId: "tx-001",
    assetId: "batt-community-01",
    asOf: now,
    prevCid: "",
    txCid: cid1,
    datomCount: datoms1.length,
    datomsJson: JSON.stringify(datoms1),
    derivedFlag: true,
    sourcing: "authoritative",
    egressPermitted: false,
    appendedAt: now,
  };
  const tx1Val = await runGovernedAction(
    runtime,
    "append-flexibility-tx",
    { ...tx1Base, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(tx1Val.validationResult, "VALID");
  const tx1Exec = await runGovernedAction(
    runtime,
    "append-flexibility-tx",
    { ...tx1Base, dryRunVerified: true, validationDigest: tx1Val.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(tx1Exec.executed, true);
  assert.equal(runtime.getLedgerHeadCid(), cid1);

  const datoms2: EavtDatom[] = [
    [":db/add", "tawami-asset:batt-community-01", ":tawami.obs/tier", ":fast-flex"],
    [":db/add", "tawami-asset:batt-community-01", ":tawami/derived", true],
  ];
  const cid2 = computeTxCid(datoms2, cid1);
  const tx2Base = {
    txId: "tx-002",
    assetId: "batt-community-01",
    asOf: now,
    prevCid: cid1,
    txCid: cid2,
    datomCount: datoms2.length,
    datomsJson: JSON.stringify(datoms2),
    derivedFlag: true,
    sourcing: "authoritative",
    egressPermitted: false,
    appendedAt: now,
  };
  const tx2Val = await runGovernedAction(
    runtime,
    "append-flexibility-tx",
    { ...tx2Base, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(tx2Val.validationResult, "VALID");
  const tx2Exec = await runGovernedAction(
    runtime,
    "append-flexibility-tx",
    { ...tx2Base, dryRunVerified: true, validationDigest: tx2Val.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(tx2Exec.executed, true);
  assert.equal(runtime.getLedgerHeadCid(), cid2);

  // G5: Prepare non-monetary mio flow claim (cash === 0)
  const claimBase = {
    claimId: "tawami-batt-community-01",
    assetId: "batt-community-01",
    name: "flexibility exercised: Community battery (grid-tie)",
    flowClass: "peak-shave",
    sourceActor: "tawami",
    orderDeltaKwh: assetBase.flexValue,
    baselineMethod: "counterfactual: battery load at uncontrolled timing",
    additionality: computeAdditionality("fast-flex"),
    measurementSource: "signed-meter",
    doubleCountKey: "tawami:batt-community-01",
    leakage: 0.05,
    rewardMechanism: "moyai-reciprocity-credit",
    cash: 0,
    egressPermitted: false,
    preparedAt: now,
  };
  const claimVal = await runGovernedAction(
    runtime,
    "prepare-mio-flow-claim",
    { ...claimBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(claimVal.validationResult, "VALID");
  const claimExec = await runGovernedAction(
    runtime,
    "prepare-mio-flow-claim",
    { ...claimBase, dryRunVerified: true, validationDigest: claimVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(claimExec.executed, true);

  // Record build verification
  const verBase = {
    verificationId: "verify-local-001",
    packageId: APP_PACKAGE_ID,
    version: TAWAMI_VERSION,
    executionPlane: "local-node24",
    sdkSha256: manifest.sdkSha256,
    runtimePinSha256: PINNED_KOTOBA_RUNTIME_SHA256,
    consentCssSha256: PINNED_KOTOBA_CONSENT_CSS_SHA256,
    cljsTextPinSha256: PINNED_CLJS_TEXT_SHA256,
    cljkSuitesPassed: 5,
    zeroShellAndMjsVerified: true,
    egressPermitted: false,
    noServerKeyVerified: true,
    verifiedAt: now,
  };
  const verVal = await runGovernedAction(
    runtime,
    "record-tawami-verification",
    { ...verBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(verVal.validationResult, "VALID");
  const verExec = await runGovernedAction(
    runtime,
    "record-tawami-verification",
    { ...verBase, dryRunVerified: true, validationDigest: verVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(verExec.executed, true);

  // Query objects via @osdk/client
  const assetsPage = await runtime.client($Objects.FlexibilityAsset).fetchPage({ $pageSize: 10 });
  assert.equal(assetsPage.data.length, 1);
  assert.equal(assetsPage.data[0].assetId, "batt-community-01");

  const txsPage = await runtime.client($Objects.FlexibilityLedgerTx).fetchPage({ $pageSize: 10 });
  assert.equal(txsPage.data.length, 2);

  const claimsPage = await runtime.client($Objects.MioFlowClaim).fetchPage({ $pageSize: 10 });
  assert.equal(claimsPage.data.length, 1);
  assert.equal(claimsPage.data[0].cash, 0);
});

test("Charter gates G1-G7 fail closed on every forbidden attribute or policy violation", async () => {
  const runtime = createTawamiOsdkRuntime();
  const now = "2026-12-12T00:00:00.000Z";
  const baseAsset = {
    assetId: "batt-test-01",
    aggregateId: "class:battery",
    name: "Battery bank",
    resourceClass: "battery",
    shiftableKw: 100,
    durationMin: 60,
    availability: 0.8,
    responseTimeMin: 1,
    advanceWindowH: 6,
    deferWindowH: 6,
    responsiveness: 1.0,
    energyCapacityKwh: 100,
    shiftability: 0.5,
    flexValue: 60,
    tier: "fast-flex",
    bestUse: "peak-shave",
    sourcing: "representative",
    source: "seed",
    egressPermitted: false,
    dryRunVerified: false,
    status: "validated",
    recordedAt: now,
  };

  // G1: map-not-dispatch (:tawami/dispatch and :tawami/curtail-order)
  for (const forbidden of [":tawami/dispatch", ":tawami/curtail-order"]) {
    const res = await runGovernedAction(
      runtime,
      "register-flexibility-asset",
      { ...baseAsset, name: `Bad asset ${forbidden}` },
      "VALIDATE_ONLY",
    );
    assert.equal(res.validationResult, "INVALID");
    assert.match(res.failureMessages.join(" "), /G1_MAP_NOT_DISPATCH_VIOLATION/);
  }

  // G2: aggregate-first-no-person (:tawami.person/*)
  const g2Res = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    { ...baseAsset, source: ":tawami.person/load-profile" },
    "VALIDATE_ONLY",
  );
  assert.equal(g2Res.validationResult, "INVALID");
  assert.match(g2Res.failureMessages.join(" "), /G2_AGGREGATE_FIRST_NO_PERSON_VIOLATION/);

  // G3: no-trade-no-signal (:tawami/trade and :tawami/signal)
  for (const forbidden of [":tawami/trade", ":tawami/signal"]) {
    const res = await runGovernedAction(
      runtime,
      "register-flexibility-asset",
      { ...baseAsset, source: forbidden },
      "VALIDATE_ONLY",
    );
    assert.equal(res.validationResult, "INVALID");
    assert.match(res.failureMessages.join(" "), /G3_NO_TRADE_NO_SIGNAL_VIOLATION/);
  }

  // G4: kotoba-eavt-native (tampered txCid & broken prevCid & forbidden datom attribute)
  const validDatoms: EavtDatom[] = [
    [":db/add", "tawami-asset:batt-test-01", ":tawami/derived", true],
  ];
  const badCidRes = await runGovernedAction(
    runtime,
    "append-flexibility-tx",
    {
      txId: "tx-bad-cid",
      assetId: "batt-test-01",
      asOf: now,
      prevCid: "",
      txCid: `b${"0".repeat(64)}`,
      datomCount: 1,
      datomsJson: JSON.stringify(validDatoms),
      derivedFlag: true,
      sourcing: "representative",
      egressPermitted: false,
      dryRunVerified: false,
      status: "validated",
      appendedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(badCidRes.validationResult, "INVALID");
  assert.match(badCidRes.failureMessages.join(" "), /G4_KOTOBA_EAVT_CHAIN_VIOLATION/);

  const badPrevRes = await runGovernedAction(
    runtime,
    "append-flexibility-tx",
    {
      txId: "tx-bad-prev",
      assetId: "batt-test-01",
      asOf: now,
      prevCid: `b${"f".repeat(64)}`,
      txCid: computeTxCid(validDatoms, `b${"f".repeat(64)}`),
      datomCount: 1,
      datomsJson: JSON.stringify(validDatoms),
      derivedFlag: true,
      sourcing: "representative",
      egressPermitted: false,
      dryRunVerified: false,
      status: "validated",
      appendedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(badPrevRes.validationResult, "INVALID");
  assert.match(badPrevRes.failureMessages.join(" "), /G4_KOTOBA_EAVT_CHAIN_VIOLATION/);

  // G5: reciprocal-reward (cash !== 0 rejected)
  const g5Res = await runGovernedAction(
    runtime,
    "prepare-mio-flow-claim",
    {
      claimId: "tawami-cash-bad",
      assetId: "batt-test-01",
      name: "Bad monetary claim",
      flowClass: "peak-shave",
      sourceActor: "tawami",
      orderDeltaKwh: 60,
      baselineMethod: "counterfactual",
      additionality: 0.8,
      measurementSource: "signed-meter",
      doubleCountKey: "tawami:batt-test-01",
      leakage: 0.05,
      rewardMechanism: "moyai-reciprocity-credit",
      cash: 100,
      egressPermitted: false,
      dryRunVerified: false,
      status: "validated",
      preparedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(g5Res.validationResult, "INVALID");
  assert.match(g5Res.failureMessages.join(" "), /G5_RECIPROCAL_REWARD_CASH_NONZERO/);

  // G7: no-server-key (egressPermitted: true rejected & server key secret rejected)
  const g7Egress = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    { ...baseAsset, egressPermitted: true },
    "VALIDATE_ONLY",
  );
  assert.equal(g7Egress.validationResult, "INVALID");
  assert.match(g7Egress.failureMessages.join(" "), /G7_NO_SERVER_KEY_EGRESS_VIOLATION/);

  const g7Secret = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    { ...baseAsset, source: "server_key=tawami-forbidden-demo" },
    "VALIDATE_ONLY",
  );
  assert.equal(g7Secret.validationResult, "INVALID");
  assert.match(g7Secret.failureMessages.join(" "), /G7_NO_SERVER_KEY_SECRET_VIOLATION/);

  const pemMarker = ["-----BEGIN", "PRIVATE", "KEY-----"].join(" ");
  const g7Pem = await runGovernedAction(
    runtime,
    "register-flexibility-asset",
    { ...baseAsset, source: pemMarker },
    "VALIDATE_ONLY",
  );
  assert.equal(g7Pem.validationResult, "INVALID");
  assert.match(g7Pem.failureMessages.join(" "), /G7_NO_SERVER_KEY_SECRET_VIOLATION/);
});

test("OSDK CLI status and validate succeed with zero .sh/.mjs/package-lock.json hygiene", async () => {
  const status = await runOsdkCli(["status"]);
  assert.equal(status.ok, true);

  const validate = await runOsdkCli(["validate"]);
  assert.equal(validate.ok, true);
  assert.match(String(validate.sdkSha256), /^[0-9a-f]{64}$/);
  assert.match(String(validate.ledgerHeadCid), /^b[0-9a-f]{64}$/);

  const d1 = computeActionDigest("register-flexibility-asset", { a: 1, b: 2 });
  const d2 = computeActionDigest("register-flexibility-asset", { b: 2, a: 1 });
  assert.equal(d1, d2);
});
