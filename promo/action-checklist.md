# 外链推广行动清单（按优先级）

## 第 1 件：Bing Webmaster Tools（10 分钟，收益最大）

已验证：**Bing 目前对 shoulin.shop 收录为 0**（`site:` 查询返回无关结果）。2026-11-18 已用站内现成的验证文件作为 IndexNow key，把 sitemap 全部 32 个 URL 推送到 `api.indexnow.org`（200）、`bing.com/indexnow`（200）和 `yandex.com/indexnow`（202）。推送只是"告知有更新"，不等于收录——新站没有外链时 Bing 常常根本不来爬，所以下面的步骤仍要做。

1. 打开 https://www.bing.com/webmasters （国内可直接访问，无需代理）
2. 用微软账号登录 → "Import from Google Search Console"（如果你的 GSC 已验证）或手动添加 `shoulin.shop`
3. 验证方式选 CNAME 或 XML 文件（Spaceship DNS 加一条 CNAME 即可）
4. 进后台 → Sitemaps → 提交 `https://www.shoulin.shop/sitemap.xml`
5. 站内已有 IndexNow 自动推送，Bing 后台能看到推送记录

Bing 收录会间接带动 DuckDuckGo（它用 Bing 的索引）。

## 第 2 件：V2EX 发帖（15 分钟）

用 `v2ex-post.md`，发在 /go/create 节点。发完挂 2 小时回复评论。

## 第 3 件：dev.to 文章（20 分钟）

用 `devto-article.md`。文章本身能被 Google 收录，是外链 + 长尾流量双收益。

## 第 4 件：Reddit（风险最高，最后做）

用 `reddit-post.md`，发 r/SideProject。账号最好有点历史发帖，全新账号发链接帖容易被自动删。

## GSC / AdSense 查询（我试过了，做不了）

- GSC 和 AdSense 都需要访问 search.google.com / adsense.google.com——你的 Chrome 扩展浏览器没有代理，直连超时；curl 走 7897 代理也会被 Google 验证码拦截
- **你需要在开了代理的环境下自己打开这两个后台看一眼**（1 分钟的事）
- 顺手也可以把 AdSense 的 site 状态截图给我
