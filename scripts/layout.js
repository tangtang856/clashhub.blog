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
        <!-- 联络我们专业按钮与弹出菜单 -->
        <div class="header-contact-wrap" id="headerContactWrap">
          <button type="button" class="nav-contact-btn" id="contactDropdownBtn" aria-expanded="false" aria-label="联系我们">
            <svg class="contact-btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>联络我们</span>
            <svg class="contact-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          <!-- 下拉卡片 -->
          <div class="contact-dropdown-panel" id="contactDropdownPanel">
            <div class="contact-panel-header">
              <div class="contact-panel-title">联络我们 · 商务与技术咨询</div>
              <div class="contact-panel-sub">Business Inquiry & Technical Support</div>
            </div>

            <div class="contact-channel-list">
              <!-- Telegram 通道 -->
              <div class="contact-channel-card">
                <div class="channel-icon-box tg-bg">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.99 1.27-5.62 3.72-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.75 3.98-1.73 6.64-2.88 7.97-3.44 3.79-1.6 4.58-1.88 5.09-1.89.11 0 .37.03.54.17.14.12.18.28.2.45-.02.07-.02.13-.03.22z"/>
                  </svg>
                </div>
                <div class="channel-main">
                  <div class="channel-top">
                    <span class="channel-label">Telegram 商务 / 客服</span>
                    <span class="channel-tag tag-tg">即时响应</span>
                  </div>
                  <div class="channel-id">@xintangtang</div>
                  <div class="channel-hint">即时咨询 · 商务入驻 · 独家优惠码索取</div>
                </div>
                <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="channel-btn tg-action">直达 TG ↗</a>
              </div>

              <!-- Gmail 通道 -->
              <div class="contact-channel-card">
                <div class="channel-icon-box mail-bg">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div class="channel-main">
                  <div class="channel-top">
                    <span class="channel-label">官方电子邮箱</span>
                    <span class="channel-tag tag-mail">正式洽谈</span>
                  </div>
                  <div class="channel-id">xintangtang888@gmail.com</div>
                  <div class="channel-hint">机场评测核验 · 稿件刊登 · 违规跑路举报</div>
                </div>
                <a href="mailto:xintangtang888@gmail.com" class="channel-btn mail-action">发邮件 ↗</a>
              </div>
            </div>

            <div class="contact-panel-footer">
              <span class="status-dot"></span> 专人轮值响应 · 周一至周日 09:00 - 23:00 (UTC+8)
            </div>
          </div>
        </div>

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
      <a href="${relPrefix}contact/index.html" class="mobile-nav-link" style="color:var(--color-primary); font-weight:700;">💬 联络我们 (Telegram / Gmail)</a>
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
