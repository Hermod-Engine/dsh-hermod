<p align="center"><img src="https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod.jpeg" alt="Hermod logo" width="96" height="96"></p>

# dsh-hermod —— Hermod 的 DSH Bundle

[English](README.md) · [中文](README.zh.md) · [Français](README.fr.md) · [文档门户](https://hermod-engine.github.io/.github/)

> 预发布：`dsh-hermod@0.1.0` 及七个插件已发布到 npm；最新预发布构建也可从本地 tarball 安装。

`dsh-hermod` 是你在 DeepSeek Harness（DSH）中获得 Hermod 设计工作区所需安装的唯一包。它挂载七个 Hermod 插件——画布、编排、电子、机械、固件、知识与留痕——并提供预检、安装、示例工程与固件验收脚本。

## 安装后你能得到

- **DSH 左侧栏中的 Hermod 画布**：单一工程图工作区，你可以描述产品、生成真实 KiCad/STEP/外壳/固件产物、运行六个确定性检查点，并查看决策、风险与证据。
- **真实工具链检查**：ERC/DRC、B-rep 几何、公差、热阻/FEA、PlatformIO 构建与制造导出——每项都返回结构化证据或明确的工具缺失错误。
- **本地冷启动工具**：
  - `scripts/doctor.mjs` — 预检 Node、DSH、KiCad、CadQuery、PlatformIO、`$DSH_HOME`、存储与磁盘，并按平台给出修复提示。
  - `scripts/install-beta.mjs` — 把一组本地 tarball 装入 DSH profile，固定七个插件并合并 profile manifest。
  - `scripts/sample.mjs` — 把 `examples/hello-hermod` 物化为可直接运行的项目，含绝对路径、可通过的 KiCad 原理图/板和 STEP 与固件清单。
  - `scripts/acceptance.mjs` — 校验固件清单、可选 PlatformIO 构建结果、引脚检查报告、生成的帧协议以及（`--output`）捕获的 native 输出帧，输出 PASS/FAIL JSON。
  - `scripts/validate-bundle.mjs` — 校验 Bundle 的 patch 挂载、依赖范围与打包文件的确定性发布门禁。
  - `scripts/backup-profile.mjs` / `scripts/restore-profile.mjs` — 升级前创建与恢复带 SHA-256 校验的本地备份（画布、留痕、指标、晋升文件与 Hermod profile manifest）。

## 架构一览

[![Hermod Bundle 装配](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.zh.svg)](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.zh.svg)

*Bundle 如何挂载七个插件，并在它们之间路由工具、服务与画布事件。*

## 安装

### 从 npm 安装

```sh
dsh --profile hermod --from-default-profile web --dump-config
dsh plugin --profile hermod add -w dsh-hermod@0.1.0
dsh --profile hermod
```

### 从本地 tarball 安装

```sh
mkdir -p dist
for repo in dsh-hermod-heimdall dsh-hermod-thor dsh-hermod-magni \
            dsh-hermod-brokkr dsh-hermod-mimir dsh-hermod-kvasir \
            dsh-hermod-canvas dsh-hermod; do
  (cd "$repo" && pnpm install && npm pack --pack-destination ../dist)
done
node dsh-hermod/scripts/install-beta.mjs --tarballs ./dist --profile hermod
```

用 `--dry-run --json` 只预览、不写入。

## 检查并试用

```sh
node node_modules/dsh-hermod/scripts/doctor.mjs
node node_modules/dsh-hermod/scripts/sample.mjs --to ~/hermod-sample
node node_modules/dsh-hermod/scripts/acceptance.mjs --project ~/hermod-sample/firmware
```

打开 `dsh --profile hermod`，在左侧栏选择 Hermod。在产品 Inspector 中粘贴示例契约或从需求开始；「设计生成」标签会生成原理图、PCB、STEP、外壳与固件并运行真实检查。完整验收路径见[本机安装指南](https://github.com/Hermod-Engine/.github/blob/main/docs/onboarding-local.zh.md)与[冷启动清单](https://github.com/Hermod-Engine/.github/blob/main/docs/cold-start-checklist.zh.md)。

## 配置与数据

大多数配置属于各个插件（Python 路径、KiCad 路径、PlatformIO 路径、阶段要求、证据规则、知识存储）。Bundle 本身只声明组合与版本范围。

辅助脚本与插件识别的环境变量：

| 变量 | 用途 |
| --- | --- |
| `DSH_HOME` | 画布、留痕、指标、生成设计与晋升文件的存储位置 |
| `HERMOD_PYTHON` | Thor 与 Magni 使用的 Python 解释器（建议使用 CadQuery venv） |
| `KICAD_CLI_PATH` | KiCad 不在默认位置时显式指定 `kicad-cli` |
| `PLATFORMIO_PATH` | 固件构建使用的 PlatformIO 可执行文件 |

所有数据保存在本机 `$DSH_HOME` 下。在配置真实适配器前，供应商报价、板厂下单与器件数据为模拟或手工数据；不会上传任何内容。

## 边界

- 需要 Node.js ≥ 24.9、DSH `0.2.2-rc.5` 与 pnpm 9。
- 真实检查需要对应工具；没有 KiCad、CadQuery 或 PlatformIO 时会返回结构化的 `KICAD_MISSING` / `CADQUERY_MISSING` / `PIO_MISSING` 证据，而不是静默通过。
- 起步生成器覆盖聚焦能力（电源输入、可选稳压、一个 MCU、I²C 传感器/显示、去耦、上拉、地），不支持的功能会作为缺口报告。

## 开发

```sh
cd dsh-hermod
pnpm install
pnpm test
pnpm validate
```

另见[状态与边界](https://github.com/Hermod-Engine/.github/blob/main/docs/status.zh.md)与[文档门户](https://hermod-engine.github.io/.github/)。
