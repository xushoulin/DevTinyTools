# 外链推广行动清单（按优先级）

更新：2026-11-30

## 已完成

### Bing Webmaster Tools

- `www.shoulin.shop` 已在 Bing Webmaster Tools 站点列表中。
- sitemap `https://www.shoulin.shop/sitemap.xml` 已提交。
- 2026-11-30 重新提交状态：`Processing`，已发现 34 个 URL（等待重新抓取新 sitemap）。
- 站内 IndexNow 已重新推送 41 个 URL，返回 HTTP 200。

### dev.to 文章（已发布）

- 链接：https://dev.to/xushoulin/i-built-15-json-tools-that-never-touch-a-server-these-are-the-edge-cases-that-nearly-broke-them-587l
- 页面 HTTP 200，正文中包含 `https://www.shoulin.shop` 外链。
- 标签：showdev、json（另几个标签未成功添加，不影响发布）。
- 发布前修正了草稿中不准确的断言：格式化器实际经过 `JSON.parse`/`JSON.stringify`，会丢失 2^53 以上整数的精度。

## 待手动处理

### V2EX 发帖

- 目标节点：分享创造 `/go/create`
- 文案：`promo/v2ex-post.md`
- 状态：自动发帖被 Cloudflare 安全验证拦截，未完成。
- 需要你打开 https://www.v2ex.com/new 手动通过验证并发布。
- 发帖后 2 小时内回复评论；30 天内不要重复发帖或自顶。

### Reddit 发帖

- 目标：r/SideProject
- 文案：`promo/reddit-post.md`（推荐标题 2）
- 状态：Chrome 中 Reddit 未登录，无法自动发布。
- 需要你登录后打开 https://www.reddit.com/r/SideProject/submit/ 手动发布。
- 发帖后前 2 小时回复所有评论；不要自己顶帖或发第二个链接。

## 备注

- GSC 和 AdSense 已可通过当前浏览器登录态访问，不再需要代理环境下的手动截图。
- GSC 近 12 个月数据：2 次点击、167 次展示、CTR 1.2%、平均排名 39.9。
- 排名查询集中在 JSON 报错类长尾词；已据此补充 `/guides/json-decode-error` 的旧版报错表。
- 广告位已通过 Vercel 环境变量真实启用，线上已验证三个 slot 均渲染。

---

## 2026-12-01 复查结果

### Google Search Console

- 效果数据仍为：2 次点击、167 次展示、CTR 1.2%、平均排名 39.9。
- 索引状态：17 个网页已编入索引，18 个未编入索引。
- sitemap 已于 2026-12-01 重新提交：状态成功，已发现 41 个网页。
- 已通过 URL Inspection 请求索引：
  - `/`
  - `/tools`
  - `/json-formatter`
  - `/json-to-csv`
  - `/csv-to-json`
- 当日 URL Inspection 配额已用完，不再重复提交。

### 明天优先请求索引的未收录页面

按优先级（工具页优先于指南页，法律页最后）：

1. `/json-diff`
2. `/json-to-csharp`
3. `/json-to-go`
4. `/json-to-java`
5. `/json-to-python`
6. `/json-to-typescript`
7. `/json-to-yaml`
8. `/guides/convert-json-to-csharp-class`
9. `/guides/convert-json-to-csv`
10. `/guides/convert-json-to-go-struct`

配额仍有余量的话继续：

11. `/guides/convert-json-to-java-pojo`
12. `/guides/generate-typescript-types-from-json`
13. `/terms`
14. `/refund`

### Bing Webmaster Tools

- sitemap 状态：Success。
- 最近提交和抓取日期：2026-11-30。
- 已发现 URL：41。
- 搜索表现：0 次点击、6 次展示。
- 主要建议：高质量外链不足。

### 外链收录

Google `site:` 查询暂未发现：

- 两篇 dev.to 文章
- GitHub 仓库 `xushoulin/DevTinyTools`

结论：外链已发布但尚未进入 Google 索引；不是链接失效。下一步是等抓取，而不是继续堆页面。

### 当前结论

- 不再改代码，等索引和抓取周期。
- 明天继续请求剩余页面编入索引。
- 1–2 周后复查 GSC、Bing 和 `site:` 外链收录。
- AdSense 暂不重新申请审核，等展示和点击有增长后再申请。

### 2026-12-01 追加索引请求

本轮配额恢复后又成功请求了：

- `/json-diff`
- `/json-to-csharp`
- `/json-to-go`

随后再次触发配额上限，剩余页面只能等下一个配额周期继续。

补充发现：GSC 已显示 `/json-diff` 的一个引荐来源为 dev.to 文章：

`https://dev.to/xushoulin/devto-post-1-precision-2j1j`

这说明至少有一篇 dev.to 内容已经被 Google 识别为引荐来源，但 `site:` 查询仍未显示该文章本身已收录。

---

## 2026-12-09 复查与工具更新

### GSC

- 已索引页面从 17 增加到 22。
- 未索引页面从 18 降到 13，其中“已发现 - 尚未编入索引” 12 个、“已抓取 - 尚未编入索引” 1 个。
- 本轮成功请求索引 8 个页面：
  - `/json-to-java`
  - `/json-to-python`
  - `/json-to-typescript`
  - `/json-to-yaml`
  - `/guides/convert-json-to-csharp-class`
  - `/guides/convert-json-to-csv`
  - `/guides/convert-json-to-go-struct`
  - `/guides/convert-json-to-java-pojo`
- `/guides/generate-typescript-types-from-json` 请求按钮未成功完成，`/terms` 和 `/refund` 尚未处理。

### 工具产品更新

新增可分享示例链接：

- `/json-formatter?sample=api-response`
- `/json-formatter?sample=bigint`
- `/json-validator?sample=default`
- `/json-validator?sample=trailing-comma`
- `/json-to-csv?sample=orders`
- `/json-to-csv?sample=default`

这些链接会在页面加载后自动填入示例，便于用户分享具体工具场景，而不是只分享首页。

### 验证

- `npm run check` 全绿。
- 线上审计：44 个 URL，all clean。
- IndexNow 重新提交 44 个 URL，HTTP 200。
- Vercel 部署成功。

---

## 2026-12-09 方向调整

站点主线从“泛 JSON 工具集合”改成“修复 API / AI 返回的坏 JSON”：

- 新增 `/fix-broken-json` 旗舰页，按错误信息给出诊断、修复、验证流程。
- 首页 H1、CTA、description 和工具区文案改为坏 JSON 优先。
- 导航和页脚加入 Fix JSON 入口。
- sitemap、llms.txt、content dates 和测试同步更新。
- JSON Repair 增加 `?sample=` 可分享示例：
  - `/json-repair?sample=default`
  - `/json-repair?sample=trailing-comma`
  - `/json-repair?sample=api-response`
- GA4 增加关键事件：
  - `format_success`
  - `minify_success`
  - `validate_success`
  - `repair_success`
  - `csv_convert_success`

这些事件需要在 GA4 后台标记为 key events 才能出现在“关键事件”统计里。

---

## 2026-12-09 方向调整后的推广

- dev.to 第三篇已发布，直接对准“坏 JSON”新主线：
  - https://dev.to/xushoulin/your-json-is-not-invalid-it-is-usually-one-of-six-mechanical-problems-4fo2
  - HTTP 200，正文包含 `https://www.shoulin.shop/fix-broken-json` 外链。
- `/fix-broken-json` 已请求索引，但 GSC 提示当天配额已用完，明天重试。
- GA4 自定义事件代码已经上线，但 GA4 事件列表暂时还未显示这些事件；等事件数据进入后再标记为 key events。

---

## 2026-12-09 Google Trends 需求验证与二次调整

Google Trends 显示：

- `json repair` 在 2026-06 冲高到 51 后，2026-08 起回落到 0。
- `structured output` 在 2026-06 冲高到 100 后，当前约 1–3。
- `chatgpt json` 同样在 2026-06 达峰值后回落。
- 过去 12 个月，常规工具词整体稳定：`json formatter` 平均 10、`json to csv` 5、`csv to json` 5、`json schema` 28。
- 上升相关查询：
  - `online json viewer and formatter` +1700%
  - `json formatter & validator` +550% / +650%
  - `json beautifier online` +250%
  - `xml to json` +100% / +140%
  - `xml to csv` +110% / +130%
  - `pydantic` / `pydantic validator` 飙升

因此站点主线从“修坏 JSON”调整为“在线 JSON Viewer & Formatter”：

- 新增 `/json-viewer`。
- 首页 H1、CTA、metadata 改为 viewer/formatter 主线。
- 保留 `/fix-broken-json` 作为分支工作流。
- 后续可考虑 XML 转换和 Pydantic 校验方向。

---

## 2026-12-09 dev.to 第四篇与首页文案

- dev.to 第四篇已发布，对准 `online json viewer and formatter`：
  - https://dev.to/xushoulin/stop-reading-json-as-a-wall-of-text-view-validate-and-format-it-in-one-place-2l9f
  - 标签：webdev、javascript、json、tooling。
  - 正文链接已核对：`https://www.shoulin.shop/json-viewer`。
- 首页 tools 区残留的 broken-payload 主线文案已改成 viewer/formatter 主线。
- 以上改动后 `npm run check` 全绿：lint、typecheck、438 个测试、build 均通过；build 输出包含 `/json-viewer`。
- lint 仍有一个早于本轮改动的 `json-formatter-tool.tsx` useEffect 依赖 warning，不影响构建和测试。

---

## 2026-12-09 部署与索引验证

- GitHub API 推送完成：远端 `157a9c137f7593c64f352f777dbd31d54dcbb59b`，本地等价提交 `d09f3cb7f05f0cf381151b67ce2010b59217df81`，两边 tree 均为 `a74dd959b33faeb114805a60879407caaa3d694b`。
- Vercel 部署状态 success。
- 线上验收：首页和 `/json-viewer` 均返回 HTTP 200；首页包含 viewer/formatter 新文案，`/json-viewer` 包含 Viewer、View JSON、Load example。
- `npm run audit` 检查 46 个 URL，all clean；标题长度 20–60，描述长度 106–160。
- `npm run indexnow` 提交 46 个 URL，HTTP 200，URLs accepted。
- GSC URL Inspection 已请求 `/json-viewer` 编入索引，弹窗显示“已请求编入索引”：网址已加入优先抓取队列；本轮配额未耗尽。
- GA4 的 `viewer_success` 等新事件仍需进入数据后才可在后台标记为 key events；AdSense 暂不重新申请。

---

## 2026-12-09 产品化：Pro 落地页与 Chrome 扩展 MVP

- 新增 `/json-viewer-pro`：明确免费 Viewer 与 Pro 的边界，复用现有 Lemon Squeezy `$29` 终身授权和 `LicenseDialog`。
- Pro 页说明当前真实能力：把 CSV/JSON 转换、diff、schema 和 TypeScript/Go/Java/C#/Python 生成的文档上限提高到 10,000,000 字符，以及 TypeScript 工具的批量 ZIP 导出。
- 首页、导航、页脚、Viewer 页加入 Pro 入口。
- sitemap、content dates、测试期望列表、llms.txt 同步加入 `/json-viewer-pro`。
- 新增 `extensions/json-viewer`：Manifest V3 未打包扩展，popup 内本地解析 JSON、树状查看、示例加载、复制格式化结果；无权限、无主机访问、无网络请求。
- README 更新项目结构、扩展加载步骤和 Pro/许可证环境变量；`.env.example` 补齐 Pro 变量。
- `npm run check` 全绿：438 个测试通过，build 包含 `/json-viewer-pro`。

---

## 2026-12-09 Trending Now 页面补充验证

- 用户提供：`https://trends.google.com/trending?geo=US&hours=168&q=frank%20miller`
- 页面类型是 Trending Now，不是关键词探索；它反映的是过去 7 天新闻脉冲，不是稳定搜索需求。
- `frank miller`：20万+ 搜索量，+1000%，18 小时前开始，活跃；曲线在 7 天内几乎为 0，突然冲高后回落。
- 趋势细分包括：`frank miller batman`、`book`、`frank miller comics`、`frank miller cause of death`、`frank miller death`、`sin city`，属于人物新闻事件，不适合 JSON 工具站追逐。
- 切到技术类别后，美国过去 7 天仅 36 条趋势；主要有 `neuralese`、`nano banana 3`、`apple 250 million siri settlement`、`playstation games`、`doordash data breach`、`exchange zero day`、`xbox cloud gaming` 等，仍以新闻、游戏、硬件、安全事件为主。
- 在趋势内搜索 `json`：0 条结果。再次确认本周没有 JSON 相关爆发词，不应再次改动主线。

### 优化规则

1. Trending Now 只用于观察短期话题，不用于决定工具站产品主线。
2. 长期主线继续用 Explore 的稳定词：`online json viewer and formatter` 一体化体验。
3. 只有当热点能直接映射到现有工具能力时才做 utility angle，例如 JSON 配置、日志载荷、API 响应；否则不追。
4. 对热点词不写泛新闻评论，避免低相关流量进一步损害 AdSense 审核印象。
5. 当前更优先的动作是 Pro 落地页、Chrome 扩展和稳定长尾内容，而不是追逐 18 小时脉冲。

---

## 2026-12-10 新方向：API / AI 响应数据工作流

- 再次验证 `frank miller`：20万+，+1000%，仍是人物新闻脉冲，不适合工具站。
- 技术类 35 条趋势集中在 AI 新模型、安全事件、服务故障、游戏，不是 JSON 工具主词。
- Explore 12 个月：`json formatter` 平均 71，`json viewer` 平均 35；`json log viewer`、`webhook payload inspector`、`api response viewer` 均为 0。
- 新方向定为 **Local structured data toolkit for AI and API responses**：不追新闻，而是把稳定 JSON 需求放进 AI / API 场景。
- 建议新增 `/api-response-inspector` 落地页，把 Viewer、Validator、Repair、Formatter 串成一条工作流。
- 建议新增 3 篇场景指南：inspect API response、validate JSON before API call、debug broken AI JSON response。
- 暂不实施平均值 0 的 `json log viewer` 等方向。

---

## 2026-12-10 API Response Inspector 实施

按 Trending/Explore 得出的新方向，落地“Local structured data toolkit for AI and API responses”：

- 新增 `/api-response-inspector`：粘贴 API / AI 响应，检测 HTML 误返回，严格解析 JSON，显示错误、结构摘要、树状视图和后续工具入口。
- 页面内置 API 成功示例与损坏 AI 示例；全部处理在浏览器完成，无上传。
- 新增 GA4 事件 `api_inspect_success`。
- 抽取 `JsonTree` 组件，JSON Viewer 与 Inspector 共用，减少重复渲染逻辑。
- 首页、导航、页脚加入 Inspector 入口；sitemap、content dates、llms.txt、README 同步。
- 新增三篇场景指南并注册到指南系统：
  - `/guides/inspect-api-response-safely`
  - `/guides/validate-json-before-api-call`
  - `/guides/debug-broken-ai-json-response`
- `npm run check` 全绿：438 个测试通过，build 输出包含 `/api-response-inspector` 与三篇新指南。
- `llms.txt` 指南摘要裁到 55 字符，保持文件在既定 8000 字符上限内。

---

## 2026-12-14 根据 Google Trends 再次优化

- 12 个月平均：`json formatter` 70、`json viewer` 34、`json validator` 19；`json beautifier online` 与 `online json viewer and formatter` 精确词平均 0。
- 不新建零数据页面；改为强化已有三个主词页面。
- `/json-formatter`：标题、H1、description、registry、FAQ 覆盖 `beautifier`、`JSON lint`、`free/best formatter` 语义。
- `/json-validator`：标题、H1、description、registry、FAQ 覆盖 `JSON lint` / `jsonlint`。
- `/json-viewer`：新增 4 个 FAQ，覆盖 `what is a JSON file`、JSON 与 JavaScript object、JSONL/NDJSON、beautifier 区别。
- 新增 `/guides/what-is-a-json-file`，承接 `what is a json file` +750% 的上升查询。
- sitemap、llms.txt、README、首页 featured guides、content dates 同步。

---

## 2026-12-14 上线验证

- GitHub 推送完成：远端 `1dbc099b93057dca5b60d3a75c6d1bc624a2948d`，本地等价提交 `97f72a6e428f9489d996e1a8a282e11d428bb167`，远端 tree 与本地一致。
- Vercel 部署成功。
- 线上审计：52 个 URL，all clean。
- IndexNow：52 个 URL 提交成功，HTTP 200。
- 新指南 `/guides/what-is-a-json-file` 线上渲染正常，H1、目录、正文、FAQ、工具入口均可见。
- GSC URL Inspection 已请求 `/guides/what-is-a-json-file` 编入索引，弹窗显示“已请求编入索引”；当前 GSC 显示 32 个页面已编入索引。

---

## 2026-12-14 外链与内链补强

- dev.to 第五篇已发布：
  - https://dev.to/xushoulin/json-file-json-lint-json-beautifier-what-do-these-terms-actually-mean-1682
  - 标签：json、webdev、javascript、tooling。
  - 正文外链已核对：`/guides/what-is-a-json-file`、`/json-validator`、`/json-formatter`、`/json-viewer`。
- 内链补强：
  - `/json-formatter` 新增“Keep learning”，链到 `what is a JSON file` 指南与 `/json-validator`。
  - `/json-validator` 新增“New to JSON?”，链到 `what is a JSON file` 指南与 `/json-viewer`。
  - `/guides/what-is-a-json-file` 新增“Choose the next tool”，链到 Viewer、Validator、Formatter。
- 目的：把 GSC 仍在展示的报错长尾词逐步引向主工具页和新指南，提高核心页面被抓取和理解的机会。

---

## 2026-12-14 错误长尾词流量入口

背景：GSC 3 个月只有 2 次点击、182 次展示、CTR 1.1%、平均排名 39.6；28 天 0 点击、19 次展示。查询词仍集中在 JSON 报错长尾，而不是目标主词。

本轮实施：

- 新增错误中心 `/json-errors`：
  - 按错误消息分类聚合指南；
  - 顶部 CTA 指向 API Response Inspector、JSON Repair、JSON Validator、JSON Viewer；
  - 加入诊断流程和 FAQ。
- 新增 3 篇精确错误指南：
  - `/guides/no-json-object-could-be-decoded`
  - `/guides/requests-exceptions-jsondecodeerror`
  - `/guides/json-parse-error`
- 每篇指南都有：
  - 精确错误消息对应的原因；
  - 可复制的诊断代码或示例；
  - 明确的工具分流；
  - FAQ。
- 首页、导航、页脚、README、sitemap、llms.txt、content dates 和指南 registry 同步。
- 目标：先让已有报错展示词有更匹配的落地页，再把用户导向 Viewer / Repair / Validator，而不是继续改 CTR 文案。

---

## 2026-12-14 Hermes 方向立项：Hermes Audit MVP

按爆点分析报告，先做与 Node.js / TypeScript 背景匹配、且不需要安装 Hermes 本体的低风险组件：`hermes-audit`。

- 新增 `scripts/lib/hermes-audit.mjs`：
  - 检测 unpinned git ref；
  - 检测路径穿越；
  - 检测危险 shell 命令；
  - 检测过宽权限；
  - 输出 file/line/severity/rule/excerpt。
- 新增 `scripts/hermes-audit.mjs` CLI：
  - 支持目录扫描；
  - 支持 `--json`；
  - 支持 `--fail-on=low|medium|high|critical`；
  - 达到阈值时 exit 1，可用于 CI。
- 新增 `scripts/lib/hermes-audit.test.mjs`，覆盖 5 组规则。
- `package.json` 增加 `hermes:audit` 和 `hermes:test`，并纳入 `npm run check`。
- 新增站点页 `/hermes-audit`，说明能力、命令和限制；明确它是静态策略检查器，不是运行时沙箱。
- sitemap、content dates、README、llms.txt、页脚同步。

### Hermes Audit 验证结果

- `npm run check` 通过：438 个原测试、5 个 Hermes 审计测试、build 全绿。
- 危险样例实跑：识别 `DANGEROUS_SHELL`、`PATH_TRAVERSAL`、`UNPINNED_GIT_REF`、`OVERBROAD_PERMISSION`，`--json` 输出正常，exit code 1。
- 干净样例实跑：无问题，exit code 0。
- 修复了一个实跑发现的漏检：`"ref":"main"` 这类 JSON 写法现在会被识别为 unpinned git ref。
- 按全局 Git 规则，本轮未提交、未推送、未部署；等待明确授权。

---

## 2026-12-14 报错长尾词外链与索引请求

- dev.to 第六篇已发布：
  - https://dev.to/xushoulin/no-json-object-could-be-decoded-jsondecodeerror-and-parse-errors-a-practical-triage-guide-m9f
  - 标签：json、python、webdev、tools。
  - 正文外链已核对：`/json-errors`、`/guides/no-json-object-could-be-decoded`、`/guides/requests-exceptions-jsondecodeerror`、`/guides/json-parse-error`、`/api-response-inspector`、`/json-validator`、`/json-repair`、`/json-viewer`。
- GSC URL Inspection 已成功请求以下页面编入索引：
  - `/json-errors`
  - `/guides/no-json-object-could-be-decoded`
  - `/guides/requests-exceptions-jsondecodeerror`
  - `/guides/json-parse-error`
- 本轮没有改代码，未提交/推送站点代码。

## 2026-12-14 GA4 转化事件补强

- 新增 GA4 事件：`pro_cta_click`、`checkout_click`、`copy_result`、`download_result`、`guide_tool_click`。
- 新增 `TrackedLink` 组件，用于可测量的内部 CTA 和外部结账链接。
- 接入位置：
  - 首页 JSON Viewer Pro CTA；
  - Viewer 页面 Pro CTA；
  - Pro 页 hero 和侧栏 Buy Pro 按钮；
  - Formatter 的复制和下载结果；
  - GuideShell 的“Open tool”统一 CTA；
  - 五个核心错误/入门指南页的显式工具入口。
- `analytics.test.ts` 增加 checkout 事件回归测试。
- `npm run check` 通过：439 个 Vitest 测试、5 个 Hermes 测试、build 成功。
- 按全局 Git 规则，本轮未提交、未推送、未部署；等待明确授权。

---

## 2026-12-15 转化事件上线验证

- 已提交、推送并部署：
  - 转化事件追踪；
  - Hermes Audit MVP；
  - 第六篇 dev.to 文章草稿与记录。
- Vercel 部署成功，远端 tree 与本地一致。
- 线上审计：57 个 URL，all clean。
  - 首次发现 `/hermes-audit` description 超长 6 字符，已修正后重新部署并复查通过。
- IndexNow：57 个 URL 提交成功，HTTP 200。
- GSC：
  - `/hermes-audit` 已请求编入索引，成功加入优先抓取队列。
- GA4 真实事件验证：
  - 首页点击 `JSON Viewer Pro`：网络请求包含 `en=pro_cta_click`，参数为 `ep.location=home_hero`。
  - Pro 页点击 `Buy Pro — $29 one-time`：网络请求包含 `en=checkout_click`，参数为 `ep.location=hero`。
  - GA4 的 `page_view` 和出站 `click` 也正常触发。
- 按全局 Git 规则，本轮所有提交/推送均基于用户“继续搞起来”的明确授权完成。

---

## 2026-12-16 CTR 低原因定位与页面改写

### GSC 诊断

- 过去 3 个月：2 次点击、184 次展示、CTR 1.1%、平均排名 39.5。
- 过去 28 天：0 次点击、21 次展示、平均排名 37.7。
- 展示最多的页面：
  - `/guides/json-error-messages-explained`：97 次展示、0 点击、平均排名 42.4。
  - `/guides/json-decode-error`：33 次展示、0 点击。
  - `/guides/why-json-numbers-lose-precision`：27 次展示、0 点击。
- 命中查询集中在：
  - `json parse error`
  - `json parse error: 'the document is empty.' (offset: 0)`
  - `no json object could be decoded`
  - `parse error`
  - `json decoding error`
- 结论：CTR 低主要是排名在第 40 名左右，其次才是标题/摘要与查询不匹配。标题改写不能替代排名提升，但能让高展示页面更贴合已命中的错误词。

### 本轮改动

- `/guides/json-error-messages-explained`
  - 标题改为 `JSON parse error: messages, causes and fixes`。
  - description 加入 `unexpected token`、`end of input`、`expected property name`、`empty document`。
  - 首屏增加“Quick answer”，直接覆盖 `json parse error`、`json parse error: 'the document is empty.' (offset: 0)`、`no json object could be decoded`。
  - 增加可追踪工具入口：API Response Inspector、JSON Validator、JSON Repair。
- `/guides/json-decode-error`
  - 标题改为 `JSONDecodeError: line 1 column 1 fix`。
  - description 加入 `requests.exceptions.JSONDecodeError` 和 `Expecting value: line 1 column 1 (char 0)`。
  - 首屏增加“Quick answer”，直接说明 Requests JSONDecodeError 的常见原因。
  - 增加同样的可追踪工具入口。
- `npm run check` 通过：439 个测试、5 个 Hermes 测试、build 成功。
- 按全局 Git 规则，本轮未提交、未推送、未部署；等待明确授权。

---

## 2026-12-16 SEO 与外链补强

- GSC 观察：
  - 3 个月：2 次点击、184 次展示、CTR 1.1%、平均排名 39.5。
  - 28 天：0 次点击、21 次展示、平均排名 37.7。
  - 展示最高页面：`/guides/json-error-messages-explained`，97 次展示、0 点击、平均排名 42.4；命中查询为 `json parse error`、`no json object could be decoded` 等错误长尾词。
- 结论：CTR 低主要是排名靠后，不是单纯标题问题；但仍把两篇高展示指南改成单一明确关键词和直接答案结构。
- `/guides/json-error-messages-explained`：标题改为 `JSON parse error: messages, causes and fixes`，首屏加入 Quick answer 和三条可追踪工具入口。
- `/guides/json-decode-error`：标题改为 `JSONDecodeError: line 1 column 1 fix`，description 和首屏覆盖 `requests.exceptions.JSONDecodeError`。
- 首页、Formatter、Validator 的 title 改为单一主关键词；layout 增加 GA/AdSense 域名的 preconnect 与 dns-prefetch。
- README 增加已发布教程的真实链接。
- dev.to 第七篇已发布：
  - https://dev.to/xushoulin/how-to-compare-two-json-files-without-getting-lost-in-formatting-noise-bc0
  - 外链核对：`/json-diff`、`/json-viewer`、`/guides/how-to-compare-two-json-files`。
- `npm run check` 通过。
- 按全局 Git 规则，本轮未提交、未推送、未部署；等待明确授权。

---

## 2026-12-17 SEO 与教程改动上线验证

- 已提交、推送并部署本轮 SEO 与教程改动：
  - commit message：`feat: refine SEO titles and error guides`。
  - 远端 main 已更新，远端 tree 与本地一致：`65329dbce5a06f4d1991a95d5abcd062da954e53`。
  - Vercel 部署状态：`success`。
- 线上抽查 5 个页面均返回 HTTP 200，新标题和关键词已生效：
  - `/`：`<title>Online JSON Viewer - View JSON Trees Free</title>`。
  - `/json-formatter`：`<title>JSON Formatter - Format JSON Online Free | DevTinyTools</title>`。
  - `/json-validator`：`<title>JSON Validator - Check JSON Syntax Free | DevTinyTools</title>`。
  - `/guides/json-error-messages-explained`：`<title>JSON parse error: messages, causes and fixes | DevTinyTools</title>`，首屏包含 Quick answer。
  - `/guides/json-decode-error`：`<title>JSONDecodeError: line 1 column 1 fix | DevTinyTools</title>`，首屏包含 Quick answer。
- 线上审计：57 个 URL，all clean；title 20–60 字符，description 106–160 字符。
- IndexNow：57 个 URL 提交成功，HTTP 200。
- 仍未提交到工具导航站：当前没有具体目标站和账号，未声称完成。
- AdSense 暂未重新申请审核：仍等展示和点击有增长后再申请。

---

## 2026-12-18 排名提升基础工作

### GSC 复查状态

- 内置浏览器打开 GSC 后跳转到 Google 登录页，当前没有登录态。
- 本轮没有读取到新的 GSC 数据；没有把推测写成实测结果。
- 切换真实 Chrome 需要用户明确授权，本轮未擅自切换。

### 站内链接闭环

- `/guides/json-error-messages-explained` 的 curated related links 改为：
  - `/guides/json-parse-error`
  - `/guides/no-json-object-could-be-decoded`
  - `/guides/json-decode-error`
- `/guides/json-decode-error` 的 curated related links 改为：
  - `/guides/requests-exceptions-jsondecodeerror`
  - `/guides/json-parse-error`
  - `/guides/json-error-messages-explained`
- `/api-response-inspector` 增加“如果响应解析失败”的四个指南入口：
  - `/guides/json-error-messages-explained`
  - `/guides/json-decode-error`
  - `/guides/no-json-object-could-be-decoded`
  - `/guides/requests-exceptions-jsondecodeerror`
- 修正 `/api-response-inspector` 的 `RelatedTools` 当前页参数，从错误的 `/json-viewer` 改为该页自身路径。

### 内容草稿

- 新增 `promo/devto-article-8.md`。
- 主题：`Expecting value: line 1 column 1 (char 0)`。
- 目标外链：
  - `/guides/json-decode-error`
  - `/guides/requests-exceptions-jsondecodeerror`
  - `/api-response-inspector`
  - `/json-validator`
  - `/json-repair`
- 状态：草稿完成，尚未发布；dev.to 登录态未在本轮验证。

### 工具导航站清单

- 新增 `promo/tool-directories.md`。
- 按优先级整理：
  - Show HN、DevHunt、Indie Hackers、Peerlist、Product Hunt；
  - SaaSHub、AlternativeTo、Uneed、MicroLaunch、BetaList、StackShare；
  - Slant、SourceForge、G2/Capterra/GetApp、AI 工具目录。
- 状态：仅整理清单，未提交任何导航站。

### 验证

- `npm run check` 通过：439 个 Vitest 测试、5 个 Hermes 测试、build 成功。
- 唯一 lint warning 仍是旧的 `json-formatter-tool.tsx:58 missing dependency 'indent'`，不影响构建。

### 本轮上线验证

- 已提交、推送并部署：
  - commit message：`feat: strengthen error guide internal links`。
  - 远端 tree 与本地一致：`812aed0f655d0bd82661073cdfc2f2e60a8efcad`。
  - 远端 main 提交：`35b1312f2316a3d513fb0c9bc21aa99d737cce9c`。
  - Vercel 部署状态：`success`。
- 线上抽查 `/api-response-inspector` 返回 HTTP 200，新增入口均已渲染：
  - `If the response failed to parse`
  - `JSON parse error messages`
  - `JSONDecodeError at line 1 column 1`
  - `No JSON object could be decoded`
  - `requests.exceptions.JSONDecodeError`
- 线上审计：57 个 URL，all clean；title 20–60 字符，description 106–160 字符。
- IndexNow：57 个 URL 提交成功，HTTP 200。
- `promo/devto-article-8.md` 仍是草稿，未发布。
- `promo/tool-directories.md` 仅是清单，未提交任何导航站。
- GSC 复查仍未完成：内置浏览器无 Google 登录态，未擅自切换真实 Chrome。
