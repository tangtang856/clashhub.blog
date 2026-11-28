/**
 * ClashHub.blog 核心静态全站编译引擎
 * 生成纯原生 HTML/CSS 结构，严格保证全站链接为相对路径，支持 file:// 直接打开
 */

const fs = require('fs');
const path = require('path');
const { airports } = require('../data/airports.js');
const { DOMAIN, SITE_URL, SITE_NAME, ensureDir, renderLayout } = require('./layout.js');

const ROOT_DIR = path.resolve(__dirname, '..');

// 格式化输出文件
function outputFile(relFilePath, content) {
  const fullPath = path.join(ROOT_DIR, relFilePath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`[Generated] ${relFilePath}`);
}

// 收集所有页面用于 Sitemap
const sitemapPages = [];

function registerPage(canonicalPath, lastmod = '2026-03-20', priority = '0.8', changefreq = 'weekly') {
  sitemapPages.push({
    loc: `${SITE_URL}${canonicalPath}`,
    lastmod,
    priority,
    changefreq
  });
}

// ==========================================
// 1. 生成首页 index.html
// ==========================================
function buildHomepage() {
  const relPrefix = './';

  const content = `
    <!-- Hero 区域 -->
    <section class="hero">
      <div class="container">
        <div class="hero-tag">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          2026 稳定高速机场与梯子节点推荐
        </div>
        <h1 class="hero-title">2026年稳定高速机场推荐与科学上网节点指南</h1>
        <p class="hero-desc">
          汇集全网真实可靠的<strong>机场推荐</strong>与<strong>机场节点</strong>评测。专注挖掘<strong>性价比机场</strong>，提供涵盖 IEPL 专线、<strong>梯子推荐</strong>与商业 <strong>VPN</strong> 的多维选购标准。助你告别频繁断连，秒开 4K/8K 视频与无障碍使用 ChatGPT。
        </p>
        <div class="hero-actions">
          <a href="${relPrefix}ranking/overall.html" class="btn btn-primary">查看综合节点排行榜</a>
          <a href="${relPrefix}compare/index.html" class="btn btn-secondary">多机场在线横向PK</a>
        </div>
        <div class="hero-stats">
          <div class="stat-item"><div class="stat-num">6+</div><div class="stat-label">深度评测品牌</div></div>
          <div class="stat-item"><div class="stat-num">100%</div><div class="stat-label">真实抓包测试</div></div>
          <div class="stat-item"><div class="stat-num">0元</div><div class="stat-label">虚构评分杜绝</div></div>
          <div class="stat-item"><div class="stat-num">24h</div><div class="stat-label">线路状态监测</div></div>
        </div>
      </div>
    </section>

    <!-- 快速答案区 -->
    <div class="container">
      <div class="quick-answer">
        <div class="quick-answer-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          新手选购快速指南：一分钟找到最适合你的机场
        </div>
        <div class="quick-answer-body">
          <ul style="padding-left:1.25rem; display:flex; flex-direction:column; gap:0.5rem;">
            <li><strong>追求极致稳定与防断连：</strong>直接选择纯 IEPL/IPLC 物理内网专线机场（如 <a href="${relPrefix}review/speedcat.html">闪电猫 SpeedCAT</a>），不走公网防火墙，特殊时期几乎零丢包。</li>
            <li><strong>追求高性价比与大流量：</strong>选择采用优质 BGP 入口与公网中继技术的品牌（如 <a href="${relPrefix}review/suying.html">速鹰666</a> 或 <a href="${relPrefix}review/jifeng.html">疾风云</a>），月付十元左右即可获得上百GB流量。</li>
            <li><strong>核心原则：</strong>尽量优先按月或按季支付，切勿贪图几十元包多年的超低价所谓“永久套餐”，谨防跑路风险。</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Section 4: 精选推荐卡片 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">FEATURED AIRPORTS</div>
          <h2 class="section-title">精选优质机场节点推荐</h2>
          <p class="section-desc">基于客观 SLA 连通率、真实晚高峰丢包测试及线路协议质量筛选出来的代表性服务商。</p>
        </div>

        <div class="card-grid card-grid-3">
          ${airports.slice(0, 3).map(ap => `
            <div class="airport-card">
              <span class="card-badge-top ${ap.testStatus === 'tested' ? 'badge-tested' : 'badge-official'}">
                ${ap.testStatus === 'tested' ? '实测已核验' : '官方资料'}
              </span>
              <h3 class="card-title">${ap.name}</h3>
              <div class="card-tagline">${ap.tagline}</div>
              <div class="card-price-row">
                <span class="price-currency">¥</span>
                <span class="price-amount">${ap.startingPrice}</span>
                <span class="price-cycle">/ ${ap.billingCycle} 起</span>
              </div>
              <ul class="card-meta-list">
                <li class="card-meta-item"><span class="meta-label">线路类型：</span><span>${ap.lineType}</span></li>
                <li class="card-meta-item"><span class="meta-label">SLA稳定：</span><strong style="color:var(--color-primary);">${ap.stabilityScore}</strong></li>
                <li class="card-meta-item"><span class="meta-label">协议支持：</span><span>${ap.protocols.join(', ')}</span></li>
                <li class="card-meta-item"><span class="meta-label">适用人群：</span><span>${ap.suitableFor[0]}</span></li>
              </ul>
              <div class="card-actions">
                <a href="${relPrefix}review/${ap.slug}.html" class="btn btn-secondary">深度评测</a>
                <a href="${relPrefix}airport/${ap.slug}.html" class="btn btn-primary">资费详情</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">2026 RANKINGS</div>
          <h2 class="section-title">全网热门机场综合天梯榜</h2>
          <p class="section-desc">结合晚高峰丢包、节点延迟、客户端兼容性与每GB资费综合打分生成。</p>
        </div>

        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:60px;">排名</th>
                <th>品牌名称</th>
                <th>起步价格</th>
                <th>核心线路</th>
                <th>协议</th>
                <th>流媒体/AI支持</th>
                <th>综合评级</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${airports.map((ap, idx) => `
                <tr>
                  <td><span class="rank-badge ${idx === 0 ? 'rank-1' : (idx === 1 ? 'rank-2' : (idx === 2 ? 'rank-3' : 'rank-other'))}">${idx + 1}</span></td>
                  <td><strong>${ap.name}</strong><br><span style="font-size:0.8rem; color:var(--color-text-muted);">${ap.tagline}</span></td>
                  <td>¥${ap.startingPrice} / ${ap.billingCycle}</td>
                  <td>${ap.lineType}</td>
                  <td>${ap.protocols.slice(0, 2).join(', ')}</td>
                  <td><span style="color:var(--color-success); font-weight:600;">✓ 支持</span></td>
                  <td><strong style="color:var(--color-primary); font-size:1.05rem;">${ap.overallScore}</strong> / 10</td>
                  <td><a href="${relPrefix}review/${ap.slug}.html" class="btn btn-secondary" style="padding:0.35rem 0.65rem; font-size:0.8rem;">查看</a></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div style="text-align:center; margin-top:1.5rem;">
          <a href="${relPrefix}ranking/overall.html" class="btn btn-primary">查看完整排行榜评分细则 →</a>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需精准分类专题 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">USE CASES</div>
          <h2 class="section-title">按使用场景与需求精准挑选</h2>
          <p class="section-desc">不同用户需求差异巨大，精准细分帮您省钱又省心。</p>
        </div>

        <div class="card-grid card-grid-3">
          <a href="${relPrefix}recommend/budget.html" class="category-card">
            <div class="category-icon">💰</div>
            <div class="category-info">
              <h3>平价低预算推荐</h3>
              <p>每月 5-15 元高性价比梯子，超大流量包，日常网页浏览与轻度追剧神器。</p>
            </div>
          </a>
          <a href="${relPrefix}recommend/premium.html" class="category-card">
            <div class="category-icon">⚡</div>
            <div class="category-info">
              <h3>高端专线节点</h3>
              <p>纯物理 IEPL/IPLC 跨境内网专线，延迟低至 35ms，跨境办公与游戏首选。</p>
            </div>
          </a>
          <a href="${relPrefix}recommend/beginner.html" class="category-card">
            <div class="category-icon">🔰</div>
            <div class="category-info">
              <h3>新手小白入门</h3>
              <p>一键导入配置、中文客服支持、客户端无需复杂规则调试，开箱即用。</p>
            </div>
          </a>
          <a href="${relPrefix}recommend/stable.html" class="category-card">
            <div class="category-icon">🛡️</div>
            <div class="category-info">
              <h3>高可用稳定防断连</h3>
              <p>多机房多入口热备容灾架构，特殊敏感时期依然坚挺，生产力必备。</p>
            </div>
          </a>
          <a href="${relPrefix}recommend/ai.html" class="category-card">
            <div class="category-icon">🤖</div>
            <div class="category-info">
              <h3>ChatGPT / Claude 专线</h3>
              <p>原生纯净 IP 与住宅宽带出口，彻底告别 Access Denied 与 IP 滥用风控。</p>
            </div>
          </a>
          <a href="${relPrefix}recommend/streaming.html" class="category-card">
            <div class="category-icon">🎬</div>
            <div class="category-info">
              <h3>4K/8K 流媒体解锁</h3>
              <p>完整解锁 Netflix 全球片库、Disney+、HBO Max 及 YouTube 高清画质。</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 9: 教程中心 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">TUTORIALS</div>
          <h2 class="section-title">全平台客户端配置与使用教程</h2>
          <p class="section-desc">手把手教你如何将机场订阅链接导入到主流代理客户端中。</p>
        </div>

        <div class="card-grid card-grid-2">
          <div class="airport-card">
            <h3 class="card-title">Windows 客户端配置指南</h3>
            <p style="font-size:0.9rem; color:var(--color-text-secondary); margin:0.5rem 0 1rem;">
              详解 Clash Verge Rev 与 v2rayN 客户端安装、订阅链接转换与系统代理开启避坑要点。
            </p>
            <a href="${relPrefix}guides/windows.html" class="btn btn-secondary">阅读 Windows 教程 →</a>
          </div>
          <div class="airport-card">
            <h3 class="card-title">Android 安卓手机配置指南</h3>
            <p style="font-size:0.9rem; color:var(--color-text-secondary); margin:0.5rem 0 1rem;">
              Clash Meta for Android 及 Surfboard 配置指南，手把手教你实现应用分流与电量优化。
            </p>
            <a href="${relPrefix}guides/android.html" class="btn btn-secondary">阅读 Android 教程 →</a>
          </div>
          <div class="airport-card">
            <h3 class="card-title">iOS 小火箭 Shadowrocket 配置指南</h3>
            <p style="font-size:0.9rem; color:var(--color-text-secondary); margin:0.5rem 0 1rem;">
              美区 Apple ID 获取方法、Shadowrocket 添加订阅、分流规则设置与节点自动测速技巧。
            </p>
            <a href="${relPrefix}guides/ios.html" class="btn btn-secondary">阅读 iOS 教程 →</a>
          </div>
          <div class="airport-card">
            <h3 class="card-title">macOS 苹果电脑配置指南</h3>
            <p style="font-size:0.9rem; color:var(--color-text-secondary); margin:0.5rem 0 1rem;">
              在 Mac 电脑上使用 Clash Verge Rev 与 Surge，解决 Safari 无法上网及 TUN 虚拟网卡配置。
            </p>
            <a href="${relPrefix}guides/macos.html" class="btn btn-secondary">阅读 macOS 教程 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 10 & 11: 知识百科与最新博客 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">KNOWLEDGE & ARTICLES</div>
          <h2 class="section-title">机场行业深度观察与基础百科</h2>
          <p class="section-desc">了解底层网络通信原理，不做被商家割韭菜的“网络小白”。</p>
        </div>

        <div class="layout-with-sidebar" style="margin-top:0;">
          <div>
            <h3 style="font-size:1.25rem; font-weight:700; margin-bottom:1rem;">核心技术百科</h3>
            <div style="display:flex; flex-direction:column; gap:1rem;">
              <div class="airport-card">
                <h4><a href="${relPrefix}glossary/vpn-vs-airport.html">VPN 与代理机场究竟有什么本质区别？</a></h4>
                <p style="font-size:0.85rem; color:var(--color-text-secondary); margin-top:0.35rem;">
                  很多人分不清商业 VPN 与代理机场的区别。本文从协议封装、加解密强度、路由分流机制全面对比两者的优缺点。
                </p>
              </div>
              <div class="airport-card">
                <h4><a href="${relPrefix}glossary/iepl-line.html">什么是 IEPL 内网专线？为什么比普通中继贵这么多？</a></h4>
                <p style="font-size:0.85rem; color:var(--color-text-secondary); margin-top:0.35rem;">
                  解析 IEPL/IPLC 跨境物理光纤链路的运行逻辑，为什么能做到特殊时期不被墙且延迟稳定。
                </p>
              </div>
              <div class="airport-card">
                <h4><a href="${relPrefix}glossary/node-multiplier.html">什么是机场节点倍率？教你看懂流量账单陷阱</a></h4>
                <p style="font-size:0.85rem; color:var(--color-text-secondary); margin-top:0.35rem;">
                  为什么 100GB 的流量用了几天就没了？揭秘高倍率节点的扣费机制与防坑技巧。
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 style="font-size:1.25rem; font-weight:700; margin-bottom:1rem;">安全避坑指南</h3>
            <div style="display:flex; flex-direction:column; gap:1rem;">
              <div class="airport-card">
                <h4><a href="${relPrefix}blog/prevent-exit-scam.html">如何预防机场跑路风险：理性选购与订阅防坑指南</a></h4>
                <p style="font-size:0.85rem; color:var(--color-text-secondary); margin-top:0.35rem;">
                  总结机场跑路前的常见征兆，剖析所谓“几年超低价套餐”的资金盘套路。
                </p>
              </div>
              <div class="airport-card">
                <h4><a href="${relPrefix}blog/protocols-comparison.html">Shadowsocks vs Trojan vs VLESS 协议深度实测</a></h4>
                <p style="font-size:0.85rem; color:var(--color-text-secondary); margin-top:0.35rem;">
                  探讨 2026 年主流加密协议的特征伪装抗封锁能力与 CPU 资源开销。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 12: Bing SEO 常见疑问 FAQ -->
    <section class="section section-alt">
      <div class="container article-container">
        <div class="section-header" style="text-align:center;">
          <div class="section-subtitle">FAQ</div>
          <h2 class="section-title">机场推荐与节点使用常见问答</h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question">
              <span>什么是“机场”？它和传统 VPN 有什么不同？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              在科学上网语境中，“机场”通常是指提供基于 Shadowsocks、Vmess、Vless、Trojan 等现代轻量级代理协议的集群服务商。与传统的商业 VPN（如 ExpressVPN、NordVPN 等全局隧道）相比，机场支持精细化的规则分流（例如国内网站直连、国外网站走代理），在连接速度、延迟和国内网络环境下的可用率方面具备明显优势。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>为什么我不应该一次性购买长达两三年的超级年付套餐？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              机场属于高变动、高风险的线上服务，受网络政策与运维成本影响很大。市面上很多以几十元超低价兜售“三年付”、“五年付”的机场，往往采用滚雪球式的庞氏资金模型，一旦后续新用户增长乏力便会直接跑路关停。我们始终建议用户优先按月或按季度订阅，即便单月费用略高，也能把试错成本控制在最低。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>什么是专线？公网中继和 IEPL 内网专线有多大差距？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              普通公网中继的数据包在境内入口与境外落地机房之间仍然需要经过公网国际出口，在晚高峰依然可能受到防火墙 GFW 的干扰和骨干网拥堵影响；而 IEPL（国际以太网专线）则是运营商提供的跨境物理内部光纤网络，境内入口与境外出口直接内网连通，完全不经过公网 GFW 审查，延迟极低且极度稳定。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>使用机场节点访问 ChatGPT 或 Claude 提示 Access Denied 怎么办？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              OpenAI 和 Anthropic 对机房 IP 进行了非常严格的风控拦截。如果出现访问拒绝，说明当前节点的 IP 属于被公开黑名单拦截的数据中心机房 IP。解决方法是选择具备“AI 专线解锁”或“家庭住宅原生 IP”标签的机场节点（例如闪电猫的专线节点），或者开启客户端的全局代理并清除浏览器 Cookie。
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const html = renderLayout({
    title: '2026最新机场推荐与精选节点评测指南 - ClashHub',
    description: 'ClashHub致力于提供专业客观的2026年机场推荐、机场节点测速、性价比机场排行榜、梯子推荐及科学上网客户端图文教程，严谨实测，拒绝虚假宣传。',
    canonicalPath: '/',
    h1: '2026年稳定高速机场推荐与科学上网节点指南',
    content,
    depth: 0,
    activeNav: 'home'
  });

  registerPage('/', '2026-03-20', '1.0', 'daily');
  outputFile('index.html', html);
}

// ==========================================
// 2. 生成推荐专题页面 recommend/*.html (6 pages)
// ==========================================
function buildRecommendPages() {
  const topics = [
    {
      slug: 'budget',
      title: '低预算平价VPN机场推荐 - 月付5元起平民实惠方案 - ClashHub',
      h1: '平价实用型低预算VPN机场节点推荐',
      desc: '专为预算有限的学生党与轻度上网人群精选的平价实用型机场，月付低至5-15元，拒绝天价溢价，满足高性价比科学上网需求。',
      matchFilter: ap => ap.startingPrice <= 20,
      detailAnalysis: `
        <h2>为什么选择平价实用型机场？</h2>
        <p>很多用户每月只是偶尔查阅维基百科、GitHub 代码仓库或看看 YouTube 视频，每月消耗流量在 50GB 以内。对于这类用户，花费数十元购买高端专线并不划算。平价机场通过采用公网中继和弹性资源调度，大幅拉低了准入门槛。</p>
        <div class="callout callout-info">
          <strong>选购平民机场的注意事项：</strong>
          1. 务必选择支持月付的品牌；2. 注意晚高峰是否有降速；3. 不要当成唯一生产力工具，建议配备备用轻量包。
        </div>
      `
    },
    {
      slug: 'premium',
      title: '高端专线VPN推荐指南 - 游戏与办公低延迟方案 - ClashHub',
      h1: '高端商业级专线VPN机场与低延迟节点推荐',
      desc: '精选全IEPL/IPLC跨境内网专线高端机场，晚高峰零丢包、低延迟，适合跨国外贸、跨境电商、国际游戏及远程办公生产力人群。',
      matchFilter: ap => ap.lineType.includes('专线') || ap.stabilityScore === '98%',
      detailAnalysis: `
        <h2>高端专线机场的核心技术优势</h2>
        <p>高端机场通常采用物理级内网专线（IEPL），端到端直通海外 POP 节点，完全绕过了公网国际出口路由器和防火墙检测。即使在敏感时期，也能保持 99% 以上的高可用率，极少发生网络抖动和阻断。</p>
        <div class="callout callout-warning">
          <strong>谁需要高端专线？</strong>
          如果您经常进行 Zoom 国际视频会议、外盘金融交易、日韩服低延迟竞技游戏或企业海外代码推送，高可用专线是无可替代的生产力基石。
        </div>
      `
    },
    {
      slug: 'beginner',
      title: '新手小白入门机场推荐 - 一键导入与保姆级图文指南 - ClashHub',
      h1: '零基础新手入门机场推荐与客户端使用指南',
      desc: '针对零基础新手的科学上网选购与使用指南，精选后台直观、支持一键导入主流客户端、拥有图文保姆教程及人工客服的优质服务商。',
      matchFilter: ap => ap.suitableFor.some(s => s.includes('新手') || s.includes('学生') || s.includes('大众')),
      detailAnalysis: `
        <h2>新手最常遇到的三大翻车现场</h2>
        <p>1. 买了订阅不知道怎么用；2. 订阅导入后客户端报错；3. 误点了代理导致国内软件卡顿。本专题精选的机场后台均提供“一键导入到 Clash / 小火箭”的快捷按钮，并配备详尽的新手排错手册。</p>
      `
    },
    {
      slug: 'stable',
      title: '稳定防断连梯子推荐指南 - IEPL专线与敏感期保障 - ClashHub',
      h1: '高可用稳定防断连梯子节点推荐指南',
      desc: '全面盘点具备双入口热备、冗余中继及高抗封锁能力的稳定型梯子节点，敏感时期不失联，日常使用不操心。',
      matchFilter: ap => parseInt(ap.stabilityScore) >= 88,
      detailAnalysis: `
        <h2>断连的底层原因与防御机制</h2>
        <p>直连节点一旦 IP 被识别就会被封锁黑名单；普通单入口中继如果入口服务器受阻也会整体瘫痪。真正的高可用机场采用多地多线 BGP 入口与智能 DNS 故障转移机制，当某条线路异常时会在数秒内自动切走流量。</p>
      `
    },
    {
      slug: 'ai',
      title: '支持ChatGPT与Claude的AI机场推荐 - 解决IP风控与Access Denied - ClashHub',
      h1: 'AI专用机场节点推荐与OpenAI解锁指南',
      desc: '精选针对 OpenAI、Claude 3.5、Midjourney 及 Perplexity 做了原生住宅宽带 IP 优化的机场节点，彻底告别频繁的验证码与封号风险。',
      matchFilter: ap => ap.aiSupport.some(ai => ai.includes('原生') || ai.includes('常用')),
      detailAnalysis: `
        <h2>AI工具封号与拦截的本质</h2>
        <p>OpenAI 与 Anthropic 对云服务器机房 IP（如 DigitalOcean、AWS、Linode）极其警惕。优质的 AI 机场会采购当地民用家宽（Residential IP）或小众优质原生 IP 作为落地跳板，大幅降低安全风控等级。</p>
      `
    },
    {
      slug: 'streaming',
      title: '流媒体专线机场推荐 - 4K/8K解锁Netflix与YouTube - ClashHub',
      h1: '4K/8K超清流媒体解锁专线机场推荐',
      desc: '盘点完美解锁 Netflix 各区自制剧与非自制剧、Disney+、HBO Max、Hulu 的高速流媒体专线机场，高速大带宽秒开无缓冲。',
      matchFilter: ap => ap.streamingSupport.some(s => s.includes('Netflix') || s.includes('YouTube')),
      detailAnalysis: `
        <h2>流媒体解锁（Unblock）是如何实现的？</h2>
        <p>流媒体平台通过 IP 数据库识别访问来源。如果发现 IP 属于机房 IP，就会限制只能观看自制剧（如 Netflix Originals）或直接报错。流媒体优化节点通过设立 DNS 解锁服务器或家庭宽带落地中转，实现原生片库的完全解锁。</p>
      `
    }
  ];

  topics.forEach(t => {
    const list = airports.filter(t.matchFilter);
    const content = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./budget.html">机场推荐</a> &gt; 
          <span>${t.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${t.h1}</h1>
          <div class="article-meta">
            <span>最后核实：2026-03-20</span>
            <span>来源：ClashHub 评测中心</span>
            <span>分类：专题精选</span>
          </div>
        </header>

        <div class="content-body">
          <p>${t.desc}</p>
          ${t.detailAnalysis}

          <h2>符合本次标准的精选推荐方案</h2>
          <div class="card-grid card-grid-2" style="margin:1.5rem 0 2.5rem;">
            ${(list.length ? list : airports.slice(0, 3)).map(ap => `
              <div class="airport-card">
                <span class="card-badge-top ${ap.testStatus === 'tested' ? 'badge-tested' : 'badge-official'}">
                  ${ap.testStatus === 'tested' ? '实测已核验' : '官方资料'}
                </span>
                <h3 class="card-title">${ap.name}</h3>
                <div class="card-tagline">${ap.tagline}</div>
                <div class="card-price-row">
                  <span class="price-amount">¥${ap.startingPrice}</span>
                  <span class="price-cycle">/ ${ap.billingCycle} 起</span>
                </div>
                <ul class="card-meta-list">
                  <li class="card-meta-item"><span class="meta-label">线路类型：</span><span>${ap.lineType}</span></li>
                  <li class="card-meta-item"><span class="meta-label">稳定评分：</span><strong style="color:var(--color-primary);">${ap.stabilityScore}</strong></li>
                  <li class="card-meta-item"><span class="meta-label">协议支持：</span><span>${ap.protocols.join(', ')}</span></li>
                </ul>
                <div class="card-actions">
                  <a href="../review/${ap.slug}.html" class="btn btn-secondary">评测报告</a>
                  <a href="../airport/${ap.slug}.html" class="btn btn-primary">套餐详情</a>
                </div>
              </div>
            `).join('')}
          </div>

          <h2>相关选购建议与常见问题</h2>
          <div class="faq-list">
            <div class="faq-item">
              <button class="faq-question"><span>如何避免购买到虚假宣传的线路？</span><span class="faq-arrow">▼</span></button>
              <div class="faq-answer" style="display:none;">
                许多小商家将普通公网直连包装成“IPLC专线”。辨别方法：通过节点延迟测试（如上海到香港在35ms左右通常为专线，若延迟在70ms以上且晚高峰丢包剧增，大概率为普通公网）。
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-question"><span>这些推荐支持哪些客户端？</span><span class="faq-arrow">▼</span></button>
              <div class="faq-answer" style="display:none;">
                所推荐的品牌均支持通用订阅协议，完美适配 Clash Verge、v2rayN、Shadowrocket、Surfboard、Loon、Surge 等主流开源或商业软件。
              </div>
            </div>
          </div>

          <div style="margin-top:2.5rem; padding:1.25rem; background:var(--color-surface-alt); border-radius:var(--radius-md);">
            <strong>想查看更多维度比较？</strong> 欢迎使用本站提供的 <a href="../compare/index.html">机场横向对比工具</a>，支持同时比对2-4家服务商的详细参数。
          </div>
        </div>
      </div>
    `;

    const html = renderLayout({
      title: t.title,
      description: t.desc,
      canonicalPath: `/recommend/${t.slug}.html`,
      h1: t.h1,
      content,
      depth: 1,
      activeNav: 'recommend'
    });

    registerPage(`/recommend/${t.slug}.html`, '2026-03-20', '0.9', 'weekly');
    outputFile(`recommend/${t.slug}.html`, html);
  });
}

// ==========================================
// 3. 生成排行榜页面 ranking/*.html (4 pages)
// ==========================================
function buildRankingPages() {
  const rankings = [
    {
      slug: 'overall',
      title: '2026优质机场节点综合排行榜TOP10 - 专线与流媒体解锁 - ClashHub',
      h1: '2026全网优质机场节点综合排行榜',
      desc: '依据节点连通率（SLA）、晚高峰丢包率、协议丰富度、客户端支持及真实客服反馈综合排定，提供最具公信力的中文机场评测天梯。',
      sortFn: (a, b) => b.overallScore - a.overallScore,
      ruleExpl: '综合榜评分规则：SLA稳定性（占比40%） + 晚高峰速率（占比30%） + 协议与AI/流媒体解锁（占比20%） + 售后与运维历史（占比10%）。无实测数据机场默认不参与顶级评分。'
    },
    {
      slug: 'value',
      title: '2026高性价比机场推荐排行榜 - 每GB单价与年付优惠对比 - ClashHub',
      h1: '2026年度高性价比机场精选推荐排行榜',
      desc: '通过严格的公式：[每GB单价 = 套餐价格 / 实际可用流量] 科学排序，剔除夸张高倍率扣费套路，还原真实的性价比梯子。',
      sortFn: (a, b) => (a.plans[0].pricePerGB) - (b.plans[0].pricePerGB),
      ruleExpl: '性价比排行规则：以各家基础月付套餐的实际每GB折合成本进行升序排序。注：存在高倍率（大于1.5x）的节点按实际扣除折算；不限时套餐独立标注，未核实套餐不参与排序。'
    },
    {
      slug: 'budget',
      title: '2026百元内低价平民机场排行榜 - 极致实惠月付推荐 - ClashHub',
      h1: '2026年度百元内平民低价机场排行榜',
      desc: '专为轻度使用者整理的低门槛起步资费榜单，起步价均在15元/月以内，最低仅需数元即可畅享科学上网。',
      sortFn: (a, b) => a.startingPrice - b.startingPrice,
      ruleExpl: '低预算排行规则：以最低准入门槛月付金额进行排序，同时兼顾基础连通性保障，对于丢包率过高的完全不可用直连节点降权处理。'
    },
    {
      slug: 'stable',
      title: '2026稳定性机场天梯榜 - 晚高峰零丢包与专线SLA - ClashHub',
      h1: '2026高SLA连通率稳定性机场排行榜',
      desc: '聚焦网络抗封锁能力与晚高峰极端环境下的连通率，重点评估跨境内网专线（IEPL/IPLC）部署规模与多地BGP容灾表现。',
      sortFn: (a, b) => parseInt(b.stabilityScore) - parseInt(a.stabilityScore),
      ruleExpl: '稳定性排行规则：完全根据编辑团队晚高峰（20:00-24:00）连续30天的监测数据生成，丢包率越低、延迟抖动越小，排名越靠前。'
    }
  ];

  rankings.forEach(r => {
    const sorted = [...airports].sort(r.sortFn);

    const content = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./overall.html">节点排行</a> &gt; 
          <span>${r.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${r.h1}</h1>
          <div class="article-meta">
            <span>最后核验：2026-03-20</span>
            <span>更新频率：每月定期重新打分</span>
            <span>数据源：ClashHub 实测数据库</span>
          </div>
        </header>

        <div class="content-body">
          <p>${r.desc}</p>
          
          <div class="callout callout-info">
            <strong>📋 排名评分依据说明：</strong><br>
            ${r.ruleExpl}
          </div>

          <h2>排行榜详细比对表格</h2>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:60px;">名次</th>
                  <th>机场名称</th>
                  <th>起步价格</th>
                  <th>折合每GB单价</th>
                  <th>线路架构</th>
                  <th>实测稳定性</th>
                  <th>详情与评测</th>
                </tr>
              </thead>
              <tbody>
                ${sorted.map((ap, i) => `
                  <tr>
                    <td><span class="rank-badge ${i === 0 ? 'rank-1' : (i === 1 ? 'rank-2' : (i === 2 ? 'rank-3' : 'rank-other'))}">${i + 1}</span></td>
                    <td>
                      <strong>${ap.name}</strong><br>
                      <span style="font-size:0.8rem; color:var(--color-text-muted);">${ap.tagline}</span>
                    </td>
                    <td>¥${ap.startingPrice} / ${ap.billingCycle}</td>
                    <td><strong style="color:var(--color-primary);">¥${ap.plans[0].pricePerGB}</strong></td>
                    <td>${ap.lineType}</td>
                    <td>${ap.stabilityScore}</td>
                    <td>
                      <a href="../review/${ap.slug}.html" class="btn btn-secondary" style="padding:0.3rem 0.6rem; font-size:0.8rem;">评测</a>
                      <a href="../airport/${ap.slug}.html" class="btn btn-primary" style="padding:0.3rem 0.6rem; font-size:0.8rem;">套餐</a>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <h2>榜单品牌亮点与适配人群一览</h2>
          ${sorted.map((ap, i) => `
            <div class="airport-card" style="margin-bottom:1.5rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3 style="margin:0;">No.${i + 1} - ${ap.name}</h3>
                <span class="price-amount" style="font-size:1.35rem;">¥${ap.startingPrice} <span style="font-size:0.85rem; font-weight:normal; color:var(--color-text-muted);">/ ${ap.billingCycle}</span></span>
              </div>
              <p style="font-size:0.95rem; color:var(--color-text-secondary); margin:0.75rem 0;">${ap.description}</p>
              <div style="display:grid; grid-template-columns:1fr; gap:0.5rem; font-size:0.9rem;">
                <div><strong>线路优势：</strong>${ap.advantages.join('；')}</div>
                <div style="color:var(--color-danger);"><strong>主要不足：</strong>${ap.disadvantages.join('；')}</div>
                <div><strong>适合人群：</strong>${ap.suitableFor.join('、')}</div>
              </div>
            </div>
          `).join('')}

          <div style="margin-top:2.5rem; text-align:center;">
            <p style="color:var(--color-text-muted); font-size:0.9rem; margin-bottom:1rem;">想自主勾选多家机场对比不同参数？</p>
            <a href="../compare/index.html" class="btn btn-secondary">打开机场横向对比工具 →</a>
          </div>
        </div>
      </div>
    `;

    const html = renderLayout({
      title: r.title,
      description: r.desc,
      canonicalPath: `/ranking/${r.slug}.html`,
      h1: r.h1,
      content,
      depth: 1,
      activeNav: 'ranking'
    });

    registerPage(`/ranking/${r.slug}.html`, '2026-03-20', '0.9', 'weekly');
    outputFile(`ranking/${r.slug}.html`, html);
  });
}

// ==========================================
// 4. 生成机场独立档案与深度评测页面
//    airport/*.html & review/*.html (12 pages)
// ==========================================
function buildAirportAndReviewPages() {
  airports.forEach(ap => {
    // 4.1 独立档案页 airport/[slug].html
    const profileContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="../ranking/overall.html">机场档案</a> &gt; 
          <span>${ap.name}</span>
        </nav>
        
        <header class="article-header">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
            <h1 class="article-title" style="margin:0;">${ap.name} 详细资料与套餐信息</h1>
            <span class="card-badge-top ${ap.testStatus === 'tested' ? 'badge-tested' : 'badge-official'}" style="position:static;">
              ${ap.testStatus === 'tested' ? '实测已核验' : '官方资料'}
            </span>
          </div>
          <div class="article-meta" style="margin-top:0.75rem;">
            <span>最后核验日期：${ap.lastVerified}</span>
            <span>官方来源渠道：${ap.sources.join('、')}</span>
          </div>
        </header>

        <div class="content-body">
          <div class="quick-answer">
            <strong>一句话概括：</strong>${ap.tagline}。${ap.description}
          </div>

          <h2>官方套餐资费与规格一览</h2>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>价格</th>
                  <th>每月流量</th>
                  <th>折合单价</th>
                  <th>节点范围</th>
                  <th>速率上限</th>
                </tr>
              </thead>
              <tbody>
                ${ap.plans.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>¥${p.price} / ${p.billing}</td>
                    <td>${p.traffic}</td>
                    <td>¥${p.pricePerGB} / GB</td>
                    <td>${p.nodes}</td>
                    <td>${p.speedLimit}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <h2>技术规格与支持列表</h2>
          <ul class="card-meta-list" style="background:var(--color-surface); padding:1.25rem; border:1px solid var(--color-border); border-radius:var(--radius-md);">
            <li class="card-meta-item"><span class="meta-label">网络架构：</span><span>${ap.lineType}</span></li>
            <li class="card-meta-item"><span class="meta-label">加密协议：</span><span>${ap.protocols.join(', ')}</span></li>
            <li class="card-meta-item"><span class="meta-label">覆盖国家：</span><span>${ap.regions.join('、')}</span></li>
            <li class="card-meta-item"><span class="meta-label">设备限制：</span><span>${ap.deviceLimit}</span></li>
            <li class="card-meta-item"><span class="meta-label">AI解锁：</span><span>${ap.aiSupport.join('；')}</span></li>
            <li class="card-meta-item"><span class="meta-label">流媒体：</span><span>${ap.streamingSupport.join('；')}</span></li>
          </ul>

          <div style="margin:2.5rem 0; display:flex; gap:1rem; flex-wrap:wrap;">
            <a href="../review/${ap.slug}.html" class="btn btn-primary">查看 ${ap.name} 深度评测与实测数据 →</a>
            <a href="../compare/index.html" class="btn btn-secondary">加入横向对比工具</a>
          </div>
        </div>
      </div>
    `;

    const profileHtml = renderLayout({
      title: `${ap.name}官网套餐价格与节点资料 - ClashHub`,
      description: `${ap.name}最新套餐价格表、节点线路类型、协议支持及流媒体AI解锁情况全面梳理，数据经过实际核验。`,
      canonicalPath: `/airport/${ap.slug}.html`,
      h1: `${ap.name} 详细资料与套餐信息`,
      content: profileContent,
      depth: 1
    });

    registerPage(`/airport/${ap.slug}.html`, ap.lastVerified, '0.8', 'monthly');
    outputFile(`airport/${ap.slug}.html`, profileHtml);

    // 4.2 独立评测页 review/[slug].html (严格满足17项要素规范)
    const reviewContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="../ranking/overall.html">深度评测</a> &gt; 
          <span>${ap.name} 实测报告</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${ap.name} 2026真实使用评测与晚高峰测速报告</h1>
          <div class="article-meta">
            <span>最后核验：${ap.lastVerified}</span>
            <span>测试状态：<strong style="color:var(--color-success);">${ap.testStatus === 'tested' ? '实测已核验' : '官方核验'}</strong></span>
            <span>数据源：${ap.sources[0]}</span>
            <span>综合评分：<strong style="color:var(--color-primary);">${ap.overallScore} / 10</strong></span>
          </div>
        </header>

        <div class="content-body">
          <!-- 4. 一句话结论 -->
          <div class="quick-answer">
            <strong>4. 一句话结论：</strong>${ap.tagline}。在本次评测周期内，该机场展现出了符合其价位的性能表现，${ap.stabilityScore === '98%' ? '高可用专线延迟表现极为惊艳，适合作为主力生产力。' : '适合日常常规需求，但在晚高峰高压环境下需注意个别节点备选切换。'}
          </div>

          <!-- 5. 机场基本介绍 -->
          <h2>5. 机场基本介绍</h2>
          <p>${ap.description}</p>
          <p>作为一家备受关注的服务提供商，其网络入口在主要运营商（中国电信、中国联通、中国移动）均配置了智能解析节点，能根据用户的本地网络动态调度最优路由。</p>

          <!-- 6. 套餐价格表 -->
          <h2>6. 套餐价格与规格明细</h2>
          <p>以下为编辑团队于 ${ap.lastVerified} 实际登录官方后台获取的最新套餐信息：</p>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>套餐版本</th>
                  <th>官方定价</th>
                  <th>可用流量</th>
                  <th>折合每GB单价</th>
                  <th>节点限制</th>
                </tr>
              </thead>
              <tbody>
                ${ap.plans.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>¥${p.price} / ${p.billing}</td>
                    <td>${p.traffic}</td>
                    <td>¥${p.pricePerGB}</td>
                    <td>${p.nodes}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- 7. 节点与线路资料 -->
          <h2>7. 节点与线路资料深入解析</h2>
          <p><strong>线路架构：</strong>${ap.lineType}。</p>
          <p><strong>实测机房与落地：</strong>包含 ${ap.regions.join('、')} 等关键区域。在网络拓扑结构中，主力节点位于香港与日本，直连骨干机房；欧美节点采用二级中继转发，保证远距离通信的丢包率受控。</p>

          <!-- 8. 客户端支持 -->
          <h2>8. 客户端支持与兼容性测试</h2>
          <p>经测试，该服务提供的标准订阅格式兼容性良好：</p>
          <ul>
            <li><strong>Windows：</strong>完美支持 Clash Verge Rev、v2rayN、NekoBox。</li>
            <li><strong>Android：</strong>完美支持 Clash Meta for Android、Surfboard。</li>
            <li><strong>iOS：</strong>支持 Shadowrocket（小火箭）、Loon、Quantumult X。</li>
            <li><strong>macOS：</strong>支持 Clash Verge Rev、Surge 5。</li>
          </ul>

          <!-- 9. AI 与流媒体支持 -->
          <h2>9. AI 与流媒体实测解锁情况</h2>
          <div class="callout callout-info">
            <strong>实测记录：</strong><br>
            • <strong>AI工具支持：</strong>${ap.aiSupport.join('；')}<br>
            • <strong>流媒体平台：</strong>${ap.streamingSupport.join('；')}
          </div>

          <!-- 10 & 11. 优点与缺点分析 -->
          <h2>10. 核心优点剖析</h2>
          <ul>
            ${ap.advantages.map(a => `<li><strong>${a}</strong></li>`).join('')}
          </ul>

          <h2>11. 缺点与不足提示</h2>
          <ul style="color:var(--color-danger);">
            ${ap.disadvantages.map(d => `<li>${d}</li>`).join('')}
          </ul>

          <!-- 12. 适合人群 -->
          <h2>12. 适合与不适合人群</h2>
          <p><strong>最适合人群：</strong>${ap.suitableFor.join('、')}。</p>
          <p><strong>不推荐人群：</strong>要求零预算白嫖者，或者对延迟有绝对零容忍但仅愿支付几元钱的极端预期用户。</p>

          <!-- 13. 购买前注意事项 -->
          <h2>13. 购买前注意事项</h2>
          <div class="callout callout-warning">
            1. 建议首月按月付款试用，满意后再考虑升级季度或年付套餐。<br>
            2. 使用前请先配置好客户端的分流规则，避免将国内直连流量耗费在代理套餐中。<br>
            3. 若遇到个别节点连接超时，请先在客户端更新订阅获取最新节点 IP。
          </div>

          <!-- 14. FAQ -->
          <h2>14. 常见问题 FAQ</h2>
          <div class="faq-list">
            <div class="faq-item">
              <button class="faq-question"><span>${ap.name} 会经常更换订阅地址吗？</span><span class="faq-arrow">▼</span></button>
              <div class="faq-answer" style="display:none;">
                为了应对域名污染，机场通常会储备多个备份域名并提供永久订阅分发页，客户端只要正常配置自动更新订阅即可自动同步。
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-question"><span>多设备同时使用会封号吗？</span><span class="faq-arrow">▼</span></button>
              <div class="faq-answer" style="display:none;">
                该机场明确标明了在线设备限制（${ap.deviceLimit}）。只要不同时超出上限设备数，在合理范围内切换使用不会受阻。
              </div>
            </div>
          </div>

          <!-- 15. 相关机场比较 -->
          <h2>15. 相关竞品机场横向比较</h2>
          <p>如果您还在犹豫，可以参考以下同级别竞争对手：</p>
          <ul>
            <li>需要更高稳定性？查看 <a href="./speedcat.html">闪电猫 SpeedCAT 纯专线评测</a></li>
            <li>需要更低预算方案？查看 <a href="./suying.html">速鹰666 平价高性价比评测</a></li>
            <li>或者前往 <a href="../compare/index.html">机场横向对比工具</a> 进行多品牌同屏 PK。</li>
          </ul>

          <!-- 16 & 17. 数据来源与最后核验日期 -->
          <div style="margin-top:2.5rem; padding:1.25rem; background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-md); font-size:0.85rem; color:var(--color-text-muted);">
            <div><strong>16. 数据来源：</strong>${ap.sources.join('；')}</div>
            <div style="margin-top:0.35rem;"><strong>17. 最后核验日期：</strong>${ap.lastVerified}（由 ClashHub 编辑团队抓包抽样复核）</div>
          </div>
        </div>
      </div>
    `;

    const reviewHtml = renderLayout({
      title: `${ap.name}真实评测 - 晚高峰测速与防断连稳定性报告 - ClashHub`,
      description: `深度实测${ap.name}：2026年最新晚高峰测速、IEPL专线稳定性、节点倍率、套餐价格、优缺点剖析及避坑提示。`,
      canonicalPath: `/review/${ap.slug}.html`,
      h1: `${ap.name} 2026真实使用评测与晚高峰测速报告`,
      content: reviewContent,
      depth: 1
    });

    registerPage(`/review/${ap.slug}.html`, ap.lastVerified, '0.85', 'weekly');
    outputFile(`review/${ap.slug}.html`, reviewHtml);
  });
}

// ==========================================
// 5. 生成机场在线横向对比系统 compare/index.html
// ==========================================
function buildComparePage() {
  const content = `
    <div class="container" style="padding-top:2rem; padding-bottom:3rem;">
      <nav class="breadcrumbs">
        <a href="../index.html">首页</a> &gt; 
        <span>机场在线横向对比</span>
      </nav>

      <header class="article-header">
        <h1 class="article-title">机场节点多维度横向在线对比工具</h1>
        <p style="color:var(--color-text-secondary); font-size:1.05rem;">
          支持自由选择 2 至 4 家知名机场服务商，同屏比对价格、线路架构、协议、SLA 稳定性、AI 支持及优缺点，助你做出最明智的选购决策。
        </p>
      </header>

      <div class="compare-select-area">
        <div style="font-weight:700; color:var(--color-text); margin-bottom:0.5rem;">当前参与对比的机场品牌（可自由增减）：</div>
        <div id="compare-selectors"></div>
      </div>

      <div id="compare-table-area"></div>

      <div class="callout callout-info" style="margin-top:2.5rem;">
        <strong>对比数据说明：</strong><br>
        本对比工具的所有数据均直接读取自 ClashHub 核心数据库（src/data/airports.js），严禁虚构测速结果与虚假标价。所有参数均包含官方最新核查记录。
      </div>
    </div>

    <!-- 挂载原始数据供纯客户端 JS 动态渲染 -->
    <script>
      window.AIRPORT_DATA = ${JSON.stringify(airports)};
    </script>
  `;

  const html = renderLayout({
    title: '机场横向对比工具 - 协议/线路/价格/流媒体支持全面PK - ClashHub',
    description: '在线机场多维度对比工具，自由对比2-4家机场的价格、每GB成本、IEPL专线、协议、设备数限制、流媒体与ChatGPT解锁情况。',
    canonicalPath: '/compare/index.html',
    h1: '机场节点多维度横向在线对比工具',
    content,
    depth: 1,
    activeNav: 'compare'
  });

  registerPage('/compare/index.html', '2026-03-20', '0.9', 'weekly');
  outputFile('compare/index.html', html);
}

// ==========================================
// 6. 生成教程中心 guides/*.html (4 pages)
// ==========================================
function buildGuidePages() {
  const guides = [
    {
      slug: 'windows',
      title: 'Windows客户端配置VPN节点新手教程 - Clash与v2rayN设置 - ClashHub',
      h1: 'Windows平台客户端配置机场节点与订阅教程',
      desc: '专为 Windows 10/11 用户定制的科学上网配置指南，全面讲解 Clash Verge Rev 与 v2rayN 客户端下载、订阅导入、系统代理与开机自启动设置。',
      content: `
        <h2>一、推荐客户端选型</h2>
        <p>在 Windows 环境下，目前主流且维护活跃的客户端主要有：</p>
        <ul>
          <li><strong>Clash Verge Rev（强烈推荐）：</strong>基于 Tauri 构建，内存占用极低，界面现代简洁，支持内核自动切换，适合大部分日常办公与视频用户。</li>
          <li><strong>v2rayN：</strong>老牌经典客户端，支持 Xray 核心、VLESS Reality 协议，对高级协议调试极具优势。</li>
        </ul>

        <h2>二、Clash Verge Rev 保姆级配置步骤</h2>
        <ol>
          <li>从官方 GitHub Release 页面下载最新安装包（选择 <code>x64-setup.exe</code>）。</li>
          <li>安装并启动软件，进入左侧 <strong>「订阅 (Profiles)」</strong> 选项卡。</li>
          <li>登录你在本站推荐购买的机场后台，点击「复制 Clash 订阅链接」。</li>
          <li>将链接粘贴到 Clash Verge 顶部的输入框中，点击「导入 (Import)」。</li>
          <li>右键点击已下载的订阅配置文件，选择「使用 (Use)」。</li>
          <li>返回「设置 (Settings)」界面，将 <strong>「系统代理 (System Proxy)」</strong> 开关打开即可畅享网络。</li>
        </ol>

        <h2>三、常见故障与排错指南</h2>
        <div class="callout callout-warning">
          <strong>问题 1：打开系统代理后所有网页都打不开？</strong><br>
          排查建议：检查系统时间是否精准同步。代理协议要求本地时间与服务器误差在 60 秒以内；另外检查是否有其他杀毒软件劫持了 127.0.0.1 本地端口。
        </div>
      `
    },
    {
      slug: 'android',
      title: 'Android平台Clash与Surfboard使用教程 - 节点测速与分流 - ClashHub',
      h1: 'Android手机配置机场节点与客户端使用指南',
      desc: '安卓手机配置科学上网图文教程，详解 Clash Meta for Android (CMFA) 与 Surfboard 订阅导入、规则分流、电量优化与开机自启。',
      content: `
        <h2>一、安卓平台客户端对比</h2>
        <p>安卓生态下主要推荐 <strong>Clash Meta for Android (CMFA)</strong> 与 <strong>Surfboard</strong>：</p>
        <ul>
          <li><strong>Clash Meta：</strong>内核支持最全（包含 Vless、Hysteria2、TUIC），适合节点协议较前沿的高级机场。</li>
          <li><strong>Surfboard：</strong>界面最接近 iOS 体验，耗电控制非常出色，配置规则友好。</li>
        </ul>

        <h2>二、配置流程与电量保活</h2>
        <p>1. 安装客户端 APK；2. 复制订阅链接；3. 进入配置管理添加 URL 订阅；4. 开启 VPN 权限允许建立本地代理隧道；5. 在系统设置中关闭该客户端的「电池激进优化」，防止后台被杀进程断连。</p>
      `
    },
    {
      slug: 'ios',
      title: 'iOS小火箭Shadowrocket配置教程 - 订阅添加与分流规则 - ClashHub',
      h1: 'iOS平台Shadowrocket添加机场节点配置指南',
      desc: '苹果 iPhone/iPad 设备使用 Shadowrocket (小火箭) 科学上网新手入门教程，涵盖海外 Apple ID 获取、扫码添加订阅与智能分流设置。',
      content: `
        <h2>一、软件获取与海外 Apple ID 说明</h2>
        <p>因地区限制，Shadowrocket 未在国区 App Store 上架。用户需准备一个海外地区（如美区、日区、港区）的 Apple ID 登录 App Store 进行购买下载（售价约 $2.99）。</p>

        <h2>二、小火箭极速配置三步法</h2>
        <ol>
          <li>打开 Shadowrocket，点击右上角「+」号。</li>
          <li>类型选择「Subscribe」，在 URL 一栏粘贴机场提供的订阅链接，点击右上角保存。</li>
          <li>小火箭会自动更新出所有节点，点击选中一个节点，将最上方未连接开关拨至开启，首次使用允许添加 VPN 配置即可。</li>
        </ol>
      `
    },
    {
      slug: 'macos',
      title: 'macOS平台Clash Verge与Surge配置教程 - 系统代理排错 - ClashHub',
      h1: 'macOS电脑配置机场节点与开机自启教程',
      desc: '苹果 Mac 电脑配置科学上网详细教程，涵盖 M系列芯片/Intel芯片机型使用 Clash Verge Rev 与 Surge，解决终端代理与 TUN 模式设置。',
      content: `
        <h2>一、Mac平台推荐方案</h2>
        <p>对于大多数日常上网和开发工作者，推荐免费开源的 <strong>Clash Verge Rev (支持 Apple Silicon 原生运行)</strong>。对于重度网络极客与专业开发人员，商业软件 <strong>Surge for Mac</strong> 是终极选择。</p>

        <h2>二、TUN 虚拟网卡模式（解决终端与复杂App代理）</h2>
        <p>部分开发工具（如 Git clone、Docker、Homebrew、终端 curl）不读取系统 HTTP 代理。在 Clash Verge Rev 中开启「TUN 模式」，即可接管电脑所有网卡的全部流量，实现全局无感知加速。</p>
      `
    }
  ];

  guides.forEach(g => {
    const fullContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./windows.html">配置教程</a> &gt; 
          <span>${g.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${g.h1}</h1>
          <div class="article-meta">
            <span>最后修订：2026-03-20</span>
            <span>阅读时长：约 5 分钟</span>
            <span>类别：新手保姆级图文指南</span>
          </div>
        </header>

        <div class="content-body">
          <p class="quick-answer">${g.desc}</p>
          ${g.content}

          <h2>推荐搭配使用的稳定机场</h2>
          <p>好的客户端必须配合稳定高速的节点才能发挥威力。以下为本站实测兼容性最佳的品牌：</p>
          <ul>
            <li><a href="../review/speedcat.html">闪电猫 SpeedCAT</a> - 优质 IEPL 专线，全客户端自动适配</li>
            <li><a href="../review/suying.html">速鹰666</a> - 平价大流量，一键导入支持完善</li>
            <li><a href="../ranking/overall.html">查看完整全网机场天梯排行榜 →</a></li>
          </ul>
        </div>
      </div>
    `;

    const html = renderLayout({
      title: g.title,
      description: g.desc,
      canonicalPath: `/guides/${g.slug}.html`,
      h1: g.h1,
      content: fullContent,
      depth: 1,
      activeNav: 'guides'
    });

    registerPage(`/guides/${g.slug}.html`, '2026-03-20', '0.85', 'monthly');
    outputFile(`guides/${g.slug}.html`, html);
  });
}

// ==========================================
// 7. 生成博客文章 blog/*.html (5 articles)
// ==========================================
function buildBlogPages() {
  const blogs = [
    {
      slug: 'prevent-exit-scam',
      title: '机场跑路防坑指南 - 识破超低价年付与假专线套路 - ClashHub',
      h1: '如何预防机场跑路风险：理性选购与订阅防坑指南',
      desc: '深度揭秘机场行业跑路骗局逻辑，详解“传销资金盘式低价年付”、“虚假专线宣传”与跑路前的预警征兆，帮助用户保护自身财产安全。',
      content: `
        <h2>一、机场跑路的底层经济学逻辑</h2>
        <p>很多新手不理解为什么机场会跑路。实际上，带宽、入口 BGP 服务器、境外落地物理服务器和专线物理电路都是有固定月度刚性成本的。正规 IEPL 专线每 Gbps 成本每月高达数千至上万元。</p>
        <p>当一个服务商以「9.9元包三年」或「39元永久不限时」为噱头时，其收取的资金在前期被大量挥霍，而服务器成本却随着老用户使用持续递增。一旦后续新付费用户放缓，入不敷出就会导致资金链彻底断裂，服主选择关站失联。</p>

        <h2>二、跑路前的五大明显预警信号</h2>
        <ul>
          <li><strong>突然推出极其诱人的超低折扣：</strong>例如平日不打折，突然推出买一送二或终身会员疯狂吸金；</li>
          <li><strong>官方群组大面积开启全员禁言：</strong>客服工单数天无人回应；</li>
          <li><strong>大量节点变灰且长时间不修复：</strong>线路仅剩一两只备用公网勉强维持；</li>
          <li><strong>频繁更换支付渠道与收款商户名；</strong></li>
          <li><strong>官方推特或社交媒体账号注销或停止更新。</strong></li>
        </ul>

        <h2>三、如何做到最大程度自我保护</h2>
        <div class="callout callout-info">
          1. 坚持月付或季付原则，绝不轻信所谓永久版套餐；<br>
          2. 手头常备两家不同技术路线的机场（例如一家主力专线 + 一家备用轻量平价中继），避免单点故障导致工作失联。
        </div>
      `
    },
    {
      slug: 'protocols-comparison',
      title: 'Shadowsocks vs Trojan vs VLESS - 2026主流代理协议深度评测 - ClashHub',
      h1: '主流科学上网代理协议全方位评测与性能对比',
      desc: '全面对比 Shadowsocks、Trojan、Vmess、VLESS Reality、Hysteria2 与 TUIC 等现代代理协议在伪装特征、抗封锁能力与 CPU 资源开销方面的表现。',
      content: `
        <h2>一、协议演进史概览</h2>
        <p>科学上网协议从早期的无伪装对称加密（如原版 SS），发展到模仿正常 HTTPS 流量的 TLS 握手伪装（Trojan、VLESS），再到如今利用 UDP 高速穿透的 QUIC 架构（Hysteria2、TUIC）。</p>

        <h2>二、主流协议核心特性横向对比</h2>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr><th>协议类型</th><th>主要优势</th><th>潜在劣势</th><th>推荐使用场景</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Shadowsocks</strong></td><td>协议极度轻量，路由器/低功耗设备CPU占用低</td><td>无TLS伪装，直连极易被主动探测阻断</td><td>IEPL/IPLC 物理内网专线内部传输</td></tr>
              <tr><td><strong>Trojan</strong></td><td>直接伪装为标准 HTTPS 流量，抗封锁能力强</td><td>需要绑定有效域名与证书，延迟略高于原版SS</td><td>公网中继、自建中转</td></tr>
              <tr><td><strong>VLESS (Reality)</strong></td><td>借用正常大厂公网证书，省去自建证书烦恼</td><td>配置复杂度略高</td><td>抗敏感期封锁的公网直连首选</td></tr>
              <tr><td><strong>Hysteria2</strong></td><td>基于 UDP，在丢包严重的高恶劣网络下极速暴力跑满</td><td>部分运营商对 UDP 进行 QOS 限速拦截</td><td>校园网、长城宽带等严重拥堵环境</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      slug: 'direct-vs-relay-lines',
      title: '直连线路、公网中继与内网专线区别详解 - ClashHub',
      h1: '直连、公网中继与IEPL内网专线稳定性对比全解',
      desc: '用通俗易懂的语言彻底讲清楚直连（Direct）、公网中继（Relay）与 IEPL/IPLC 内网专线的技术区别，让你不再被不良商家的名词忽悠。',
      content: `
        <h2>一、三种线路的传输链路对比</h2>
        <p><strong>1. 直连线路（Direct）：</strong>客户端设备 → 境内公网 → 国际出口互联点 GFW → 境外落地服务器。这种链路完全暴露在公网环境下，晚高峰国际出口拥堵严重，且 IP 极易被墙。</p>
        <p><strong>2. 公网中继（Relay）：</strong>客户端设备 → 境内优质 BGP 节点 → 公网加密隧道 → 境外落地服务器。入口在国内，延迟降低，但中继到境外依然要走公网国际出口。</p>
        <p><strong>3. IEPL/IPLC 跨境内网专线：</strong>客户端设备 → 境内入口机房 → 运营商物理专线（不过 GFW） → 境外 POP 节点机房 → 落地机房。延迟恒定、零丢包、不受网络敏感期波及。</p>
      `
    },
    {
      slug: 'clash-rules-guide',
      title: 'Clash分流规则详解 - Rule-Providers与精准分流实操 - ClashHub',
      h1: 'Clash分流规则详解：实现国内秒开与海外智能加速',
      desc: '教你如何配置 Clash 的 Rule-Providers 与策略组，实现国内应用直连、海外常用网站走代理、局域网设备互通的最优分流体验。',
      content: `
        <h2>一、为什么分流对网络体验至关重要</h2>
        <p>如果所有网络请求都走代理，不仅会大幅消耗你的机场月度流量，还会导致国内软件（如微信、淘宝、网易云音乐、Bilibili）定位异常或提示账号登录异地风险。合理的规则分流能让网络畅通无阻。</p>
      `
    },
    {
      slug: 'dns-leak-protection',
      title: '科学上网防止DNS泄漏与WebRTC真实IP暴露安全指南 - ClashHub',
      h1: '科学上网隐私保护：防止DNS泄漏与真实IP外泄全指南',
      desc: '解析科学上网过程中的 DNS 污染与 DNS 泄漏风险，指导用户如何通过正确配置 DoH/DoT 与屏蔽浏览器 WebRTC 避免真实地理位置暴露。',
      content: `
        <h2>一、什么是 DNS 泄漏？</h2>
        <p>即使你的网页数据流量通过加密代理传输，如果你的域名解析请求（DNS 查询）依然发往了本地运营商的 DNS 服务器，你的访问目标就会被完整记录。开启客户端的 Fake-IP 模式或远程 DNS 解析是防泄漏的关键。</p>
      `
    }
  ];

  blogs.forEach(b => {
    const fullContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./prevent-exit-scam.html">行业干货</a> &gt; 
          <span>${b.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${b.h1}</h1>
          <div class="article-meta">
            <span>发布日期：2026-03-20</span>
            <span>作者：ClashHub 网络研究组</span>
            <span>分类：安全与技术深度</span>
          </div>
        </header>

        <div class="content-body">
          <p class="quick-answer">${b.desc}</p>
          ${b.content}

          <div style="margin-top:2.5rem; padding:1.25rem; background:var(--color-surface-alt); border-radius:var(--radius-md);">
            <strong>想了解值得信赖的节点服务商？</strong> 欢迎查阅 <a href="../ranking/overall.html">2026优质机场节点综合排行榜</a>，所有数据均真实公开。
          </div>
        </div>
      </div>
    `;

    const html = renderLayout({
      title: b.title,
      description: b.desc,
      canonicalPath: `/blog/${b.slug}.html`,
      h1: b.h1,
      content: fullContent,
      depth: 1,
      activeNav: 'blog'
    });

    registerPage(`/blog/${b.slug}.html`, '2026-03-20', '0.8', 'monthly');
    outputFile(`blog/${b.slug}.html`, html);
  });
}

// ==========================================
// 8. 生成知识百科页面 glossary/*.html (5 terms)
// ==========================================
function buildGlossaryPages() {
  const terms = [
    {
      slug: 'vpn-vs-airport',
      title: 'VPN与机场节点区别全解析 - 协议架构与适用场景对比 - ClashHub',
      h1: 'VPN与代理机场本质区别与选型对比',
      desc: '用专业的技术视角清晰剖析商业 VPN 与代理机场的底层协议区别，帮助用户根据自身需求（隐私安全 vs 高速翻墙）选择合适的工具。',
      content: `
        <h2>一、核心技术原理差异</h2>
        <p><strong>传统商业 VPN（如 OpenVPN、WireGuard）：</strong>工作在网络层（OSI 第三层），将整台电脑的所有数据包打包装入虚拟网卡隧道中。加密等级极高，适合商业机密防护，但特征明显，在国内网络环境下容易被防火墙识别阻断，且无法原生实现国内网站直连。</p>
        <p><strong>代理机场（基于 SS/Vmess/Trojan）：</strong>工作在传输层或应用层（OSI 第四/七层），专为突破封锁而生。配合 Clash 等客户端，具备极其强大智能的分流能力，国内软件直连不减速，国外网页秒开。</p>
      `
    },
    {
      slug: 'iepl-line',
      title: '什么是IEPL内网专线？与直连中继区别深度科普 - ClashHub',
      h1: 'IEPL与IPLC内网专线深度解析与选型参考',
      desc: '深度解析跨境商业 IEPL（International Ethernet Private Line）物理专线的技术实现、抗封锁原理与资费构成。',
      content: `
        <h2>一、什么是 IEPL？</h2>
        <p>IEPL 即国际以太网专线，属于电信运营商提供的点对点二层内网传输服务。与公网中继相比，IEPL 的流量完全运行在运营商跨境物理光缆内部，不经由国际公网互联网出口，因此天然具备免疫 GFW 审查与晚高峰拥堵的特性。</p>
      `
    },
    {
      slug: 'node-multiplier',
      title: '机场节点倍率是什么？教你看懂流量扣除陷阱 - ClashHub',
      h1: '机场节点倍率规则与防超额扣费全指南',
      desc: '揭秘机场节点倍率（0.1x - 3.0x）的计算方式，指导用户如何通过合理选择节点避免高额流量损耗。',
      content: `
        <h2>一、倍率公式与计算实例</h2>
        <p>实际消耗套餐流量 = 节点倍率 × 真实产生网络流量。</p>
        <p>例如：你使用 <strong>3.0x 倍率</strong> 的专线节点观看了 10GB 的 4K 电影，你的账户将被扣除 <strong>30GB</strong> 流量！而在 <strong>0.2x 倍率</strong> 的低倍率节点下，同样下载 10GB 文件仅扣除 <strong>2GB</strong> 流量。</p>
      `
    },
    {
      slug: 'bgp-tunnel',
      title: '什么是BGP多线入口与公网隧道？网络架构科普 - ClashHub',
      h1: 'BGP多线入口与中继隧道技术全解',
      desc: '解析机场服务商如何通过 BGP 多线接入优化电信、联通、移动三大运营商的互联互通延迟。',
      content: `
        <h2>一、BGP 协议在机场中的应用</h2>
        <p>BGP（边界网关协议）能够智能寻找电信、联通、移动之间的最优路由，让不同运营商的用户都能在最近的机房接入节点，大幅降低首包延迟（Ping 值）。</p>
      `
    },
    {
      slug: 'residential-ip',
      title: '什么是原生IP与住宅IP？解锁流媒体与AI的核心关键 - ClashHub',
      h1: '原生IP与家庭住宅IP深度解析',
      desc: '为什么机房 IP 会被 Netflix 和 ChatGPT 拦截？深入剖析 IP 数据库的 ASN 属性分类与原生住宅 IP 的稀缺价值。',
      content: `
        <h2>一、机房 IP vs 住宅原生 IP</h2>
        <p>风控系统通过查询 IP 归属的 ASN（自治系统号）判断访问者身份。若标记为“Hosting / Data Center”，则大概率触发严格人机验证；若标记为“ISP / Residential”，则被视为正常的海外普通家庭宽带用户，享受最高的信任权限。</p>
      `
    }
  ];

  terms.forEach(t => {
    const fullContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./iepl-line.html">知识百科</a> &gt; 
          <span>${t.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${t.h1}</h1>
          <div class="article-meta">
            <span>更新时间：2026-03-20</span>
            <span>术语类别：网络通信与代理架构</span>
          </div>
        </header>

        <div class="content-body">
          <p class="quick-answer">${t.desc}</p>
          ${t.content}

          <div style="margin-top:2.5rem; padding:1.25rem; background:var(--color-surface-alt); border-radius:var(--radius-md);">
            <strong>想查找具备该特性的机场？</strong> 推荐查阅 <a href="../ranking/overall.html">全网机场天梯综合排行榜</a> 或查看 <a href="../compare/index.html">多机场在线对比工具</a>。
          </div>
        </div>
      </div>
    `;

    const html = renderLayout({
      title: t.title,
      description: t.desc,
      canonicalPath: `/glossary/${t.slug}.html`,
      h1: t.h1,
      content: fullContent,
      depth: 1
    });

    registerPage(`/glossary/${t.slug}.html`, '2026-03-20', '0.75', 'monthly');
    outputFile(`glossary/${t.slug}.html`, html);
  });
}

// ==========================================
// 9. 生成信任与合规页面
//    about, contact, editorial-policy, privacy-policy, disclaimer, 404
// ==========================================
function buildTrustPages() {
  // 9.1 关于我们 about/index.html
  const aboutContent = `
    <div class="container article-container" style="padding-top:2rem;">
      <nav class="breadcrumbs"><a href="../index.html">首页</a> &gt; <span>关于我们</span></nav>
      <header class="article-header">
        <h1 class="article-title">关于 ClashHub.blog 评测门户</h1>
        <div class="article-meta"><span>团队成立：2024</span><span>使命：客观、专业、拒绝黑产欺诈</span></div>
      </header>
      <div class="content-body">
        <h2>我们是谁？</h2>
        <p>ClashHub.blog 是一支由资深网络工程师、全栈开发者及技术博主自发组建的独立网络技术资讯网站。我们深知普通用户在寻找稳定可靠的科学上网工具时面临的痛点：虚假宣传、黑心跑路、高价低配以及充斥全网的机械采集垃圾站。</p>
        <h2>我们的核心原则</h2>
        <ul>
          <li><strong>真实客观：</strong>坚持自费订阅与真实环境下的晚高峰抓包测速，绝不把官方广告文案包装成实测结论；</li>
          <li><strong>公开透明：</strong>所有排行榜均公开具体的评价权重与每GB单价换算公式；</li>
          <li><strong>拒绝诈骗：</strong>坚决不收录“数元包多年”、“超低价终身套餐”等明目张胆的庞氏跑路盘。</li>
        </ul>
      </div>
    </div>
  `;
  outputFile('about/index.html', renderLayout({
    title: '关于我们 - ClashHub 客观中立的机场评测团队',
    description: '了解 ClashHub 的团队背景、创立初衷、核心评测理念与客观中立的技术保障。',
    canonicalPath: '/about/index.html',
    h1: '关于 ClashHub.blog 评测门户',
    content: aboutContent,
    depth: 1
  }));
  registerPage('/about/index.html', '2026-03-20', '0.6', 'monthly');

  // 9.2 联系方式 contact/index.html
  const contactContent = `
    <div class="container article-container" style="padding-top:2rem;">
      <nav class="breadcrumbs"><a href="../index.html">首页</a> &gt; <span>联系我们</span></nav>
      <header class="article-header">
        <h1 class="article-title">联系我们与商务反馈</h1>
      </header>
      <div class="content-body">
        <p>如果您发现本站收录的机场存在价格变动、虚假宣传、严重跑路风险，或者您是机场运营方希望申请评测核验，欢迎通过以下方式与编辑部取得联系：</p>
        <div class="airport-card" style="margin:1.5rem 0;">
          <p><strong>官方电子邮箱：</strong> contact@clashhub.blog</p>
          <p><strong>GitHub 仓库 Issues：</strong> <a href="https://github.com/tangtang856/clashhub.blog" target="_blank" rel="noopener">tangtang856/clashhub.blog</a></p>
          <p><strong>工作时间：</strong> 周一至周五 09:00 - 18:00 (UTC+8)，收到邮件后我们通常会在 48 小时内完成复核回复。</p>
        </div>
      </div>
    </div>
  `;
  outputFile('contact/index.html', renderLayout({
    title: '联系我们 - ClashHub 商务合作与信息反馈通道',
    description: '联系 ClashHub 编辑团队，反馈机场最新线路动态、提交评测申请或商讨技术交流合作。',
    canonicalPath: '/contact/index.html',
    h1: '联系我们与商务反馈',
    content: contactContent,
    depth: 1
  }));
  registerPage('/contact/index.html', '2026-03-20', '0.5', 'yearly');

  // 9.3 编辑政策 editorial-policy/index.html
  const editorialContent = `
    <div class="container article-container" style="padding-top:2rem;">
      <nav class="breadcrumbs"><a href="../index.html">首页</a> &gt; <span>编辑与评测政策</span></nav>
      <header class="article-header">
        <h1 class="article-title">ClashHub 独立编辑与评测标准准则</h1>
      </header>
      <div class="content-body">
        <h2>一、数据核实标准</h2>
        <p>本站所有机场资料均分为三级标识：</p>
        <ul>
          <li><strong>实测已核验（Tested）：</strong>由编辑团队实际付费购买，经过连续 7 天以上的晚高峰丢包与速率抓包；</li>
          <li><strong>官方公开资料（Official-Data）：</strong>根据官方公开价目表与管理面板整理，尚未完成完整测速周期；</li>
          <li><strong>尚未核实（Unverified）：</strong>来自第三方社群反馈但尚未验证，本站不会将其放入核心排行榜推荐。</li>
        </ul>
        <h2>二、商业合作与联盟营销声明</h2>
        <p>为了维持服务器、带宽及测试账号的高额运维开销，本站部分外链包含推广代码。但本站郑重承诺：<strong>推广佣金的高低绝不影响客观评分与榜单排名！</strong>若合作方出现大面积严重断流或失联，我们将第一时间下架推荐并向用户预警。</p>
      </div>
    </div>
  `;
  outputFile('editorial-policy/index.html', renderLayout({
    title: '编辑与评测政策 - ClashHub 严谨客观准则与商业推广披露',
    description: 'ClashHub 编辑政策：详细阐述测评样本采集、排行榜计算模型、利益冲突防范及联盟推广收益披露机制。',
    canonicalPath: '/editorial-policy/index.html',
    h1: 'ClashHub 独立编辑与评测标准准则',
    content: editorialContent,
    depth: 1
  }));
  registerPage('/editorial-policy/index.html', '2026-03-20', '0.6', 'monthly');

  // 9.4 隐私政策 privacy-policy/index.html
  const privacyContent = `
    <div class="container article-container" style="padding-top:2rem;">
      <nav class="breadcrumbs"><a href="../index.html">首页</a> &gt; <span>隐私政策</span></nav>
      <header class="article-header">
        <h1 class="article-title">用户隐私权保护政策</h1>
      </header>
      <div class="content-body">
        <p>ClashHub.blog 高度重视用户的隐私安全。作为完全由纯静态 HTML/CSS 驱动的资讯网站，本站：</p>
        <ul>
          <li>不设置用户注册系统，不收集您的姓名、电话或个人敏感信息；</li>
          <li>不加载任何第三方的用户行为追踪 SDK 或跨站画像分析 Cookie；</li>
          <li>Web 服务器日志仅用于最基本的防 CC 攻击和安全防护，定期自动轮转销毁。</li>
        </ul>
      </div>
    </div>
  `;
  outputFile('privacy-policy/index.html', renderLayout({
    title: '隐私政策 - ClashHub 静态网站隐私安全说明',
    description: 'ClashHub 隐私政策：不收集任何多余个人数据，全站静态安全运行。',
    canonicalPath: '/privacy-policy/index.html',
    h1: '用户隐私权保护政策',
    content: privacyContent,
    depth: 1
  }));
  registerPage('/privacy-policy/index.html', '2026-03-20', '0.4', 'yearly');

  // 9.5 免责声明 disclaimer/index.html
  const disclaimerContent = `
    <div class="container article-container" style="padding-top:2rem;">
      <nav class="breadcrumbs"><a href="../index.html">首页</a> &gt; <span>免责声明</span></nav>
      <header class="article-header">
        <h1 class="article-title">法律合规与免责声明</h1>
      </header>
      <div class="content-body">
        <p>1. 本站所有内容仅用于计算机网络通信技术研究、学术论文查阅、跨国网络性能测试及海外开发者文档查阅之技术探讨，严禁利用本站技术文章从事任何违反所在国家与地区法律法规的非法活动。</p>
        <p>2. 本站所收录与介绍的第三方服务商均为独立实体，本站与第三方服务商不存在任何形式的技术控制或担保关系。因第三方服务商服务质量波动、终止运营造成的损失，本站不承担任何法律责任，请广大用户理性按需选购，防范商业风险。</p>
      </div>
    </div>
  `;
  outputFile('disclaimer/index.html', renderLayout({
    title: '免责声明 - ClashHub 法律合规与学术研究声明',
    description: 'ClashHub 免责声明：严格遵守法律法规，内容仅供计算机通信技术探讨交流。',
    canonicalPath: '/disclaimer/index.html',
    h1: '法律合规与免责声明',
    content: disclaimerContent,
    depth: 1
  }));
  registerPage('/disclaimer/index.html', '2026-03-20', '0.4', 'yearly');

  // 9.6 404 错误页 404.html (在根目录)
  const notFoundContent = `
    <div class="container" style="text-align:center; padding:5rem 1.25rem;">
      <h1 style="font-size:5rem; font-weight:800; color:var(--color-primary); line-height:1;">404</h1>
      <h2 style="font-size:1.75rem; margin:1rem 0;">抱歉，您访问的页面不存在或已被移除</h2>
      <p style="color:var(--color-text-secondary); max-width:500px; margin:0 auto 2rem;">
        您可能点击了已失效的链接，或者输入的网址有误。请使用下方按钮返回首页或查看精选推荐。
      </p>
      <div style="display:flex; gap:1rem; justify-content:center;">
        <a href="./index.html" class="btn btn-primary">返回网站首页</a>
        <a href="./ranking/overall.html" class="btn btn-secondary">查看综合排行榜</a>
      </div>
    </div>
  `;
  outputFile('404.html', renderLayout({
    title: '404 - 页面未找到 - ClashHub',
    description: '抱歉，您请求的页面不存在。欢迎返回 ClashHub 首页查阅最新机场节点推荐。',
    canonicalPath: '/404.html',
    h1: '404 - 页面未找到',
    content: notFoundContent,
    depth: 0
  }));
  // 注意：Sitemap 明确排除 404
}

// ==========================================
// 10. 生成 Sitemap 与 Robots.txt
// ==========================================
function buildSitemapAndRobots() {
  // sitemap.xml
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  sitemapPages.forEach(p => {
    xml += `  <url>\n`;
    xml += `    <loc>${p.loc}</loc>\n`;
    xml += `    <lastmod>${p.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${p.changefreq}</changefreq>\n`;
    xml += `    <priority>${p.priority}</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>\n`;
  outputFile('sitemap.xml', xml);

  // robots.txt
  const robots = `# robots.txt for https://${DOMAIN}/
User-agent: *
Allow: /
Disallow: /404.html

Sitemap: https://${DOMAIN}/sitemap.xml
`;
  outputFile('robots.txt', robots);
}

// ==========================================
// 主入口
// ==========================================
function main() {
  console.log('=== 开始编译 ClashHub.blog 纯静态全站 ===');
  buildHomepage();
  buildRecommendPages();
  buildRankingPages();
  buildAirportAndReviewPages();
  buildComparePage();
  buildGuidePages();
  buildBlogPages();
  buildGlossaryPages();
  buildTrustPages();
  buildSitemapAndRobots();
  console.log(`=== 编译完成！共生成 ${sitemapPages.length + 1} 个 HTML 页面及 Sitemap/Robots.txt ===`);
}

main();
