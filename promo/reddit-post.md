# Reddit 发帖文案（r/SideProject 或 r/webdev）

**发帖账号**：用你自己的账号，发帖时间建议北京时间晚上 9-11 点（美国白天）
**目标 subreddit**：r/SideProject（最宽松）> r/webdev（要求讨论性）> r/json（人少但精准）
**注意**：标题不要带 "check out my..."，Reddit 对广告极度敏感。下面的写法是"分享+求反馈"，被删帖风险最低。

---

## 标题（三选一）

1. I built 13 JSON tools that run entirely in your browser — no uploads, no sign-up
2. Stop pasting your API responses into random JSON websites (I made a local alternative)
3. After getting burned by JSON websites that upload your data, I built the opposite

（推荐第 2 个：戳痛点，最容易引发讨论）

---

## 正文

Every JSON formatter website I used had the same deal: paste your data, and it goes to their server. Most of the time that's fine — until the day your payload contains customer data, internal API shapes, or something under NDA, and you pause before hitting "Format".

So I built the opposite: **https://www.shoulin.shop**

13 tools, and every single one runs locally in your browser tab. There is no backend. Open DevTools → Network tab, paste a 10 MB document, and watch: zero requests. It even works offline once the page has loaded.

What's in it:

- **Formatter / Validator / Minifier** — the basics, but the validator tells you *why* JSON.parse rejected your document in plain language
- **Diff** — structural diff between two JSON documents (not text diff), with a report of what actually changed
- **JSON ↔ CSV** (both directions, RFC 4180) — for opening API responses in Excel
- **JSON ↔ YAML** — handles multi-document YAML files, reports error line numbers, and keeps "8080" a string instead of silently making it a number
- **Code generators** — paste a JSON response, get typed models: TypeScript (interfaces / Zod / JSON Schema / OpenAPI 3.1), Go structs, Java POJOs, C# classes, Python (Pydantic v2 or dataclasses). They sample every array element, so a key that only some records carry becomes optional instead of required
- **Batch conversion** — drop a folder of JSON files, get a ZIP of models

I also wrote guides that quote the *real* error messages parsers throw (V8, Python, Java, Go) instead of generic advice — e.g. why "Unexpected token" at position 0 is almost always something other than JSON, and where 2^53 bites you.

Stack: Next.js, everything static, hosted on Vercel. No accounts, no tracking of your input, free to use.

Feedback welcome — especially on the code generators, since getting the edge cases right (null vs missing vs mixed types) was 90% of the work.

---

## 发帖后操作

- 前 2 小时内回复所有评论（Reddit 的排序算法极其看重早期互动）
- 如果有人问技术问题，认真答，这是最好的软推广
- 不要自己顶帖，不要发第二个链接
