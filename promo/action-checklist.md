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
