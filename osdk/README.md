<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tawami — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tawami-v1`
- **Display Name**: Tawami Flexibility Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tawamiFlexibilityOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tawamiFlexibilityOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `FlexibilityAsset` (PK: `assetId`) — A shiftable energy resource (battery, heat-pump, EV, cold-store, datacenter, industrial) scored for its ability to bend future energy flow in time.
- `ResourceClassAggregate` (PK: `aggregateId`) — An aggregate view of all flexibility assets within a single resource class, computing class-level metrics and tier distributions.
- `FlexibilityLedgerTx` (PK: `txId`) — An immutable ledger entry recording a flexibility adjustment — a shift in energy draw commitment for an asset.
- `MioFlowClaim` (PK: `claimId`) — A claim (R1) that a flexibility asset has been actually used, producing a mio flow-improvement record on the verification backbone.
- `TawamiBuildVerification` (PK: `verificationId`) — A verification record confirming that a tawami build artifact passes all gates and ontology checks.
