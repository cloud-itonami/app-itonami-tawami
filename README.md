# 撓 tawami — Proof of Flexibility

> The value is not generation but the **ability to bend a future energy flow in time.**
> 撓 (tawami) = *flexure* — the bending. The flexibility leg of the **Energy Order
> Protocol**, feeding the 澪 mio verification backbone.

What is worth most on a future grid is not how much you generate but **when you can move
your draw**. tawami maps that shiftability across resource classes and scores it:

```
flex-value = energy-capacity-kWh × availability × responsiveness × (0.5 + 0.5·shiftability)
  energy-capacity = shiftable-kW × duration(h)
  responsiveness  = 1.0 (≤1min) · 0.9 (≤10) · 0.7 (≤30) · 0.5 (≤60) · 0.3 (else)
  shiftability    = min(1, (advance-window + defer-window)/24h)
```

Each asset is tiered (`:fast-flex` / `:mid-flex` / `:slow-flex`) and assigned its
best-use **mio flow-class** (battery/heat-pump → peak-shave · EV/cold-store →
renewable-absorb · datacenter → compute-routing · industrial → flexibility). When a
flexibility is actually *used*, it becomes a 澪 mio flow-improvement claim (R1).

## Gates (G1–G7)

- **G1 map-not-dispatch** — tawami maps flexibility; it never issues a dispatch/curtail
  order. No `:tawami/dispatch` or `:tawami/curtail-order` attribute exists. hikari actuates
  under Council gate.
- **G2 aggregate-first-no-person** — no per-person load profile; `:tawami.person/*` is
  structurally absent (Rider §2(c) reciprocity).
- **G3 no-trade-no-signal** — flexibility is observed, never traded (`:tawami/trade`,
  `:tawami/signal` absent).
- **G4 kotoba-eavt-native** — append-only content-addressed EAVT commit-DAG with SHA-256
  `txCid` chaining (`"b" + sha256(canonical)`).
- **G5 reciprocal-reward** — provision earns non-monetary decaying moyai credit (`cash === 0`).
- **G6 murakumo-only-narration** — narration via Murakumo no-VKE mesh (default-preferred).
- **G7 no-server-key** — observation-only / local-only / zero egress (`egressPermitted === false`);
  telemetry ingest + claim submission are operator/member-gated.

## Run (`pnpm` + Zero-`.sh`/Zero-`.mjs` + Palantir Foundry OSDK)

Requires Node 24 (`>=22.18 <25`) and `pnpm@10.17.1`. All operational scripts are typed `.mts`.

```bash
pnpm install
pnpm run check                                 # deterministic OSDK check + tsc + OSDK/EDN/script tests
pnpm run test:cljk                             # 5/5 kbb .cljk suites via scripts/run-tests.mts
pnpm run app:test                              # ClojureScript build.mts + local-only.test.mts
pnpm run osdk -- status                        # OSDK manifest, hygiene, and charter status
pnpm run osdk -- validate                      # end-to-end VALIDATE_ONLY -> VALIDATE_AND_EXECUTE check
pnpm run generate:sdk                          # regenerate deterministic osdk/generated artifacts
```

Domain CLIs (`kbb`):

```bash
kbb --classpath src src/tawami/methods/analyze.cljk   # render the flexibility map
kbb --classpath src src/tawami/methods/autorun.cljk   # one heartbeat → append (idempotent-by-content)
```

OBSERVATION ONLY. A flexibility map, **never a dispatch order**.
ADR-2606211200 · Energy Order Protocol (flexibility leg).
