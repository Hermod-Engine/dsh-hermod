<p align="center"><img src="https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod.jpeg" alt="Hermod logo" width="96" height="96"></p>

# dsh-hermod — the Hermod bundle for DSH

[English](README.md) · [中文](README.zh.md) · [Français](README.fr.md) · [Docs portal](https://hermod-engine.github.io/.github/)

> Pre-release: `dsh-hermod@0.1.0` and its seven plugins are on npm; the latest pre-release build can also be installed from local tarballs.

`dsh-hermod` is the one package you install to get the Hermod design workspace in DeepSeek Harness (DSH). It mounts the seven Hermod plugins — canvas, orchestration, electrical, mechanical, firmware, knowledge and traces — and ships helper scripts for preflight, installation, a sample project and firmware acceptance.

## What you get

- **The Hermod canvas** in the DSH left sidebar: a single engineering-drawing workspace where you describe a product, generate real KiCad/STEP/enclosure/firmware artifacts, run six deterministic checkpoints, and review decisions, risks and evidence.
- **Real toolchain checks**: ERC/DRC, B-rep geometry, tolerance, thermal/FEA, PlatformIO builds and manufacturing exports — each returning structured evidence or a clear missing-tool error.
- **Local cold-start tools**:
  - `scripts/doctor.mjs` — preflight for Node, DSH, KiCad, CadQuery, PlatformIO, `$DSH_HOME`, storage and disk, with platform-specific fix hints.
  - `scripts/install-beta.mjs` — installs a set of local tarballs into a DSH profile, pinning all seven plugins and merging the profile manifest.
  - `scripts/sample.mjs` — materializes `examples/hello-hermod` into a ready-to-run project with absolute paths, a passing KiCad schematic/board, STEP and firmware manifest.
  - `scripts/acceptance.mjs` — checks a firmware manifest, optional PlatformIO build result, firmware pin-check report, generated frame protocol and captured native output frames (`--output`), printing PASS/FAIL JSON.
  - `scripts/validate-bundle.mjs` — deterministic release gate for the bundle's patch mounts, dependency ranges and packaged files.
  - `scripts/backup-profile.mjs` / `scripts/restore-profile.mjs` — create and restore a SHA-256 verified local backup of canvases, traces, metrics, promotions and the Hermod profile manifest before an upgrade.

## Architecture at a glance

[![Hermod bundle assembly](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.en.svg)](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.en.svg)

*How the bundle mounts the seven plugins and routes tools, services and canvas events between them.*

## Install

### From npm

```sh
dsh --profile hermod --from-default-profile web --dump-config
dsh plugin --profile hermod add -w dsh-hermod@0.1.0
dsh --profile hermod
```

### From local tarballs

```sh
mkdir -p dist
for repo in dsh-hermod-heimdall dsh-hermod-thor dsh-hermod-magni \
            dsh-hermod-brokkr dsh-hermod-mimir dsh-hermod-kvasir \
            dsh-hermod-canvas dsh-hermod; do
  (cd "$repo" && pnpm install && npm pack --pack-destination ../dist)
done
node dsh-hermod/scripts/install-beta.mjs --tarballs ./dist --profile hermod
```

Preview without writing with `--dry-run --json`.

## Verify and try it

```sh
node node_modules/dsh-hermod/scripts/doctor.mjs
node node_modules/dsh-hermod/scripts/sample.mjs --to ~/hermod-sample
node node_modules/dsh-hermod/scripts/acceptance.mjs --project ~/hermod-sample/firmware
```

Open `dsh --profile hermod` and pick Hermod in the sidebar. In the product inspector, paste the sample contract or start from a requirement; the design tab generates schematic, PCB, STEP, enclosure and firmware with real checks. See the [local installation guide](https://github.com/Hermod-Engine/.github/blob/main/docs/onboarding-local.md) and [cold-start checklist](https://github.com/Hermod-Engine/.github/blob/main/docs/cold-start-checklist.md) for the full acceptance path.

## Configuration and data

Most settings live on the individual plugins (Python path, KiCad path, PlatformIO path, stage requirements, evidence rules, knowledge storage). The bundle itself only declares the composition and version ranges.

Environment variables understood by the helper scripts and plugins:

| Variable | Purpose |
| --- | --- |
| `DSH_HOME` | Where canvases, traces, metrics, generated designs and promotion files are stored |
| `HERMOD_PYTHON` | Python interpreter for Thor and Magni (CadQuery venv recommended) |
| `KICAD_CLI_PATH` | Explicit `kicad-cli` path when KiCad is outside default locations |
| `PLATFORMIO_PATH` | PlatformIO executable for firmware builds |

All data stays local under `$DSH_HOME`. Supplier quotes, board-house orders and component data are simulated or manual until real adapters are configured; nothing is uploaded.

## Limits

- Requires Node.js ≥ 24.9, DSH `0.2.2-rc.5` and pnpm 9.
- Real checks need the corresponding tools; without KiCad, CadQuery or PlatformIO you still get structured `KICAD_MISSING` / `CADQUERY_MISSING` / `PIO_MISSING` evidence instead of silent passes.
- The starter design generator covers a focused vocabulary (power input, optional regulator, one MCU, I²C sensor/display, decoupling, pull-ups, ground) and reports unsupported features as gaps.

## Development

```sh
cd dsh-hermod
pnpm install
pnpm test
pnpm validate
```

See [Status and limits](https://github.com/Hermod-Engine/.github/blob/main/docs/status.md) and the [documentation portal](https://hermod-engine.github.io/.github/).
