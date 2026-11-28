# Bing Webmaster Tools 完整操作与索引配置指南

本文档为 **ClashHub.blog** 针对微软必应（Bing）搜索引擎的完整站长平台接入与收录优化手册。

---

## 一、Bing 站长平台注册与所有权验证

1. 打开 [Bing Webmaster Tools](https://www.bing.com/webmasters/) 并使用微软账号登录。
2. 添加网站：输入正式域名 `https://clashhub.blog`。
3. **推荐验证方式（以下任选一种）：**
   - **方式 A（DNS CNAME / TXT 记录 - 最稳定）：**
     在您的域名 DNS 解析商（如 Cloudflare）添加 Bing 提供的 CNAME 记录或 TXT 记录。
   - **方式 B（XML 文件上传）：**
     下载 Bing 提供的 `BingSiteAuth.xml` 文件，放置在网站根目录下，部署后点击验证。
   - **方式 C（HTML Meta 标签）：**
     将验证 Meta 标签加入 `index.html` 的 `<head>` 区域。
   - **方式 D（Google Search Console 一键同步）：**
     若 GSC 已验证该域名，可直接在 Bing 点击“从 GSC 导入”即可秒级完成所有权验证与站点地图同步。

---

## 二、提交 XML 站点地图 (Sitemap)

1. 进入 Bing Webmaster 后台左侧菜单：**Sitemaps（站点地图）**。
2. 点击右上角 **「Submit sitemap」**。
3. 填入完整 Sitemap 地址：
   `https://clashhub.blog/sitemap.xml`
4. 提交后系统会显示状态为 `Processing`，数小时至一天内会更新已发现的 URL 数量（约 44 个标准页面）。

---

## 三、IndexNow 即时收录推送配置

本站已内置完整 IndexNow 技术规范，无需第三方插件即可实现内容秒级通知。

### 1. 验证 Key 文件位置
- 密钥：`c9f32b8e4a7144e5902b1c8e9f5d3a12`
- 线上验证文件：`https://clashhub.blog/c9f32b8e4a7144e5902b1c8e9f5d3a12.txt`
- 只要该 txt 文件能被公开访问（HTTP 200），Bing 就会自动认可该网站发出的 IndexNow 提交。

### 2. 本地与构建流水线触发
在项目根目录下运行：
```bash
# 提交最新核心更新页面
npm run indexnow

# 提交单个指定更新页面
node scripts/indexnow.js --url=https://clashhub.blog/ranking/overall.html

# 试运行（仅打印载荷，不发起实际请求）
node scripts/indexnow.js --dry-run
```

> **注意：**
> - IndexNow 成功返回 HTTP 200/202 仅代表 Bing 已将该 URL 插入优先爬取调度队列。
> - 不代表“立即能在搜索结果中搜到”，最终排名与展示取决于 Bing 网页质量与意图相关度算法。
> - 禁止每次构建无差别全量提交所有历史 URL，避免触发限频（HTTP 429）。

---

## 四、URL Inspection（网址检查与诊断）

1. 在 Bing 站长平台顶部搜索框输入目标页面（如 `https://clashhub.blog/recommend/stable.html`）。
2. 点击 **「Inspect」**：
   - 检查 **Crawl status（抓取状态）** 是否为 `Succeeded`；
   - 检查 **Indexing status（索引状态）** 是否为 `Indexed`；
   - 检查 **Page mobile friendliness（移动设备友好度）**；
   - 检查 **Structured data（结构化数据）** 是否正确识别 Schema.org（WebSite、Organization、BreadcrumbList）。
3. 如页面经过大幅修改，可点击 **「Request Indexing」** 请求实时抓取。

---

## 五、Crawl Issues 与 SEO 报告排查

1. 关注后台左侧 **「Crawl Control」**：根据国内与服务器带宽合理设置抓取速率。
2. 定期查看 **「SEO Reports」**：
   - 确保全站无缺少 `<h1>` 标签页面；
   - 确保全站无重复或过长的 `<title>` 与 `<meta description>`；
   - 确保所有页面都有正确的 `canonical` 属性，杜绝参数重复页面分散权重。
