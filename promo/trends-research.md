# Google Trends 需求验证

日期：2026-12-09  
地区：美国  
来源：Google Trends Web Search  
口径：Trends 提供的是相对搜索热度，不是绝对搜索量；Rising 表示相对增长。

## 主关键词：过去 5 年

| 查询 | 平均热度 | 2026 年中峰值 | 当前 |
| --- | ---: | ---: | ---: |
| json formatter | 51 | 稳定在 50–80 | 仍在主线工具词中最高 |
| json validator | 17 | 稳定 | 仍稳定 |
| json repair | 2 | 2026-06 达 51 | 2026-08 后为 0 |
| chatgpt json | 6 | 2026-06 达 49 | 当前约 2 |
| structured output | 9 | 2026-06 达 100 | 当前约 1–3 |

结论：JSON repair / ChatGPT JSON / structured output 是 2026 年年中的阶段性热点，已经明显回落。继续把站点主线下注在“坏 JSON / AI 输出”上，风险很高。

## 主关键词：过去 12 个月

| 查询 | 平均热度 | 当前 |
| --- | ---: | ---: |
| json formatter | 10 | 5 |
| json to csv | 5 | 1 |
| csv to json | 5 | 1 |
| json schema | 28 | 3 |
| json diff | 1 | 1 |

json schema 在 2026-05/06 冲到 100 后回落，说明也是阶段性热点。常规工具词整体稳定但没有增长爆发。

## Rising 查询

来自相关查询的“搜索量上升”：

- `online json viewer and formatter`：+1700%
- `json formatter & validator`：+550% / +650%
- `json beautifier online`：+250%
- `json formatter online free`：+150%
- `best json formatter`：+110%
- `xml to json`：+100% / +140%
- `xml to csv`：+110% / +130%
- `csv vs json`：+130%
- `json diff tool`：+50%
- `pydantic`：飙升
- `pydantic validator`：飙升
- `structured output openai`：飙升
- `gemini structured output`：飙升

## 判断

1. 没有发现一个绝对爆发、持续上升的 JSON 主词。
2. 相对仍有需求的组合是“在线查看 + 格式化 + 校验”的一体化体验。
3. 值得注意的是 `pydantic` / `pydantic validator` 和 `xml to json/xml to csv` 的上升相关查询，说明下一步可向 Python 模型校验、XML 转换扩展。
4. 因此站点主线从“修坏 JSON”调整为“在线 JSON Viewer & Formatter”，保留 Repair / Validator 作为工作流分支。

## 已据此实施

- 新增 `/json-viewer`：树状查看 JSON。
- 首页 H1 和 CTA 改为 `View and format JSON online` / `Open JSON Viewer`。
- 首页 metadata 改为 `Online JSON Viewer & Formatter`。
- 导航、页脚、sitemap、llms.txt、registry 关联测试同步。
- GA4 新增 `viewer_success` 事件。
