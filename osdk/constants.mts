import { createHash } from "node:crypto";

export const ONTOLOGY_RID = "ri.ontology.itonami.ontology.app-itonami-tawami" as const;
export const ONTOLOGY_API_NAME = "app-itonami-tawami" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Tawami Proof-of-Flexibility Ontology" as const;

export const APP_PACKAGE_ID = "network.itonami.tawami" as const;
export const APP_STORAGE_KEY = "itonami.tawami.v1" as const;
export const TAWAMI_VERSION = "0.2.0" as const;
export const TAWAMI_ONTOLOGY_ID = "tawami" as const;
export const TAWAMI_ONTOLOGY_VERSION = "0.1.0" as const;

export const TAWAMI_ADRS = [
  "2606211200",
  "2605262130",
  "2605312345",
  "2606062101",
] as const;

export const RESOURCE_CLASSES = [
  "battery",
  "ev-fleet",
  "cold-store",
  "datacenter",
  "heat-pump",
  "industrial-process",
] as const;
export type ResourceClass = (typeof RESOURCE_CLASSES)[number];

export const FLEX_TIERS = ["fast-flex", "mid-flex", "slow-flex"] as const;
export type FlexTier = (typeof FLEX_TIERS)[number];

export const BEST_USE_CLASSES = [
  "peak-shave",
  "renewable-absorb",
  "compute-routing",
  "flexibility",
] as const;
export type BestUseClass = (typeof BEST_USE_CLASSES)[number];

export const BEST_USE_BY_RESOURCE_CLASS: Readonly<Record<ResourceClass, BestUseClass>> = {
  battery: "peak-shave",
  "heat-pump": "peak-shave",
  "ev-fleet": "renewable-absorb",
  "cold-store": "renewable-absorb",
  datacenter: "compute-routing",
  "industrial-process": "flexibility",
};

export const COVERAGE_TARGET_BY_RESOURCE_CLASS: Readonly<Record<ResourceClass, number>> = {
  battery: 3,
  "ev-fleet": 3,
  "cold-store": 3,
  datacenter: 3,
  "heat-pump": 3,
  "industrial-process": 3,
};

export const UNREPRESENTABLE_ATTRIBUTES = [
  ":tawami/dispatch",
  ":tawami/curtail-order",
  ":tawami.person/load-profile",
  ":tawami/trade",
  ":tawami/signal",
] as const;
export type UnrepresentableAttribute = (typeof UNREPRESENTABLE_ATTRIBUTES)[number];

export const SOURCING_MODES = ["representative", "authoritative"] as const;
export type SourcingMode = (typeof SOURCING_MODES)[number];

export const MEASUREMENT_SOURCES = ["signed-meter"] as const;
export type MeasurementSource = (typeof MEASUREMENT_SOURCES)[number];

export const REWARD_MECHANISMS = ["moyai-reciprocity-credit"] as const;
export type RewardMechanism = (typeof REWARD_MECHANISMS)[number];

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OPERATION_STATUSES = ["validated", "planned", "verified", "rejected"] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];

export const EXECUTION_PLANES = ["awai-vm-linux", "local-node24"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const PINNED_KOTOBA_RUNTIME_SHA256 =
  "5a950051c484a992caba0ad9edff780938648f9cade0b18f2d016812742ee6fb" as const;
export const PINNED_KOTOBA_CONSENT_CSS_SHA256 =
  "eb1caab0619c5ca4428df637ae140bc3774582fa3f0b95a44bbd39b27b6b9086" as const;
export const PINNED_CLJS_TEXT_SHA256 =
  "4f62e846a620ec49f5c84a69f6788b97cff4e53d4248beb02b4b41434d58a55b" as const;

export const CHARTER_GATES = {
  G1: "map-not-dispatch",
  G2: "aggregate-first-no-person",
  G3: "no-trade-no-signal",
  G4: "kotoba-eavt-native",
  G5: "reciprocal-reward",
  G6: "murakumo-only-narration",
  G7: "no-server-key",
} as const;

export const GREEN_CROSS_POLICY = {
  adr: "ADR-2608130100",
  credentialCardAdr: "ADR-0093",
  egressPermitted: false,
  keychainProhibited: true,
  noServerKey: true,
  reservedPort: 8788,
} as const;

// ── Pure analytical helpers (parity with src/tawami/methods/analyze.cljk & kotoba.cljk) ──

export function computeResponsiveness(responseTimeMin: number): number {
  if (responseTimeMin <= 1) return 1.0;
  if (responseTimeMin <= 10) return 0.9;
  if (responseTimeMin <= 30) return 0.7;
  if (responseTimeMin <= 60) return 0.5;
  return 0.3;
}

export function computeEnergyCapacityKwh(shiftableKw: number, durationMin: number): number {
  return shiftableKw * (durationMin / 60.0);
}

export function computeShiftability(advanceWindowH: number, deferWindowH: number): number {
  return Math.min(1.0, (advanceWindowH + deferWindowH) / 24.0);
}

export function computeFlexValue(input: {
  shiftableKw: number;
  durationMin: number;
  availability: number;
  responseTimeMin: number;
  advanceWindowH: number;
  deferWindowH: number;
}): number {
  const energyCapacityKwh = computeEnergyCapacityKwh(input.shiftableKw, input.durationMin);
  const responsiveness = computeResponsiveness(input.responseTimeMin);
  const shiftability = computeShiftability(input.advanceWindowH, input.deferWindowH);
  return energyCapacityKwh * input.availability * responsiveness * (0.5 + 0.5 * shiftability);
}

export function computeFlexTier(responseTimeMin: number): FlexTier {
  const r = computeResponsiveness(responseTimeMin);
  if (r >= 0.9) return "fast-flex";
  if (r >= 0.5) return "mid-flex";
  return "slow-flex";
}

export function computeBestUse(resourceClass: ResourceClass): BestUseClass {
  return BEST_USE_BY_RESOURCE_CLASS[resourceClass];
}

export function computeAdditionality(tier: FlexTier): number {
  if (tier === "fast-flex") return 0.8;
  if (tier === "mid-flex") return 0.6;
  return 0.4;
}

export type EavtDatom = [":db/add", string, string, string | number | boolean];

function formatCanonicalJsonValue(value: unknown): string {
  if (typeof value === "boolean") return value ? "true" : "false";
  if (value === null) return "null";
  if (typeof value === "number") {
    return Number.isInteger(value) ? String(value) : String(value);
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => formatCanonicalJsonValue(v)).join(",")}]`;
  }
  return JSON.stringify(value);
}

export function canonicalLedgerPayload(datoms: readonly EavtDatom[], prevCid: string): string {
  return `{"datoms":[${datoms.map((d) => formatCanonicalJsonValue(d)).join(",")}],"prev":${formatCanonicalJsonValue(prevCid)}}`;
}

export function computeTxCid(datoms: readonly EavtDatom[], prevCid = ""): string {
  const canonical = canonicalLedgerPayload(datoms, prevCid);
  const digest = createHash("sha256").update(canonical, "utf8").digest("hex");
  return `b${digest}`;
}
