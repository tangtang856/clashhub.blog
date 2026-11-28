# ClashHub.blog 生产环境部署指南

本站采用 **纯原生静态 HTML5 + 现代 CSS3 + 原生轻量 JavaScript** 架构构建，页面已 100% 编译完成，并采用严格的标准相对路径。

支持部署在任何静态托管平台（推荐 **Cloudflare Pages**、**GitHub Pages**、**Vercel**）或传统 Nginx / Apache 虚拟主机中。

---

## 一、方案 A：部署到 Cloudflare Pages（强烈推荐）

Cloudflare Pages 在全球拥有数百个边缘节点，对静态网站秒开支持极佳，并提供免费的全球 CDN、SSL 证书与 DDoS 防护。

### 方式 1：连接 GitHub 自动部署（CI/CD 流水线）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入左侧导航：**Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**。
3. 选择 GitHub 仓库：`tangtang856/clashhub.blog`。
4. 构建配置（Build settings）：
   - **Framework preset（框架预设）**：`None`
   - **Build command（构建命令）**：`node scripts/build.js`（或者留空，因为代码已包含编译完成的纯静态 HTML）
   - **Build output directory（输出目录）**：`.`（根目录）
5. 点击 **Save and Deploy**，数秒内即可部署完毕。
6. **绑定自定义域名**：
   - 在项目页进入 **Custom domains**，点击 **Set up a custom domain**；
   - 填入正式域名 `clashhub.blog`；
   - 按照提示添加 CNAME 或直接由 Cloudflare DNS 托管即可。

### 方式 2：Direct Upload（本地一键直接上传）
无需配置 Git，直接在 Cloudflare Pages 面板选择 **Direct Upload**，将整个项目文件夹压缩上传即可直接上线。

---

## 二、方案 B：部署到 GitHub Pages

1. 将代码推送到 GitHub 仓库 `https://github.com/tangtang856/clashhub.blog` 的 `main` 分支。
2. 进入仓库 **Settings** -> **Pages**。
3. **Build and deployment**：
   - **Source**：选择 `Deploy from a branch`；
   - **Branch**：选择 `main`，目录选择 `/ (root)`；
   - 点击 **Save**。
4. **Custom domain**：
   - 填入 `clashhub.blog` 并保存；
   - 勾选 **Enforce HTTPS**。

---

## 三、方案 C：传统 Nginx 服务器配置

若使用自建 Linux VPS 或宝塔面板，Nginx 虚拟主机核心配置参考：

```nginx
server {
    listen 80;
    server_name clashhub.blog www.clashhub.blog;
    return 301 https://clashhub.blog$request_uri;
}

server {
    listen 443 ssl http2;
    server_name clashhub.blog;

    root /var/www/clashhub.blog;
    index index.html;

    # SSL 证书配置
    ssl_certificate /path/to/fullchain.pem;
    ssl_certificate_key /path/to/privkey.pem;

    # 静态资源长期缓存
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # 404 友好指向
    error_page 404 /404.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

---

## 四、本地测试说明

由于全站所有 CSS、JS、图片及站内页面跳转链接均已严格采用标准的相对路径：
- 你可以在文件管理器中**直接双击打开** `index.html`（通过 `file:///` 协议加载）；
- 导航链接、排行榜跳转、评测页面及在线对比工具均可**离线完美加载与跳转**！
