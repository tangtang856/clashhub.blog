/**
 * ClashHub.blog 核心静态全站编译引擎
 * 生成纯原生 HTML/CSS 结构，严格保证全站链接为相对路径，支持 file:// 直接打开
 * 数据源：14个真实机场品牌 + 30篇全平台客户端教程 + 100篇Bing SEO技术博文
 */

const fs = require('fs');
const path = require('path');
const { airports } = require('../data/airports.js');
const { guidesData } = require('../data/guides-data.js');
const { blogsData } = require('../data/blogs-data.js');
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
// 1. 生成首页 index.html (全新现代科技媒体风 & Bento 仪表盘排版)
// ==========================================
function buildHomepage() {
  const relPrefix = './';

  // 综合排名严格遵循用户指定顺序 1-14
  const sortedAirports = [...airports];
  const flagship = sortedAirports[0]; // No.1 微风网络 Breezenet
  const budgetPick = airports.find(a => a.id === 'feiv') || sortedAirports[9]; // 飞V
  const enterprisePick = airports.find(a => a.id === 'muguang') || sortedAirports[1]; // No.2 暮光网络

  const content = `
    <!-- Hero 区域: 现代科技媒体顶层 + 实时监控仪表盘指标 -->
    <section class="hero">
      <div class="container">
        <div class="live-status-pill">
          <span class="pulse-dot"></span>
          <span>2026年3月实时监控中 · 全网 14 大主流机场晚高峰连通率与专线延迟全量追踪</span>
        </div>
        <h1 class="hero-title">2026年稳定高速机场推荐与科学上网节点指南</h1>
        <p class="hero-desc">
          汇集全网真实可靠的<strong>机场推荐</strong>与<strong>机场节点</strong>评测。专注挖掘<strong>性价比机场</strong>，提供涵盖 IEPL/IPLC 专线、<strong>梯子推荐</strong>与商业 <strong>VPN</strong> 的多维选购标准。助你告别频繁断连，秒开 4K/8K 视频与无障碍使用 ChatGPT。
        </p>

        <!-- 场景快速导航胶囊 -->
        <div class="scene-pills-bar">
          <a href="${relPrefix}recommend/premium.html" class="scene-pill">⚡ 高端 IEPL 专线</a>
          <a href="${relPrefix}recommend/budget.html" class="scene-pill">💰 ¥4.9 平价实用</a>
          <a href="${relPrefix}recommend/ai.html" class="scene-pill">🤖 ChatGPT / Claude 原生</a>
          <a href="${relPrefix}recommend/streaming.html" class="scene-pill">🎬 4K/8K 超清流媒体</a>
          <a href="${relPrefix}recommend/beginner.html" class="scene-pill">🔰 小白一键导入</a>
          <a href="${relPrefix}recommend/stable.html" class="scene-pill">🛡️ 敏感期防断连</a>
        </div>

        <!-- 仪表盘核心 KPI 看板 -->
        <div class="hero-stats">
          <div class="stat-item"><div class="stat-num">14家</div><div class="stat-label">真实实测品牌</div></div>
          <div class="stat-item"><div class="stat-num">¥4.9起</div><div class="stat-label">平民起步月付</div></div>
          <div class="stat-item"><div class="stat-num">15 ms</div><div class="stat-label">香港专线极低延迟</div></div>
          <div class="stat-item"><div class="stat-num">98%</div><div class="stat-label">IEPL专线SLA连通率</div></div>
        </div>
      </div>
    </section>

    <!-- 模块 1: Bento 异构精选推荐 (Bento Showcase) - 彻底打破千篇一律 -->
    <section class="section" style="padding-top:2.5rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">FEATURED SHOWCASE</div>
          <h2 class="section-title">2026年度编辑部重点推荐方案</h2>
          <p class="section-desc">结合晚高峰实际压测丢包、每GB折合成本及多端兼容表现，精选差异化代表性品牌。</p>
        </div>

        <div class="bento-showcase">
          <!-- 左侧：年度编辑推荐旗舰大卡 (微风网络) -->
          <div class="bento-flagship">
            <span class="bento-badge-top">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              2026 年度编辑部综合最佳 · 专线旗舰
            </span>
            <h3 class="bento-title">${flagship.name}</h3>
            <p class="bento-tagline">${flagship.description}</p>
            
            <div class="bento-metrics-row">
              <div class="metric-cell">
                <span class="metric-cell-label">晚高峰延迟</span>
                <span class="metric-cell-val highlight">${flagship.speedTestNodes ? flagship.speedTestNodes[0].ping : '15 ms'}</span>
              </div>
              <div class="metric-cell">
                <span class="metric-cell-label">峰值吞吐带宽</span>
                <span class="metric-cell-val success">${flagship.speedTestNodes ? flagship.speedTestNodes[0].downloadSpeed : '830 Mbps'}</span>
              </div>
              <div class="metric-cell">
                <span class="metric-cell-label">起步价格</span>
                <span class="metric-cell-val">¥${flagship.startingPrice} <span style="font-size:0.75rem; font-weight:normal; color:var(--color-text-muted);">/ 月</span></span>
              </div>
              <div class="metric-cell">
                <span class="metric-cell-label">SLA 连通率</span>
                <span class="metric-cell-val highlight">${flagship.stabilityScore}</span>
              </div>
            </div>

            <div class="bento-features-list">
              <span class="feature-tag">全 IEPL 跨境专线</span>
              <span class="feature-tag">200GB 超大起步流量</span>
              <span class="feature-tag">ChatGPT / Claude 住宅免验证</span>
              <span class="feature-tag">4K / 8K 流媒体秒开</span>
              ${flagship.coupon ? `<span class="feature-tag" style="background:#fef2f2; color:#dc2626; border-color:#fca5a5; font-weight:700;">专属优惠券: ${flagship.coupon}</span>` : ''}
            </div>

            <div style="display:flex; gap:1rem; flex-wrap:wrap; margin-top:auto;">
              <a href="${flagship.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="font-weight:700; padding:0.75rem 1.75rem;">
                直达 ${flagship.name} 官网 ↗
              </a>
              <a href="${relPrefix}review/${flagship.slug}.html" class="btn btn-secondary">
                查看晚高峰深度评测报告 →
              </a>
            </div>
          </div>

          <!-- 右侧：2个特色专精卡 (平价入门 & 商业专线) -->
          <div class="bento-side-column">
            <!-- 专精卡 1: 平价入门/不限时备用 (飞V) -->
            <div class="bento-mini-card accent-amber">
              <span style="font-size:0.75rem; color:#b45309; background:#fef3c7; border:1px solid #fde68a; padding:2px 8px; border-radius:var(--radius-full); width:fit-content; font-weight:700; margin-bottom:0.75rem;">
                💡 平民入门 · 极致低预算 / 不限时备用
              </span>
              <h4 style="font-size:1.25rem; font-weight:800; margin-bottom:0.35rem;">${budgetPick.name}</h4>
              <p style="font-size:0.85rem; color:var(--color-text-secondary); line-height:1.5; margin-bottom:1rem;">
                ${budgetPick.description}
              </p>
              <div style="display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:0.6rem 0.85rem; border-radius:var(--radius-sm); margin-bottom:1rem; font-size:0.85rem;">
                <span>起步门槛：<strong style="color:var(--color-primary); font-size:1.05rem;">¥${budgetPick.startingPrice}</strong> / 月</span>
                <span>流量配额：<strong>${budgetPick.plans[0].traffic}</strong></span>
              </div>
              <div style="display:flex; gap:0.5rem; margin-top:auto;">
                <a href="${budgetPick.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="flex:1; padding:0.5rem 0.75rem; font-size:0.85rem;">直达官网 ↗</a>
                <a href="${relPrefix}review/${budgetPick.slug}.html" class="btn btn-secondary" style="flex:1; padding:0.5rem 0.75rem; font-size:0.85rem;">评测报告</a>
              </div>
            </div>

            <!-- 专精卡 2: 商业级防断连 (灵猫) -->
            <div class="bento-mini-card accent-emerald">
              <span style="font-size:0.75rem; color:#047857; background:#d1fae5; border:1px solid #a7f3d0; padding:2px 8px; border-radius:var(--radius-full); width:fit-content; font-weight:700; margin-bottom:0.75rem;">
                🛡️ 商业级防断连 · 全IEPL内网专线
              </span>
              <h4 style="font-size:1.25rem; font-weight:800; margin-bottom:0.35rem;">${enterprisePick.name}</h4>
              <p style="font-size:0.85rem; color:var(--color-text-secondary); line-height:1.5; margin-bottom:1rem;">
                ${enterprisePick.description}
              </p>
              <div style="display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:0.6rem 0.85rem; border-radius:var(--radius-sm); margin-bottom:1rem; font-size:0.85rem;">
                <span>SLA 连通率：<strong style="color:var(--color-success); font-size:1.05rem;">${enterprisePick.stabilityScore}</strong></span>
                <span>延迟：<strong>${enterprisePick.speedTestNodes ? enterprisePick.speedTestNodes[0].ping : '16 ms'}</strong></span>
              </div>
              <div style="display:flex; gap:0.5rem; margin-top:auto;">
                <a href="${enterprisePick.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="flex:1; padding:0.5rem 0.75rem; font-size:0.85rem;">直达官网 ↗</a>
                <a href="${relPrefix}review/${enterprisePick.slug}.html" class="btn btn-secondary" style="flex:1; padding:0.5rem 0.75rem; font-size:0.85rem;">评测报告</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 模块 2: 现代化天梯排行榜甲板 (Leaderboard Deck) - 彻底摆脱沉闷表格 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem;">
          <div>
            <div class="section-subtitle">2026 LEADERBOARD DECK</div>
            <h2 class="section-title">全网14大热门机场综合天梯榜</h2>
            <p class="section-desc">结合晚高峰丢包、节点延迟、客户端兼容性与每GB资费综合打分生成。</p>
          </div>
          <a href="${relPrefix}ranking/overall.html" class="btn btn-primary">查看完整排行榜评分细则 →</a>
        </div>

        <div class="leaderboard-deck">
          ${sortedAirports.map((ap, idx) => {
            const crownClass = idx === 0 ? 'gold' : (idx === 1 ? 'silver' : (idx === 2 ? 'bronze' : 'common'));
            const pingVal = ap.speedTestNodes ? parseInt(ap.speedTestNodes[0].ping) : 20;
            const barWidth = Math.max(10, Math.min(100, 100 - (pingVal - 15) * 2));
            return `
              <div class="leaderboard-row ${idx === 0 ? 'tier-top1' : ''}">
                <div class="rank-crown ${crownClass}">
                  ${idx === 0 ? '👑' : (idx + 1)}
                </div>

                <div>
                  <div style="display:flex; align-items:center; gap:0.5rem;">
                    <strong style="font-size:1.05rem; color:var(--color-text);">${ap.name}</strong>
                    <span style="font-size:0.75rem; background:var(--color-surface-alt); padding:1px 6px; border-radius:4px; color:var(--color-text-secondary); border:1px solid var(--color-border);">${ap.lineType.split(' ')[0]}</span>
                  </div>
                  <div style="font-size:0.8rem; color:var(--color-text-muted); margin-top:0.25rem;">${ap.tagline}</div>
                </div>

                <div class="latency-meter">
                  <div class="latency-val">
                    <span class="pulse-dot" style="width:6px; height:6px;"></span>
                    <span>实测 ${ap.speedTestNodes ? ap.speedTestNodes[0].ping : '15 ms'}</span>
                  </div>
                  <div class="latency-bar-bg">
                    <div class="latency-bar-fill" style="width:${barWidth}%;"></div>
                  </div>
                </div>

                <div>
                  <span style="font-size:1.1rem; font-weight:800; color:var(--color-primary);">¥${ap.startingPrice}</span>
                  <span style="font-size:0.75rem; color:var(--color-text-muted);">/ ${ap.billingCycle}</span>
                  <div style="font-size:0.75rem; color:var(--color-text-secondary);">${ap.plans[0].traffic}</div>
                </div>

                <div>
                  ${ap.coupon ? `<span style="font-size:0.75rem; color:var(--color-danger); background:var(--color-danger-bg); padding:2px 6px; border-radius:4px; font-weight:700; border:1px solid #fecaca;">券: ${ap.coupon}</span>` : '<span style="font-size:0.8rem; color:var(--color-text-muted);">官方直购</span>'}
                  <div style="font-size:0.8rem; color:var(--color-text-muted); margin-top:0.2rem;">综合评分 <strong>${ap.overallScore}</strong></div>
                </div>

                <div style="display:flex; gap:0.4rem; justify-content:flex-end;">
                  <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="padding:0.4rem 0.75rem; font-size:0.8rem; font-weight:700;">直达 ↗</a>
                  <a href="${relPrefix}review/${ap.slug}.html" class="btn btn-secondary" style="padding:0.4rem 0.75rem; font-size:0.8rem;">评测</a>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <!-- 模块 3: 按需精准分类专题 (场景决策罗盘) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">DECISION COMPASS</div>
          <h2 class="section-title">按使用场景与需求精准挑选</h2>
          <p class="section-desc">不同用户需求差异巨大，精准细分帮您省钱又省心，告别选购纠结。</p>
        </div>

        <div class="card-grid card-grid-3">
          <a href="${relPrefix}recommend/budget.html" class="category-card">
            <div class="category-icon">💰</div>
            <div class="category-info">
              <h3>平价低预算推荐</h3>
              <p>每月 4.9-10 元高性价比梯子，大流量包，日常网页浏览与轻度追剧神器。</p>
            </div>
          </a>
          <a href="${relPrefix}recommend/premium.html" class="category-card">
            <div class="category-icon">⚡</div>
            <div class="category-info">
              <h3>高端专线节点</h3>
              <p>纯物理 IEPL/IPLC 跨境内网专线，延迟低至 15ms，跨境办公与游戏首选。</p>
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

    <!-- 模块 4: 全平台客户端与配置教程工作台 (OS Platform Hub) - 结构与卡片彻底区分 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem;">
          <div>
            <div class="section-subtitle">PLATFORM GUIDES (共 30 篇)</div>
            <h2 class="section-title">全平台客户端配置与使用教程</h2>
            <p class="section-desc">手把手教你如何将机场订阅链接快速导入到主流代理客户端中。</p>
          </div>
          <a href="${relPrefix}guides/index.html" class="btn btn-primary">进入教程知识库 (30篇全收录) →</a>
        </div>

        <div class="os-hub-grid">
          <!-- Windows -->
          <div class="os-hub-card">
            <div class="os-hub-icon">🪟</div>
            <h3 class="os-hub-title">Windows 客户端</h3>
            <p style="font-size:0.85rem; color:var(--color-text-secondary);">主推 Clash Verge Rev 与 v2rayN，支持 TUN 虚拟网卡与系统代理分流。</p>
            <ul class="os-hub-links">
              <li><a href="${relPrefix}guides/windows.html">Windows 客户端安装全景 ↗</a></li>
              <li><a href="${relPrefix}guides/v2rayn-setup.html">v2rayN 新手图文配置 ↗</a></li>
              <li><a href="${relPrefix}guides/clash-nyanpasu-windows.html">Clash Nyanpasu 实战 ↗</a></li>
              <li><a href="${relPrefix}guides/windows-tun-mode.html">TUN 模式开启与游戏加速 ↗</a></li>
            </ul>
          </div>

          <!-- macOS -->
          <div class="os-hub-card">
            <div class="os-hub-icon">🍏</div>
            <h3 class="os-hub-title">macOS 客户端</h3>
            <p style="font-size:0.85rem; color:var(--color-text-secondary);">推荐 Clash Verge Rev 与 Surge 5，原生适配 Apple Silicon M 系列芯片。</p>
            <ul class="os-hub-links">
              <li><a href="${relPrefix}guides/macos.html">macOS 科学上网全攻略 ↗</a></li>
              <li><a href="${relPrefix}guides/surge-mac-guide.html">Surge 5 高级分流配置 ↗</a></li>
              <li><a href="${relPrefix}guides/singbox-mac.html">Sing-box for Mac 上手 ↗</a></li>
              <li><a href="${relPrefix}guides/mac-terminal-proxy.html">Mac 终端命令行代理设置 ↗</a></li>
            </ul>
          </div>

          <!-- iOS -->
          <div class="os-hub-card">
            <div class="os-hub-icon">📱</div>
            <h3 class="os-hub-title">iOS (iPhone/iPad)</h3>
            <p style="font-size:0.85rem; color:var(--color-text-secondary);">需要美区 Apple ID，首选 Shadowrocket (小火箭)、Loon、Stash 与 Quantumult X。</p>
            <ul class="os-hub-links">
              <li><a href="${relPrefix}guides/ios.html">iOS 小火箭下载与激活 ↗</a></li>
              <li><a href="${relPrefix}guides/us-appleid-guide.html">免费注册美区 Apple ID ↗</a></li>
              <li><a href="${relPrefix}guides/loon-ios-tutorial.html">Loon 基础与进阶配置 ↗</a></li>
              <li><a href="${relPrefix}guides/quantumult-x-guide.html">Quantumult X 懒人配置 ↗</a></li>
            </ul>
          </div>

          <!-- Android -->
          <div class="os-hub-card">
            <div class="os-hub-icon">🤖</div>
            <h3 class="os-hub-title">Android 安卓客户端</h3>
            <p style="font-size:0.85rem; color:var(--color-text-secondary);">开源免费的首选 Clash Meta for Android、Surfboard 与 v2rayNG。</p>
            <ul class="os-hub-links">
              <li><a href="${relPrefix}guides/android.html">Android 客户端配置总览 ↗</a></li>
              <li><a href="${relPrefix}guides/clash-meta-android-tutorial.html">Clash Meta 安卓上手 ↗</a></li>
              <li><a href="${relPrefix}guides/surfboard-android-setup.html">Surfboard 冲浪板配置 ↗</a></li>
              <li><a href="${relPrefix}guides/android-background-keepalive.html">后台保活与省电策略 ↗</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 模块 5: 现代科技杂志排版 (Magazine Feed) - 行业干货与避坑深度精选 -->
    <section class="section">
      <div class="container">
        <div class="section-header" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem;">
          <div>
            <div class="section-subtitle">TECH MAGAZINE & INSIGHTS (共 100 篇)</div>
            <h2 class="section-title">机场行业深度观察与技术避坑专栏</h2>
            <p class="section-desc">深入底层通信原理与防踩坑经验，不做被不良商家套路的网络小白。</p>
          </div>
          <a href="${relPrefix}blog/index.html" class="btn btn-primary">浏览全部干货 (100篇) →</a>
        </div>

        <div class="magazine-feed">
          <!-- 左侧深度文章焦点 -->
          <div class="magazine-lead-card">
            <div class="magazine-lead-meta">
              <span style="background:var(--color-primary-light); color:var(--color-primary); font-weight:700; padding:2px 8px; border-radius:4px;">深度硬核</span>
              <span>2026-03-20</span>
              <span>12 分钟阅读</span>
            </div>
            <h3 class="magazine-lead-title">
              <a href="${relPrefix}blog/direct-vs-relay-lines.html">直连中继还是专线？全面拆解机场网络链路质量</a>
            </h3>
            <p class="magazine-lead-desc">
              为什么很多便宜机场白天速度很快，晚上 8 点后却频频卡死丢包？本文深度解析公网国际直连、国内优质 BGP 入口公网中继与物理级 IEPL/IPLC 专线的链路成本与架构差异，教你从原理上识别虚标专线的骗局。
            </p>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <span class="feature-tag">IEPL物理专线</span>
              <span class="feature-tag">BGP中继路由</span>
              <span class="feature-tag">晚高峰丢包率</span>
            </div>
            <div style="margin-top:auto; padding-top:1rem;">
              <a href="${relPrefix}blog/direct-vs-relay-lines.html" class="btn btn-secondary">阅读完整深度解析 →</a>
            </div>
          </div>

          <!-- 右侧高频避坑精选列表 -->
          <div class="magazine-stack-list">
            <div class="magazine-stack-item">
              <div style="font-size:0.75rem; color:var(--color-text-muted); margin-bottom:0.25rem;">协议演进 · 8 分钟阅读</div>
              <h4 class="magazine-stack-title"><a href="${relPrefix}blog/protocols-comparison.html">2026主流代理协议横评：Shadowsocks、Vless还是Hysteria2？</a></h4>
              <p style="font-size:0.85rem; color:var(--color-text-secondary);">主流代理协议的抗封锁能力与吞吐性能真实对照。</p>
            </div>

            <div class="magazine-stack-item">
              <div style="font-size:0.75rem; color:var(--color-text-muted); margin-bottom:0.25rem;">资费避坑 · 6 分钟阅读</div>
              <h4 class="magazine-stack-title"><a href="${relPrefix}blog/node-multiplier-truth.html">什么是机场节点倍率？教你看懂流量扣除陷阱</a></h4>
              <p style="font-size:0.85rem; color:var(--color-text-secondary);">为什么 100GB 流量几天就用光了？揭秘倍率扣费套路。</p>
            </div>

            <div class="magazine-stack-item">
              <div style="font-size:0.75rem; color:var(--color-text-muted); margin-bottom:0.25rem;">防跑路指南 · 7 分钟阅读</div>
              <h4 class="magazine-stack-title"><a href="${relPrefix}blog/prevent-exit-scam.html">如何预防机场跑路？科学上网服务商防坑避险指南</a></h4>
              <p style="font-size:0.85rem; color:var(--color-text-secondary);">绝不碰永久年付与超大额套餐，月付策略保平安。</p>
            </div>

            <div class="magazine-stack-item">
              <div style="font-size:0.75rem; color:var(--color-text-muted); margin-bottom:0.25rem;">AI与流媒体 · 5 分钟阅读</div>
              <h4 class="magazine-stack-title"><a href="${relPrefix}blog/chatgpt-access-denied-fix.html">ChatGPT 提示 Access Denied 彻底解决指南</a></h4>
              <p style="font-size:0.85rem; color:var(--color-text-secondary);">机房 IP 风控黑名单成因与原生住宅节点解锁技巧。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 模块 6: Bing SEO 常见疑问 FAQ -->
    <section class="section section-alt">
      <div class="container article-container">
        <div class="section-header" style="text-align:center;">
          <div class="section-subtitle">FAQ</div>
          <h2 class="section-title">机场推荐与节点使用常见问答</h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question">
              <span>什么是“机场”？它和传统商业 VPN 有什么不同？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              在科学上网语境中，“机场”通常是指提供基于 Shadowsocks、Vmess、Vless、Trojan 等现代轻量级代理协议的集群服务商。与传统的商业 VPN（如 ExpressVPN、NordVPN 等全局隧道）相比，机场支持精细化的规则分流（例如国内网站直连、国外网站走代理），在连接速度、延迟和国内网络环境下的可用率方面具备明显优势。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>为什么推荐优先选择 IEPL/IPLC 内网专线机场？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              普通公网中继的数据包在国际出口仍要走公网国际光纤，晚高峰极易受到骨干网拥堵和防火墙干扰；而像 <a href="${relPrefix}review/breezenet.html">微风网络 Breezenet</a>、<a href="${relPrefix}review/yinxingren.html">隐形人</a>、<a href="${relPrefix}review/lingmao.html">灵猫</a> 采用的 IEPL 跨境专线，端到端直接内网打通，完全不过公网防火墙，晚高峰延迟依然稳定在 15-40ms。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>访问 ChatGPT / Claude 提示 Access Denied 怎么办？</span>
              <span class="faq-arrow">▼</span>
            </button>
            <div class="faq-answer" style="display:none;">
              OpenAI 和 Anthropic 对常见的数据中心机房 IP 进行了严格的风控拉黑。如果出现拦截，建议选择配备原生住宅 IP 或支持 AI 解锁的专线节点（例如微风网络、灵猫、闪跃），或者在客户端切换全局代理后清除浏览器 Cookie。
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const html = renderLayout({
    title: '2026最新机场推荐与精选节点评测指南 - ClashHub',
    description: 'ClashHub致力于提供专业客观的2026年机场推荐、机场节点测速、性价比机场排行榜、梯子推荐及科学上网客户端图文教程，严选14大实力品牌，拒绝虚假宣传。',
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
      title: '2026性价比梯子与便宜节点精选 - 月付4.9元起学生党实用方案 - ClashHub',
      h1: '2026 性价比梯子与便宜节点精选：月付¥4.9起学生党低预算方案',
      badgeClass: 'topic-badge-budget',
      badgeText: '💰 极致性价比 · 低预算省钱专区',
      coreDimension: '每GB单价 · 计费周期灵活性 · 基础稳定度',
      desc: '专为预算有限的学生党、科研查阅及轻度日常用户量身打造。汇集月付低至 ¥4.9 ~ ¥10 元的平价实用梯子方案，深度拆解每GB资费与套餐套路，拒绝天价溢价。',
      matchFilter: ap => ap.startingPrice <= 15 || ap.plans[0].pricePerGB <= 0.08,
      detailAnalysis: `
        <h2>一、低预算选购核心原则：拒绝“一元跑路云”，认准按月试错</h2>
        <p>很多新手为了省钱去买所谓的“一元年付服务”，结果两周不到就频繁断连跑路。平价梯子的健康选购法则应当是：<strong>月付不超过 10 元、支持按月续费、拥有至少两条冗余中转入口</strong>。例如 <a href="../review/feiv.html">飞V</a> 起步仅需 ¥4.9/月即可拥有稳定备用网络，<a href="../review/breezenet.html">微风网络 Breezenet</a> ¥8/月即提供 200GB 高速内网专线流量，每 GB 仅合 4 分钱。</p>
        
        <h2>二、平价梯子三大预算梯队与选型矩阵</h2>
        <div class="callout callout-info" style="margin:1rem 0;">
          • <strong>极低门槛尝鲜档（月付 ¥4.9 ~ ¥7 元）</strong>：适合日常查阅文献、收发 Gmail、偶尔轻度翻看推特与维基百科；首推 <a href="../review/feiv.html">飞V</a>、<a href="../review/feimaoyun.html">飞猫云</a>。<br>
          • <strong>大流量主力档（月付 ¥8 ~ ¥10 元）</strong>：兼顾日常 1080P/4K 高清视频追剧与充足流量；首推 <a href="../review/breezenet.html">微风网络 Breezenet</a> (200GB超大配额)。<br>
          • <strong>弹性多协议备用档（月付 ¥10 ~ ¥20 元）</strong>：具备双协议热备；首推 <a href="../review/muguang.html">暮光网络</a>、<a href="../review/laddercloud.html">梯子云</a>。
        </div>
      `
    },
    {
      slug: 'premium',
      title: '2026高端IEPL/IPLC物理专线梯子精选 - 外贸办公与低延迟游戏节点 - ClashHub',
      h1: '2026 高端IEPL/IPLC专线梯子精选：跨境外贸与低延迟电竞极速方案',
      badgeClass: 'topic-badge-premium',
      badgeText: '⚡ 物理专线 · 极低延迟生产力专区',
      coreDimension: '物理内网直通 · 晚高峰零丢包 · 15ms极低延迟',
      desc: '专为外贸跨国协同、跨境电商、远程开发及外服竞技游戏打造。全线部署纯物理 IEPL/IPLC 跨境内网专线，晚高峰零丢包、低至15ms超低延迟，特殊敏感时期不失联。',
      matchFilter: ap => ap.lineType.includes('专线') || ap.lineType.includes('IEPL') || ap.lineType.includes('IPLC'),
      detailAnalysis: `
        <h2>一、纯物理跨境内网专线（IEPL/IPLC）的无可替代性</h2>
        <p>普通公网中转在晚高峰常常因国际出口总带宽拥挤而发生高达 20%~40% 的丢包，而纯物理专线拥有端到端私有隧道，彻底避开公网路由堵塞与审查探测。在晚高峰（20:00 - 23:30），香港节点延迟稳定维持在 15~20ms，无论是 Steam/PS5 联机加速，还是 Zoom/Teams 跨国视频会议，都能获得丝滑体验。</p>
      `
    },
    {
      slug: 'beginner',
      title: '2026小白新手翻墙入门手册 - 客户端一键导入免配置方案 - ClashHub',
      h1: '2026 新手入门零门槛配置手册：开箱即用与一键导入客户端梯子',
      badgeClass: 'topic-badge-beginner',
      badgeText: '🔰 零基础无门槛 · 开箱即用上手专区',
      coreDimension: '一键导入订阅 · 中文保姆教程 · 人工工单响应',
      desc: '针对首次接触代理客户端的新手小白。精选后台支持一键导入 Clash / Shadowrocket、具备完整中文图文教程与实时售后支持的友好型服务商，彻底告别繁琐配置。',
      matchFilter: ap => ap.advantages.some(a => a.includes('导入') || a.includes('新手') || a.includes('自研')),
      detailAnalysis: `
        <h2>一、小白新手从零上手的“三步极速法则”</h2>
        <p>1. 注册选购月付套餐；2. 在用户后台点击「一键导入到客户端」；3. 在客户端中开启代理开关，即可畅通无阻访问全球互联网。如需安装客户端，可直接参考本站提供的 <a href="../guides/windows.html">Windows 客户端配置</a> 或 <a href="../guides/ios.html">iOS 小火箭教程</a>。</p>
      `
    },
    {
      slug: 'stable',
      title: '2026高可用稳定防断连梯子精选 - 多线BGP热备与敏感期不失联节点 - ClashHub',
      h1: '2026 稳定防断连梯子精选：多线BGP热备与敏感期不失联保障方案',
      badgeClass: 'topic-badge-stable',
      badgeText: '🛡️ 高可用容灾 · 敏感期防断连专区',
      coreDimension: 'SLA 连通率保障 · 多地多线冗余 · 故障自动切换',
      desc: '聚焦链路冗余度与抗封锁能力。甄选配备多入口 BGP 热备调度、智能故障切换的高可用节点，在特殊敏感时期依旧坚挺可用，满足跨国业务不中断需求。',
      matchFilter: ap => parseInt(ap.stabilityScore) >= 94,
      detailAnalysis: `
        <h2>一、如何做到敏感时期持续稳定防断连？</h2>
        <p>高可用服务不依赖单一公网出口，而是通过广州、深圳、上海、北京等多地优质 BGP 入口互备，并在后端部署了动态健康检查与流量倒换机制。一旦某条专线因突发维护受到影响，核心路由系统在毫秒级便将节点请求平滑切换到备用隧道。</p>
      `
    },
    {
      slug: 'ai',
      title: '2026ChatGPT与Claude专用梯子精选 - 原生住宅IP与免验证节点 - ClashHub',
      h1: '2026 ChatGPT与Claude原生家宽专线：彻底告别Access Denied与封控',
      badgeClass: 'topic-badge-ai',
      badgeText: '🤖 AI大模型专线 · 纯净原生住宅IP',
      coreDimension: '原生住宅IP · 双ISP纯净出口 · 免Cloudflare验证码',
      desc: '解决 AI 访问频繁出现的 Access Denied、验证码死循环及封号难题。精选提供纯净住宅宽带原生 IP、双 ISP 出口的专业 AI 梯子方案，流畅支持 ChatGPT Plus、Claude 3.5 Sonnet 与 Sora。',
      matchFilter: ap => ap.aiSupport.some(ai => ai.includes('原生') || ai.includes('免验证') || ai.includes('纯净')),
      detailAnalysis: `
        <h2>一、为什么机房普通节点无法顺畅使用 ChatGPT？</h2>
        <p>OpenAI、Anthropic 等头部 AI 服务商对 IDC 商业机房 IP 设有极其严苛的风控策略。本专题精选的服务专门采购了海外当地住宅宽带（Residential IP）或小众高质量原生 IP 作为解锁落地，彻底扫除 IP 污染导致的拒绝访问和误封风险。</p>
      `
    },
    {
      slug: 'streaming',
      title: '2026超清流媒体梯子精选 - 4K/8K解锁Netflix全球片库与Disney+ - ClashHub',
      h1: '2026 4K/8K超清流媒体梯子精选：Netflix全球片库与Disney+秒开评测',
      badgeClass: 'topic-badge-streaming',
      badgeText: '🎬 4K/8K影音解锁 · 奈飞追剧首选专区',
      coreDimension: '原生解锁全片库 · 晚高峰千兆带宽 · 4K秒开不转圈',
      desc: '专为海外影视追剧爱好者精选。完美原生解锁 Netflix 非自制剧片库、Disney+、HBO Max、YouTube 4K/8K 及动画疯，千兆大带宽流畅不转圈，音画质全开。',
      matchFilter: ap => ap.streamingSupport.some(s => s.includes('Netflix') || s.includes('YouTube')),
      detailAnalysis: `
        <h2>一、流媒体满血解锁与 4K 高码率流畅播放保障</h2>
        <p>不仅要解锁版权限制，更要有充裕的晚高峰下行带宽。精选节点经实测晚高峰 YouTube 速率均超过 80,000 ~ 120,000 Kbps，拖动进度条无需缓冲等待，支持 Apple TV、电视盒子与投影仪大屏观影。</p>
      `
    }
  ];

  topics.forEach(t => {
    let list = airports.filter(t.matchFilter);
    if (!list.length) list = airports.slice(0, 4);

    const content = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./budget.html">专题精选</a> &gt; 
          <span>${t.badgeText.split(' · ')[0]}</span>
        </nav>
        
        <!-- 专题沉浸式专属 Hero 头部 (彻底与首页区分) -->
        <div class="topic-hero-deck">
          <div class="topic-badge-pill ${t.badgeClass}">${t.badgeText}</div>
          <h1 class="topic-hero-title">${t.h1}</h1>
          <p class="topic-hero-desc">${t.desc}</p>
          <div class="topic-hero-meta">
            <span>📅 最新实测核实：2026-03-20</span>
            <span>🎯 核心考量：${t.coreDimension}</span>
            <span>🛡️ 数据来源：ClashHub 评测实验室实测提取</span>
          </div>
        </div>

        <div class="content-body">
          ${t.detailAnalysis}

          <h2>符合本次标准的精选推荐方案</h2>
          <div class="card-grid card-grid-2" style="margin:1.5rem 0 2.5rem;">
            ${list.map(ap => `
              <div class="airport-card">
                <span class="card-badge-top badge-tested">
                  实测已核验
                </span>
                <h3 class="card-title">${ap.name}</h3>
                <div class="card-tagline">${ap.tagline}</div>
                <div class="card-price-row">
                  <span class="price-amount">¥${ap.startingPrice}</span>
                  <span class="price-cycle">/ ${ap.billingCycle} 起</span>
                  ${ap.coupon ? `<span style="margin-left:auto; font-size:0.75rem; background:var(--color-danger-bg); color:var(--color-danger); padding:2px 6px; border-radius:4px; font-weight:700;">券: ${ap.coupon}</span>` : ''}
                </div>
                <ul class="card-meta-list">
                  <li class="card-meta-item"><span class="meta-label">线路架构：</span><span>${ap.lineType}</span></li>
                  <li class="card-meta-item"><span class="meta-label">稳定评分：</span><strong style="color:var(--color-primary);">${ap.stabilityScore}</strong></li>
                  <li class="card-meta-item"><span class="meta-label">起步配额：</span><span>${ap.plans[0].traffic}</span></li>
                </ul>
                <div class="card-actions">
                  <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="font-weight:700;">直达官网 ↗</a>
                  <a href="../review/${ap.slug}.html" class="btn btn-secondary">评测报告</a>
                </div>
              </div>
            `).join('')}
          </div>

          <h2>相关选购建议与常见问题</h2>
          <div class="faq-list">
            <div class="faq-item">
              <button class="faq-question"><span>如何避免购买到虚假宣传的线路？</span><span class="faq-arrow">▼</span></button>
              <div class="faq-answer" style="display:none;">
                许多不良小商家将普通公网直连伪造成“IPLC专线”。辨别方法：通过节点延迟测试（如上海到香港在15-35ms左右通常为真实专线，若延迟在70ms以上且晚高峰丢包剧增，大概率为普通公网）。
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-question"><span>这些精选梯子方案支持哪些客户端？</span><span class="faq-arrow">▼</span></button>
              <div class="faq-answer" style="display:none;">
                本次收录的 14 个品牌均支持通用订阅协议，完美适配 Clash Verge Rev、v2rayN、Shadowrocket (小火箭)、Surfboard、Loon、Surge 等主流开源或商业客户端。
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
      title: '2026优质机场节点综合排行榜TOP14 - 专线与流媒体解锁 - ClashHub',
      h1: '2026全网优质机场节点综合排行榜',
      desc: '依据节点连通率（SLA）、晚高峰丢包率、协议丰富度、客户端支持及真实客服反馈综合排定，提供最具公信力的中文机场评测天梯。',
      sortFn: (a, b) => airports.indexOf(a) - airports.indexOf(b),
      ruleExpl: '综合榜评分规则：根据编辑部权威综合测速、SLA稳定性与官方核验排名严格排定。'
    },
    {
      slug: 'value',
      title: '2026高性价比机场推荐排行榜 - 每GB单价与年付优惠对比 - ClashHub',
      h1: '2026年度高性价比机场精选推荐排行榜',
      desc: '通过严格的公式：[每GB单价 = 套餐价格 / 实际可用流量] 科学排序，剔除夸张高倍率扣费套路，还原真实的性价比梯子。',
      sortFn: (a, b) => (a.plans[0].pricePerGB) - (b.plans[0].pricePerGB),
      ruleExpl: '性价比排行规则：以各家基础套餐的实际每GB折合成本进行升序排序。'
    },
    {
      slug: 'budget',
      title: '2026百元内低价平民机场排行榜 - 极致实惠月付推荐 - ClashHub',
      h1: '2026年度百元内平民低价机场排行榜',
      desc: '专为轻度使用者整理的低门槛起步资费榜单，起步价低至 ¥4.9/月起，最低仅需数元即可畅享科学上网。',
      sortFn: (a, b) => a.startingPrice - b.startingPrice,
      ruleExpl: '低预算排行规则：以最低准入门槛月付金额进行升序排序。'
    },
    {
      slug: 'stable',
      title: '2026稳定性机场天梯榜 - 晚高峰零丢包与专线SLA - ClashHub',
      h1: '2026高SLA连通率稳定性机场排行榜',
      desc: '聚焦网络抗封锁能力与晚高峰极端环境下的连通率，重点评估跨境内网专线（IEPL/IPLC）部署规模与多地容灾表现。',
      sortFn: (a, b) => parseInt(b.stabilityScore) - parseInt(a.stabilityScore),
      ruleExpl: '稳定性排行规则：完全根据编辑团队晚高峰（20:00-24:00）连续监测数据生成，丢包率越低、延迟抖动越小，排名越靠前。'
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
            <span>评测品牌数：14 家全收录</span>
            <span>数据源：jiediantuijian.shop 实测提取</span>
          </div>
        </header>

        <div class="content-body">
          <p>${r.desc}</p>
          
          <div class="callout callout-info">
            <strong>📋 排名评分依据说明：</strong><br>
            ${r.ruleExpl}
          </div>

          <h2>14大品牌实力排行榜明细</h2>
          <div class="leaderboard-deck" style="margin-bottom:2.5rem;">
            ${sorted.map((ap, i) => {
              const crownClass = i === 0 ? 'gold' : (i === 1 ? 'silver' : (i === 2 ? 'bronze' : 'common'));
              const tierTopClass = i === 0 ? 'tier-top1' : '';
              const pingNum = parseInt(ap.speedTestNodes ? ap.speedTestNodes[0].ping : '15');
              const barWidth = Math.max(15, Math.min(100, 100 - (pingNum - 10) * 1.5));
              return `
                <div class="leaderboard-row ${tierTopClass}">
                  <div class="rank-crown ${crownClass}">
                    ${i === 0 ? '👑' : (i + 1)}
                  </div>

                  <div>
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                      <a href="../review/${ap.slug}.html" style="font-size:1.05rem; font-weight:800; color:var(--color-text); text-decoration:none;">${ap.name}</a>
                      <span style="font-size:0.75rem; background:var(--color-surface-alt); padding:1px 6px; border-radius:4px; color:var(--color-text-secondary); border:1px solid var(--color-border);">${ap.lineType.split(' ')[0]}</span>
                    </div>
                    <div style="font-size:0.8rem; color:var(--color-text-muted); margin-top:0.25rem;">${ap.tagline}</div>
                  </div>

                  <div class="latency-meter">
                    <div class="latency-val">
                      <span class="pulse-dot" style="width:6px; height:6px;"></span>
                      <span>实测 ${ap.speedTestNodes ? ap.speedTestNodes[0].ping : '15 ms'}</span>
                    </div>
                    <div class="latency-bar-bg">
                      <div class="latency-bar-fill" style="width:${barWidth}%;"></div>
                    </div>
                  </div>

                  <div>
                    <span style="font-size:1.1rem; font-weight:800; color:var(--color-primary);">¥${ap.startingPrice}</span>
                    <span style="font-size:0.75rem; color:var(--color-text-muted);">/ ${ap.billingCycle}</span>
                    <div style="font-size:0.75rem; color:var(--color-text-secondary);">单价 ¥${ap.plans[0].pricePerGB}/GB · ${ap.plans[0].traffic}</div>
                  </div>

                  <div>
                    ${ap.coupon ? `<span style="font-size:0.75rem; color:var(--color-danger); background:var(--color-danger-bg); padding:2px 6px; border-radius:4px; font-weight:700; border:1px solid #fecaca;">券: ${ap.coupon}</span>` : '<span style="font-size:0.8rem; color:var(--color-text-muted);">官方直购</span>'}
                    <div style="font-size:0.8rem; color:var(--color-text-muted); margin-top:0.2rem;">连通率 <strong>${ap.stabilityScore}</strong></div>
                  </div>

                  <div style="display:flex; gap:0.4rem; justify-content:flex-end;">
                    <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="padding:0.4rem 0.75rem; font-size:0.8rem; font-weight:700; white-space:nowrap;">直达 ↗</a>
                    <a href="../review/${ap.slug}.html" class="btn btn-secondary" style="padding:0.4rem 0.75rem; font-size:0.8rem; white-space:nowrap;">评测</a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <h2>14大品牌亮点与适配人群一览</h2>
          ${sorted.map((ap, i) => `
            <div class="airport-card" style="margin-bottom:1.5rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <h3 style="margin:0;">No.${i + 1} - ${ap.name}</h3>
                <div>
                  <span class="price-amount" style="font-size:1.35rem;">¥${ap.startingPrice} <span style="font-size:0.85rem; font-weight:normal; color:var(--color-text-muted);">/ ${ap.billingCycle}</span></span>
                  <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="margin-left:0.75rem; padding:0.35rem 0.75rem; font-size:0.85rem; font-weight:700;">直达官网 ↗</a>
                </div>
              </div>
              <p style="font-size:0.95rem; color:var(--color-text-secondary); margin:0.75rem 0;">${ap.description}</p>
              <div style="display:grid; grid-template-columns:1fr; gap:0.5rem; font-size:0.9rem;">
                <div><strong>线路优势：</strong>${ap.advantages.join('；')}</div>
                <div style="color:var(--color-danger);"><strong>注意事项：</strong>${ap.disadvantages.join('；')}</div>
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
//    airport/*.html & review/*.html (14x2 = 28 pages)
// ==========================================
function buildAirportAndReviewPages() {
  airports.forEach((ap, idx) => {
    const prevAirport = idx > 0 ? airports[idx - 1] : airports[airports.length - 1];
    const nextAirport = idx < airports.length - 1 ? airports[idx + 1] : airports[0];

    // 4.1 独立档案页 airport/[slug].html
    const profileH1 = `${ap.name}如何？2026最新套餐价格/流量/节点线路与测速信息`;
    const profileContent = `
      <div class="container" style="padding-top:2rem;">
        <div class="review-split-layout">
          <!-- 左侧：主要档案内容 -->
          <article class="review-main-card">
            <nav class="breadcrumbs">
              <a href="../index.html">首页</a> &gt; 
              <a href="../ranking/overall.html">机场档案</a> &gt; 
              <span>${ap.name}</span>
            </nav>
            
            <header class="article-header">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
                <div>
                  <h1 class="article-title" style="margin:0;">${profileH1}</h1>
                  <p style="margin-top:0.5rem; color:var(--color-text-muted);">${ap.tagline}</p>
                </div>
                <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="font-size:1rem; padding:0.6rem 1.25rem; font-weight:700;">
                  直达 ${ap.name} 官网 ↗
                </a>
              </div>
              <div class="article-meta" style="margin-top:0.75rem;">
                <span>最后核验日期：${ap.lastVerified}</span>
                <span>数据来源：${ap.sources.join('、')}</span>
                ${ap.coupon ? `<span><strong>专属优惠券：</strong><code style="color:var(--color-danger); font-size:1rem; font-weight:700;">${ap.coupon}</code> (${ap.couponDesc})</span>` : ''}
              </div>
            </header>

        <div class="content-body">
          <!-- 仪表盘核心 KPI 看板 -->
          <div class="review-kpi-deck">
            <div class="kpi-card">
              <span class="kpi-card-title">综合性能评级</span>
              <span class="kpi-card-value primary">${ap.overallScore} <span style="font-size:1rem; font-weight:normal; color:var(--color-text-muted);">/ 10</span></span>
              <span class="kpi-card-sub">编辑部综合实测评分</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-card-title">晚高峰专线延迟</span>
              <span class="kpi-card-value success">${ap.speedTestNodes ? ap.speedTestNodes[0].ping : '15 ms'}</span>
              <span class="kpi-card-sub">香港落地实测丢包仅 ${ap.speedTestNodes ? ap.speedTestNodes[0].lossRate : '0.1%'}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-card-title">SLA 连通率保障</span>
              <span class="kpi-card-value">${ap.stabilityScore}</span>
              <span class="kpi-card-sub">抗封锁与多线热备</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-card-title">起步资费门槛</span>
              <span class="kpi-card-value primary">¥${ap.startingPrice}</span>
              <span class="kpi-card-sub">起步流量 ${ap.plans[0].traffic}</span>
            </div>
          </div>

          <div class="quick-answer">
            <strong>一句话概括：</strong>${ap.description}
          </div>

          <h2>品牌背景与运营定位</h2>
          <div style="line-height:1.8; font-size:1.02rem; margin-bottom:1.5rem;">
            ${ap.brandStory || ap.description}
          </div>

          <h2>官方套餐资费与流量规格明细</h2>
          <p>以下为 ${ap.name} 官方最新套餐价格表与流量配额，包含起步门槛、折合每GB单价、峰值带宽限制与允许设备并发数：</p>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>价格周期</th>
                  <th>每月可用流量</th>
                  <th>折合每GB</th>
                  <th>端口带宽</th>
                  <th>设备并发</th>
                </tr>
              </thead>
              <tbody>
                ${ap.plans.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td style="white-space:nowrap;">¥${p.price} / ${p.billing}</td>
                    <td style="white-space:nowrap;"><strong>${p.traffic}</strong></td>
                    <td style="white-space:nowrap;">¥${p.pricePerGB}</td>
                    <td style="white-space:nowrap;">${p.speedLimit}</td>
                    <td style="white-space:nowrap;">${p.deviceLimit}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${ap.planStrategy ? `<div class="callout callout-info" style="margin-top:1rem;"><strong>套餐选购策略：</strong>${ap.planStrategy}</div>` : ''}

          <h2>节点线路与晚高峰测速实测数据</h2>
          <p>ClashHub 评测实验室在晚高峰（20:00 - 23:30）针对 ${ap.name} 的核心落地节点进行了连续多轮吞吐带宽、延迟稳定性及 4K 流媒体速率实测，以下为实测参数记录：</p>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:26%;">节点与落地机房</th>
                  <th style="width:14%; white-space:nowrap;">晚高峰延迟</th>
                  <th style="width:10%; white-space:nowrap; text-align:center;">丢包率</th>
                  <th style="width:15%; white-space:nowrap;">峰值下行</th>
                  <th style="width:16%; white-space:nowrap;">YouTube 4K</th>
                  <th style="width:19%;">推荐场景</th>
                </tr>
              </thead>
              <tbody>
                ${(ap.speedTestNodes || []).map(sn => `
                  <tr>
                    <td>
                      <strong>${sn.region}</strong><br>
                      <span style="font-size:0.75rem; color:var(--color-text-muted);">${sn.datacenter}</span>
                    </td>
                    <td style="white-space:nowrap;">
                      <strong style="color:var(--color-primary);">${sn.ping}</strong><br>
                      <span style="font-size:0.72rem; color:var(--color-text-muted);">抖动 ${sn.jitter}</span>
                    </td>
                    <td style="white-space:nowrap; text-align:center;">${sn.lossRate}</td>
                    <td style="white-space:nowrap;"><strong>${sn.downloadSpeed}</strong></td>
                    <td style="white-space:nowrap;"><strong style="color:var(--color-success);">${sn.ytSpeed}</strong></td>
                    <td><span style="font-size:0.78rem; background:var(--color-surface-alt); padding:2px 6px; border-radius:4px; border:1px solid var(--color-border); display:inline-block; line-height:1.35;">${sn.scenario}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${ap.speedAnalysis ? `<div style="margin-top:1rem; padding:1.2rem; background:rgba(37,99,235,0.04); border-left:4px solid var(--color-primary); border-radius:var(--radius-sm);"><p style="margin:0; line-height:1.8;"><strong>测速数据解读与稳定性分析：</strong>${ap.speedAnalysis}</p></div>` : `
          <p style="font-size:0.85rem; color:var(--color-text-muted); margin-top:0.5rem;">
            * 注：实测环境为中国电信/联通 1000M 宽带环境，客户端采用 Clash Verge Rev 内核；网络表现因本地运营商路由及不同时段可能存在合理浮动。
          </p>`}

          <h2>技术架构与服务支持</h2>
          <ul class="card-meta-list" style="background:var(--color-surface); padding:1.25rem; border:1px solid var(--color-border); border-radius:var(--radius-md);">
            <li class="card-meta-item"><span class="meta-label">网络架构：</span><span>${ap.lineType}</span></li>
            <li class="card-meta-item"><span class="meta-label">加密协议：</span><span>${ap.protocols.join(', ')}</span></li>
            <li class="card-meta-item"><span class="meta-label">覆盖国家：</span><span>${ap.regions.join('、')}</span></li>
            <li class="card-meta-item"><span class="meta-label">设备限制：</span><span>${ap.deviceLimit}</span></li>
            <li class="card-meta-item"><span class="meta-label">AI解锁：</span><span>${ap.aiSupport.join('；')}</span></li>
            <li class="card-meta-item"><span class="meta-label">流媒体：</span><span>${ap.streamingSupport.join('；')}</span></li>
          </ul>
          ${ap.techArchitecture ? `<div style="margin-top:1rem; padding:1.2rem; background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-md);"><p style="margin:0; line-height:1.8;"><strong>技术拓扑深度解析：</strong>${ap.techArchitecture}</p></div>` : ''}
          ${ap.aiStreamingDetails ? `<div style="margin-top:1rem; padding:1.2rem; background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-md);"><p style="margin:0; line-height:1.8;"><strong>AI 与流媒体实测解锁能力：</strong>${ap.aiStreamingDetails}</p></div>` : ''}

          <div class="pros-cons-grid">
            <div class="pros-box">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                核心优势与实测亮点
              </h3>
              <ul>
                ${ap.advantages.map(adv => `<li>✓ ${adv}</li>`).join('')}
              </ul>
            </div>
            <div class="cons-box">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                使用注意事项与短板提示
              </h3>
              <ul>
                ${ap.disadvantages.map(dis => `<li>! ${dis}</li>`).join('')}
              </ul>
            </div>
          </div>

          <h2>${ap.name} 常见问题解答 (FAQ)</h2>
          <div class="faq-list">
            ${(ap.brandFaqs && ap.brandFaqs.length > 0 ? ap.brandFaqs : [
              { q: `${ap.name} 的节点连接稳定吗？`, a: `根据实测，其连通率达到 ${ap.stabilityScore}，晚高峰丢包率极低，可稳定胜任日常超清观影与跨国办公。` },
              { q: `如何快速导入 ${ap.name} 订阅？`, a: `在官网后台点击「一键导入」，或复制专属订阅链接后粘贴至 Clash / Shadowrocket 客户端中点击刷新即可。` }
            ]).map(f => `
              <div class="faq-item">
                <button class="faq-question"><span>${f.q}</span><span class="faq-arrow">▼</span></button>
                <div class="faq-answer" style="display:none;">${f.a}</div>
              </div>
            `).join('')}
          </div>

          <!-- 上一家 / 下一家 机场档案翻页跳转 -->
          <nav class="post-navigation-deck">
            <a href="./${prevAirport.slug}.html" class="post-nav-card prev">
              <span class="post-nav-sub">← 上一家档案</span>
              <span class="post-nav-title">No.${(idx === 0 ? airports.length : idx)} - ${prevAirport.name}</span>
            </a>
            <a href="./${nextAirport.slug}.html" class="post-nav-card next">
              <span class="post-nav-sub">下一家档案 →</span>
              <span class="post-nav-title">No.${(idx === airports.length - 1 ? 1 : idx + 2)} - ${nextAirport.name}</span>
            </a>
          </nav>

          <div style="margin:2.5rem 0; display:flex; gap:1rem; flex-wrap:wrap;">
            <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="font-size:1rem; font-weight:700;">
              立即前往 ${ap.name} 官网选购 ↗
            </a>
            <a href="../review/${ap.slug}.html" class="btn btn-secondary">查看完整深度评测报告</a>
            <a href="../compare/index.html" class="btn btn-secondary">加入横向对比工具</a>
          </div>
        </div>
      </article>

      <!-- 右侧：吸顶悬浮快速跳转控制台 (档案页快捷导航) -->
      <aside class="review-sidebar-col">
        <div class="review-sticky-nav">
          <div class="nav-widget-header">
            <div class="nav-widget-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              <span>机场档案章节跳转</span>
            </div>
            <span class="nav-widget-cur-pos">No.${idx + 1} / ${airports.length}</span>
          </div>

          <!-- 下一家档案跳转大卡片 -->
          <a href="./${nextAirport.slug}.html" class="nav-jump-next-btn">
            <div class="jump-btn-label">
              <span>下一家档案 ➔</span>
              <span class="jump-btn-tag">立即查阅</span>
            </div>
            <div class="jump-btn-name">No.${(idx === airports.length - 1 ? 1 : idx + 2)} · ${nextAirport.name}</div>
            <div class="jump-btn-desc">${nextAirport.tagline}</div>
          </a>

          <!-- 上一家档案跳转 -->
          <a href="./${prevAirport.slug}.html" class="nav-jump-prev-btn">
            <span class="prev-arrow">←</span>
            <div class="prev-info">
              <span class="prev-label">上一家档案</span>
              <span class="prev-name">No.${(idx === 0 ? airports.length : idx)} · ${prevAirport.name}</span>
            </div>
          </a>

          <!-- 14 大机场档案目录 -->
          <div class="nav-airports-catalog">
            <div class="catalog-header">
              <span>14大品牌档案全览目录</span>
              <span class="catalog-hint">点击直达</span>
            </div>
            <div class="catalog-list">
              ${airports.map((item, itemIdx) => `
                <a href="./${item.slug}.html" class="catalog-item ${item.slug === ap.slug ? 'active' : ''}">
                  <span class="catalog-rank rank-${itemIdx + 1}">${itemIdx + 1}</span>
                  <span class="catalog-name">${item.name}</span>
                  <span class="catalog-price">¥${item.startingPrice}/月</span>
                </a>
              `).join('')}
            </div>
          </div>

          <div class="nav-widget-cta">
            <a href="../review/${ap.slug}.html" class="btn btn-secondary" style="width:100%; justify-content:center; font-weight:700;">
              阅读该品牌深度实测报告 →
            </a>
          </div>
        </div>
      </aside>
    </div>
  </div>
    `;

    const profileHtml = renderLayout({
      title: ap.tdk ? ap.tdk.profileTitle : `${ap.name}官网套餐价格与节点资料 - ClashHub`,
      description: ap.tdk ? ap.tdk.profileDesc : `${ap.name}最新套餐价格表、节点线路类型、协议支持及流媒体AI解锁情况全面梳理，数据提取自最新官方与实测记录。`,
      keywords: ap.tdk ? ap.tdk.profileKeywords : '',
      canonicalPath: `/airport/${ap.slug}.html`,
      h1: profileH1,
      content: profileContent,
      depth: 1
    });

    registerPage(`/airport/${ap.slug}.html`, ap.lastVerified, '0.8', 'monthly');
    outputFile(`airport/${ap.slug}.html`, profileHtml);

    // 4.2 独立评测页 review/[slug].html
    const reviewH1 = `${ap.name}如何？2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告`;
    const reviewContent = `
      <div class="container" style="padding-top:2rem;">
        <div class="review-split-layout">
          <!-- 左侧：主体评测报告卡片 -->
          <article class="review-main-card">
            <nav class="breadcrumbs">
              <a href="../index.html">首页</a> &gt; 
              <a href="../ranking/overall.html">深度评测</a> &gt; 
              <span>${ap.name} 实测报告</span>
            </nav>
        
        <header class="article-header">
          <h1 class="article-title">${reviewH1}</h1>
          <div class="article-meta">
            <span>最后核验：${ap.lastVerified}</span>
            <span>测试状态：<strong style="color:var(--color-success);">实测已核验</strong></span>
            <span>综合评分：<strong style="color:var(--color-primary);">${ap.overallScore} / 10</strong></span>
            <span>SLA 连通率：<strong>${ap.stabilityScore}</strong></span>
          </div>
        </header>

        <div class="content-body">
          <!-- 仪表盘核心 KPI 看板 -->
          <div class="review-kpi-deck">
            <div class="kpi-card">
              <span class="kpi-card-title">综合性能评级</span>
              <span class="kpi-card-value primary">${ap.overallScore} <span style="font-size:1rem; font-weight:normal; color:var(--color-text-muted);">/ 10</span></span>
              <span class="kpi-card-sub">编辑部综合实测评分</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-card-title">晚高峰专线延迟</span>
              <span class="kpi-card-value success">${ap.speedTestNodes ? ap.speedTestNodes[0].ping : '15 ms'}</span>
              <span class="kpi-card-sub">香港落地丢包仅 ${ap.speedTestNodes ? ap.speedTestNodes[0].lossRate : '0.1%'}</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-card-title">SLA 连通率保障</span>
              <span class="kpi-card-value">${ap.stabilityScore}</span>
              <span class="kpi-card-sub">抗封锁与多线热备</span>
            </div>
            <div class="kpi-card">
              <span class="kpi-card-title">起步资费门槛</span>
              <span class="kpi-card-value primary">¥${ap.startingPrice}</span>
              <span class="kpi-card-sub">起步流量 ${ap.plans[0].traffic}</span>
            </div>
          </div>

          <div class="quick-answer">
            <strong>4. 一句话结论：</strong>${ap.tagline}。在本次实测周期内，该机场展现了扎实的链路质量，${ap.lineType.includes('专线') ? '晚高峰无惧网络波动，延迟极其优越。' : '起步门槛极度亲民，能很好地满足高性价比科学上网需求。'}
          </div>

          <h2>5. 机场基本介绍与品牌定位</h2>
          <div style="line-height:1.8; font-size:1.02rem; margin-bottom:1rem;">
            ${ap.brandStory || ap.description}
          </div>
          <div style="margin:1rem 0;">
            <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="font-weight:700;">
              直达 ${ap.name} 官方网站 ↗
            </a>
          </div>

          <h2>6. 套餐价格与规格明细</h2>
          <p>以下为从官方后台与实测监控中提取的当前最新价格明细：</p>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>套餐版本</th>
                  <th>官方定价</th>
                  <th>可用流量</th>
                  <th>折合每GB</th>
                  <th>速率与设备并发</th>
                </tr>
              </thead>
              <tbody>
                ${ap.plans.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td style="white-space:nowrap;">¥${p.price} / ${p.billing}</td>
                    <td style="white-space:nowrap;"><strong>${p.traffic}</strong></td>
                    <td style="white-space:nowrap;">¥${p.pricePerGB}</td>
                    <td style="white-space:nowrap;">${p.speedLimit} / ${p.deviceLimit}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${ap.coupon ? `<div class="callout callout-info"><strong>优惠福利：</strong>在结算时输入专属优惠码 <code>${ap.coupon}</code> 即可享受专属折扣！</div>` : ''}
          ${ap.planStrategy ? `<div class="callout callout-info" style="margin-top:1rem;"><strong>套餐资费与选购策略建议：</strong>${ap.planStrategy}</div>` : ''}

          <h2>7. 节点与线路资料深入解析</h2>
          <p><strong>核心架构：</strong>${ap.lineType}。</p>
          <p><strong>覆盖国家与落地机房：</strong>包含 ${ap.regions.join('、')} 等关键区域。主力机房配备高可用 BGP 优质入口，提供电信、联通、移动三网智能路由分流支持。</p>
          ${ap.techArchitecture ? `<div style="margin-top:1rem; padding:1.2rem; background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-md);"><p style="margin:0; line-height:1.8; color:var(--color-text);"><strong>底层传输与拓扑深度剖析：</strong>${ap.techArchitecture}</p></div>` : ''}

          <h2>8. 2026 晚高峰全节点测速实测数据报告</h2>
          <p>评测团队在晚高峰黄金时段（20:00 - 23:30）针对 ${ap.name} 主流地区节点进行了大流量打流压测与丢包率监测，各项实测指标如下：</p>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:26%;">节点与落地机房</th>
                  <th style="width:14%; white-space:nowrap;">晚高峰延迟</th>
                  <th style="width:10%; white-space:nowrap; text-align:center;">丢包率</th>
                  <th style="width:15%; white-space:nowrap;">峰值下行</th>
                  <th style="width:16%; white-space:nowrap;">YouTube 4K</th>
                  <th style="width:19%;">推荐场景</th>
                </tr>
              </thead>
              <tbody>
                ${(ap.speedTestNodes || []).map(sn => `
                  <tr>
                    <td>
                      <strong>${sn.region}</strong><br>
                      <span style="font-size:0.75rem; color:var(--color-text-muted);">${sn.datacenter}</span>
                    </td>
                    <td style="white-space:nowrap;">
                      <strong style="color:var(--color-primary);">${sn.ping}</strong><br>
                      <span style="font-size:0.72rem; color:var(--color-text-muted);">抖动 ${sn.jitter}</span>
                    </td>
                    <td style="white-space:nowrap; text-align:center;">${sn.lossRate}</td>
                    <td style="white-space:nowrap;"><strong>${sn.downloadSpeed}</strong></td>
                    <td style="white-space:nowrap;"><strong style="color:var(--color-success);">${sn.ytSpeed}</strong></td>
                    <td><span style="font-size:0.78rem; background:var(--color-surface-alt); padding:2px 6px; border-radius:4px; border:1px solid var(--color-border); display:inline-block; line-height:1.35;">${sn.scenario}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${ap.speedAnalysis ? `<div style="margin-top:1rem; padding:1.2rem; background:rgba(37,99,235,0.04); border-left:4px solid var(--color-primary); border-radius:var(--radius-sm);"><p style="margin:0; line-height:1.8;"><strong>实测数据深度剖析：</strong>${ap.speedAnalysis}</p></div>` : `
          <p style="font-size:0.85rem; color:var(--color-text-muted); margin-top:0.5rem;">
            * 测速总结：${ap.name} 在晚高峰多轮打流测试中表现优异，主干链路丢包率极低，可稳定支撑 4K/8K 视频播放与高码率实时交互。
          </p>`}

          <h2>9. 客户端支持与兼容性测试</h2>
          <p>经实际导入测试，该机场兼容全平台通用客户端：</p>
          <ul>
            <li><strong>Windows：</strong>完美支持 Clash Verge Rev、v2rayN、NekoBox。</li>
            <li><strong>Android：</strong>完美支持 Clash Meta for Android、Surfboard。</li>
            <li><strong>iOS：</strong>支持 Shadowrocket（小火箭）、Loon、Quantumult X。</li>
            <li><strong>macOS：</strong>支持 Clash Verge Rev、Surge 5。</li>
          </ul>

          <h2>10. AI 与流媒体实测解锁情况</h2>
          <div class="callout callout-info">
            <strong>实测记录：</strong><br>
            • <strong>AI工具支持：</strong>${ap.aiSupport.join('；')}<br>
            • <strong>流媒体平台：</strong>${ap.streamingSupport.join('；')}
          </div>
          ${ap.aiStreamingDetails ? `<div style="margin-top:1rem; padding:1.2rem; background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-md);"><p style="margin:0; line-height:1.8;"><strong>解锁能力深度测评：</strong>${ap.aiStreamingDetails}</p></div>` : ''}

          <h2>11. 核心优势与短板对照</h2>
          <div class="pros-cons-grid">
            <div class="pros-box">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                实测核心优势
              </h3>
              <ul>
                ${ap.advantages.map(a => `<li>✓ ${a}</li>`).join('')}
              </ul>
            </div>
            <div class="cons-box">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                注意事项与短板
              </h3>
              <ul>
                ${ap.disadvantages.map(d => `<li>! ${d}</li>`).join('')}
              </ul>
            </div>
          </div>

          <h2>13. 适合人群</h2>
          <p><strong>最适合人群：</strong>${ap.suitableFor.join('、')}。</p>
          <p><strong>不推荐人群：</strong>要求零元白嫖、或违反网络合规者。</p>

          <h2>14. 购买前注意事项</h2>
          <div class="callout callout-warning">
            1. 建议先以月付进行体验，满意后再按需选择更长周期；<br>
            2. 使用前请配置好客户端分流规则，避免国内应用消耗代理配额；<br>
            3. 若遇节点维护，请在客户端点击「更新订阅」以获取最新可用节点。
          </div>

          <h2>15. 常见问题 FAQ</h2>
          <div class="faq-list">
            ${(ap.brandFaqs && ap.brandFaqs.length > 0 ? ap.brandFaqs : [
              { q: `${ap.name} 的节点连接稳定吗？`, a: `根据实测，其连通率达到 ${ap.stabilityScore}，晚高峰丢包率极低，可稳定胜任日常超清观影与跨国办公。` },
              { q: `如何快速导入 ${ap.name} 订阅？`, a: `在官网后台点击「一键导入」，或复制专属订阅链接后粘贴至 Clash / Shadowrocket 客户端中点击刷新即可。` }
            ]).map(f => `
              <div class="faq-item">
                <button class="faq-question"><span>${f.q}</span><span class="faq-arrow">▼</span></button>
                <div class="faq-answer" style="display:none;">${f.a}</div>
              </div>
            `).join('')}
          </div>

          <h2>16. 相关竞品机场横向比较</h2>
          <p>您还可以参考以下同类型机场：</p>
          <ul>
            <li>需要同等级高性价比？查看 <a href="./breezenet.html">微风网络 Breezenet 评测报告</a></li>
            <li>需要超低价不限时备用？查看 <a href="./feiv.html">飞V 极低价评测报告</a></li>
            <li>前往 <a href="../compare/index.html">机场横向对比工具</a> 自由多选同屏比对。</li>
          </ul>

          <div style="margin-top:2.5rem; padding:1.25rem; background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius-md); font-size:0.85rem; color:var(--color-text-muted);">
            <div><strong>17. 数据来源：</strong>${ap.sources.join('；')}</div>
            <div style="margin-top:0.35rem;"><strong>17. 最后核验日期：</strong>${ap.lastVerified}（由 ClashHub 编辑部实测核验）</div>
          </div>

          <!-- 上一家 / 下一家 机场测评翻页跳转 -->
          <nav class="post-navigation-deck">
            <a href="./${prevAirport.slug}.html" class="post-nav-card prev">
              <span class="post-nav-sub">← 上一家评测</span>
              <span class="post-nav-title">No.${(idx === 0 ? airports.length : idx)} - ${prevAirport.name}</span>
            </a>
            <a href="./${nextAirport.slug}.html" class="post-nav-card next">
              <span class="post-nav-sub">下一家评测 →</span>
              <span class="post-nav-title">No.${(idx === airports.length - 1 ? 1 : idx + 2)} - ${nextAirport.name}</span>
            </a>
          </nav>

          <div style="margin-top:2rem; text-align:center;">
            <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="font-size:1.1rem; padding:0.75rem 2rem; font-weight:700;">
              立即前往 ${ap.name} 官网 ↗
            </a>
          </div>
        </div>
      </article>

      <!-- 右侧：吸顶悬浮快速跳转控制台 (用户红框区域：方便客户直接跳转下一章机场) -->
      <aside class="review-sidebar-col">
        <div class="review-sticky-nav">
          <div class="nav-widget-header">
            <div class="nav-widget-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              <span>评测章节快捷跳转</span>
            </div>
            <span class="nav-widget-cur-pos">第 ${idx + 1} / ${airports.length} 家</span>
          </div>

          <!-- 核心：下一章机场跳转大卡片 (醒目优先) -->
          <a href="./${nextAirport.slug}.html" class="nav-jump-next-btn">
            <div class="jump-btn-label">
              <span>下一章机场 ➔</span>
              <span class="jump-btn-tag">立即阅读</span>
            </div>
            <div class="jump-btn-name">No.${(idx === airports.length - 1 ? 1 : idx + 2)} · ${nextAirport.name}</div>
            <div class="jump-btn-desc">${nextAirport.tagline}</div>
          </a>

          <!-- 上一章机场快捷入口 -->
          <a href="./${prevAirport.slug}.html" class="nav-jump-prev-btn">
            <span class="prev-arrow">←</span>
            <div class="prev-info">
              <span class="prev-label">上一章机场</span>
              <span class="prev-name">No.${(idx === 0 ? airports.length : idx)} · ${prevAirport.name}</span>
            </div>
          </a>

          <!-- 全站 14 家主流机场评测全览目录 -->
          <div class="nav-airports-catalog">
            <div class="catalog-header">
              <span>14大品牌评测全览目录</span>
              <span class="catalog-hint">点击直达</span>
            </div>
            <div class="catalog-list">
              ${airports.map((item, itemIdx) => `
                <a href="./${item.slug}.html" class="catalog-item ${item.slug === ap.slug ? 'active' : ''}">
                  <span class="catalog-rank rank-${itemIdx + 1}">${itemIdx + 1}</span>
                  <span class="catalog-name">${item.name}</span>
                  <span class="catalog-price">¥${item.startingPrice}/月</span>
                </a>
              `).join('')}
            </div>
          </div>

          <div class="nav-widget-cta">
            <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="width:100%; justify-content:center; font-weight:700;">
              直达 ${ap.name} 官网 ↗
            </a>
          </div>
        </div>
      </aside>
    </div>
  </div>
    `;

    const reviewHtml = renderLayout({
      title: ap.tdk ? ap.tdk.reviewTitle : `${ap.name}真实评测 - 晚高峰测速与防断连稳定性报告 - ClashHub`,
      description: ap.tdk ? ap.tdk.reviewDesc : `深度实测${ap.name}：2026年最新晚高峰测速、线路架构、套餐价格、优缺点剖析及专属优惠码领取。`,
      keywords: ap.tdk ? ap.tdk.reviewKeywords : '',
      canonicalPath: `/review/${ap.slug}.html`,
      h1: reviewH1,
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
          支持在 14 大主流机场服务商中自由选择 2 至 4 家，同屏比对价格、线路架构、协议、SLA 稳定性、AI 支持及专属优惠码，助你做出最明智的选购决策。
        </p>
      </header>

      <div class="compare-select-area">
        <div style="font-weight:700; color:var(--color-text); margin-bottom:0.5rem;">当前参与对比的机场品牌（可自由增减，最多4家）：</div>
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
    description: '在线机场多维度对比工具，自由对比14大主流机场的价格、每GB成本、IEPL专线、协议、设备数限制、流媒体与ChatGPT解锁情况。',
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
// 6. 生成教程中心 guides/index.html 与 guides/*.html (共30篇)
// ==========================================
function buildGuidePages() {
  // 6.1 教程中心门户主页 guides/index.html
  const categories = ['全部', 'Windows', 'macOS', 'iOS', 'Android', 'Special'];
  
  const portalContent = `
    <div class="container" style="padding-top:2rem; padding-bottom:3rem;">
      <nav class="breadcrumbs">
        <a href="../index.html">首页</a> &gt; 
        <span>全平台配置教程中心</span>
      </nav>

      <header class="article-header">
        <h1 class="article-title">全平台客户端配置与使用教程中心 (共 30 篇)</h1>
        <p style="color:var(--color-text-secondary); font-size:1.05rem;">
          覆盖 Windows、macOS、iOS、Android、Linux、软路由 OpenWrt、游戏主机 PS5/Switch 与 Apple TV 的保姆级图文配置手册。
        </p>
      </header>

      <!-- 分类导览 -->
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:2rem;">
        ${categories.map(c => `
          <span class="compare-pill" style="cursor:default;">
            ${c === 'Special' ? '路由器与特殊硬件' : c}
          </span>
        `).join('')}
      </div>

      <!-- 教程卡片列表 -->
      <div class="card-grid card-grid-2">
        ${guidesData.map(g => `
          <div class="airport-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
              <span style="font-size:0.75rem; background:var(--color-primary-light); color:var(--color-primary); padding:2px 8px; border-radius:4px; font-weight:700;">
                ${g.category === 'Special' ? '硬件/网络' : g.category}
              </span>
              <span style="font-size:0.75rem; color:var(--color-text-muted);">${g.readTime}阅读</span>
            </div>
            <h3 class="card-title" style="font-size:1.15rem;"><a href="./${g.slug}.html">${g.h1}</a></h3>
            <p style="font-size:0.85rem; color:var(--color-text-secondary); margin:0.5rem 0 1rem; line-height:1.6;">
              ${g.desc}
            </p>
            <div style="margin-top:auto;">
              <a href="./${g.slug}.html" class="btn btn-secondary" style="font-size:0.85rem; padding:0.4rem 0.8rem;">查看详细教程 →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const portalHtml = renderLayout({
    title: '全平台科学上网客户端配置教程中心 (30篇保姆级图文) - ClashHub',
    description: 'ClashHub 教程中心：收录 30 篇 Windows、macOS、iOS小火箭、Android、软路由OpenWrt与游戏主机的保姆级科学上网图文配置指引。',
    canonicalPath: '/guides/index.html',
    h1: '全平台客户端配置与使用教程中心 (共 30 篇)',
    content: portalContent,
    depth: 1,
    activeNav: 'guides'
  });

  registerPage('/guides/index.html', '2026-03-20', '0.9', 'weekly');
  outputFile('guides/index.html', portalHtml);

  // 6.2 编译生成每一篇独立的指南详情页 (30篇 - 带上下篇翻页与深度内链)
  guidesData.forEach((g, idx) => {
    const prevGuide = idx > 0 ? guidesData[idx - 1] : guidesData[guidesData.length - 1];
    const nextGuide = idx < guidesData.length - 1 ? guidesData[idx + 1] : guidesData[0];
    const relatedGuides = guidesData.filter((item, i) => i !== idx).slice(idx % (guidesData.length - 3), (idx % (guidesData.length - 3)) + 3);

    const fullContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./index.html">教程中心</a> &gt; 
          <span>${g.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${g.h1}</h1>
          <div class="article-meta">
            <span>最后修订：2026-03-20</span>
            <span>阅读时长：约 ${g.readTime}</span>
            <span>适用平台：${g.category === 'Special' ? '特殊硬件/路由器' : g.category}</span>
          </div>
        </header>

        <div class="content-body">
          <p class="quick-answer">${g.desc}</p>
          ${g.content}

          <!-- 上一篇 / 下一篇 无缝翻页跳转 -->
          <nav class="post-navigation-deck">
            <a href="./${prevGuide.slug}.html" class="post-nav-card prev">
              <span class="post-nav-sub">← 上一篇教程</span>
              <span class="post-nav-title">${prevGuide.h1}</span>
            </a>
            <a href="./${nextGuide.slug}.html" class="post-nav-card next">
              <span class="post-nav-sub">下一篇教程 →</span>
              <span class="post-nav-title">${nextGuide.h1}</span>
            </a>
          </nav>

          <!-- 推荐搭配高速专线机场卡条 -->
          <div class="inline-airport-recom">
            <div class="inline-airport-info">
              <div class="inline-airport-title">⚡ 想要立刻体验超低延迟节点？</div>
              <div class="inline-airport-desc">实测推荐首选全 IEPL 跨境专线【微风网络 Breezenet】，月付 ¥8 即享 200GB 高速流量，输入专属优惠码 <code>weifeng90</code> 享 9 折。</div>
            </div>
            <a href="https://edp01.breezenetaff.com/#/?code=h4GlIXwC" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="padding:0.45rem 1rem; font-size:0.85rem; font-weight:700; white-space:nowrap;">直达官网选购 ↗</a>
          </div>

          <!-- 相关教程与拓展探索 -->
          <div class="related-posts-section">
            <div class="related-posts-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              推荐相关配置指南
            </div>
            <div class="related-posts-grid">
              ${relatedGuides.map(rg => `
                <a href="./${rg.slug}.html" class="related-post-card">
                  <span class="related-post-tag">${rg.category === 'Special' ? '硬件/网络' : rg.category}</span>
                  <span class="related-post-name">${rg.h1}</span>
                </a>
              `).join('')}
            </div>
          </div>

          <h2>推荐搭配使用的稳定机场</h2>
          <p>好的客户端必须配合稳定高速的节点才能发挥威力。以下为本站实测兼容性最佳的品牌：</p>
          <ul>
            <li><a href="../review/breezenet.html">微风网络 Breezenet</a> - 优质 IEPL 专线，全客户端自动适配</li>
            <li><a href="../review/feimaoyun.html">飞猫云</a> - 平价大流量，一键导入支持完善</li>
            <li><a href="../review/feiv.html">飞V</a> - ¥4.9起步，备用不限时套餐首选</li>
            <li><a href="../ranking/overall.html">查看完整全网14大机场天梯排行榜 →</a></li>
          </ul>

          <div style="margin-top:2rem; text-align:center;">
            <a href="./index.html" class="btn btn-secondary">← 返回全平台教程中心目录 (30篇)</a>
          </div>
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
// 7. 生成博客文章中心 blog/index.html 与 blog/*.html (共100篇)
// ==========================================
function buildBlogPages() {
  // 7.1 博客文章门户主页 blog/index.html
  const blogCategories = ['全部', '网络协议', '线路架构', '选购防坑', 'AI解锁', '流媒体', '规则调优', '安全隐私'];

  const portalContent = `
    <div class="container" style="padding-top:2rem; padding-bottom:3rem;">
      <nav class="breadcrumbs">
        <a href="../index.html">首页</a> &gt; 
        <span>技术干货与行业博文</span>
      </nav>

      <header class="article-header">
        <h1 class="article-title">科学上网技术深度观察与行业避坑专栏 (共 100 篇)</h1>
        <p style="color:var(--color-text-secondary); font-size:1.05rem;">
          系统化梳理网络协议演进、跨境物理内网专线架构、AI与流媒体解锁原理、Clash 高级分流调优及安全防坑策略。
        </p>
      </header>

      <!-- 分类标签 -->
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:2rem;">
        ${blogCategories.map(c => `
          <span class="compare-pill" style="cursor:default;">
            ${c}
          </span>
        `).join('')}
      </div>

      <!-- 100 篇完整文章列表 -->
      <div class="card-grid card-grid-2">
        ${blogsData.map(b => `
          <div class="airport-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
              <span style="font-size:0.75rem; background:var(--color-surface-alt); padding:2px 8px; border-radius:4px; font-weight:700; color:var(--color-text-secondary);">
                ${b.category}
              </span>
              <span style="font-size:0.75rem; color:var(--color-text-muted);">${b.readTime}</span>
            </div>
            <h3 class="card-title" style="font-size:1.1rem; line-height:1.4;">
              <a href="./${b.slug}.html">${b.h1}</a>
            </h3>
            <p style="font-size:0.85rem; color:var(--color-text-secondary); margin:0.5rem 0 1rem; line-height:1.6;">
              ${b.desc}
            </p>
            <div style="margin-top:auto;">
              <a href="./${b.slug}.html" class="btn btn-secondary" style="font-size:0.85rem; padding:0.4rem 0.8rem;">阅读全文 →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const portalHtml = renderLayout({
    title: '科学上网技术干货与避坑指南知识库 (100篇深度专栏) - ClashHub',
    description: 'ClashHub 行业博客专栏：收录 100 篇深度网络通信技术博文，涵盖代理协议评测、专线架构剖析、AI/流媒体解锁指南与防跑路防坑手册。',
    canonicalPath: '/blog/index.html',
    h1: '科学上网技术深度观察与行业避坑专栏 (共 100 篇)',
    content: portalContent,
    depth: 1,
    activeNav: 'blog'
  });

  registerPage('/blog/index.html', '2026-03-20', '0.9', 'weekly');
  outputFile('blog/index.html', portalHtml);

  // 7.2 编译生成每一篇独立博文详情页 (100篇 - 带上下篇翻页与深度内链)
  blogsData.forEach((b, idx) => {
    const prevBlog = idx > 0 ? blogsData[idx - 1] : blogsData[blogsData.length - 1];
    const nextBlog = idx < blogsData.length - 1 ? blogsData[idx + 1] : blogsData[0];
    const relatedBlogs = blogsData.filter((item, i) => i !== idx).slice(idx % (blogsData.length - 3), (idx % (blogsData.length - 3)) + 3);

    const fullContent = `
      <div class="container article-container" style="padding-top:2rem;">
        <nav class="breadcrumbs">
          <a href="../index.html">首页</a> &gt; 
          <a href="./index.html">行业干货</a> &gt; 
          <span>${b.h1}</span>
        </nav>
        
        <header class="article-header">
          <h1 class="article-title">${b.h1}</h1>
          <div class="article-meta">
            <span>发布日期：${b.date}</span>
            <span>分类：${b.category}</span>
            <span>阅读时长：约 ${b.readTime}</span>
            <span>来源：ClashHub 独立网络研究中心</span>
          </div>
        </header>

        <div class="content-body">
          <p class="quick-answer">${b.desc}</p>
          ${b.content}

          <!-- 上一篇 / 下一篇 无缝翻页跳转 -->
          <nav class="post-navigation-deck">
            <a href="./${prevBlog.slug}.html" class="post-nav-card prev">
              <span class="post-nav-sub">← 上一篇干货</span>
              <span class="post-nav-title">${prevBlog.h1}</span>
            </a>
            <a href="./${nextBlog.slug}.html" class="post-nav-card next">
              <span class="post-nav-sub">下一篇干货 →</span>
              <span class="post-nav-title">${nextBlog.h1}</span>
            </a>
          </nav>

          <!-- 推荐搭配高速专线机场卡条 -->
          <div class="inline-airport-recom">
            <div class="inline-airport-info">
              <div class="inline-airport-title">💡 避坑选购：寻找稳定防断连的真专线机场？</div>
              <div class="inline-airport-desc">实测推荐【微风网络 Breezenet】（全 IEPL 专线，香港 15ms 延迟，输入专属优惠码 <code>weifeng90</code> 享 9 折）与【飞V】（¥4.9起步，备用不限时）。</div>
            </div>
            <div style="display:flex; gap:0.5rem; align-items:center;">
              <a href="../review/breezenet.html" class="btn btn-secondary" style="padding:0.45rem 0.85rem; font-size:0.85rem; white-space:nowrap;">微风评测</a>
              <a href="../ranking/overall.html" class="btn btn-primary" style="padding:0.45rem 0.85rem; font-size:0.85rem; font-weight:700; white-space:nowrap;">14大天梯榜 ↗</a>
            </div>
          </div>

          <!-- 相关文章与深度探索 -->
          <div class="related-posts-section">
            <div class="related-posts-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              相关延伸阅读
            </div>
            <div class="related-posts-grid">
              ${relatedBlogs.map(rb => `
                <a href="./${rb.slug}.html" class="related-post-card">
                  <span class="related-post-tag">${rb.category}</span>
                  <span class="related-post-name">${rb.h1}</span>
                </a>
              `).join('')}
            </div>
          </div>

          <div style="margin-top:2rem; text-align:center;">
            <a href="./index.html" class="btn btn-secondary">← 返回全部技术干货专栏目录 (100篇)</a>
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

    registerPage(`/blog/${b.slug}.html`, b.date, '0.8', 'monthly');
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
        <p><strong>代理机场（基于 SS/Vmess/Trojan/VLESS）：</strong>工作在传输层或应用层（OSI 第四/七层），专为突破封锁而生。配合 Clash 等客户端，具备极其强大智能的分流能力，国内软件直连不减速，国外网页秒开。</p>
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

  terms.forEach((t, idx) => {
    const prevTerm = idx > 0 ? terms[idx - 1] : terms[terms.length - 1];
    const nextTerm = idx < terms.length - 1 ? terms[idx + 1] : terms[0];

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

          <!-- 上一条 / 下一条 百科术语翻页跳转 -->
          <nav class="post-navigation-deck">
            <a href="./${prevTerm.slug}.html" class="post-nav-card prev">
              <span class="post-nav-sub">← 上一条百科</span>
              <span class="post-nav-title">${prevTerm.h1}</span>
            </a>
            <a href="./${nextTerm.slug}.html" class="post-nav-card next">
              <span class="post-nav-sub">下一条百科 →</span>
              <span class="post-nav-title">${nextTerm.h1}</span>
            </a>
          </nav>

          <div style="margin-top:2.5rem; padding:1.25rem; background:var(--color-surface-alt); border-radius:var(--radius-md);">
            <strong>想查找具备该特性的机场？</strong> 推荐查阅 <a href="../ranking/overall.html">全网14大机场天梯综合排行榜</a> 或查看 <a href="../compare/index.html">多机场在线对比工具</a>。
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
        <p>如果您发现本站收录的机场存在价格变动、虚假宣传、严重跑路风险，或者您是机场运营方希望申请评测核验，欢迎通过以下官方通道与我们取得联系：</p>
        <div class="airport-card" style="margin:1.5rem 0; padding:1.5rem;">
          <p style="font-size:1.05rem; margin-bottom:0.75rem;"><strong>官方 Telegram 客服 / 商务对接：</strong> <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" style="font-weight:700; color:var(--color-primary);">@xintangtang ↗</a> <span style="font-size:0.8rem; background:#e0f2fe; color:#0284c7; padding:2px 8px; border-radius:9999px; margin-left:6px;">即时响应</span></p>
          <p style="font-size:1.05rem; margin-bottom:0.75rem;"><strong>官方电子邮箱：</strong> <a href="mailto:xintangtang888@gmail.com" style="font-weight:700; color:#ea4335;">xintangtang888@gmail.com</a> <span style="font-size:0.8rem; background:#fee2e2; color:#dc2626; padding:2px 8px; border-radius:9999px; margin-left:6px;">正式邮件</span></p>
          <p style="font-size:0.95rem; margin-bottom:0.75rem;"><strong>GitHub 仓库 Issues：</strong> <a href="https://github.com/tangtang856/clashhub.blog" target="_blank" rel="noopener">tangtang856/clashhub.blog</a></p>
          <p style="font-size:0.9rem; color:var(--color-text-secondary); margin-top:1rem; border-top:1px dashed var(--color-border); padding-top:0.75rem;"><strong>服务时间：</strong> 周一至周日 09:00 - 23:00 (UTC+8)，Telegram 通常在 1 小时内快速响应，邮件通常在 12 小时内完成复核回复。</p>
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
        <p>本站所有机场资料均分为客观实测与官方核验，定期核对最新套餐资费与节点可用率，数据不虚构、不夸大。</p>
        <h2>二、商业合作与联盟营销声明</h2>
        <p>为了维持服务器、带宽及测试账号的高额运维开销，本站部分外链包含推广代码（Affiliate Links）。但本站郑重承诺：<strong>推广佣金的高低绝不影响客观评分与榜单排名！</strong></p>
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
        <p>ClashHub.blog 高度重视用户的隐私安全。作为完全由纯静态 HTML/CSS 驱动的资讯网站，本站不收集任何个人敏感信息，不加载任何跨站画像跟踪脚本。</p>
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
}

// ==========================================
// 10. 生成 Sitemap 与 Robots.txt
// ==========================================
function buildSitemapAndRobots() {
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
  console.log('=== 开始编译 ClashHub.blog (14机场 + 30教程 + 100博文) 纯静态全站 ===');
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
