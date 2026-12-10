# 梯子助手（tizizhushou.vip）GitHub + Cloudflare Pages 部署指南

## 1. 本地验证与构建命令

```bash
npm install
npm run check     # Astro + TypeScript 静态类型检查
npm run audit     # 统计全站文章中文字符数并生成 content-audit.json / content-audit.csv
npm run build     # 执行 astro build 并生成 dist/pagefind 中文全文检索索引
npm run preview   # 本地预览生产构建（默认 http://localhost:4321/）
```

## 2. 推送至 GitHub 仓库

```bash
git remote add origin <您的 GitHub 仓库地址>
git push -u origin main
```

> 安全提醒：`.gitignore` 已忽略 `.env`、`node_modules/`、`dist/` 与 `.astro/`，切勿将任何 API Token 或密钥提交到仓库。

## 3. Cloudflare Pages 构建参数

- **Framework preset**: `Astro`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `20` 或 `22` / `24`（建议在环境变量设置 `NODE_VERSION=22`）

## 4. 自定义域名、HTTPS 与索引隔离

1. 在 Cloudflare Pages 项目的 **Custom domains** 绑定 `tizizhushou.vip`，开启 **Always Use HTTPS**。
2. 生产站点 Canonical 统一指向 `https://tizizhushou.vip/`（已在 `astro.config.mjs` 配置 `site: 'https://tizizhushou.vip'` 与 `trailingSlash: 'always'`）。
3. `public/_headers` 已为 `https://*.pages.dev/*` 配置 `X-Robots-Tag: noindex, nofollow`，防止预览分支域名被搜索引擎误收录。

## 5. Bing Webmaster Tools、IndexNow 与 Google Search Console

- **Bing 验证**：获取验证代码后，填入 `src/data/site.ts` 的 `bingVerificationMeta`，或替换 `public/BingSiteAuth.xml` 中的占位符并重新部署。
- **IndexNow**：已预置密钥文件 `/tizizhushou2026indexnowkey8842.txt`，部署上线后可通过 Bing IndexNow 接口提交新增/更新的 URL。
- **Google Search Console**：获取 HTML 标签验证值后，填入 `src/data/site.ts` 的 `googleVerificationMeta` 并重新部署，随后提交 `https://tizizhushou.vip/sitemap-index.xml`。
- **Cloudflare WAF 检查**：请确保 Cloudflare 安全规则未拦截 `Bingbot` 与 `Googlebot` 访问。

## 6. 新增品牌扩展方式

只需在 `src/data/brands.json` 中追加一条新的品牌 JSON 对象，并在 `src/content/articles/brands/<slug>.md` 新增独立测评文章，重新执行 `npm run build` 即可自动同步更新首页、品牌库、对比表、快捷入口、Pagefind 索引与 Sitemap。
