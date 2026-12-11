# AGENTS.md — `cloud-itonami/app-itonami-tawami`

## Canonical Execution & Tooling Rules

1. **Awai VM-First Verification**: Verify OSDK generation, typechecks, and tests on Node 24 both locally and inside Awai VM (`awai-vm`, Linux `aarch64`). Never invoke macOS GUI, Keychain, TCC, or live Android signing during automated verification — exercise `app/scripts/android-apk.mts` via `--dry-run` / `--plan-only` and unit tests.
2. **Zero `.sh` and Zero `.mjs` Scripts**: Every automation, build, test, and OSDK script in this repository must be typed TypeScript (`.mts`/`.ts`) or browser ES modules (`.js`). `git ls-files '*.sh' '*.mjs' '*package-lock.json'` must always remain empty (`app/src-tauri/gen/android/gradlew` is a generated Gradle wrapper and preserved untouched).
3. **Strict `pnpm`-Only**: Never invoke `npm` or commit `package-lock.json`. Use `pnpm` (`pnpm@10.17.1`) with Node 24 (`>=22.18 <25`).
4. **Palantir Foundry OSDK Governance (`osdk/`)**:
   - All 5 ObjectTypes (`FlexibilityAsset`, `ResourceClassAggregate`, `FlexibilityLedgerTx`, `MioFlowClaim`, `TawamiBuildVerification`) and 5 ActionTypes (`register-flexibility-asset`, `compute-class-aggregate`, `append-flexibility-tx`, `prepare-mio-flow-claim`, `record-tawami-verification`) enforce two-phase `VALIDATE_ONLY` -> `VALIDATE_AND_EXECUTE` with single-use payload-bound validation digests.
   - Regenerate checked-in OSDK artifacts with `pnpm run generate:sdk` and verify byte-for-byte determinism with `pnpm run check:sdk`.
   - Maintain 100% parity between `osdk/constants.mts` and `resources/tawami/kotoba/ontology.tawami.edn`.
5. **Tawami Charter Gates G1–G7 & Green-Cross Security (`ADR-2608130100`, `ADR-0093`)**:
   - **G1 (`map-not-dispatch`)**: Never emit or accept `:tawami/dispatch` or `:tawami/curtail-order`.
   - **G2 (`aggregate-first-no-person`)**: Never emit or accept `:tawami.person/*` or per-person load profiles.
   - **G3 (`no-trade-no-signal`)**: Never emit or accept `:tawami/trade` or `:tawami/signal`.
   - **G4 (`kotoba-eavt-native`)**: Enforce content-addressed SHA-256 `txCid` chaining (`"b" + sha256(canonical)`) on `FlexibilityLedgerTx`.
   - **G5 (`reciprocal-reward`)**: Enforce `cash === 0` (non-monetary `moyai` reciprocity credit only) on `MioFlowClaim`.
   - **G7 (`no-server-key`)**: Enforce observation-only, local-only, zero egress (`egressPermitted === false`, zero `INTERNET` permission, no server keys/secrets).
6. **Host & Port Isolation**:
   - Never bind, restart, or touch port `8788` (Yataverse OSDK server).
   - Never target `*.gftd.*` hosts, external orgs, or out-of-scope repos.
