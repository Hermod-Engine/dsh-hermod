<p align="center"><img src="https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod.jpeg" alt="Hermod logo" width="96" height="96"></p>

# dsh-hermod

[English](README.md) · [中文](README.zh.md) · [Français](README.fr.md) · [Docs portal](https://hermod-engine.github.io/.github/)

> 预发布：Hermod 0.1.0 已发布到 npm（`dsh-hermod@0.1.0` 及七个插件包）；内测仍可通过本地 tarball 安装。

Hermod 产品 Bundle 入口。它不包含业务逻辑，只持有一个 `cordis.patch.yml`，把 Heimdall、Thor、Magni、Brokkr、Mimir、Kvasir 与 Canvas 组合成一个可安装的 DSH Bundle。

## 架构

[![Bundle 装配图](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.zh.svg)](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.zh.svg)

*本地 tarball 合并为 DSH profile，并以七个 Cordis 插件挂载；冷启动检查在启动前验证工具链。*

## 界面（M26）

[![Hermod M26 工作区](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/workspace.png)](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/workspace.png)

*当前精密仪器式工作区：品牌页头、编号六阶段镜头、工程图、导航与 Inspector。*

[选型与候选](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/selection.png) · [图纸预览](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/drawing.png) · [深色模式](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/dark.png) · [390 px 手机布局](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/mobile.png)

## 界面导览（M26）

[![Hermod M26 界面导览](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow.gif)](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow.gif)

*六帧带说明的当前界面导览：工作区与下一动作、选型硬约束与候选、设计规格、图纸预览、⌘K 搜索与深色模式。展示交互，不是一次门禁运行。*

旧的六阶段门禁录屏仍保留为 [M25 录制](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow-m25.gif)。

## 产品定位

基于 DeepSeek Harness 的全链路机械电子产品设计 Copilot，闭环为：

`提案 → 选型 → 电子设计 → 机械设计 → 跨域校验 → 调试回流`

每一阶段都由 Heimdall 的确定性门禁守门；LLM 的自然语言结论不构成通过依据。

## 当前状态

| 里程碑 | 内容 | 状态 |
|---|---|---|
| M1 | Heimdall 插件骨架、`hermod_advance_stage`、CCS 画布状态机 | ✅ 完成 |
| M2 | Thor 电子执行器、JSON → Python 子进程 → 结构化证据 | ✅ 完成 |
| M3 | 选型 → Thor → STEP 探测 → Magni 干涉 → Kvasir 留痕，CCS 决策解答/预览 | ✅ 完成 |
| M4-A | Mimir 只读检索 + S/A 推荐接入 Heimdall | ✅ 完成 |
| M4-B1 | B → P 确定性晋升 + P → A/Rejected 人工审核，P 永不推荐 | ✅ 完成 |
| M5-A | B 级留痕结构化检索（stage/field/code/executor/tool）+ 证据强度分档 | ✅ 完成 |
| M5-B | Heimdall 画布跨会话原子持久化与恢复 | ✅ 完成 |
| M4-B2 | 真实 KiCad/CadQuery 工具链接入：STEP 导出 + BRep 几何/干涉 | ✅ 完成 |
| M6 | Thor ERC/DRC JSON 报告 + Magni 线性静力 FEA / 热阻软约束 | ✅ 完成 |
| M7 | 跨域证据门禁：Heimdall 真实调用 `hermodElectrical` / `hermodMechanical` | ✅ 完成 |
| M8 | Thor BOM / 网表真实导出 + 六仓库打包与 CI | ✅ 完成 |
| M9-P0 | 专属设计画布：主面板、需求表单、模块拖拽、CCS、修订输入框 | ✅ 完成 |
| M9-P1 | 画布接入 Heimdall：认证 RPC、真实决策/热点、拖放持久化、修订工具、推荐载荷与影响预览 | ✅ 完成 |
| M9-P2 | 门禁执行按钮、电子/机械画布与 Thor/Magni 证据卡（`canvas.gate` + `gateReports`） | ✅ 完成 |
| M9-P3 | 证据联动：证据卡 ↔ 模块图/选型槽位高亮，检查名与 `moduleImpactRules` 对齐 | ✅ 完成 |
| M9-P4 | 真实几何渲染：`canvas.mesh` + Magni `magni_export_mesh`，WebGL/软件光栅 STEP 视图 | ✅ 完成 |
| M9-P5 | 装配体网格与证据定位：多部件着色、`interferenceRegions` 红框、DRC 位置红点 | ✅ 完成 |
| M9-P6 | 证据到几何的定位联动：证据卡「定位几何」聚焦干涉区/DRC 点并黄色高亮、几何标注列表（干涉体积、DRC 错误码）、清除定位 | ✅ 完成 |
| M9-P7 | 证据↔几何双向定位：场景内点选干涉框/DRC 标记反查证据卡、标注来源横幅、3D 装配 / PCB 顶视多视图切换 | ✅ 完成 |
| M10-A | 原理图视图：Thor `thor_export_schematic`（SVG + kicadsexpr 网表解析）、Heimdall `canvas.schematic`、画布网表高亮与缩放 | ✅ 完成 |
| M10-B | 客户端测试：官方 `@deepseek-ai/dsh-client-test-runtime` + jsdom 挂载真实画布组件与假 RPC | ✅ 完成 |
| M10-C | 澄清留痕回归：Kvasir `decision-resolved`/热点/门禁确定性三元组，Mimir 按 `refs.field` 生成 `CANVAS_DECISION_RESOLVED` 目标 | ✅ 完成 |
| M11-A | 导线级网络高亮：Thor 解析 `.kicad_sch` 连通性返回 `wires`/`pins`，画布按坐标高亮 SVG 导线 | ✅ 完成 |
| M11-B | 违规定位：ERC/DRC 违规提取 `refs`/`nets`，证据卡「定位原理图」自动放大并高亮元件/网络；修复 ERC 从 `sheets[].violations` 读取 | ✅ 完成 |
| M12-A | DRC 焊盘映射：Thor 解析 `.kicad_pcb` 封装/焊盘 UUID，把违规 item 映射为 `ref`/`pin`/`net`（位置+网络回退），返回 `pcbMapping` | ✅ 完成 |
| M12-B | 引脚级定位：画布用 ERC item UUID 与 DRC `ref+pin` 对齐 `pins[]`，在原理图上标记具体引脚 | ✅ 完成 |
| M13-P0 | 设计树骨架：`CanvasSnapshot.tree`（树形功能卡 + 依赖边）、确定性 17 卡模板与结构校验，画布只读树视图 | ✅ 完成 |
| M13-P1 | 设计树编辑：拖拽改父级、端口连线/断开、卡片接受/拒绝与就绪度阻塞原因 | ✅ 完成 |
| M14-A | 选型类型注册表与候选池：多级类型、卡片主选型/替代料契约、Mimir LCSC 优先候选 + 契约 BOM 合并 | ✅ 完成 |
| M14-B | 画布选型交互：类型切换、候选搜索、主选型绑定与替代料管理 | ✅ 完成 |
| M14-C | BOM 聚合与采购完整性门禁：数量/报价/风险汇总，缺选型与库存/MOQ/交期检查 | ✅ 完成 |
| M15-A | 实机调试与静默回流：症状定位到功能卡、证据驱动的建议确认、`debug-confirmed` B 级留痕与 `CANVAS_DEBUG_CONFIRMED` 检索目标 | ✅ 完成 |
| M15-B | 升级提案窗口：通过调试后生成确定性升级提案，选中项转为 `upgrade.<cardId>` CCS 决策节点并进入下一轮提案 | ✅ 完成 |
| M16-A | 工程图工作区：Heimdall 只读 `canvas.workspace` 四层投影（产品→域→卡→产物），画布单一层级图、阶段镜头、工程大纲与 Inspector | ✅ 完成 |
| M16-B | 图纸生成工作流：Thor `thor_export_pcb` + Magni `magni_export_drawing`，Heimdall `drawings.generate/preview` 写入 `contract.drawings`，画布图纸标签与串行任务队列 | ✅ 完成 |
| M16-C | 统一工程图工作区：删除经典面板与视图切换，需求/契约/门禁/修订迁入图内 Inspector，卡片拖拽改父级与端口连线 | ✅ 完成 |
| M16-D | 驾驶舱交互：`canvas.list` 标题、画布切换/新建、`⌘K` 搜索、历史时间线、缩略图、窄屏布局、冲突重载与嵌套卡布局修复 | ✅ 完成 |
| M17-A | 升级决策执行：`upgrade.<cardId>` 节点携带 `upgrade` 元数据，apply 写入卡片 `upgrades/acceptance`，defer 写入 `deferredUpgrades` 并生成 Warning 热点 | ✅ 完成 |
| M17-B | 选型硬约束：候选资格（必需属性/端口 + `selectionConstraints`）过滤、主选型锁定、替代料同规则校验、BOM 约束违规 warning | ✅ 完成 |
| M17-C | 固件产物：工作区 `firmware` 节点、`firmware.check` 清单检查（manifest/entry/sources/路径安全）与失败 Critical 下一动作 | ✅ 完成 |
| M17-D | 冷启动工程项：`doctor` 预检、`install-beta` profile 安装器、Hello Hermod 示例工程、诊断包、本地指标、画布 `.bak` 备份、20 类选型候选池与 11 条种子 S/A 知识 | ✅ 完成 |
| M17-E | 组织门户：`.github/profile` 组织主页、静态门户、本机安装指南、冷启动检查清单、状态页与内测反馈模板 | ✅ 完成 |
| M18-A | 采购闭环：`bom.export` 确定性 CSV（含替代料与约束原因）、BOM 替代列、`selection.alternate.promote` 晋升（重新校验硬约束，原主选型回退为替代料） | ✅ 完成 |
| M19-A | 跨域一致性门禁：设计树连接的方向/类型/电压/协议检查、契约功率预算容量检查、`hermod_check_cross_domain` 只读工具，冲突生成 CCS 决策节点与 Critical 热点 | ✅ 完成 |
| M19-A2 | 固件引脚一致性：`hermod.firmware.json` 可选 `mcuRef`/`pins[]`，`firmware.check` 通过 Thor 原理图引脚比对网络，返回 `pinCheck` 与结构化错误 | ✅ 完成 |
| M19-B1 | 模拟供应商报价：Mimir `quoteComponent` 确定性模拟器（正常/缺货/涨价/长交期/无报价）、Heimdall `quotes.refresh` 写回选型报价并重算 BOM 风险、画布场景下拉与连续刷新 | ✅ 完成 |
| M19-C | 制造包：Thor `thor_export_manufacturing`（Gerber/Excellon 钻孔/CSV 坐标）、Heimdall `manufacturing.generate`/`check` 与文件级就绪检查、画布「制造包」产物与 Inspector | ✅ 完成 |
| M19-D | DFM 与交付清单：Thor `thor_check_dfm`（Edge.Cuts 闭合、拼板/工艺边、微带阻抗）、Heimdall `manufacturing.handoff`（SHA-256、local-only）、画布 DFM 区块与交付清单按钮 | ✅ 完成 |
| M19-E | 模拟板厂：`BoardHouseAdapter` 可替换接口与确定性 `SimulatedBoardHouse`、Heimdall `manufacturing.quote`/`manufacturing.order`（模拟报价与回执、包指纹、不联网）、画布模拟板厂区块 | ✅ 完成 |
| M19-F | 全平台适配：Thor 共享 `scripts/toolchain.py`（macOS/Linux/Windows KiCad 定位）、Thor/Magni 平台默认 Python 与 `HERMOD_PYTHON`、doctor 跨平台探测与修复提示、安装器 `pnpm.cmd`、CI 三平台矩阵 | ✅ 完成 |
| M19-H | Linux 实机回归：Ubuntu 24.04 arm64 + Node 22 单测 / Node 24 安装态 + 真实 KiCad 10.0.8 / CadQuery 2.8，七仓库 271 测试与构建全绿；Windows 实机暂缓（单元测试与 CI 矩阵覆盖） | ✅ Linux / ⏳ Windows |
| M19-I | Linux 安装态回归：发现并修正 DSH 的 Node ≥24.9 要求（doctor/engines/CI/文档），七 tarball 装入全新 profile，真实 ERC/DRC、CadQuery geometry、制造包、交付清单、模拟报价下单与工程图 RPC 全部通过；272 测试 | ✅ 完成 |
| M20-A | 升级后选型复核：升级 apply 自动生成 `selection-review.<cardId>` 决策（keep / switch:<mpn> / defer），切换复用硬约束复检，结果写入卡片 `selectionReviews[]`，暂缓生成 Warning 热点；模型工具与画布共用服务路径 | ✅ 完成 |
| M20-B | 复核批量、撤销与历史：`selection.reviews` / `selection.review.batch` / `selection.review.undo`；Dock 批量保留/暂缓，选型面板历史与撤销切换，workspace 节点携带只读 `selectionReviews` | ✅ 完成 |
| M20-C | 批量撤销与跨画布对比：`selection.review.undo.batch` 原子校验后撤销多卡切换，`selection.reviews.compare` 按卡片对齐主选型/最近复核；Dock 撤销全部，顶部复核对比面板（只读） | ✅ 完成 |
| M20-D | 跨画布回放：`selection.reviews.replay.plan` 逐卡给出可回放/跳过原因，`selection.reviews.replay.apply` 在目标画布 CAS 下复制主选型与替代料并写入 `sync` 留痕；对比面板支持单卡回放与回放全部 | ✅ 完成 |
| M21 | 工程深化：Thor `thor_dc_analysis`（电源轨集总直流）、Magni `magni_tolerance_check`（最坏情况/RSS 公差）；Heimdall `requiredWhenPresent` 证据规则在契约提供时硬阻断并生成 Critical 热点，DC 证据挂到供电域 | ✅ M21-C/D 完成 |
| M21-E | 知识飞轮度量：Kvasir 决策留痕记录 `recommendedOptionId`/`recommendationTier`；Mimir `mimir_recommendation_stats` 计算采纳率/偏离率、按目标与分档统计、时效与分歧目标；Heimdall 诊断包内联度量 | ✅ 完成 |
| M22 | 固件执行器：新增 `dsh-hermod-brokkr`，`brokkr_platformio_probe` / `brokkr_firmware_build` 通过 Python 子进程调用 PlatformIO Core，返回构建产物与结构化错误；Bundle 挂载 `hermod-brokkr`，doctor 增加 PlatformIO 探测 | ✅ M22-A 完成 |
| M22-B | 固件门禁集成：`debug` 阶段新增 `brokkr`/`firmware` 证据（`firmwarePath` + 可选 `firmwareBuild`，manifest/引脚检查通过后构建）；Heimdall `firmware.build` 一次 CAS 写入检查与构建结果，工作区固件产物派生 `ready`/`failed`；画布固件面板支持构建环境、clean 与 BUILD PASS/FAIL 展示 | ✅ 完成 |
| M21-F | 知识飞轮可视化：Heimdall 新增只读 `knowledge.metrics`（Mimir 采纳统计，缺失返回 `CANVAS_KNOWLEDGE_UNAVAILABLE`）；画布顶部「知识飞轮」面板展示采纳率、分档/目标统计、过期/分歧与最近偏离 | ✅ 完成 |
| M22-C | 固件验收脚本：Bundle `scripts/acceptance.mjs` 校验 `hermod.firmware.json` 结构/路径/源文件，可选读取 Brokkr 构建结果（通过状态、产物存在、字节数与 SHA-256）与 Heimdall `firmware.check` 报告（`pinCheck` 无缺失/不一致、mcuRef 一致），输出确定性 JSON 与退出码 | ✅ 完成 |
| M23-A | 共享存储骨架：Heimdall 新增可插拔 `CanvasPersistence` 与 `SqliteCanvasPersistence`（Node 内置 `node:sqlite`，WAL + `BEGIN IMMEDIATE`）；配置 `canvasBackend: file|sqlite` 与 `canvasDatabasePath`；ADR 0001 记录并发、安全、迁移与多进程边界 | ✅ 完成 |
| M23-B | 单身份共享与多客户端同步：DSH 当前仅 owner principal，所有已认证客户端共享同一 SQLite 画布；画布每 5 秒轮询 `canvas.list`，revision 变化自动重载并提示「已同步到 rN」 | ✅ 完成 |
| M23-C | 存储迁移与备份：Heimdall `migrate-store.mjs`（JSON → SQLite，逐画布校验）与 `backup-store.mjs`（`VACUUM INTO` + 读回校验）；SQLite 保存改为 upsert-only；ADR 补充多进程写协调评估 | ✅ 完成 |
| M23-D | 按行 CAS 与多进程写协调：SQLite 保存按 revision CAS、冲突整批回滚并返回 `CANVAS_REVISION_CONFLICT`；每个 RPC 前同步其他进程的更高 revision；两个 DSH 进程共享同一库实测通过 | ✅ 完成 |
| M23-E | 实时变更推送：Heimdall 只读长轮询 `canvas.watch`（本地事件唤醒 + 外部 revision 1 s 检测），画布用它替换 5 秒轮询；实测同步延迟 111 ms | ✅ 完成 |
| M24-A | MkDocs 门户：手写门户 HTML 替换为 MkDocs Material（`mkdocs.yml`、`mkdocs-static-i18n` 后缀页面、`hooks/i18n_links.py`）；Pages 工作流移至 `.github/workflows/pages.yml` 并构建/发布站点 | ✅ 完成 |
| M24-B | 冷启动示例修复：示例原理图补上缺失导线，KiCad 10.0.8 下 ERC 通过；`contract.template.json` 改用执行器要求的 `{min,max}` 盒体，几何检查通过 | ✅ 完成 |
| M24-C | 六阶段演示：全新 `hermod` profile 端到端跑通（提案 → 选型 → 电子设计 → 机械设计 → 跨域校验 → 调试回流），真实 KiCad/CadQuery，最终 `Proposed`、0 决策、0 失败检查；14 帧带说明 GIF 保留为 `hermod-flow-m25.gif` | ✅ 完成 |
| M24-D | 持久化回归修复：`parseSnapshot` 接受 `brokkr` 门禁证据（共享 `EXECUTORS` 词汇），含调试证据的画布重启后可恢复；新增 2 个回归测试 | ✅ 完成 |
| M25-A | 需求到设计规格：Heimdall `buildDesignSpec` 编译功能块、选型类型、电源轨、接口、机械包络、固件目标、产物计划与显式缺口；`hermod_generate_design_spec` + 认证 `design.spec` RPC；只读、不伪造产物 | ✅ 完成 |
| M25-B | 原理图物化：Thor `thor_generate_schematic` 生成确定性内嵌符号 KiCad 原理图并用真实 ERC 校验；Heimdall `hermod_generate_design` + `design.generate` 写回 `schematicPath` 并回到 `Draft`；产品 Inspector 新增设计生成标签 | ✅ 完成 |
| M25-C | PCB 物化：Thor `thor_generate_board` 生成确定性双层 KiCad PCB（脚手架布局与简化布线）并用真实 DRC 校验；Heimdall `hermod_generate_board` + `artifact: "board"` 的 `design.generate` 写回 `boardPath` 并回到 `Draft`；Inspector 新增 PCB 生成，workspace 派生 PCB 就绪度 | ✅ 完成 |
| M25-D | STEP 物化：Heimdall `hermod_generate_step` + `artifact: "step"` 的 `design.generate` 经 Thor `kicad-cli pcb export step` 导出生成的板，写回绝对 `stepPath` 与 `contract.design.step` 并回到 `Draft`；Inspector 新增 STEP 生成，现有机械门禁经 `magni_geometry_check` 消费该模型 | ✅ 完成 |
| M25-H | 端到端回归与发布准备：安装态单画布完成需求 → 原理图 → PCB → STEP → 外壳 → 固件，并以真实 ERC/DRC、BRep 容纳与 PlatformIO 构建通过六阶段门禁；八仓库 typecheck 与 411 个测试全绿，`validate-bundle` 与 `doctor` 通过，八个包 `npm pack --dry-run` 干净 | ✅ 完成 |
| M25-G | 生成固件：`hermod_generate_firmware` + `artifact: "firmware"` 的 `design.generate` 经 Brokkr 生成确定性 PlatformIO 工程、运行清单检查，写入 `firmwarePath`/`firmwareCheck`/`firmwareBuild`/`design.firmware` 并回到 `Draft`；现有 Brokkr 构建动作随后产出真实固件，native 规格可离线编译 | ✅ 完成 |
| M25-F | 生成外壳：`hermod_generate_enclosure` + `artifact: "enclosure"` 的 `design.generate` 在需求包络内围绕板 STEP 构建 CadQuery 开放顶外壳，写入 `contract.enclosure`（腔体/外形/壁厚/支撑）与 `contract.design.enclosure` 并回到 `Draft`；workspace 新增 `enclosure` 产物，机械门禁消费生成的腔体 | ✅ 完成 |
| M25-E | 包络感知 PCB 布局：`thor_generate_board` 读取设计规格机械包络，选择确定性网格、居中板卡并保留 4 mm 外壳间隙；`design.board` 记录 placement/columns/rows/`fitsEnvelope`/`envelope`；包络过小返回 `CANVAS_BOARD_ENVELOPE_TOO_SMALL` 且不改变 revision | ✅ 完成 |

M25-B 验证：安装态 DSH profile 为环境监测需求生成 20,490 B KiCad 原理图（9 个规格功能块、0 个必填缺口）。真实 `kicad-cli sch erc` 报 0 error / 8 library warning；`canvas.design.generate` 写回 `schematicPath`，画布 revision 1→2 且保持 `Draft`；`canvas.schematic` 加载 7 元件 / 5 网络 / 23 条导线；DSH 重启后画布恢复。

M25-C 验证：同一安装态 profile 生成 13,456 B 双层 PCB，7 元件 / 5 网络 / 27 条走线 / 22 个过孔。真实 `kicad-cli pcb drc` 报 0 error / 0 未连接 / 7 条封装库 warning；带 `artifact: "board"` 的 `design.generate` 写回 `boardPath`，revision 2→3 且保持 `Draft`；生成设计树后 workspace 中原理图与 PCB 均为 `ready`，不再重复提示生成动作。

M25-D 验证：带 `artifact: "step"` 的 `design.generate` 从生成的板导出 42,634 B STEP，写回绝对 `stepPath`，revision 4 且保持 `Draft`；Magni `magni_geometry_check` 以 CadQuery 2.8.0 加载 230.54 × 72.16 × 1.52 mm BRep，在容纳它的测试外壳中通过容纳检查。按需求 120 × 80 × 30 mm 包络检查时，脚手架板报告 `OUT_OF_ENCLOSURE`，这推动了 M25-E。

M25-E 验证：同一 120 × 80 × 30 mm 需求现在生成 4 × 2 网格、板框 70.32 × 58.16 mm，DRC 0 error / 0 未连接；STEP 包围盒 70.32 × 58.16 × 1.52 mm，机械门禁按需求包络以 CadQuery 2.8.0 通过容纳检查，画布推进到 `Proposed`。

M25-F 验证：安装态画布围绕板 STEP 生成 45,592 B 开放顶外壳（2 mm 壁、4 支撑、腔体 78.32 × 66.16 × 8.52 mm），CadQuery 2.8.0 容纳检查通过，revision 2 `Draft`；30 × 20 × 10 mm 包络返回 `CANVAS_ENCLOSURE_ENVELOPE_TOO_SMALL` 与所需 82.32 × 70.16 × 10.52 mm。

M25-G 验证：native 需求生成 579 B PlatformIO 工程（4 个文件），清单检查通过，真实 Brokkr 构建 474 ms 产出 `.pio/build/native/program` 33,432 B，workspace 固件产物 `ready`，画布 revision 2 `Draft`。

M25-H 验证：安装态全新画布生成原理图、4 × 2 PCB、42,325 B STEP、45,592 B 外壳与 native 固件工程，随后通过全部六阶段门禁（含真实 ERC/DRC、BRep 容纳与 PlatformIO 构建），revision 18 `Proposed`、6 份门禁报告、0 决策、0 热点。八仓库 typecheck 通过、411 个测试全绿，`validate-bundle` 无错误，`doctor` 为 `READY`，八个 `npm pack --dry-run` 干净；未发布、未提交。测试：Heimdall 237、Thor 42、Magni 18、Canvas 43、Brokkr 17，八仓库合计 411。

M3/M4-A 已在真实 DSH 进程中验证：Heimdall 阻断 → Mimir 推荐 `manual_supply`（tier A）→ 决策解答写回契约 → 门禁通过 → Magni 报 `OUT_OF_ENCLOSURE` → Thor 报 `KICAD_MISSING` → Kvasir 落盘 6 条 B 级留痕 → Mimir 检索到 `KICAD_MISSING` 并标记 `promotionRequired`。

M4-B1 同样在真实 DSH 中验证：3 条跨天 `KICAD_MISSING` B 级留痕 → 晋升候选 → P（推荐仍不可用）→ 人工批准 A → Mimir 推荐与 Heimdall 决策节点同时出现该 A 级推荐，晋升文件按 `mimir-promotions@1` 落盘。

M5-A 验证：同一批留痕按 `code` / `stage` / `field` / `tool` 精确命中，冲突过滤与错误 executor 返回 0；命中的 B 记录附带与晋升一致的 `target`，候选证据强度为 `medium` 并在 `basis` 中写明规则。

M4-B2 验证：KiCad 10.0.8 + CadQuery 2.8.0 环境下，Thor 把最小 `.kicad_pcb` 导出为 STEP（板体 612 mm³），Magni 的 `magni_geometry_check` 对 STEP 做 BRep 检查——正常装配通过、重叠报 `COMPONENT_OVERLAP`（300 mm³）、越界报 `OUT_OF_ENCLOSURE`；失败经 `hermod/executor-result` 写入 Kvasir B 级留痕。

M5-B 验证：DSH 进程 A 创建并推进画布到 `Proposed` 后退出；进程 B 仅凭 `canvasPath` 启动即恢复同一画布（revision 4、契约、`manual_supply` 解答、5 条历史完整）。

M6 验证：ERC 0 违规通过；DRC 正常板 0 error / 1 warning 通过；短路夹具报 2 个 `DRC_ERROR`；FEA 悬臂梁 1.855 mm / 60 MPa / SF 4.6 通过，100 N 超限报 `STRESS_LIMIT_EXCEEDED`；热阻 28.7 °C 通过，27 °C 上限报 `THERMAL_LIMIT_EXCEEDED`；3 条失败结果写入 Kvasir B 级留痕。

M7 验证：`electrical` 阶段由 Heimdall 真实调用 ERC+DRC 后通过并进入 `Proposed`；`mechanical` 阶段真实调用 STEP 几何检查通过；短路板使 `electrical` 阻断为 `executor_failed`，画布保持 `Draft`，并在 `boardPath` 生成 `Critical` 热点；`cross_domain` 的 FEA 失败只生成 `Warning` 热点、`thermal` 通过，阶段仍可推进；门禁触发的 DRC/FEA 失败同样写入 Kvasir。

M8 验证：真实 DSH 进程中 `thor_export_bom` 导出并解析 `bom.csv`（1 行，`R1` / `10k` / `Qty=1`），`thor_export_netlist` 以 `kicadxml` 格式导出 74 行 / 2343 字节网表；两次成功结果均不产生 Kvasir 留痕（默认只回流失败），符合预期。

M19-A 验证：真实 DSH 中生成 17 卡模板，将 `电源分配` 绑定 TPS22918（5.5 V / 2 A）、`主控单元` 绑定 ESP32-S3（3.0–3.6 V），运行 `cross_domain` 门禁——检查 7 条显式连接、17/18 项通过，`5v-out → power-in` 报 `INTERFACE_VOLTAGE_MISMATCH`，画布保持 `Draft`，生成 1 个 `interfaces.<edgeId>` 决策节点（4 个选项）与 1 个 `Critical` 热点，无控制台错误。

M19-A2 验证：真实 DSH 中对 `hermod-connected.kicad_sch` 运行 `firmware.check`——`mcuRef=R1`、`pins=[{pin:1,net:Net-(R1-Pad1)}]` 时通过，`pinCheck` 1/1 匹配、1 个原理图引脚未声明；切换到期望 `WRONG_NET` 的 manifest 后返回 `FIRMWARE_PIN_NET_MISMATCH`，`pinCheck` 0/1 匹配、1 网络不一致，均无控制台错误。

M19-B1 验证：真实 DSH 中画布绑定 ESP32-S3（数量 1000）后连续刷新模拟报价——`shortage` 库存 500 / 交期 45 天 / ¥22.12，BOM 报库存不足与交期过长；`normal` 库存 2484 / 交期 6 天 / ¥18.43，风险清空；`price-spike` 单价 ¥55.29（3×）；`no-offer` 返回空报价并报 `NO_OFFER`；非法场景返回 `CANVAS_QUOTES_UNAVAILABLE`。画布 BOM 明细连续切换场景均成功，revision 递增且无冲突提示，无控制台错误。实时立创 API 适配器待凭证配置后接入，接口保持不变。

M19-C 验证：真实 DSH 中对夹具板运行 `manufacturing.generate`——KiCad 10.0.8 导出 4 个 Gerber（含 Edge.Cuts）、1 个 Excellon 钻孔与 1 行 CSV 坐标，共 3353 字节，就绪检查通过并写回 `contract.manufacturing`；`manufacturing.check` 复查通过；删除一个 Gerber 后复查返回 `MANUFACTURING_FILE_MISSING` 并保留 BOM warning；画布「制造包」Inspector 显示 READY、文件清单与体积，删除后显示 BLOCKED，无控制台错误。

M19-E 验证：在同一就绪制造包上，`manufacturing.quote` 以 100 片、`express` 场景返回单价 ¥225.15、合计 ¥22569、交期 2 天、拼板 16 片，并写入 `contract.manufacturingQuote`；`manufacturing.order` 返回 `SIM-700A6966`、包指纹 `62509511…` 并写入回执，订单状态为 `simulated`；`economy` 场景单价 ¥101.4、交期 11 天。空画布报价与未报价下单均返回 `CANVAS_MANUFACTURING_NOT_READY`，全程无网络上传。画布经济场景报价 5 片 ¥661.6/11 天并下单 `SIM-4485C0D7`，无控制台错误。

M20-A 验证：真实 DSH 中「主控单元」绑定 ESP32-S3、添加 RP2040 替代料并解锁，调试通过后 apply「提升供电余量」自动生成 `selection-review.<cardId>`（keep / switch:RP2040 / defer）。切换后 revision 13、主选型 RP2040、ESP32 回到替代料、`selectionReviews` 记录 `choice=switch`；workspace 的「完成选型复核」作为最高优先级决策动作。另一画布在 UI 点击「暂缓选型复核」后 `selectionReviews` 写入 `choice=defer`，`selection-review.<cardId>` Warning 热点 +1，无控制台错误。

M20-B 验证：两卡各有待处理复核时，Dock 显示「2 项待处理」，点击「全部暂缓」后 `selection.review.batch` 返回 2 条 resolved、`pendingCount=0`、两卡各写入 `choice=defer` 并生成 2 个 Warning 热点。另一画布切换 ESP32→RP2040 后，`selection.reviews` 返回可撤销切换；UI 点击「撤销切换」后主选型恢复 ESP32-S3、RP2040 回到替代料，历史追加 `choice=undo` 与 `undoesDecisionId`，可撤销状态清空，无控制台错误。测试：Heimdall 158、Canvas 37，合计 287。

M20-C 验证：两卡分别切到 RP2040 后，`selection.review.undo.batch` 返回 `undone=2`、`skipped=[]`，两卡主选型恢复 ESP32-S3，历史追加 undo 且可撤销状态清空；UI Dock 显示「可撤销切换 2 项」，点击「撤销全部切换」后提示「已撤销 2 项」。与另一画布对比返回 2 处差异（主控单元 `selection`、通信接口 `missing`），UI 面板展示各画布 MPN 与最近复核，无控制台错误。测试：Heimdall 160、Canvas 39，合计 291。

M20-D 验证：源画布主控单元 ESP32-S3 + RP2040 替代料，目标画布主控单元 RP2040。`selection.reviews.replay.plan` 返回 1 张可回放（`previousMpn=RP2040`、`sourceMpn=ESP32-S3-WROOM-1-N8R8`）；`replay.apply` 使目标 revision 4→5，主选型与数量复制、替代料 RP2040、卡片 `selectionReviews` 写入 `choice:'sync'`（`decisionId=sync:<source>:<card>`），workspace 节点携带该记录。再次预览返回「已与源画布一致」，再次应用不写 revision；目标锁定返回「目标主选型已锁定，需先解锁」，`package=QFN-56` 约束下源选型返回「缺少属性值」。UI 中预览显示「1 张可回放」，回放全部后提示「已从对比画布回放 1 张卡片的选型」，对比刷新为「复核历史不同」，无控制台错误。测试：Heimdall 163、Canvas 40，合计 295。

M21-E 验证：`decision-resolved` 留痕同时写入 `recommendedOptionId` 与 `recommendationTier`（测试夹具 `manual_supply` / tier A）。`mimir_recommendation_stats` 对 4 条决策留痕计算：采纳 3、偏离 1（`adoptionRate=0.75`），S 档 2/2、A 档 1/2；`powerBudget` 目标因出现两种选择标记 `divergent`，两个 30 天以上未复现目标标记 `stale`（注入 `now` 保证确定性）。Heimdall 诊断包在 Mimir 可用时内联同一度量，Mimir 缺失时返回 `recommendationStats: null` 且不影响诊断导出。测试：Kvasir 12、Mimir 22、Heimdall 165。

M22-A 验证：Brokkr 仓库 `.venv` 安装 PlatformIO Core 6.2.0（Python 3.14.7）。`brokkr_platformio_probe` 返回 pio 路径与版本；对最小 `native` 工程执行 `brokkr_firmware_build`，`pio run -e native` 13.0 s 通过，识别 `.pio/build/native/program`（33,432 B），`details.artifacts` 与 `outputTail` 完整。显式不存在的 pio 路径返回 `PIO_MISSING`；缺失 `platformio.ini`、未声明环境、非法超时分别返回 `CONFIG_MISSING` / `ENVIRONMENT_NOT_FOUND` / `INVALID_BUILD_INPUT`。Bundle 已挂载 `hermod-brokkr`，`doctor` 新增 PlatformIO 探测（缺失仅 warn）。测试：Brokkr 15、Bundle 15。

M22-B 验证：同一 `native` 工程以 `firmwarePath` + `firmwareBuild{environment:'native',pioPath}` 打开画布，`firmware.build` 返回 `BUILD PASS`（`program` 33,432 B），debug 门禁 `executorChecks` 出现 `brokkr`/`firmware` 且 `passed:true`，画布推进到 `Proposed`；workspace 固件产物 `ready`、`firmwareBuild.passed=true`。改为未声明的 `missing-env` 后构建返回 `ENVIRONMENT_NOT_FOUND`，门禁 `executor_failed` 并生成 Critical 热点「FIRMWARE 未通过（ENVIRONMENT_NOT_FOUND），阻断 debug 阶段。」。安装态 UI 在固件面板点击「运行固件构建」显示 BUILD PASS 与产物，无控制台错误。测试：Heimdall 170、Canvas 40，其余仓库不变，合计 323。

M21-F 验证：安装态 `knowledge.metrics` 返回 `hermod-recommendation-stats@0.1.0`，读取 `$DSH_HOME/kvasir-traces.jsonl`：推荐 1、采纳 1（S 档 1/1，`sourcing · components`），过期/分歧 0；调用前后画布 revision 1→1。画布顶部「知识飞轮」面板显示 `100%` 采纳率、S 档 `1/1`、目标 `sourcing · components`，刷新重新拉取、收起隐藏，无控制台错误。测试：Heimdall 172、Canvas 41，合计 326。

M22-C 验证：`node scripts/acceptance.mjs --project examples/hello-hermod/firmware` 输出 3 项 PASS 与「未提供构建结果」warning。对 `/tmp/brokkr-native` 重新执行 `brokkr_firmware_build`（native，0.33 s，`program` 33,432 B），把 Brokkr envelope 交给验收脚本：构建通过、产物存在、字节一致，并输出 `sha256`，`acceptance: PASS`。单元测试覆盖缺失 manifest、越界路径、缺失源文件、构建失败、产物缺失/字节不符、`pinCheck` 不一致与 mcuRef 冲突。测试：Bundle 20，八仓库合计 331。

M23-E 验证：浏览器停留在 r6，另一会话 `revise` 到 r7；`canvas.watch` 在 111 ms 内返回变更，页面摘要更新为 r7 并提示「已同步到 r7」，无控制台错误。测试：Heimdall 191，八仓库合计 351。

M23-D 验证：两个 DSH 进程（端口 3080/3081）共享同一 SQLite——B 写入 r5 后 A `get` 同步看到 r5；A 以 r4 写入返回 `CANVAS_REVISION_CONFLICT`，以 r5 重试成功到 r6；A 新建画布对 B 可见。测试：Heimdall 190，八仓库合计 350。

M23-C 验证：`migrate-store` 将 2 个画布的 JSON 导入 SQLite（`verified=true`，源文件未变），重复迁移返回 `STORE_TARGET_NOT_EMPTY`；`backup-store` 对运行中的共享库生成 16,384 B 备份（1 画布、r3）并读回校验一致。测试：Heimdall 186，八仓库合计 346。

M23-B 验证：浏览器停留在共享画布 r2，另一会话 `revise` 到 r3；7 秒内页面摘要更新为 r3、出现「检测到其他会话更新，已同步到 r3。」，无控制台错误。测试：Canvas 42，八仓库合计 338。

M23-A 验证：安装态 profile 配置 `canvasBackend: sqlite`、`canvasDatabasePath: /tmp/dsh-test/hermod-canvases.sqlite`，DSH 启动创建 WAL 数据库；RPC 打开画布并 `revise`（revision 1→2），`canvases` 表存在 1 行（state `Draft`、stage `sourcing`、snapshot 496 B）。重启 DSH 后 `list`/`get` 恢复同一画布、`note` 与 3 条历史，`canvas.diagnostics` 的 `runtime.storePath` 指向 SQLite 文件。测试：Heimdall 178（新增 6 个 SQLite 用例），八仓库合计 337。

M19-D 验证：真实 DSH 中同一夹具板配置 `manufacturingPanel`（100×100 mm，2 mm 间距，5 mm 工艺边）与 50 Ω 微带规则——板框 20×20 mm 闭合，拼板 4×4=16 片、利用率 64%，计算阻抗 53.52 Ω 在 ±5 Ω 内，就绪 READY；`manufacturing.handoff` 生成 7 个文件（板 + 4 Gerber + 钻孔 + 坐标）的 SHA-256 本地交付清单并写回契约。把目标改为 75 Ω 后 DFM 失败（`IMPEDANCE_OUT_OF_TOLERANCE`）、就绪 BLOCKED、交付清单返回 `CANVAS_MANUFACTURING_NOT_READY`；画布 DFM 区块与交付清单按钮显示正常，无控制台错误。

M8 安装验证：五个插件 `npm pack` 后通过 `dsh plugin add` 安装进全新 profile，再用 Bundle 自带的 `cordis.patch.yml` 启动——ERC/DRC、BOM、网表、STEP 几何四项全部通过。Bundle 自身也作为 tarball 装入第二个 profile（本地 `pnpm.overrides` 指向插件 tarball），`dsh --dump-config` 显示 `# == dsh-hermod` 层正确展开为五个插件行，启动后同样四项通过。这说明包内容、Node 解析、Bundle patch 与跨插件服务在安装态下均可用；正式发布仍需真实 registry 解析依赖。

## Bundle 结构

```yaml
# cordis.patch.yml
- insert:
    - id: hermod-heimdall
      name: dsh-hermod-heimdall
      config:
        autoPropose: true
    # pythonPath 交由插件默认值：Windows 用 python，macOS/Linux 用 python3；
    # HERMOD_PYTHON 可显式覆盖。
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

`package.json` 中声明：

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

## 跨插件契约

- Heimdall → `hermod/canvas-event`
- Thor / Magni → `hermod/executor-result`
- Heimdall → `ctx.get('hermodKnowledge')` → Mimir 推荐服务（策展 S/A + 人工批准的 A 级晋升；P/Rejected 不参与）
- Heimdall → `ctx.get('hermodElectrical')` → Thor ERC/DRC 证据；`ctx.get('hermodMechanical')` → Magni 几何证据
- `ctx.get('hermodFirmware')` → Brokkr PlatformIO 探针与固件构建（构建证据经 `hermod/executor-result` 回流 Kvasir）
- 执行器统一证据：`{ passed, evidence, library_version, errors, details }`

载荷为纯 JSON，插件之间不直接 import 源码。

## 版本策略

- DSH 平台包（`@deepseek-ai/*`）使用与目标 `dsh` 版本严格配套的版本号。注意 npm `latest` 可能落后：`dsh@0.2.2-rc.5` 对应 `@deepseek-ai/dsh-tools@0.2.2-rc.5`。
- Hermod 自有插件使用明确的版本范围（如 `^0.1.0`），严禁 `latest`。
- Bundle 通过 `engines.dsh` 声明兼容的 DSH 版本范围。

## 开发纪律

- 根目录不创建 `package.json` / `node_modules`；所有安装、构建、测试在子仓库执行。
- 子仓库之间只通过 `package.json` 依赖或 Cordis 事件通信，不跨仓库直接 import 源码。
- Bundle 本身只做组合，不承载电子或机械逻辑。

## 打包与 CI

- Bundle 发布 `cordis.patch.yml`、`README.md`、`package.json`、`scripts/{doctor,install-beta,sample,acceptance,validate-bundle}.mjs` 与 `examples/hello-hermod`；全部子插件通过 `dependencies` 的版本范围引用。
- 八个包（Bundle + 七插件）均以 **Apache-2.0** 发布，仓库根目录带标准 `LICENSE`，`package.json` 含 `license` 字段；`npm pack` 会自动把 `LICENSE` 收进 tarball。
- `npm test` 运行 Bundle 冷启动脚本的确定性测试（doctor / install-beta / sample / acceptance，20 个用例，含 Windows 路径、`file:` 归一化、`pnpm.cmd`、Node ≥24.9 门禁与固件验收的错误路径）。
- `npm run validate` 是确定性发布门禁：校验 `dsh.bundle.patch` 存在、patch 挂载了每个 `dsh-hermod-*` 依赖、依赖版本不是 `latest` / `*` / `workspace:`，`files[]` 包含 patch、诊断脚本与示例，且示例必需文件齐全。
- `npm run pack:check` 只做 dry-run；CI 在 `main` push / PR 时于 **ubuntu / macOS / windows** 三平台矩阵执行 `test` → `validate` → `npm pack` 并上传按平台命名的 `.tgz` 制品。
- 七个插件仓库的 CI 统一在三平台矩阵执行 `pnpm install --frozen-lockfile` → `typecheck` → `test` → `build` → `npm pack`；依赖 KiCad / CadQuery / PlatformIO 的测试在工具链缺失时自动跳过。
- 所有 CI 工作流先拒绝被跟踪的 `.DS_Store` / `node_modules/`（Node 实现，跨 shell），守住工作区纪律。
- 组织级模板位于 `.github` 仓库的 `workflow-templates/`（`dsh-plugin-ci.yml` / `dsh-bundle-ci.yml`）。

## 真实工具链冒烟（M19-J 准备）

- `node scripts/toolchain-smoke.mjs [--workspace <dir>] [--out <file>] [--keep]` 是跨平台脚本：依次探测 Node / Python / `kicad-cli` / CadQuery，把 `examples/hello-hermod/board` 复制到临时目录后调用 Thor 的 `export_step.py` 与 `export_bom.py`，再用 Magni 的 `step_geometry.py` 做 BRep 加载检查，最后运行 `doctor --json`。任一步失败退出码为 1，结果可写为 JSON 制品；临时目录保留可用 `--keep`。
- 打包卫生：Thor/Magni 的 `files[]` 改为精确包含 `scripts/*.py`（曾发现 Thor tarball 带入本地 `scripts/__pycache__/*.pyc`；`files` 白名单下的目录无法被 `.npmignore` 过滤）；冒烟脚本在临时副本上运行，避免 `kicad-cli` 在示例目录写入 `.kicad_prl`（已在 `.gitignore` 中忽略）。
- 在 macOS 实机验证通过：KiCad 10.0.8、Python 3.14 + CadQuery 2.8.0、STEP 8894 B、BOM 2 行、BRep 加载通过、doctor 无 FAIL。
- `.github/workflows/windows-real-toolchain.yml` 是 Windows 实机草稿：仅 `workflow_dispatch` 触发（不会随 push 自动运行），检出七个仓库，在 `windows-latest` 安装 Chocolatey KiCad、Python 3.12 + CadQuery 2.8、DSH CLI，运行全部仓库套件与同一冒烟脚本，并上传 `windows-smoke.json`。**本轮未推送、未触发**，M19-J 保持未完成，待授权后在真实 Windows runner 上执行。

## 冷启动安装（本机 profile）

Hermod 插件已发布到 npm（`dsh-hermod@0.1.0` 与七个插件包）。内测仍可使用八个本地 tarball（Bundle + 七插件）与安装器：

```sh
# 1. 分别在八个仓库执行 pnpm install && npm pack --pack-destination ../dist
# 2. 预检
node scripts/doctor.mjs
# 3. 合并 profile manifest 并安装（pnpm.overrides 钉住本地 tarball）
node scripts/install-beta.mjs --tarballs ../dist --profile hermod
# 4. 启动
dsh --profile hermod
```

- `doctor` 检查 Node、DSH CLI、KiCad、CadQuery、PlatformIO、DSH_HOME 写权限、画布存储与磁盘；KiCad 会在 PATH 之后继续探测 macOS app bundle、Linux 发行版路径与 Windows `%ProgramFiles%\KiCad`；CadQuery 会探测 POSIX `.venv/bin/python` 与 Windows `.venv\Scripts\python.exe`；PlatformIO 会探测 `PLATFORMIO_PATH`、`~/.platformio/penv` 与 PATH。缺失工具按平台给出修复命令，硬阻断才返回 `FAIL`。
- `HERMOD_PYTHON` 可覆盖 Thor/Magni 的默认解释器；`KICAD_CLI_PATH` 可覆盖 `kicad-cli` 定位。
- 共享/团队部署可将 Heimdall 配置切换为 SQLite：`canvasBackend: sqlite`、`canvasDatabasePath: /var/lib/hermod/hermod-canvases.sqlite`；默认仍为本地 JSON 文件。设计、并发与迁移边界见 `.github/docs/adr/0001-shared-canvas-sqlite.zh.md`。
- 迁移/备份：`node node_modules/dsh-hermod-heimdall/scripts/migrate-store.mjs --source <hermod-canvases.json> --db <hermod-canvases.sqlite>` 与 `node node_modules/dsh-hermod-heimdall/scripts/backup-store.mjs --db <hermod-canvases.sqlite> --out <backup.sqlite>`；两者都会读回校验，支持 `--dry-run` / `--force` / `--json`。
- `install-beta --dry-run --json` 只输出 profile 计划，不写盘；正式安装前会把原 `package.json` 备份为 `.bak`，并用 `pnpm install --force` 重新读取本地 tarball（同版本重打包时避免 pnpm 复用旧缓存）。
- `sample` 生成 Hello Hermod 示例并解析绝对路径：`node scripts/sample.mjs --to ~/hermod-sample`。
- `acceptance` 做确定性固件验收：`node scripts/acceptance.mjs --project <dir> [--build-result <brokkr.json>] [--check-result <firmware-check.json>] [--json] [--out <file>]`；校验 manifest 结构/路径/源文件，可选核对构建通过状态、产物存在与字节数（输出 SHA-256）以及 `pinCheck` 的缺失/不一致与 mcuRef 一致性，失败退出码为 1。
- 画布顶部「诊断包」导出本地 JSON（快照、工程图、指标、Kvasir 留痕），不上传。
- 详细步骤、版本锚点与数据边界见 `.github/docs/onboarding-local.zh.md`。
- **npm 发布前检查（尚未发布）**：7 个包名 `dsh-hermod` / `dsh-hermod-{heimdall,thor,magni,mimir,kvasir,canvas}` 在 npmjs 均为未占用（HTTP 404）；`npm publish --dry-run --access public` 在七个仓库全部通过，默认 `latest` 标签；依赖顺序为 `thor → magni → mimir → kvasir → canvas → heimdall → bundle`（Bundle 以 `^0.1.0` 引用插件）。新增的 `dsh-hermod-brokkr` 尚未做 npm 名称占用与发布前检查（本轮按约定不处理发布）。实际发布需先 `npm login` 或提供含 publish 权限的 `NPM_TOKEN`；本机当前未登录。

### Windows / Linux 注意事项

- **Windows**：使用 PowerShell 执行同样命令；`install-beta` 自动调用 `pnpm.cmd`，并把 `file:` 依赖路径归一化为正斜杠；Python 子进程隐藏控制台窗口。KiCad 默认安装到 `C:\Program Files\KiCad\10.0\bin\kicad-cli.exe`，脚本与 doctor 会自动探测；如装在自定义位置，设置 `KICAD_CLI_PATH`。
- **Linux**：KiCad 由发行版包管理器安装后通常已在 `/usr/bin`；Flatpak/Snap 用户可设置 `KICAD_CLI_PATH` 指向可执行文件。
- CadQuery 建议独立 venv，避免污染系统 Python：Windows `.venv\Scripts\python.exe`、macOS/Linux `.venv/bin/python`，再用 `HERMOD_PYTHON` 指向它。
- CI 在 ubuntu / macOS / windows 三平台执行 typecheck、测试、构建与打包。

本地开发仍可用 `--patch` overlay 挂载各子仓库的 `lib/index.js`，具体命令见各插件 README。
