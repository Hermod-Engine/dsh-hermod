<p align="center"><img src="https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod.jpeg" alt="Hermod logo" width="96" height="96"></p>

# dsh-hermod

[English](README.md) · [中文](README.zh.md) · [Français](README.fr.md) · [Docs portal](https://hermod-engine.github.io/.github/)

> Pre-release: Hermod 0.1.0 is published on npm (`dsh-hermod@0.1.0` plus seven plugin packages); the beta can still install from local tarballs.

Hermod product Bundle entry point. It contains no business logic; it holds a single `cordis.patch.yml` that combines Heimdall, Thor, Magni, Brokkr, Mimir, Kvasir and Canvas into one installable DSH Bundle.

## Architecture

[![Bundle assembly diagram](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.en.svg)](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.en.svg)

*Local tarballs are merged into a DSH profile and mounted as seven Cordis plugins; cold-start checks verify the toolchain before launch.*

## Interface (M26)

[![Hermod M26 workspace](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/workspace.png)](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/workspace.png)

*Current precision-instrument workspace: brand header, numbered six-stage lens, engineering graph, navigator and Inspector.*

[Selection and candidates](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/selection.png) · [Drawing preview](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/drawing.png) · [Dark mode](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/dark.png) · [390 px phone layout](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/mobile.png)

## Interface tour (M26)

[![Hermod M26 interface tour](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow.gif)](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow.gif)

*A six-step captioned tour of the current interface: workspace and next actions, selection constraints and candidates, design specification, drawing preview, ⌘K search and dark mode. It demonstrates interaction, not a gate run.*

The earlier six-stage gate recording is still available as an [M25 recording](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow-m25.gif).

## Product positioning

A full-chain mechanical/electronic product design Copilot built on DeepSeek Harness, with the loop:

`proposal → component selection → electronic design → mechanical design → cross-domain validation → debug reflux`

Every stage is guarded by Heimdall's deterministic gates; an LLM's natural-language conclusion does not count as a pass.

## Current status

| Milestone | Content | Status |
|---|---|---|
| M1 | Heimdall plugin skeleton, `hermod_advance_stage`, CCS canvas state machine | ✅ Done |
| M2 | Thor electronic executor, JSON → Python subprocess → structured evidence | ✅ Done |
| M3 | Component selection → Thor → STEP probe → Magni interference → Kvasir traces, CCS decision answers/preview | ✅ Done |
| M4-A | Mimir read-only retrieval + S/A recommendations wired into Heimdall | ✅ Done |
| M4-B1 | Deterministic B → P promotion + manual P → A/Rejected review; P is never recommended | ✅ Done |
| M5-A | Structured B-tier trace retrieval (stage/field/code/executor/tool) + evidence-strength grading | ✅ Done |
| M5-B | Heimdall cross-session atomic canvas persistence and recovery | ✅ Done |
| M4-B2 | Real KiCad/CadQuery toolchain integration: STEP export + BRep geometry/interference | ✅ Done |
| M6 | Thor ERC/DRC JSON reports + Magni linear-static FEA / thermal-resistance soft constraints | ✅ Done |
| M7 | Cross-domain evidence gate: Heimdall genuinely calls `hermodElectrical` / `hermodMechanical` | ✅ Done |
| M8 | Thor BOM / netlist real export + six-repo packaging and CI | ✅ Done |
| M9-P0 | Dedicated design canvas: main panel, requirement form, module drag-and-drop, CCS, revision input box | ✅ Done |
| M9-P1 | Canvas wired into Heimdall: authenticated RPC, real decisions/hotspots, drag-drop persistence, revision tool, recommendation payload and impact preview | ✅ Done |
| M9-P2 | Gate run button, electrical/mechanical canvas and Thor/Magni evidence cards (`canvas.gate` + `gateReports`) | ✅ Done |
| M9-P3 | Evidence linkage: evidence cards ↔ module graph/selection slot highlighting, check names aligned with `moduleImpactRules` | ✅ Done |
| M9-P4 | Real geometry rendering: `canvas.mesh` + Magni `magni_export_mesh`, WebGL/software-rasterized STEP view | ✅ Done |
| M9-P5 | Assembly mesh and evidence location: multi-part coloring, `interferenceRegions` red boxes, DRC position red dots | ✅ Done |
| M9-P6 | Evidence-to-geometry location linkage: evidence card "locate geometry" focuses the interference region/DRC point with yellow highlight, geometry annotation list (interference volume, DRC error codes), clear location | ✅ Done |
| M9-P7 | Bidirectional evidence ↔ geometry location: in-scene click on an interference box/DRC marker looks up the evidence card, annotation-source banner, 3D assembly / PCB top-view multi-view switching | ✅ Done |
| M10-A | Schematic view: Thor `thor_export_schematic` (SVG + kicadsexpr netlist parsing), Heimdall `canvas.schematic`, canvas netlist highlighting and zoom | ✅ Done |
| M10-B | Client tests: official `@deepseek-ai/dsh-client-test-runtime` + jsdom mounting the real canvas component with fake RPC | ✅ Done |
| M10-C | Clarification trace regression: Kvasir `decision-resolved`/hotspot/gate deterministic triples, Mimir generates the `CANVAS_DECISION_RESOLVED` target from `refs.field` | ✅ Done |
| M11-A | Wire-level net highlighting: Thor parses `.kicad_sch` connectivity and returns `wires`/`pins`; the canvas highlights SVG wires by coordinates | ✅ Done |
| M11-B | Violation location: ERC/DRC violations extract `refs`/`nets`, the evidence card "locate schematic" auto-zooms and highlights components/nets; fixed ERC reading from `sheets[].violations` | ✅ Done |
| M12-A | DRC pad mapping: Thor parses `.kicad_pcb` footprint/pad UUIDs and maps violation items to `ref`/`pin`/`net` (position + net fallback), returning `pcbMapping` | ✅ Done |
| M12-B | Pin-level location: the canvas aligns `pins[]` using ERC item UUIDs and DRC `ref+pin`, marking specific pins on the schematic | ✅ Done |
| M13-P0 | Design tree skeleton: `CanvasSnapshot.tree` (tree-shaped function cards + dependency edges), deterministic 17-card template and structural validation, canvas read-only tree view | ✅ Done |
| M13-P1 | Design tree editing: drag to change parent, port connect/disconnect, card accept/reject and readiness blocking reasons | ✅ Done |
| M14-A | Selection type registry and candidate pool: multi-level types, card primary selection/alternate contract, Mimir LCSC-first candidates + contract BOM merge | ✅ Done |
| M14-B | Canvas selection interaction: type switching, candidate search, primary selection binding and alternate management | ✅ Done |
| M14-C | BOM aggregation and procurement completeness gate: quantity/quote/risk aggregation, missing-selection and stock/MOQ/lead-time checks | ✅ Done |
| M15-A | Real-device debugging and silent reflux: symptom localization to function cards, evidence-driven suggestion confirmation, `debug-confirmed` B-tier traces and the `CANVAS_DEBUG_CONFIRMED` retrieval target | ✅ Done |
| M15-B | Upgrade proposal window: deterministic upgrade proposals generated after debugging passes; selected items become `upgrade.<cardId>` CCS decision nodes and enter the next proposal round | ✅ Done |
| M16-A | Drawing workspace: Heimdall read-only `canvas.workspace` four-layer projection (product→domain→card→artifact), canvas single hierarchical graph, stage lens, engineering outline and Inspector | ✅ Done |
| M16-B | Drawing generation workflow: Thor `thor_export_pcb` + Magni `magni_export_drawing`, Heimdall `drawings.generate/preview` writes into `contract.drawings`, canvas drawing tab and serial task queue | ✅ Done |
| M16-C | Unified drawing workspace: removed the classic panels and view switching; requirements/contract/gate/revision moved into the in-graph Inspector; card drag to change parent and port connections | ✅ Done |
| M16-D | Cockpit interaction: `canvas.list` titles, canvas switching/new canvas, `⌘K` search, history timeline, thumbnail, narrow-screen layout, conflict reload and nested-card layout fix | ✅ Done |
| M17-A | Upgrade decision execution: `upgrade.<cardId>` nodes carry `upgrade` metadata; apply writes card `upgrades/acceptance`, defer writes `deferredUpgrades` and creates a Warning hotspot | ✅ Done |
| M17-B | Selection hard constraints: candidate eligibility filtering (required attributes/ports + `selectionConstraints`), primary selection locking, same-rule validation for alternates, BOM constraint-violation warning | ✅ Done |
| M17-C | Firmware artifact: workspace `firmware` node, `firmware.check` manifest checks (manifest/entry/sources/path safety) and a failed Critical next action | ✅ Done |
| M17-D | Cold-start engineering items: `doctor` preflight, `install-beta` profile installer, Hello Hermod sample project, diagnostics bundle, local metrics, canvas `.bak` backup, 20-type selection candidate pool and 11 seed S/A knowledge entries | ✅ Done |
| M17-E | Organization portal: `.github/profile` organization homepage, static portal, local installation guide, cold-start checklist, status page and beta feedback template | ✅ Done |
| M18-A | Procurement loop: `bom.export` deterministic CSV (with alternates and constraint reasons), BOM alternate column, `selection.alternate.promote` promotion (re-validates hard constraints; the original primary selection falls back to alternates) | ✅ Done |
| M19-A | Cross-domain consistency gate: direction/type/voltage/protocol checks on design-tree connections, contract power-budget capacity check, `hermod_check_cross_domain` read-only tool; conflicts generate CCS decision nodes and Critical hotspots | ✅ Done |
| M19-A2 | Firmware pin consistency: `hermod.firmware.json` optional `mcuRef`/`pins[]`; `firmware.check` compares nets via Thor schematic pins, returning `pinCheck` and structured errors | ✅ Done |
| M19-B1 | Simulated supplier quotes: Mimir `quoteComponent` deterministic simulator (normal/shortage/price-spike/long-lead/no-offer), Heimdall `quotes.refresh` writes quotes back to selections and recomputes BOM risk, canvas scenario dropdown and continuous refresh | ✅ Done |
| M19-C | Manufacturing package: Thor `thor_export_manufacturing` (Gerber/Excellon drill/CSV position), Heimdall `manufacturing.generate`/`check` and file-level readiness checks, canvas "manufacturing package" artifact and Inspector | ✅ Done |
| M19-D | DFM and handoff manifest: Thor `thor_check_dfm` (Edge.Cuts closure, panelization/edge rails, microstrip impedance), Heimdall `manufacturing.handoff` (SHA-256, local-only), canvas DFM section and handoff manifest button | ✅ Done |
| M19-E | Simulated board house: replaceable `BoardHouseAdapter` interface and deterministic `SimulatedBoardHouse`, Heimdall `manufacturing.quote`/`manufacturing.order` (simulated quotes and receipts, package fingerprint, no network), canvas simulated board house section | ✅ Done |
| M19-F | Cross-platform adaptation: Thor shared `scripts/toolchain.py` (macOS/Linux/Windows KiCad detection), platform-default Python for Thor/Magni and `HERMOD_PYTHON`, doctor cross-platform detection and remediation hints, installer `pnpm.cmd`, three-platform CI matrix | ✅ Done |
| M19-H | Linux real-machine regression: Ubuntu 24.04 arm64 + Node 22 unit tests / Node 24 installed state + real KiCad 10.0.8 / CadQuery 2.8, seven repos with 271 tests and builds all green; Windows real-machine deferred (covered by unit tests and CI matrix) | ✅ Linux / ⏳ Windows |
| M19-I | Linux installed-state regression: discovered and fixed DSH's Node ≥24.9 requirement (doctor/engines/CI/docs), seven tarballs installed into a fresh profile, real ERC/DRC, CadQuery geometry, manufacturing package, handoff manifest, simulated quote/order and drawing RPCs all passed; 272 tests | ✅ Done |
| M20-A | Post-upgrade selection review: upgrade apply automatically generates `selection-review.<cardId>` decisions (keep / switch:<mpn> / defer), switching reuses hard-constraint revalidation, results are written to card `selectionReviews[]`, defer creates a Warning hotspot; model tools and canvas share the service path | ✅ Done |
| M20-B | Review batch, undo and history: `selection.reviews` / `selection.review.batch` / `selection.review.undo`; Dock batch keep/defer, selection panel history and undo switch, workspace nodes carry read-only `selectionReviews` | ✅ Done |
| M20-C | Batch undo and cross-canvas comparison: `selection.review.undo.batch` atomically validates then undoes multi-card switches, `selection.reviews.compare` aligns primary selections/latest reviews by card; Dock undo-all, top review-comparison panel (read-only) | ✅ Done |
| M20-D | Cross-canvas replay: `selection.reviews.replay.plan` gives per-card replayable/skip reasons, `selection.reviews.replay.apply` copies primary selections and alternates under target-canvas CAS and writes `sync` traces; the comparison panel supports single-card replay and replay-all | ✅ Done |
| M21 | Engineering deepening: Thor `thor_dc_analysis` (lumped-DC power rails), Magni `magni_tolerance_check` (worst-case/RSS tolerance); Heimdall's `requiredWhenPresent` evidence rule hard-blocks and creates Critical hotspots when the contract provides them, DC evidence is attached to the power domain | ✅ M21-C/D done |
| M21-E | Knowledge flywheel metrics: Kvasir decision traces record `recommendedOptionId`/`recommendationTier`; Mimir `mimir_recommendation_stats` computes adoption/divergence rates, per-target and per-tier statistics, staleness and divergent targets; Heimdall diagnostics bundle inlines the metrics | ✅ Done |
| M22 | Firmware executor: new `dsh-hermod-brokkr`, `brokkr_platformio_probe` / `brokkr_firmware_build` invoke PlatformIO Core via a Python subprocess and return build artifacts and structured errors; the Bundle mounts `hermod-brokkr`, doctor adds PlatformIO detection | ✅ M22-A done |
| M22-B | Firmware gate integration: the `debug` stage gains `brokkr`/`firmware` evidence (`firmwarePath` + optional `firmwareBuild`, building after manifest/pin checks pass); Heimdall `firmware.build` writes the check and build result in one CAS, the workspace firmware artifact derives `ready`/`failed`; the canvas firmware panel supports build environment, clean and BUILD PASS/FAIL display | ✅ Done |
| M21-F | Knowledge flywheel visualization: Heimdall adds read-only `knowledge.metrics` (Mimir adoption stats; returns `CANVAS_KNOWLEDGE_UNAVAILABLE` when missing); the canvas top 「知识飞轮」 (knowledge flywheel) panel shows adoption rate, per-tier/per-target statistics, stale/divergent targets and recent divergences | ✅ Done |
| M22-C | Firmware acceptance script: Bundle `scripts/acceptance.mjs` validates `hermod.firmware.json` structure/paths/sources, optionally reads Brokkr build results (pass state, artifact existence, byte count and SHA-256) and Heimdall `firmware.check` reports (`pinCheck` without missing/mismatched entries, mcuRef consistency), and outputs deterministic JSON and exit codes | ✅ Done |
| M23-A | Shared storage skeleton: Heimdall adds pluggable `CanvasPersistence` and `SqliteCanvasPersistence` (Node built-in `node:sqlite`, WAL + `BEGIN IMMEDIATE`); config `canvasBackend: file|sqlite` and `canvasDatabasePath`; ADR 0001 records concurrency, security, migration and multi-process boundaries | ✅ Done |
| M23-B | Single-identity sharing and multi-client sync: DSH currently provides only the owner principal, so all authenticated clients share the same SQLite canvas; the canvas polls `canvas.list` every 5 seconds, reloads automatically when the revision changes and shows "synced to rN" | ✅ Done |
| M23-C | Storage migration and backup: Heimdall `migrate-store.mjs` (JSON → SQLite, per-canvas verification) and `backup-store.mjs` (`VACUUM INTO` + read-back verification); SQLite saves switched to upsert-only; ADR adds a multi-process write-coordination assessment | ✅ Done |
| M23-D | Per-row CAS and multi-process write coordination: SQLite saves CAS per revision, conflicts roll back the whole batch and return `CANVAS_REVISION_CONFLICT`; higher revisions from other processes are synced before each RPC; two DSH processes sharing one database verified in practice | ✅ Done |
| M23-E | Real-time change push: Heimdall read-only long poll `canvas.watch` (local event wakeup + external revision detection every 1 s), the canvas uses it instead of 5-second polling; measured sync latency 111 ms | ✅ Done |
| M24-A | MkDocs portal: hand-written portal HTML replaced by MkDocs Material (`mkdocs.yml`, `mkdocs-static-i18n` suffix pages, `hooks/i18n_links.py`); the Pages workflow moved to `.github/workflows/pages.yml` and builds/deploys the site | ✅ Done |
| M24-B | Cold-start example fixes: the sample schematic gains the missing wire so ERC passes with KiCad 10.0.8; `contract.template.json` uses the executor's `{min,max}` enclosure box so geometry passes | ✅ Done |
| M24-C | Six-stage demo: a fresh `hermod` profile driven end-to-end (proposal → sourcing → electrical → mechanical → cross-domain → debug) with real KiCad/CadQuery, ending `Proposed` with 0 decisions and 0 failed checks; a 14-frame captioned GIF is preserved as `hermod-flow-m25.gif` | ✅ Done |
| M24-D | Persistence regression fix: `parseSnapshot` now accepts `brokkr` gate checks (shared `EXECUTORS` vocabulary), so canvases with debug evidence survive restarts; two regression tests added | ✅ Done |
| M25-A | Requirement-to-design specification: Heimdall `buildDesignSpec` compiles blocks, selection types, power rails, interfaces, mechanical envelope, firmware target, artifact plan and explicit gaps; `hermod_generate_design_spec` + authenticated `design.spec` RPC; read-only, no fabricated artifacts | ✅ Done |
| M25-B | Schematic materialization: Thor `thor_generate_schematic` writes deterministic embedded-symbol KiCad schematics and validates them with real ERC; Heimdall `hermod_generate_design` + `design.generate` write `schematicPath` back as `Draft`; the product Inspector adds a design-generation tab | ✅ Done |
| M25-C | PCB materialization: Thor `thor_generate_board` writes a deterministic two-layer KiCad PCB with scaffold placement and simplified routing, validated by real DRC; Heimdall `hermod_generate_board` + `design.generate` with `artifact: "board"` write `boardPath` back as `Draft`; the Inspector adds PCB generation and the workspace derives PCB readiness | ✅ Done |
| M25-D | STEP materialization: Heimdall `hermod_generate_step` + `design.generate` with `artifact: "step"` export the generated board through Thor `kicad-cli pcb export step`, write an absolute `stepPath` and `contract.design.step`, and reopen `Draft`; the Inspector adds STEP generation and the existing mechanical gate consumes the model through `magni_geometry_check` | ✅ Done |
| M25-H | End-to-end regression and release readiness: one installed canvas runs requirement → schematic → PCB → STEP → enclosure → firmware, then all six gates with real ERC/DRC, BRep containment and a PlatformIO build; all eight repositories typecheck and pass 411 tests, `validate-bundle` and `doctor` are green, and every package has a clean `npm pack --dry-run` | ✅ Done |
| M25-G | Generated firmware: `hermod_generate_firmware` + `design.generate` with `artifact: "firmware"` build a deterministic PlatformIO project through Brokkr, run the manifest check, write `firmwarePath`/`firmwareCheck`/`firmwareBuild`/`design.firmware`, and reopen `Draft`; the existing Brokkr build action then produces real firmware, and native specs compile offline | ✅ Done |
| M25-F | Generated enclosure: `hermod_generate_enclosure` + `design.generate` with `artifact: "enclosure"` build a CadQuery open-top shell around the board STEP inside the requirement envelope, write `contract.enclosure` (interior/outer/walls/supports) and `contract.design.enclosure`, and reopen `Draft`; the workspace adds an `enclosure` artifact and the mechanical gate consumes the generated interior | ✅ Done |
| M25-E | Envelope-aware PCB layout: `thor_generate_board` reads the design spec mechanical envelope, selects a deterministic grid, centers the board and keeps a 4 mm enclosure clearance; `design.board` records placement/columns/rows/`fitsEnvelope`/`envelope`; too-small envelopes return `CANVAS_BOARD_ENVELOPE_TOO_SMALL` without moving the revision | ✅ Done |

M25-B verification: an installed DSH profile generated a 20,490 B KiCad schematic for an environmental requirement (9 spec blocks, 0 required gaps). Real `kicad-cli sch erc` reported 0 errors / 8 library warnings; `canvas.design.generate` wrote `schematicPath` and the canvas moved revision 1→2 in `Draft`; `canvas.schematic` loaded 7 components / 5 nets / 23 wires; the canvas was restored after a DSH restart.

M25-C verification: the same installed profile generated a 13,456 B two-layer PCB with 7 components / 5 nets / 27 tracks / 22 vias. Real `kicad-cli pcb drc` reported 0 errors / 0 unconnected / 7 footprint-library warnings; `design.generate` with `artifact: "board"` wrote `boardPath` and moved revision 2→3 in `Draft`; after tree proposal the workspace showed both schematic and PCB `ready` with no repeated generation action.

M25-D verification: `design.generate` with `artifact: "step"` exported a 42,634 B STEP from the generated board and wrote an absolute `stepPath` at revision 4 `Draft`; Magni `magni_geometry_check` with CadQuery 2.8.0 loaded a 230.54 × 72.16 × 1.52 mm BRep and passed containment against a containing test enclosure. Against the requirement’s 120 × 80 × 30 mm envelope the scaffold board reported `OUT_OF_ENCLOSURE`, which motivated M25-E.

M25-E verification: the same 120 × 80 × 30 mm requirement now generates a 4 × 2 grid on a 70.32 × 58.16 mm board with 0 DRC errors / 0 unconnected; the STEP bounding box is 70.32 × 58.16 × 1.52 mm, and the mechanical gate passes containment against the requirement envelope with CadQuery 2.8.0, moving the canvas to `Proposed`.

M25-F verification: the installed canvas generated a 45,592 B open-top enclosure (2 mm walls, 4 supports, 78.32 × 66.16 × 8.52 mm cavity) around the board STEP, CadQuery 2.8.0 containment passed at revision 2 `Draft`, and a 30 × 20 × 10 mm envelope returned `CANVAS_ENCLOSURE_ENVELOPE_TOO_SMALL` with the required 82.32 × 70.16 × 10.52 mm.

M25-G verification: a native requirement generated a 579 B PlatformIO project (4 files), the manifest check passed, a real Brokkr build produced `.pio/build/native/program` 33,432 B in 474 ms, the workspace firmware artifact was `ready`, and the canvas reopened `Draft` at revision 2.

M25-H verification: a fresh installed canvas generated a schematic, a 4 × 2 PCB, a 42,325 B STEP, a 45,592 B enclosure and a native firmware project, then passed all six gates — including real ERC/DRC, BRep containment and a real PlatformIO build — reaching revision 18 `Proposed` with 6 gate reports, 0 decision nodes and 0 hotspots. All eight repositories typecheck, 411 tests pass, `validate-bundle` has no errors, `doctor` reports `READY`, and all eight `npm pack --dry-run` runs are clean. Nothing was published or committed. Tests: Heimdall 237, Thor 42, Magni 18, Canvas 43, Brokkr 17, eight repositories total 411.

M3/M4-A have been verified in a real DSH process: Heimdall blocks → Mimir recommends `manual_supply` (tier A) → the decision answer is written back into the contract → the gate passes → Magni reports `OUT_OF_ENCLOSURE` → Thor reports `KICAD_MISSING` → Kvasir persists 6 B-tier traces → Mimir retrieves `KICAD_MISSING` and marks `promotionRequired`.

M4-B1 was likewise verified in a real DSH: 3 cross-day `KICAD_MISSING` B-tier traces → promotion candidate → P (still not recommendable) → manually approved as A → the A-tier recommendation appears in both Mimir recommendations and Heimdall decision nodes; the promotion file is persisted as `mimir-promotions@1`.

M5-A verification: the same batch of traces matches exactly by `code` / `stage` / `field` / `tool`; conflict filtering and a wrong executor return 0; matching B records carry the same `target` as promotions, the candidate evidence strength is `medium` and the rule is spelled out in `basis`.

M4-B2 verification: under KiCad 10.0.8 + CadQuery 2.8.0, Thor exports a minimal `.kicad_pcb` to STEP (board body 612 mm³) and Magni's `magni_geometry_check` runs a BRep check on the STEP — a normal assembly passes, overlap reports `COMPONENT_OVERLAP` (300 mm³) and out-of-bounds reports `OUT_OF_ENCLOSURE`; failures are written to Kvasir B-tier traces via `hermod/executor-result`.

M5-B verification: DSH process A creates a canvas and advances it to `Proposed`, then exits; process B, given only `canvasPath`, starts and restores the same canvas (revision 4, contract, `manual_supply` answer and 5 history entries intact).

M6 verification: ERC passes with 0 violations; DRC passes on a normal board with 0 errors / 1 warning; the short-circuit fixture reports 2 `DRC_ERROR`s; FEA cantilever beam passes at 1.855 mm / 60 MPa / SF 4.6, and 100 N over-limit reports `STRESS_LIMIT_EXCEEDED`; thermal resistance passes at 28.7 °C, and a 27 °C limit reports `THERMAL_LIMIT_EXCEEDED`; 3 failure results are written to Kvasir B-tier traces.

M7 verification: the `electrical` stage passes after Heimdall genuinely calls ERC+DRC and advances to `Proposed`; the `mechanical` stage genuinely calls the STEP geometry check and passes; the short-circuit board makes `electrical` block as `executor_failed`, the canvas stays `Draft` and a `Critical` hotspot is created on `boardPath`; in `cross_domain`, FEA failure only creates a `Warning` hotspot and `thermal` passes, so the stage can still advance; DRC/FEA failures triggered by gates are likewise written to Kvasir.

M8 verification: in a real DSH process, `thor_export_bom` exports and parses `bom.csv` (1 row, `R1` / `10k` / `Qty=1`), and `thor_export_netlist` exports a 74-line / 2343-byte netlist in `kicadxml` format; neither successful result produces Kvasir traces (only failures reflux by default), as expected.

M19-A verification: in a real DSH, the 17-card template is generated; `电源分配` (Power distribution) is bound to TPS22918 (5.5 V / 2 A) and `主控单元` (Main control unit) to ESP32-S3 (3.0–3.6 V); running the `cross_domain` gate checks 7 explicit connections with 17/18 items passing, `5v-out → power-in` reports `INTERFACE_VOLTAGE_MISMATCH`, the canvas stays `Draft`, and one `interfaces.<edgeId>` decision node (4 options) and one `Critical` hotspot are created, with no console errors.

M19-A2 verification: in a real DSH, `firmware.check` runs against `hermod-connected.kicad_sch` — with `mcuRef=R1` and `pins=[{pin:1,net:Net-(R1-Pad1)}]` it passes, with `pinCheck` 1/1 matched and 1 schematic pin undeclared; switching to a manifest expecting `WRONG_NET` returns `FIRMWARE_PIN_NET_MISMATCH`, with `pinCheck` 0/1 matched and 1 net mismatch, with no console errors in either case.

M19-B1 verification: in a real DSH, after the canvas binds ESP32-S3 (quantity 1000), simulated quotes are refreshed repeatedly — `shortage` gives stock 500 / lead time 45 days / ¥22.12, and the BOM reports insufficient stock and an overly long lead time; `normal` gives stock 2484 / lead time 6 days / ¥18.43 and the risks clear; `price-spike` gives a unit price of ¥55.29 (3×); `no-offer` returns an empty quote and reports `NO_OFFER`; an invalid scenario returns `CANVAS_QUOTES_UNAVAILABLE`. Switching scenarios repeatedly in the canvas BOM details always succeeds, the revision increments with no conflict prompts and no console errors. The live LCSC API adapter will be integrated once credentials are configured; the interface stays unchanged.

M19-C verification: in a real DSH, `manufacturing.generate` runs on the fixture board — KiCad 10.0.8 exports 4 Gerbers (including Edge.Cuts), 1 Excellon drill file and 1 CSV position row, 3353 bytes in total; the readiness check passes and writes back `contract.manufacturing`; `manufacturing.check` re-verifies and passes; after deleting one Gerber, re-checking returns `MANUFACTURING_FILE_MISSING` and keeps the BOM warning; the canvas "manufacturing package" Inspector shows READY, the file list and total size, and BLOCKED after deletion, with no console errors.

M19-E verification: on the same ready manufacturing package, `manufacturing.quote` with 100 boards in the `express` scenario returns a unit price of ¥225.15, total ¥22569, lead time 2 days and 16 panels, and writes `contract.manufacturingQuote`; `manufacturing.order` returns `SIM-700A6966` and the package fingerprint `62509511…`, writes the receipt, and the order status is `simulated`; the `economy` scenario gives a unit price of ¥101.4 and a lead time of 11 days. Quoting an empty canvas and ordering without a quote both return `CANVAS_MANUFACTURING_NOT_READY`, with no network upload throughout. In the canvas, the economy scenario quotes 5 boards at ¥661.6 / 11 days and places order `SIM-4485C0D7`, with no console errors.

M20-A verification: in a real DSH, `主控单元` (Main control unit) is bound to ESP32-S3, an RP2040 alternate is added and unlocked; after debugging passes, applying 「提升供电余量」 automatically generates `selection-review.<cardId>` (keep / switch:RP2040 / defer). After switching, the revision is 13, the primary selection is RP2040, ESP32 returns to alternates and `selectionReviews` records `choice=switch`; workspace's 「完成选型复核」 is the highest-priority decision action. In another canvas, clicking 「暂缓选型复核」 in the UI writes `choice=defer` into `selectionReviews` and adds one `selection-review.<cardId>` Warning hotspot, with no console errors.

M20-B verification: with a pending review on each of two cards, the Dock shows 「2 项待处理」; after clicking 「全部暂缓」, `selection.review.batch` returns 2 resolved with `pendingCount=0`, and each card gets `choice=defer` plus 2 Warning hotspots. In another canvas, after switching ESP32→RP2040, `selection.reviews` returns an undoable switch; after clicking 「撤销切换」 in the UI, the primary selection is restored to ESP32-S3, RP2040 returns to alternates, history appends `choice=undo` and `undoesDecisionId`, the undoable state clears and there are no console errors. Tests: Heimdall 158, Canvas 37, 287 total.

M20-C verification: after switching both cards to RP2040, `selection.review.undo.batch` returns `undone=2`, `skipped=[]`; both cards' primary selections are restored to ESP32-S3, history appends undo and the undoable state clears; the UI Dock shows 「可撤销切换 2 项」, and after clicking 「撤销全部切换」 it reports 「已撤销 2 项」. Comparison with another canvas returns 2 differences (主控单元 `selection`, 通信接口 `missing`); the UI panel shows each canvas's MPN and latest review, with no console errors. Tests: Heimdall 160, Canvas 39, 291 total.

M20-D verification: the source canvas's 主控单元 has ESP32-S3 + RP2040 alternate, the target canvas's 主控单元 has RP2040. `selection.reviews.replay.plan` returns 1 replayable card (`previousMpn=RP2040`, `sourceMpn=ESP32-S3-WROOM-1-N8R8`); `replay.apply` moves the target revision 4→5, copying the primary selection and quantity, alternate RP2040, writing `choice:'sync'` into the card `selectionReviews` (`decisionId=sync:<source>:<card>`), and the workspace node carries that record. Previewing again returns 「已与源画布一致」 and applying again writes no revision; a locked target returns 「目标主选型已锁定，需先解锁」, and under the `package=QFN-56` constraint the source selection returns 「缺少属性值」. In the UI, the preview shows 「1 张可回放」; after replay-all it reports 「已从对比画布回放 1 张卡片的选型」 and the comparison refreshes to 「复核历史不同」, with no console errors. Tests: Heimdall 163, Canvas 40, 295 total.

M21-E verification: `decision-resolved` traces also record `recommendedOptionId` and `recommendationTier` (test fixture `manual_supply` / tier A). `mimir_recommendation_stats` computes over 4 decision traces: adopted 3, diverged 1 (`adoptionRate=0.75`), S tier 2/2, A tier 1/2; the `powerBudget` target is marked `divergent` because two choices appear, and two targets not seen for over 30 days are marked `stale` (injecting `now` keeps it deterministic). Heimdall's diagnostics bundle inlines the same metrics when Mimir is available, and returns `recommendationStats: null` when Mimir is missing without affecting diagnostics export. Tests: Kvasir 12, Mimir 22, Heimdall 165.

M22-A verification: PlatformIO Core 6.2.0 (Python 3.14.7) is installed in the Brokkr repo `.venv`. `brokkr_platformio_probe` returns the pio path and version; running `brokkr_firmware_build` on the minimal `native` project, `pio run -e native` passes in 13.0 s and `.pio/build/native/program` (33,432 B) is identified, with complete `details.artifacts` and `outputTail`. An explicitly nonexistent pio path returns `PIO_MISSING`; a missing `platformio.ini`, an undeclared environment and an invalid timeout return `CONFIG_MISSING` / `ENVIRONMENT_NOT_FOUND` / `INVALID_BUILD_INPUT` respectively. The Bundle mounts `hermod-brokkr`, and `doctor` adds PlatformIO detection (warn only when missing). Tests: Brokkr 15, Bundle 15.

M22-B verification: the same `native` project is opened as a canvas with `firmwarePath` + `firmwareBuild{environment:'native',pioPath}`; `firmware.build` returns `BUILD PASS` (`program` 33,432 B), the debug gate's `executorChecks` show `brokkr`/`firmware` with `passed:true`, and the canvas advances to `Proposed`; the workspace firmware artifact is `ready` with `firmwareBuild.passed=true`. After changing to the undeclared `missing-env`, the build returns `ENVIRONMENT_NOT_FOUND`, the gate is `executor_failed` and creates the Critical hotspot 「FIRMWARE 未通过（ENVIRONMENT_NOT_FOUND），阻断 debug 阶段。」. In the installed-state UI, clicking 「运行固件构建」 in the firmware panel shows BUILD PASS and the artifacts, with no console errors. Tests: Heimdall 170, Canvas 40, other repos unchanged, 323 total.

M21-F verification: installed-state `knowledge.metrics` returns `hermod-recommendation-stats@0.1.0`, reading `$DSH_HOME/kvasir-traces.jsonl`: recommended 1, adopted 1 (S tier 1/1, `sourcing · components`), stale/divergent 0; the canvas revision is 1→1 before and after the call. The canvas top 「知识飞轮」 (knowledge flywheel) panel shows a `100%` adoption rate, S tier `1/1` and target `sourcing · components`; refreshing re-fetches and collapsing hides it, with no console errors. Tests: Heimdall 172, Canvas 41, 326 total.

M22-C verification: `node scripts/acceptance.mjs --project examples/hello-hermod/firmware` outputs 3 PASS items and a 「未提供构建结果」 warning. Re-running `brokkr_firmware_build` on `/tmp/brokkr-native` (native, 0.33 s, `program` 33,432 B) and passing the Brokkr envelope to the acceptance script: the build passed, the artifact exists, the byte counts match, it outputs `sha256`, and `acceptance: PASS`. Unit tests cover missing manifest, out-of-bounds paths, missing source files, build failure, missing artifacts/byte mismatch, `pinCheck` mismatch and mcuRef conflict. Tests: Bundle 20, eight repos 331 total.

M23-E verification: the browser stays at r6 while another session `revise`s to r7; `canvas.watch` returns the change within 111 ms, the page summary updates to r7 and shows 「已同步到 r7」, with no console errors. Tests: Heimdall 191, eight repos 351 total.

M23-D verification: two DSH processes (ports 3080/3081) share the same SQLite database — after B writes r5, A's `get` sees r5; A writing with r4 returns `CANVAS_REVISION_CONFLICT`, and retrying with r5 succeeds to r6; a canvas A creates is visible to B. Tests: Heimdall 190, eight repos 350 total.

M23-C verification: `migrate-store` imports 2 canvases from JSON into SQLite (`verified=true`, source file unchanged), and repeating the migration returns `STORE_TARGET_NOT_EMPTY`; `backup-store` creates a 16,384 B backup of the running shared database (1 canvas, r3) and read-back verification matches. Tests: Heimdall 186, eight repos 346 total.

M23-B verification: the browser stays at shared canvas r2 while another session `revise`s to r3; within 7 seconds the page summary updates to r3 and shows 「检测到其他会话更新，已同步到 r3。」, with no console errors. Tests: Canvas 42, eight repos 338 total.

M23-A verification: the installed-state profile configures `canvasBackend: sqlite` and `canvasDatabasePath: /tmp/dsh-test/hermod-canvases.sqlite`; DSH startup creates the WAL database; RPC opens a canvas and `revise`s it (revision 1→2), and the `canvases` table has 1 row (state `Draft`, stage `sourcing`, snapshot 496 B). After restarting DSH, `list`/`get` restore the same canvas, `note` and 3 history entries, and `canvas.diagnostics`'s `runtime.storePath` points at the SQLite file. Tests: Heimdall 178 (6 new SQLite cases), eight repos 337 total.

M19-D verification: in a real DSH, the same fixture board is configured with `manufacturingPanel` (100×100 mm, 2 mm gap, 5 mm edge rail) and a 50 Ω microstrip rule — the board outline is closed at 20×20 mm, panelization is 4×4=16 panels at 64% utilization, the computed 53.52 Ω impedance is within ±5 Ω, and readiness is READY; `manufacturing.handoff` generates a local handoff manifest of SHA-256 hashes for 7 files (board + 4 Gerbers + drill + position) and writes it back to the contract. After changing the target to 75 Ω, DFM fails (`IMPEDANCE_OUT_OF_TOLERANCE`), readiness is BLOCKED and the handoff manifest returns `CANVAS_MANUFACTURING_NOT_READY`; the canvas DFM section and handoff manifest button display correctly, with no console errors.

M8 install verification: after `npm pack`, the five plugins are installed via `dsh plugin add` into a fresh profile and then started with the Bundle's own `cordis.patch.yml` — ERC/DRC, BOM, netlist and STEP geometry all pass. The Bundle itself is also installed as a tarball into a second profile (local `pnpm.overrides` pointing at the plugin tarballs); `dsh --dump-config` shows the `# == dsh-hermod` layer expanding correctly into five plugin lines, and after startup the same four checks pass. This shows that package contents, Node resolution, the Bundle patch and cross-plugin services all work in the installed state; a formal release still needs real registry dependency resolution.

## Bundle structure

```yaml
# cordis.patch.yml
- insert:
    - id: hermod-heimdall
      name: dsh-hermod-heimdall
      config:
        autoPropose: true
    # pythonPath is left to the plugin defaults: python on Windows, python3 on macOS/Linux;
    # HERMOD_PYTHON overrides it explicitly.
    - id: hermod-thor
      name: dsh-hermod-thor
    - id: hermod-magni
      name: dsh-hermod-magni
    - id: hermod-brokkr
      name: dsh-hermod-brokkr
      config:
        platformIoPath: ""
    - id: hermod-mimir
      name: dsh-hermod-mimir
    - id: hermod-kvasir
      name: dsh-hermod-kvasir
      config:
        maxRecords: 500
    - id: hermod-canvas
      name: dsh-hermod-canvas
```

Declared in `package.json`:

```json
{
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "dependencies": {
    "dsh-hermod-heimdall": "^0.1.0",
    "dsh-hermod-thor": "^0.1.0",
    "dsh-hermod-magni": "^0.1.0",
    "dsh-hermod-brokkr": "^0.1.0",
    "dsh-hermod-mimir": "^0.1.0",
    "dsh-hermod-kvasir": "^0.1.0",
    "dsh-hermod-canvas": "^0.1.0"
  }
}
```

## Cross-plugin contracts

- Heimdall → `hermod/canvas-event`
- Thor / Magni → `hermod/executor-result`
- Heimdall → `ctx.get('hermodKnowledge')` → Mimir recommendation service (curated S/A + manually approved A-tier promotions; P/Rejected excluded)
- Heimdall → `ctx.get('hermodElectrical')` → Thor ERC/DRC evidence; `ctx.get('hermodMechanical')` → Magni geometry evidence
- `ctx.get('hermodFirmware')` → Brokkr PlatformIO probe and firmware build (build evidence refluxes to Kvasir via `hermod/executor-result`)
- Unified executor evidence: `{ passed, evidence, library_version, errors, details }`

Payloads are plain JSON; plugins never import each other's source code.

## Version policy

- DSH platform packages (`@deepseek-ai/*`) use version numbers strictly matched to the target `dsh` version. Note that npm `latest` may lag: `dsh@0.2.2-rc.5` corresponds to `@deepseek-ai/dsh-tools@0.2.2-rc.5`.
- Hermod's own plugins use explicit version ranges (e.g. `^0.1.0`); `latest` is strictly forbidden.
- The Bundle declares its compatible DSH version range via `engines.dsh`.

## Development discipline

- Do not create `package.json` / `node_modules` at the root; all installs, builds and tests run inside the sub-repos.
- Sub-repos communicate only through `package.json` dependencies or Cordis events; never import source across repos.
- The Bundle only combines; it carries no electrical or mechanical logic.

## Packaging and CI

- The Bundle publishes `cordis.patch.yml`, `README.md`, `package.json`, `scripts/{doctor,install-beta,sample,acceptance,validate-bundle}.mjs` and `examples/hello-hermod`; all sub-plugins are referenced by version range in `dependencies`.
- The eight packages (Bundle + seven plugins) are all released under **Apache-2.0**, with a standard `LICENSE` at the repo root and a `license` field in `package.json`; `npm pack` automatically includes `LICENSE` in the tarball.
- `npm test` runs deterministic tests for the Bundle's cold-start scripts (doctor / install-beta / sample / acceptance, 20 cases, including Windows paths, `file:` normalization, `pnpm.cmd`, the Node ≥24.9 gate and firmware-acceptance error paths).
- `npm run validate` is the deterministic release gate: it verifies that `dsh.bundle.patch` exists, the patch mounts every `dsh-hermod-*` dependency, dependency versions are not `latest` / `*` / `workspace:`, `files[]` includes the patch, diagnostics scripts and examples, and the example's required files are all present.
- `npm run pack:check` only performs a dry-run; on `main` push / PR, CI runs `test` → `validate` → `npm pack` on the **ubuntu / macOS / windows** three-platform matrix and uploads platform-named `.tgz` artifacts.
- The seven plugin repos' CI uniformly runs `pnpm install --frozen-lockfile` → `typecheck` → `test` → `build` → `npm pack` on the three-platform matrix; tests that depend on KiCad / CadQuery / PlatformIO are skipped automatically when the toolchain is missing.
- All CI workflows first reject tracked `.DS_Store` / `node_modules/` (implemented in Node, cross-shell), enforcing workspace discipline.
- Organization-level templates live in the `.github` repo's `workflow-templates/` (`dsh-plugin-ci.yml` / `dsh-bundle-ci.yml`).

## Real toolchain smoke test (M19-J preparation)

- `node scripts/toolchain-smoke.mjs [--workspace <dir>] [--out <file>] [--keep]` is a cross-platform script: it probes Node / Python / `kicad-cli` / CadQuery in order, copies `examples/hello-hermod/board` to a temporary directory, then calls Thor's `export_step.py` and `export_bom.py`, next runs a BRep load check with Magni's `step_geometry.py`, and finally runs `doctor --json`. Any failing step exits with code 1, the result can be written as a JSON artifact, and `--keep` preserves the temporary directory.
- Packaging hygiene: Thor/Magni `files[]` now exactly include `scripts/*.py` (the Thor tarball was once found to carry a local `scripts/__pycache__/*.pyc`; directories under a `files` whitelist cannot be filtered by `.npmignore`); the smoke script runs on a temporary copy so that `kicad-cli` does not write `.kicad_prl` into the example directory (already ignored in `.gitignore`).
- Verified on a real macOS machine: KiCad 10.0.8, Python 3.14 + CadQuery 2.8.0, STEP 8894 B, BOM 2 rows, BRep load passes, doctor has no FAIL.
- `.github/workflows/windows-real-toolchain.yml` is a Windows real-machine draft: triggered only by `workflow_dispatch` (it will not run on push), it checks out the seven repos, installs Chocolatey KiCad, Python 3.12 + CadQuery 2.8 and the DSH CLI on `windows-latest`, runs every repo's suite plus the same smoke script, and uploads `windows-smoke.json`. **Not pushed or triggered this round**; M19-J remains incomplete and will run on a real Windows runner once authorized.

## Cold-start installation (local profile)

The Hermod plugins are now published on npm as `dsh-hermod@0.1.0` (plus seven plugin packages). The beta can still be installed from eight local tarballs (Bundle + seven plugins) and an installer:

```sh
# 1. In each of the eight repositories: pnpm install && npm pack --pack-destination ../dist
# 2. Preflight
node scripts/doctor.mjs
# 3. Merge the profile manifest and install (pnpm.overrides pins the local tarballs)
node scripts/install-beta.mjs --tarballs ../dist --profile hermod
# 4. Start
dsh --profile hermod
```

- `doctor` checks Node, the DSH CLI, KiCad, CadQuery, PlatformIO, DSH_HOME write permission, canvas storage and disk; after PATH, KiCad continues probing the macOS app bundle, Linux distro paths and Windows `%ProgramFiles%\KiCad`; CadQuery probes POSIX `.venv/bin/python` and Windows `.venv\Scripts\python.exe`; PlatformIO probes `PLATFORMIO_PATH`, `~/.platformio/penv` and PATH. Missing tools get platform-specific remediation commands; only hard blockers return `FAIL`.
- `HERMOD_PYTHON` can override the default interpreter for Thor/Magni; `KICAD_CLI_PATH` can override `kicad-cli` detection.
- Shared/team deployments can switch the Heimdall configuration to SQLite: `canvasBackend: sqlite`, `canvasDatabasePath: /var/lib/hermod/hermod-canvases.sqlite`; the default remains a local JSON file. See `.github/docs/adr/0001-shared-canvas-sqlite.md` for design, concurrency and migration boundaries.
- Migration/backup: `node node_modules/dsh-hermod-heimdall/scripts/migrate-store.mjs --source <hermod-canvases.json> --db <hermod-canvases.sqlite>` and `node node_modules/dsh-hermod-heimdall/scripts/backup-store.mjs --db <hermod-canvases.sqlite> --out <backup.sqlite>`; both read back for verification and support `--dry-run` / `--force` / `--json`.
- `install-beta --dry-run --json` only outputs the profile plan and writes nothing; a real install first backs up the existing `package.json` as `.bak` and uses `pnpm install --force` to re-read the local tarballs (avoiding pnpm reusing stale cache when repacking the same version).
- `sample` generates the Hello Hermod sample and resolves absolute paths: `node scripts/sample.mjs --to ~/hermod-sample`.
- `acceptance` performs deterministic firmware acceptance: `node scripts/acceptance.mjs --project <dir> [--build-result <brokkr.json>] [--check-result <firmware-check.json>] [--json] [--out <file>]`; it validates the manifest structure/paths/sources, optionally verifies build pass state, artifact existence and byte counts (outputting SHA-256) as well as `pinCheck` missing/mismatched entries and mcuRef consistency, and exits with code 1 on failure.
- The canvas top 「诊断包」 (diagnostics bundle) button exports a local JSON (snapshot, drawing projection, metrics, Kvasir traces) and does not upload anything.
- See `.github/docs/onboarding-local.md` for detailed steps, version anchors and data boundaries.
- **Pre-npm-publish checks (not yet published)**: the 7 package names `dsh-hermod` / `dsh-hermod-{heimdall,thor,magni,mimir,kvasir,canvas}` are all unclaimed on npmjs (HTTP 404); `npm publish --dry-run --access public` passes in all seven repos with the default `latest` tag; the dependency order is `thor → magni → mimir → kvasir → canvas → heimdall → bundle` (the Bundle references the plugins with `^0.1.0`). The newly added `dsh-hermod-brokkr` has not yet had an npm name-availability and pre-publish check (this round intentionally does not handle publishing). Actual publishing requires `npm login` or an `NPM_TOKEN` with publish rights; the local machine is currently not logged in.

### Windows / Linux notes

- **Windows**: run the same commands in PowerShell; `install-beta` automatically invokes `pnpm.cmd` and normalizes `file:` dependency paths to forward slashes; Python subprocesses hide their console window. KiCad installs by default to `C:\Program Files\KiCad\10.0\bin\kicad-cli.exe`, which the scripts and doctor detect automatically; if it is installed elsewhere, set `KICAD_CLI_PATH`.
- **Linux**: KiCad installed via the distro package manager is usually already in `/usr/bin`; Flatpak/Snap users can point `KICAD_CLI_PATH` at the executable.
- CadQuery is recommended in a dedicated venv to avoid polluting the system Python: Windows `.venv\Scripts\python.exe`, macOS/Linux `.venv/bin/python`, then point `HERMOD_PYTHON` at it.
- CI runs typecheck, tests, build and packaging on ubuntu / macOS / windows.

Local development can still mount each sub-repo's `lib/index.js` through a `--patch` overlay; see each plugin's README for the exact commands.
