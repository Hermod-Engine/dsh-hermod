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
| M3 | 短链闭环：选型 → Thor → STEP → Magni → Kvasir | 待开始 |

## Bundle 结构（目标形态）

```yaml
# cordis.patch.yml
- insert:
    - id: hermod-heimdall
      name: dsh-hermod-heimdall
      config:
        autoPropose: true
    - id: hermod-thor
      name: dsh-hermod-thor
    - id: hermod-magni
      name: dsh-hermod-magni
    - id: hermod-mimir
      name: dsh-hermod-mimir
    - id: hermod-kvasir
      name: dsh-hermod-kvasir
```

`package.json` 中声明：

```json
{
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } }
}
```

## 版本策略

- DSH 平台包（`@deepseek-ai/*`）使用与目标 `dsh` 版本严格配套的版本号。注意 npm `latest` 可能落后：`dsh@0.2.2-rc.5` 对应 `@deepseek-ai/dsh-tools@0.2.2-rc.5`。
- Hermod 自有插件使用明确的版本范围（如 `^0.1.0`），严禁 `latest`。
- Bundle 通过 `engines.dsh` 声明兼容的 DSH 版本范围。

## 开发纪律

- 根目录不创建 `package.json` / `node_modules`；所有安装、构建、测试在子仓库执行。
- 子仓库之间只通过 `package.json` 依赖引用，不跨仓库直接 import 源码。
- Bundle 本身只做组合，不承载电子或机械逻辑。

## 安装（目标形态）

```sh
dsh plugin --profile hermod add dsh-hermod
dsh --profile hermod
```

当前 M2 阶段仍通过 `--patch` overlay 挂载本地构建产物，具体命令见各插件仓库 README。
