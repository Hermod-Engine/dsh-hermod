# dsh-hermod

Hermod 产品 Bundle 入口。它不包含业务逻辑，只持有一个 `cordis.patch.yml`，把 Heimdall、Thor、Magni、Mimir、Kvasir 组合成一个可安装的 DSH Bundle。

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
| M4 | Mimir 知识分档/推荐、真实 KiCad/CadQuery 工具链 | 待规划 |

M3 已在一个真实 DSH 进程中验证：Heimdall 阻断 → 决策解答写回契约 → 门禁通过 → Magni 报 `OUT_OF_ENCLOSURE` → Thor 报 `KICAD_MISSING` → Kvasir 落盘 6 条 B 级留痕。

## Bundle 结构

```yaml
# cordis.patch.yml
- insert:
    - id: hermod-heimdall
      name: dsh-hermod-heimdall
      config:
        autoPropose: true
    - id: hermod-thor
      name: dsh-hermod-thor
      config:
        pythonPath: python3
    - id: hermod-magni
      name: dsh-hermod-magni
      config:
        pythonPath: python3
    - id: hermod-kvasir
      name: dsh-hermod-kvasir
      config:
        maxRecords: 500
```

`package.json` 中声明：

```json
{
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "dependencies": {
    "dsh-hermod-heimdall": "^0.1.0",
    "dsh-hermod-thor": "^0.1.0",
    "dsh-hermod-magni": "^0.1.0",
    "dsh-hermod-kvasir": "^0.1.0"
  }
}
```

## 跨插件契约

- Heimdall → `hermod/canvas-event`
- Thor / Magni → `hermod/executor-result`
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

## 安装（目标形态）

```sh
dsh plugin --profile hermod add dsh-hermod
dsh --profile hermod
```

Hermod 插件尚未发布到 npm；本地开发用 `--patch` overlay 挂载各子仓库的 `lib/index.js`，具体命令见各插件 README。
