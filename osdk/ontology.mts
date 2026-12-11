import { defineCreateObjectAction, defineLink, defineObject } from "@osdk/maker";
import {
  BEST_USE_CLASSES,
  EXECUTION_MODES,
  EXECUTION_PLANES,
  FLEX_TIERS,
  MEASUREMENT_SOURCES,
  OPERATION_STATUSES,
  RESOURCE_CLASSES,
  REWARD_MECHANISMS,
  SOURCING_MODES,
} from "./constants.mts";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

// ── ObjectTypes (5) ──────────────────────────────────────────────────────────

export const flexibilityAsset = defineObject({
  apiName: "FlexibilityAsset",
  displayName: "Flexibility Asset",
  pluralDisplayName: "Flexibility Assets",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "name",
  properties: {
    assetId: str(),
    aggregateId: str(),
    name: str(),
    resourceClass: str(),
    responseTimeMin: dbl(),
    durationMin: dbl(),
    shiftableKw: dbl(),
    advanceWindowH: dbl(),
    deferWindowH: dbl(),
    availability: dbl(),
    responsiveness: dbl(),
    energyCapacityKwh: dbl(),
    shiftability: dbl(),
    flexValue: dbl(),
    tier: str(),
    bestUse: str(),
    sourcing: str(),
    source: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    recordedAt: ts(),
  },
});

export const resourceClassAggregate = defineObject({
  apiName: "ResourceClassAggregate",
  displayName: "Resource Class Aggregate",
  pluralDisplayName: "Resource Class Aggregates",
  primaryKeyPropertyApiName: "aggregateId",
  titlePropertyApiName: "resourceClass",
  properties: {
    aggregateId: str(),
    resourceClass: str(),
    bestUse: str(),
    assetCount: int(),
    totalFlexValue: dbl(),
    meanResponsiveness: dbl(),
    targetAssetCount: int(),
    coverageGap: int(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    computedAt: ts(),
  },
});

export const flexibilityLedgerTx = defineObject({
  apiName: "FlexibilityLedgerTx",
  displayName: "Flexibility Ledger Tx",
  pluralDisplayName: "Flexibility Ledger Txs",
  primaryKeyPropertyApiName: "txId",
  titlePropertyApiName: "txCid",
  properties: {
    txId: str(),
    assetId: str(),
    asOf: str(),
    prevCid: str(),
    txCid: str(),
    datomCount: int(),
    datomsJson: str(),
    derivedFlag: bool(),
    sourcing: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    appendedAt: ts(),
  },
});

export const mioFlowClaim = defineObject({
  apiName: "MioFlowClaim",
  displayName: "Mio Flow Claim",
  pluralDisplayName: "Mio Flow Claims",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "name",
  properties: {
    claimId: str(),
    assetId: str(),
    name: str(),
    flowClass: str(),
    sourceActor: str(),
    orderDeltaKwh: dbl(),
    baselineMethod: str(),
    additionality: dbl(),
    measurementSource: str(),
    doubleCountKey: str(),
    leakage: dbl(),
    rewardMechanism: str(),
    cash: dbl(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    preparedAt: ts(),
  },
});

export const tawamiBuildVerification = defineObject({
  apiName: "TawamiBuildVerification",
  displayName: "Tawami Build Verification",
  pluralDisplayName: "Tawami Build Verifications",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "packageId",
  properties: {
    verificationId: str(),
    packageId: str(),
    version: str(),
    executionPlane: str(),
    sdkSha256: str(),
    runtimePinSha256: str(),
    consentCssSha256: str(),
    cljsTextPinSha256: str(),
    cljkSuitesPassed: int(),
    zeroShellAndMjsVerified: bool(),
    egressPermitted: bool(),
    noServerKeyVerified: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// ── LinkTypes (3) ────────────────────────────────────────────────────────────

export const classAggregateAssets = defineLink({
  apiName: "class-aggregate-assets",
  one: { object: resourceClassAggregate, metadata: { apiName: "assets" } },
  toMany: { object: flexibilityAsset, metadata: { apiName: "classAggregate" } },
  manyForeignKeyProperty: "aggregateId",
});

export const assetLedgerTxs = defineLink({
  apiName: "asset-ledger-txs",
  one: { object: flexibilityAsset, metadata: { apiName: "ledgerTxs" } },
  toMany: { object: flexibilityLedgerTx, metadata: { apiName: "asset" } },
  manyForeignKeyProperty: "assetId",
});

export const assetMioClaims = defineLink({
  apiName: "asset-mio-claims",
  one: { object: flexibilityAsset, metadata: { apiName: "mioClaims" } },
  toMany: { object: mioFlowClaim, metadata: { apiName: "asset" } },
  manyForeignKeyProperty: "assetId",
});

// ── ActionTypes (5) ──────────────────────────────────────────────────────────

export const registerFlexibilityAsset = defineCreateObjectAction({
  objectType: flexibilityAsset,
  apiName: "register-flexibility-asset",
  displayName: "Register Flexibility Asset",
  description:
    "Register an observation-only flexibility asset under Tawami charter gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    assetId: { customParameterType: "string", required: true },
    aggregateId: { customParameterType: "string", required: true },
    name: { customParameterType: "string", required: true },
    resourceClass: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(RESOURCE_CLASSES),
    },
    responseTimeMin: { customParameterType: "double", required: true },
    durationMin: { customParameterType: "double", required: true },
    shiftableKw: { customParameterType: "double", required: true },
    advanceWindowH: { customParameterType: "double", required: true },
    deferWindowH: { customParameterType: "double", required: true },
    availability: { customParameterType: "double", required: true },
    responsiveness: { customParameterType: "double", required: true },
    energyCapacityKwh: { customParameterType: "double", required: true },
    shiftability: { customParameterType: "double", required: true },
    flexValue: { customParameterType: "double", required: true },
    tier: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(FLEX_TIERS),
    },
    bestUse: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(BEST_USE_CLASSES),
    },
    sourcing: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(SOURCING_MODES),
    },
    source: { customParameterType: "string", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    recordedAt: { customParameterType: "timestamp", required: true },
  },
});

export const computeClassAggregate = defineCreateObjectAction({
  objectType: resourceClassAggregate,
  apiName: "compute-class-aggregate",
  displayName: "Compute Class Aggregate",
  description:
    "Compute aggregate-first resource-class flexibility totals (G2 aggregate-only, zero per-person profiles).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    aggregateId: { customParameterType: "string", required: true },
    resourceClass: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(RESOURCE_CLASSES),
    },
    bestUse: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(BEST_USE_CLASSES),
    },
    assetCount: { customParameterType: "integer", required: true },
    totalFlexValue: { customParameterType: "double", required: true },
    meanResponsiveness: { customParameterType: "double", required: true },
    targetAssetCount: { customParameterType: "integer", required: true },
    coverageGap: { customParameterType: "integer", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    computedAt: { customParameterType: "timestamp", required: true },
  },
});

export const appendFlexibilityTx = defineCreateObjectAction({
  objectType: flexibilityLedgerTx,
  apiName: "append-flexibility-tx",
  displayName: "Append Flexibility Tx",
  description:
    "Append a content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the flexibility ledger (G4).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    txId: { customParameterType: "string", required: true },
    assetId: { customParameterType: "string", required: true },
    asOf: { customParameterType: "string", required: true },
    prevCid: { customParameterType: "string", required: true },
    txCid: { customParameterType: "string", required: true },
    datomCount: { customParameterType: "integer", required: true },
    datomsJson: { customParameterType: "string", required: true },
    derivedFlag: { customParameterType: "boolean", required: true },
    sourcing: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(SOURCING_MODES),
    },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    appendedAt: { customParameterType: "timestamp", required: true },
  },
});

export const prepareMioFlowClaim = defineCreateObjectAction({
  objectType: mioFlowClaim,
  apiName: "prepare-mio-flow-claim",
  displayName: "Prepare Mio Flow Claim",
  description:
    "Prepare a non-monetary (cash === 0) moyai reciprocity flow-improvement claim for the mio verification backbone (G5, R1 seam).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    claimId: { customParameterType: "string", required: true },
    assetId: { customParameterType: "string", required: true },
    name: { customParameterType: "string", required: true },
    flowClass: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(BEST_USE_CLASSES),
    },
    sourceActor: { customParameterType: "string", required: true },
    orderDeltaKwh: { customParameterType: "double", required: true },
    baselineMethod: { customParameterType: "string", required: true },
    additionality: { customParameterType: "double", required: true },
    measurementSource: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(MEASUREMENT_SOURCES),
    },
    doubleCountKey: { customParameterType: "string", required: true },
    leakage: { customParameterType: "double", required: true },
    rewardMechanism: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(REWARD_MECHANISMS),
    },
    cash: { customParameterType: "double", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    preparedAt: { customParameterType: "timestamp", required: true },
  },
});

export const recordTawamiVerification = defineCreateObjectAction({
  objectType: tawamiBuildVerification,
  apiName: "record-tawami-verification",
  displayName: "Record Tawami Verification",
  description:
    "Record deterministic OSDK SHA-256, vendor pin integrity, zero-.sh/.mjs hygiene, and G7 local-only verification.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    verificationId: { customParameterType: "string", required: true },
    packageId: { customParameterType: "string", required: true },
    version: { customParameterType: "string", required: true },
    executionPlane: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_PLANES),
    },
    sdkSha256: { customParameterType: "string", required: true },
    runtimePinSha256: { customParameterType: "string", required: true },
    consentCssSha256: { customParameterType: "string", required: true },
    cljsTextPinSha256: { customParameterType: "string", required: true },
    cljkSuitesPassed: { customParameterType: "integer", required: true },
    zeroShellAndMjsVerified: { customParameterType: "boolean", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    noServerKeyVerified: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    verifiedAt: { customParameterType: "timestamp", required: true },
  },
});
