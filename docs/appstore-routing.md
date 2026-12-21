# App Store 代理分流现状与设计说明

本文档记录 `MyClashOverrideScript` 与 `GLaMoProxy` / `maemoProxy` 配合使用时，App Store（网页版 + macOS / iOS 原生客户端）的代理分流架构、设计理由、历史踩坑与排障方法。

---

## 1. 当前分流架构（按规则匹配顺序）

在 Stash 与 FlClash / Mihomo 中，App Store 相关流量按以下顺序自上而下匹配：

| 优先级 | 来源 | 匹配规则 | 目标策略组 | 说明 |
| --- | --- | --- | --- | --- |
| 1 | `appstoreRules` | `DOMAIN,apps.apple.com`<br>`DOMAIN,itunes.apple.com`<br>`DOMAIN,macappstore.apple.com` | `Default Proxy` | **精确匹配**网页版入口域名，防止大陆 IP 被 Geo-IP 跳转到国区 `/cn` |
| 2 | `sukkaRules` | `RULE-SET,apple_cn_non_ip` | `DIRECT` | 中国大陆专属域名（`apple.com.cn`、`icloud.com.cn` 等） |
| 3 | `sukkaRules` | `RULE-SET,apple_cdn` | `DIRECT` | 苹果国内 CDN 加速域名（`+.itunes.apple.com`、`+.is1-ssl.mzstatic.com`、`+.apps.mzstatic.com`、`+.osxapps.itunes.g.aaplimg.com`、`+.iosapps.itunes.g.aaplimg.com`、`+.updates.cdn-apple.com` 等） |
| 4 | `sukkaRules` | `RULE-SET,apple_intelligence_non_ip` | `AI` | Apple Intelligence 相关域名 |
| 5 | `sukkaRules` | `RULE-SET,apple_services_non_ip` | `Apple` | 其余 `apple.com` / `icloud.com` / `appstore.com` 等通用服务域名，包含原生 App Store API（`amp-api-edge.apps.apple.com`、`amp-api-search-edge.apps.apple.com`、`amp-api.apps.apple.com`） |
| 6 | `sukkaRules` | `RULE-SET,apple_services_ip` | `Apple` | Apple IP 段兜底（`17.0.0.0/8` 等） |

**策略组默认现状**（见 `GLaMoProxy` / `maemoProxy`）：
- `Apple` 策略组默认选择 **`DIRECT`**（需要时可手动切为 `Default Proxy`、`maemo 自建`、`GLaDOS 美国` 或 `GLaDOS 日本`）。
- `Default Proxy` 指向通用海外代理组（切勿再使用旧模板的 `GLOBAL` 名称）。

---

## 2. 核心设计理由

### 2.1 为什么 `apps.apple.com` 主域名必须走 `Default Proxy`？
- 实测经 `DIRECT` 访问 `https://apps.apple.com/app/id...`，甚至已带外区路径的 `https://apps.apple.com/us/app/id...`，均会命中苹果中国大陆边缘节点（`KS-CLOUD`），被强制返回 `HTTP 302 -> location: /cn`。
- 对于国区未上架的海外 App，网页链接会直接无法打开或跳到错误分区，因此必须让 `apps.apple.com`（及旧链接跳转域名 `itunes.apple.com`）走海外代理。

### 2.2 为什么只能用 `DOMAIN,apps.apple.com`，**不能**用 `DOMAIN-SUFFIX,apps.apple.com`？
- 原生 macOS / iOS App Store 客户端的核心业务接口全部位于 `apps.apple.com` 的子域名下：
  - `amp-api-edge.apps.apple.com`：首页、分类、编辑推荐、App 详情
  - `amp-api-search-edge.apps.apple.com`：搜索建议与搜索结果
  - `amp-api.apps.apple.com`：目录接口
- 原生客户端的商店分区由当前登录的 Apple ID `storefront` 决定（在请求路径如 `/v1/editorial/jp/...`、`/v1/catalog/jp/search` 中显式携带），**不依赖出口 IP 的 Geo-IP 判断**；实测直连不会返回 `302 -> /cn`，且延迟稳定在 100–350ms。
- 一旦写成 `DOMAIN-SUFFIX,apps.apple.com,Default Proxy`，就会把原生 App Store 的首页和搜索硬绑定到通用代理节点上：
  - 延迟比直连高出一个数量级；
  - 只要 `Default Proxy` 所选节点出现丢包、503 或 TLS reset，原生 App Store 的首页和搜索就会一起挂掉（而应用内其他走 `Apple -> DIRECT` 的接口完全正常，极具迷惑性）。

### 2.3 为什么其他 App Store 域名保持 `DIRECT`？
- 配置文件拉取（`bag.itunes.apple.com`）、旧搜索趋势（`search.itunes.apple.com`）、图标截图（`is1-ssl.mzstatic.com`）、应用包与系统更新下载（`osxapps.itunes.g.aaplimg.com`、`iosapps.itunes.g.aaplimg.com`、`updates.cdn-apple.com`）在国内都有高质量边缘 CDN，直连速度最快且不消耗代理流量。

---

## 3. 历史变更与踩坑记录

- **2026-12-07 (`053e8b3`)**：初版新增 `appstoreRules`，使用精确匹配 `DOMAIN,apps.apple.com` / `DOMAIN,itunes.apple.com` / `DOMAIN,macappstore.apple.com`，目标组写为旧订阅的 `GLOBAL`。
- **2026-12-20 (`871f924`)**：切换至 `GLaMoProxy` 模板后，配置中不再存在自定义 `GLOBAL` 组，`rule` 模式下命中 `GLOBAL` 默认回落 `DIRECT`，导致浏览器无法打开外区 `apps.apple.com` 链接。修复时将 `GLOBAL` 改为 `Default Proxy`，但顺带按推测将 `DOMAIN,apps.apple.com` 扩大为 `DOMAIN-SUFFIX,apps.apple.com`，误将原生 App Store 的 `amp-api*.apps.apple.com` 拉进了代理。
- **2026-12-21**：`Default Proxy` 所选的 `GLaDOS 美国 -> US-Fixed-01` 节点发生严重抖动/503，导致 Mac App Store 首页与搜索均在 TLS 握手阶段卡住 15–48 秒后报 `Connection reset by peer`（`NSURLErrorDomain Code=-1200 [3:-9816]`）或超时（`Code=-1001`），仅在偶发建连并复用 HTTP/2 连接时短暂恢复。复测确认直连 `amp-api*.apps.apple.com` 仅 120–350ms 且完全正常，遂改回精确匹配 `DOMAIN,apps.apple.com,Default Proxy`。

---

## 4. 后续排障速查

1. **原生 Mac / iOS App Store 首页或搜索报错、长时间转圈**
   - 检查规则命中：确认 `amp-api-edge.apps.apple.com` 与 `amp-api-search-edge.apps.apple.com` 命中 `apple_services_non_ip -> Apple (DIRECT)`，没有被前置覆写规则截流到代理组。
   - 对比直连与代理连通性：
     ```bash
     curl -sS -I -m 8 --noproxy '*' https://amp-api-edge.apps.apple.com/
     curl -sS -I -m 8 -x http://127.0.0.1:7890 https://amp-api-edge.apps.apple.com/
     ```
   - 查看 macOS 日志中的 `App Store` / `appstored` 网络错误码（`-1200` 多为 TLS 握手被重置，`-1001` 为超时）。

2. **浏览器打开外区 `apps.apple.com` 链接仍跳回 `/cn` 或打不开**
   - 确认 Stash 中 `appstoreRules` 的覆写优先级**高于** `sukkaRules`（`DOMAIN,apps.apple.com` 必须先于 `apple_services_non_ip` 生效）。
   - 确认 `Default Proxy` 当前节点健康且出口 IP 非中国大陆。
   - 如果未来网页版确实出现某个动态接口子域名因直连导致页面异常，**不要**再次无差别改为 `DOMAIN-SUFFIX,apps.apple.com`，应抓包确认具体子域名后精准处理，或在桌面端前置 `PROCESS-NAME,App Store,Apple` 保护原生客户端。

3. **App 下载极慢或商店图片裂图**
   - 检查 `sukkaRules` 中的 `apple_cdn` 是否为 `DIRECT`，以及 `Apple` 策略组是否保持 `DIRECT`。

---

## 5. 相关文件

- Stash 覆写：[appstoreRules.stoverride](../appstoreRules.stoverride)
- Clash / Mihomo 覆写：[appstoreRules.yaml](../appstoreRules.yaml)
- FlClash 合并脚本：[allRules.js](../allRules.js)（由 `python3 scripts/build_all_rules.py` 生成）
- 基础分流规则：[sukkaRules.stoverride](../sukkaRules.stoverride) / [sukkaRules.yaml](../sukkaRules.yaml)
