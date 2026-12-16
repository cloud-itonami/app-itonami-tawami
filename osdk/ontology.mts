import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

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

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFlexibilityAsset = defineObject({
  apiName: "FlexibilityAsset",
  displayName: "Flexibility Asset",
  pluralDisplayName: "Flexibility Assets",
  description: "A shiftable energy resource (battery, heat-pump, EV, cold-store, datacenter, industrial) scored for its ability to bend future energy flow in time.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    aggregateId: str(),
    name: str(),
    resourceClass: str(),
    responseTimeMin: dbl(),
    durationMin: dbl(),
    shiftableKw: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceClassAggregate = defineObject({
  apiName: "ResourceClassAggregate",
  displayName: "Resource Class Aggregate",
  pluralDisplayName: "Resource Class Aggregates",
  description: "An aggregate view of all flexibility assets within a single resource class, computing class-level metrics and tier distributions.",
  primaryKeyPropertyApiName: "aggregateId",
  titlePropertyApiName: "aggregateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    aggregateId: str(),
    resourceClass: str(),
    totalCapacityKwh: dbl(),
    totalShiftableKw: dbl(),
    avgFlexValue: dbl(),
    assetCount: int(),
    fastFlexCount: int(),
    assetId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlexibilityLedgerTx = defineObject({
  apiName: "FlexibilityLedgerTx",
  displayName: "Flexibility Ledger Transaction",
  pluralDisplayName: "Flexibility Ledger Transactions",
  description: "An immutable ledger entry recording a flexibility adjustment — a shift in energy draw commitment for an asset.",
  primaryKeyPropertyApiName: "txId",
  titlePropertyApiName: "txId",
  implementsInterfaces: interfaceMapping,
  properties: {
    txId: str(),
    assetId: str(),
    direction: str(),
    shiftKw: dbl(),
    shiftHours: dbl(),
    flexValueDelta: dbl(),
    gateCheck: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioFlowClaim = defineObject({
  apiName: "MioFlowClaim",
  displayName: "Mio Flow Claim",
  pluralDisplayName: "Mio Flow Claims",
  description: "A claim (R1) that a flexibility asset has been actually used, producing a mio flow-improvement record on the verification backbone.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    assetId: str(),
    flowClass: str(),
    claimedKwh: dbl(),
    claimedAt: ts(),
    verificationStatus: str(),
    rewardMechanism: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTawamiBuildVerification = defineObject({
  apiName: "TawamiBuildVerification",
  displayName: "Tawami Build Verification",
  pluralDisplayName: "Tawami Build Verifications",
  description: "A verification record confirming that a tawami build artifact passes all gates and ontology checks.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    buildDigest: str(),
    gateResults: str(),
    allGatesPassed: bool(),
    ontologyValid: bool(),
    sdkGenerated: bool(),
    verifiedAt: ts(),
    aggregateId: str(),
    claimId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssetBelongsToAggregate = defineLink({
  apiName: "assetBelongsToAggregate",
  one: {
    object: objFlexibilityAsset,
    metadata: {
      apiName: "assets",
      displayName: "assets",
      pluralDisplayName: "assets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceClassAggregate,
    metadata: {
      apiName: "aggregate",
      displayName: "aggregate",
      pluralDisplayName: "aggregate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const linkAssetHasLedgerTx = defineLink({
  apiName: "assetHasLedgerTx",
  one: {
    object: objFlexibilityAsset,
    metadata: {
      apiName: "ledgerTransactions",
      displayName: "ledgerTransactions",
      pluralDisplayName: "ledgerTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlexibilityLedgerTx,
    metadata: {
      apiName: "asset",
      displayName: "asset",
      pluralDisplayName: "asset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const linkAssetUsedInFlowClaim = defineLink({
  apiName: "assetUsedInFlowClaim",
  one: {
    object: objFlexibilityAsset,
    metadata: {
      apiName: "flowClaims",
      displayName: "flowClaims",
      pluralDisplayName: "flowClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMioFlowClaim,
    metadata: {
      apiName: "asset",
      displayName: "asset",
      pluralDisplayName: "asset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const linkAggregateVerifiedByBuild = defineLink({
  apiName: "aggregateVerifiedByBuild",
  one: {
    object: objResourceClassAggregate,
    metadata: {
      apiName: "buildVerifications",
      displayName: "buildVerifications",
      pluralDisplayName: "buildVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTawamiBuildVerification,
    metadata: {
      apiName: "aggregate",
      displayName: "aggregate",
      pluralDisplayName: "aggregate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "aggregateId",
});

export const linkFlowClaimVerifiedByBuild = defineLink({
  apiName: "flowClaimVerifiedByBuild",
  one: {
    object: objMioFlowClaim,
    metadata: {
      apiName: "buildVerifications",
      displayName: "buildVerifications",
      pluralDisplayName: "buildVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTawamiBuildVerification,
    metadata: {
      apiName: "flowClaim",
      displayName: "flowClaim",
      pluralDisplayName: "flowClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tawamiFlexibilityOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tawamiFlexibilityOntologyGovernedRecords",
      displayName: "tawamiFlexibilityOntologyGovernedRecords",
      pluralDisplayName: "tawamiFlexibilityOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlexibilityAsset,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tawamiFlexibilityOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tawamiFlexibilityOntologyDomainItems",
      displayName: "tawamiFlexibilityOntologyDomainItems",
      pluralDisplayName: "tawamiFlexibilityOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlexibilityAsset,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFlexibilityAsset = defineCreateObjectAction({
  objectType: objFlexibilityAsset,
  apiName: "register-flexibility-asset",
  displayName: "Register Flexibility Asset",
  description: "Register a new shiftable energy resource as a flexibility asset, computing initial flex-value and assigning tier and best-use mio flow-class.",
  status: "active",
  parameterConfiguration: {
    assetId: reqStr(),
    aggregateId: reqStr(),
    name: reqStr(),
    resourceClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeClassAggregate = defineCreateObjectAction({
  objectType: objResourceClassAggregate,
  apiName: "compute-class-aggregate",
  displayName: "Compute Class Aggregate",
  description: "Recompute aggregate metrics for a resource class, including total capacity, tier distribution, and composite aggregate score.",
  status: "active",
  parameterConfiguration: {
    aggregateId: reqStr(),
    resourceClass: reqStr(),
    totalCapacityKwh: reqDbl(),
    totalShiftableKw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTawamiVerification = defineCreateObjectAction({
  objectType: objTawamiBuildVerification,
  apiName: "record-tawami-verification",
  displayName: "Record Tawami Verification",
  description: "Record a build verification result, checking all gates G1–G7 and ontology schema validity.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    buildDigest: reqStr(),
    gateResults: reqStr(),
    allGatesPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrepareMioFlowClaim = defineCreateObjectAction({
  objectType: objMioFlowClaim,
  apiName: "prepare-mio-flow-claim",
  displayName: "Prepare Mio Flow Claim",
  description: "Prepare a new mio flow-improvement claim (R1) for a flexibility asset that has been used, linking it to the mio verification backbone.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    assetId: reqStr(),
    flowClass: reqStr(),
    claimedKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendFlexibilityTx = defineCreateObjectAction({
  objectType: objFlexibilityLedgerTx,
  apiName: "append-flexibility-tx",
  displayName: "Append Flexibility Ledger Transaction",
  description: "Append an immutable ledger transaction recording a flexibility shift (advance or defer) for an asset, with gate checks applied.",
  status: "active",
  parameterConfiguration: {
    txId: reqStr(),
    assetId: reqStr(),
    direction: reqStr(),
    shiftKw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
