# Agent Instructions (`MyClashOverrideScript`)

## 覆写修改与发布工作流（强制顺序）

每次新增、修改或删除代理覆写规则时，**必须按以下顺序执行**，不要停在本地改动：

1. **同步更新各端覆写文件并校验**
   - **Stash (`<name>.stoverride`)**：首行加 `#SUBSCRIBED https://raw.githubusercontent.com/iblueer/MyClashOverrideScript/refs/heads/main/<name>.stoverride`，使用 `rules:`（需要绕过 Fake-IP 时可追加 `dns.fake-ip-filter: #!append`）。
   - **Clash / Clash Party / Mihomo (`<name>.yaml`)**：首行加 `#SUBSCRIBED https://raw.githubusercontent.com/iblueer/MyClashOverrideScript/refs/heads/main/<name>.yaml`，使用 `+rules:`（移动端 App 场景可附带 Android `PROCESS-NAME` 规则）。
   - **FlClash (`<name>.js` 与 `allRules.js`)**：维护独立 JS 覆写，并运行 `python3 scripts/build_all_rules.py` 重新生成 `allRules.js`。
   - 推送前校验修改过的 YAML / `.stoverride` 语法有效，并确认 `allRules.js` 已包含最新规则。

2. **先提交并推送到 GitHub (`origin main`)**
   - 直接执行 `git add`、`git commit`、`git push origin main`，确保远程订阅链接立即可用。
   - 订阅链接前缀统一为：
     `https://raw.githubusercontent.com/iblueer/MyClashOverrideScript/refs/heads/main/`

3. **放入各客户端或直接给出订阅链接**
   - **Stash**：将带 `#SUBSCRIBED` 头的 `<name>.stoverride` 同步写入 `/Users/maemolee/Library/Mobile Documents/iCloud~ws~stash~icloud/Documents/override/<name>.stoverride`（不要手动修改 `override/.config.db`，也不要把非 Stash 生产文件放到 iCloud 目录）。
   - **无法直接写入的客户端（如 Clash Party / FlClash 等）**：在回复中直接列出对应的远程订阅链接（`.stoverride` / `.yaml` / `.js` / `allRules.js`），由用户自行导入或刷新。
