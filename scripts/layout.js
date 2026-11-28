const fs = require('fs');
const path = require('path');
const { airports } = require('../data/airports.js');

const DOMAIN = 'clashhub.blog';
const SITE_URL = 'https://' + DOMAIN;
const SITE_NAME = 'ClashHub 机场资讯网';

// 确保目录存在
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 统一 Layout 包装器
function renderLayout({
  title,
  description,
  keywords = '',
  canonicalPath, // e.g. '/', '/recommend/budget.html'
  h1,
  content,
  depth = 0, // 0 for root, 1 for subfolders (recommend/budget.html)
  schema = null,
  activeNav = ''
}) {
  const relPrefix = depth === 0 ? './' : '../'.repeat(depth);
  const fullCanonical = SITE_URL + canonicalPath;

  const defaultSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": `${SITE_URL}/`,
        "name": "ClashHub",
        "description": "专业中文机场节点推荐、评测与梯子VPN选购指南门户",
        "publisher": {
          "@type": "Organization",
          "name": "ClashHub Editorial Team",
          "url": `${SITE_URL}/`
        }
      },
      ...(schema ? (Array.isArray(schema) ? schema : [schema]) : [])
    ]
  };

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${keywords ? `<meta name="keywords" content="${keywords}">\n  ` : ''}<link rel="canonical" href="${fullCanonical}">
  <meta name="robots" content="index, follow">
  
  <!-- Open Graph / Bing Social -->
  <meta property="og:locale" content="zh_CN">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${fullCanonical}">
  <meta property="og:site_name" content="${SITE_NAME}">
  
  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">

  <!-- 纯原生样式与脚本 (严格相对路径) -->
  <link rel="stylesheet" href="${relPrefix}css/style.css">
  <script defer src="${relPrefix}js/main.js"></script>

  <!-- Schema.org JSON-LD -->
  <script type="application/ld+json">
${JSON.stringify(defaultSchema, null, 2)}
  </script>
</head>
<body>
  <!-- 顶部导航栏 -->
  <header class="site-header">
    <div class="container header-inner">
      <div class="header-left">
        <a href="${relPrefix}index.html" class="brand-logo">
          <span>ClashHub</span>
          <span class="brand-badge">2026节点指南</span>
        </a>
        
        <nav class="nav-desktop">
          <a href="${relPrefix}index.html" class="nav-link ${activeNav === 'home' ? 'active' : ''}">首页</a>
          <a href="${relPrefix}recommend/budget.html" class="nav-link ${activeNav === 'recommend' ? 'active' : ''}">机场推荐</a>
          <a href="${relPrefix}ranking/overall.html" class="nav-link ${activeNav === 'ranking' ? 'active' : ''}">节点排行</a>
          <a href="${relPrefix}compare/index.html" class="nav-link ${activeNav === 'compare' ? 'active' : ''}">在线对比</a>
          <a href="${relPrefix}guides/index.html" class="nav-link ${activeNav === 'guides' ? 'active' : ''}">配置教程</a>
          <a href="${relPrefix}blog/index.html" class="nav-link ${activeNav === 'blog' ? 'active' : ''}">行业干货</a>
        </nav>
      </div>

      <div class="header-right">
        <a href="${relPrefix}recommend/stable.html" class="nav-cta">防断连专线</a>
        <button class="mobile-toggle" aria-expanded="false" aria-label="展开导航菜单">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>

    <!-- 移动端抽屉菜单 -->
    <div class="mobile-menu">
      <a href="${relPrefix}index.html" class="mobile-nav-link">网站首页</a>
      <a href="${relPrefix}recommend/budget.html" class="mobile-nav-link">机场推荐专题</a>
      <a href="${relPrefix}ranking/overall.html" class="mobile-nav-link">综合排行榜</a>
      <a href="${relPrefix}compare/index.html" class="mobile-nav-link">机场在线横向对比</a>
      <a href="${relPrefix}guides/index.html" class="mobile-nav-link">客户端配置教程大全 (30篇)</a>
      <a href="${relPrefix}blog/index.html" class="mobile-nav-link">技术干货与避坑指南 (100篇)</a>
      <a href="${relPrefix}glossary/iepl-line.html" class="mobile-nav-link">技术词汇百科</a>
      <a href="${relPrefix}about/index.html" class="mobile-nav-link">关于我们与评测标准</a>
    </div>
  </header>

  <!-- 主要页面内容 -->
  <main>
    ${content}
  </main>

  <!-- 页脚 -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>ClashHub 资讯网</h4>
          <p style="font-size:0.85rem; line-height:1.6; margin-bottom:1rem;">
            面向国内用户的专业科学上网机场节点评测与资讯知识库。坚持客观严谨的测评体系，不夸大宣传，不推荐无保障的黑产小作坊，助力每一位用户选到称心如意的平价梯子与稳定专线。
          </p>
          <p style="font-size:0.8rem; color:#64748b;">
            主攻关键词：机场推荐 · 机场节点 · 性价比机场 · 梯子推荐 · vpn · vpn机场 · vpn节点 · vpn推荐
          </p>
        </div>
        
        <div class="footer-col">
          <h4>核心推荐</h4>
          <ul class="footer-links">
            <li><a href="${relPrefix}recommend/budget.html">低预算平价机场</a></li>
            <li><a href="${relPrefix}recommend/premium.html">高端企业级专线</a></li>
            <li><a href="${relPrefix}recommend/beginner.html">新手小白无门槛</a></li>
            <li><a href="${relPrefix}recommend/stable.html">稳定防断连梯子</a></li>
            <li><a href="${relPrefix}recommend/ai.html">ChatGPT/Claude专线</a></li>
            <li><a href="${relPrefix}recommend/streaming.html">4K流媒体超清解锁</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>工具与教程</h4>
          <ul class="footer-links">
            <li><a href="${relPrefix}compare/index.html">机场横向对比工具</a></li>
            <li><a href="${relPrefix}ranking/overall.html">综合评测排行榜</a></li>
            <li><a href="${relPrefix}ranking/value.html">性价比每GB榜单</a></li>
            <li><a href="${relPrefix}guides/windows.html">Windows客户端指南</a></li>
            <li><a href="${relPrefix}guides/android.html">Android手机端教程</a></li>
            <li><a href="${relPrefix}guides/ios.html">iOS小火箭Shadowrocket</a></li>
            <li><a href="${relPrefix}guides/macos.html">macOS电脑端配置</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>网站声明与政策</h4>
          <ul class="footer-links">
            <li><a href="${relPrefix}about/index.html">关于我们</a></li>
            <li><a href="${relPrefix}editorial-policy/index.html">编辑评测政策</a></li>
            <li><a href="${relPrefix}disclaimer/index.html">免责声明</a></li>
            <li><a href="${relPrefix}privacy-policy/index.html">隐私政策</a></li>
            <li><a href="${relPrefix}contact/index.html">联系与合作</a></li>
            <li><a href="${relPrefix}sitemap.xml">站点地图 (Sitemap)</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="disclosure-notice">
          <strong>推广收益披露：</strong>本站部分服务可能包含推广推荐链接（Affiliate Links）。当您通过本站链接购买服务时，本站可能会获得少量佣金，但绝不会增加您的实际购买成本。所有评测内容严格基于客观网络参数和实际使用体验，绝不因商业利益调整排名依据。
        </p>
        <p>© 2026 ClashHub.blog 版权所有 · 本站仅做计算机网络技术与跨国通信知识科普交流</p>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

// 导出模块
module.exports = {
  DOMAIN,
  SITE_URL,
  SITE_NAME,
  ensureDir,
  renderLayout
};
