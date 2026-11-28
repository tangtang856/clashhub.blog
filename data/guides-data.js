/**
 * 30 篇全平台科学上网与代理客户端图文教程数据集
 * 涵盖 Windows, macOS, iOS, Android, Linux, 软路由, 主机游戏, Apple TV 等全场景
 */

const guidesData = [
  // 1. Windows Clients (6篇)
  {
    slug: "windows",
    title: "Windows客户端配置VPN节点新手教程 - Clash与v2rayN设置 - ClashHub",
    h1: "Windows平台客户端配置机场节点与订阅教程",
    desc: "专为 Windows 10/11 用户定制的科学上网配置指南，全面讲解 Clash Verge Rev 与 v2rayN 客户端下载、订阅导入、系统代理与开机自启动设置。",
    category: "Windows",
    readTime: "5 分钟",
    content: `
      <h2>一、Windows 平台主流客户端选型</h2>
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
    slug: "v2rayn-setup",
    title: "v2rayN 客户端从零进阶配置教程 - Xray核心与VLESS Reality实操 - ClashHub",
    h1: "v2rayN 客户端从零进阶配置与 Xray 核心实操指南",
    desc: "全面图文讲解 Windows 平台老牌代理神器 v2rayN 的下载安装、Xray Core 内核更新、VLESS Reality 节点订阅及路由分流规则深度调优。",
    category: "Windows",
    readTime: "7 分钟",
    content: `
      <h2>一、v2rayN 的核心优势</h2>
      <p>相比于规则复杂的 Clash 体系，v2rayN 最大的特点是底层直接调用 Xray/V2Ray 原生内核，对新协议（如 VLESS Reality、Trojan、Shadowsocks-2022）的兼容支持最快最全。对于经常需要调试自建节点或使用前沿协议的用户，v2rayN 是必不可少的生产力工具。</p>
      <h2>二、下载与内核依赖安装</h2>
      <ol>
        <li>访问官方 Releases 页面，下载包含所有 Core 的整合包（如 <code>v2rayN-with-Core.zip</code>）。</li>
        <li>解压至非系统盘无中文路径的文件夹（例如 <code>D:\\Tools\\v2rayN</code>）。</li>
        <li>运行 <code>v2rayN.exe</code>。若提示缺失 .NET 运行时，根据弹窗提示前往微软官网下载并安装 .NET 6.0 或更高版本 Desktop Runtime。</li>
      </ol>
      <h2>三、订阅添加与自动化更新</h2>
      <p>点击顶部菜单栏「订阅分组」→「订阅分组设置」→ 点击「添加」：在「可选地址 (url)」一栏粘贴机场提供的 V2Ray/Xray 订阅链接，保存后点击「订阅分组」→「更新全部订阅（不通过代理）」。</p>
      <h2>四、系统代理与路由规则设置</h2>
      <p>在界面底部将「系统代理」切换为「自动配置系统代理」，路由模式推荐选择「绕过大陆 (Whitelist)」，即可实现国内应用直连、海外资源走代理的最优体验。</p>
    `
  },
  {
    slug: "clash-nyanpasu-windows",
    title: "Clash Nyanpasu Windows 安装与美化使用全指南 - ClashHub",
    h1: "Clash Nyanpasu Windows 客户端安装与优雅美化指南",
    desc: "新一代二次元高颜值代理客户端 Clash Nyanpasu 深度配置教程，涵盖 Mihomo 核心特性、外观主题定制与规则集自动更新。",
    category: "Windows",
    readTime: "6 分钟",
    content: `
      <h2>一、什么是 Clash Nyanpasu？</h2>
      <p>Clash Nyanpasu 是在 Clash for Windows 停更后由社区活跃维护的新生代跨平台客户端。它基于 Rust + Tauri 构建，内置最新 Mihomo (Clash Meta) 核心，不仅界面极度现代化、支持深度主题定制，更具备出色的轻量化运行表现。</p>
      <h2>二、从零安装与配置步骤</h2>
      <ol>
        <li>从项目 GitHub 发布页下载 Windows 版本的 <code>.exe</code> 安装程序并完成安装。</li>
        <li>首次启动后，在左侧导航进入「Profiles (配置管理)」，点击右上角「+」号。</li>
        <li>输入机场专属订阅链接，设置自动定时更新周期（建议设置为 24 小时）。</li>
        <li>在「Proxies (代理)」面板中挑选延迟较低的香港、日本或新加坡专线节点。</li>
      </ol>
    `
  },
  {
    slug: "windows-tun-mode",
    title: "Windows 开启 TUN 虚拟网卡接管全局与游戏加速教程 - ClashHub",
    h1: "Windows 开启 TUN 虚拟网卡实现真全局代理与外服游戏加速",
    desc: "详解 Windows 系统下如何通过 Clash Verge Rev 与 Sing-box 开启 TUN 模式，解决部分开发软件、UWP应用与外服联机游戏不走系统代理的难题。",
    category: "Windows",
    readTime: "8 分钟",
    content: `
      <h2>一、为什么需要 TUN 虚拟网卡模式？</h2>
      <p>普通的「系统代理」本质上只是配置了 Windows 的 HTTP/Socks5 注册表项，许多不遵循系统代理规范的程序（如命令行 Git、Docker、部分 Steam/Epic 联机游戏、外盘金融交易客户端）会直接绕过代理直连公网。TUN 模式在操作系统底层创建一张虚拟网卡，强制接管整机所有网络协议栈的全部 TCP/UDP 数据包，实现真正的 100% 全局代理。</p>
      <h2>二、Clash Verge Rev 开启 TUN 模式步骤</h2>
      <ol>
        <li>首先在「设置」界面找到「服务模式 (Service Mode)」，点击「安装」并授权管理员权限。</li>
        <li>服务模式状态显示为绿色的「Active」后，即可开启「TUN 模式」开关。</li>
        <li>在网络适配器管理中，你可以看到新增了一块名为 <code>Meta</code> 或 <code>Mihomo</code> 的虚拟网卡，代表 TUN 模式已正式生效。</li>
      </ol>
    `
  },
  {
    slug: "nekobox-windows",
    title: "NekoBox for Windows 客户端配置与 Sing-box 核心使用教程 - ClashHub",
    h1: "NekoBox for Windows 客户端配置与 Sing-box 核心实操",
    desc: "基于 Sing-box 通用代理平台打造的 Windows 轻量级代理工具 NekoBox 详细图文指引，支持全协议解析与一键真全局加速。",
    category: "Windows",
    readTime: "6 分钟",
    content: `
      <h2>一、NekoBox 客户端特性</h2>
      <p>NekoBox 是基于 Matsuri / Sing-box 开发的开源 Windows 工具。它具有极致小巧的体积，免安装便携运行，同时支持 Shadowsocks、Trojan、Vmess、VLESS Reality、TUIC、Hysteria2 等全谱系现代代理协议。</p>
      <h2>二、导入配置与使用要点</h2>
      <p>下载免安装绿色压缩包后解压，点击「分组」→「新建分组」→ 类型选择「订阅」，填入节点链接后右键点击更新。右键节点列表选择「设为活动服务器」，开启系统代理即可。</p>
    `
  },
  {
    slug: "windows-service-mode",
    title: "Clash Verge Rev 服务模式 (Service Mode) 修复与排错指南 - ClashHub",
    h1: "Clash Verge Rev 服务模式安装失败与网络回环排错全解",
    desc: "解决 Windows 权限受限、服务模式无法启动、TUN 网卡驱动冲突等疑难杂症，恢复系统级网络代理能力。",
    category: "Windows",
    readTime: "7 分钟",
    content: `
      <h2>一、服务模式的作用与常见报错</h2>
      <p>服务模式允许客户端以 Windows 系统最高服务权限（Local System）运行内核，以便无缝管理虚拟网络适配器与防火墙规则。常见错误包括：<code>Service install failed: Access is denied</code> 或 <code>Wintun.dll load error</code>。</p>
      <h2>二、标准修复流程</h2>
      <ol>
        <li>右键 Clash Verge 图标选择「以管理员身份运行」。</li>
        <li>若杀毒软件（如 360 或火绒）拦截了驱动安装，请点击允许或添加信任白名单。</li>
        <li>手动进入安装目录下的 <code>resources\\service</code> 文件夹，运行 <code>install-service.bat</code> 脚本完成修复。</li>
      </ol>
    `
  },

  // 2. macOS Clients (5篇)
  {
    slug: "macos",
    title: "macOS平台Clash Verge与Surge配置教程 - 系统代理排错 - ClashHub",
    h1: "macOS电脑配置机场节点与开机自启教程",
    desc: "苹果 Mac 电脑配置科学上网详细教程，涵盖 M系列芯片/Intel芯片机型使用 Clash Verge Rev 与 Surge，解决终端代理与 TUN 模式设置。",
    category: "macOS",
    readTime: "6 分钟",
    content: `
      <h2>一、Mac平台推荐方案</h2>
      <p>对于大多数日常上网和开发工作者，推荐免费开源的 <strong>Clash Verge Rev (支持 Apple Silicon 原生运行)</strong>。对于重度网络极客与专业开发人员，商业软件 <strong>Surge for Mac</strong> 是终极选择。</p>
      <h2>二、TUN 虚拟网卡模式（解决终端与复杂App代理）</h2>
      <p>部分开发工具（如 Git clone、Docker、Homebrew、终端 curl）不读取系统 HTTP 代理。在 Clash Verge Rev 中开启「TUN 模式」，即可接管电脑所有网卡的全部流量，实现全局无感知加速。</p>
    `
  },
  {
    slug: "surge-mac-guide",
    title: "Surge for Mac 新手配置教程 - 规则编写与策略组设计 - ClashHub",
    h1: "Surge for Mac 从零入门：网络调试、策略分流与规则编写",
    desc: "Mac 平台网络工具天花板 Surge 完整使用教程，涵盖托管配置导入、策略组规则定制、仪表盘网络抓包与全局分流优化。",
    category: "macOS",
    readTime: "9 分钟",
    content: `
      <h2>一、Surge Mac 的独特地位</h2>
      <p>Surge 是 macOS 上最强大的网络调试与高级分流工具。它不仅具备极致平滑的内存管理和毫秒级的节点测速调度，更能通过其出色的仪表盘（Dashboard）实时查看每个网络连接的真实域名、解析 IP 和流量流速。</p>
      <h2>二、导入托管配置并自定义策略组</h2>
      <p>打开 Surge，点击菜单栏图标选择「配置」→「从 URL 安装配置」。策略组设计建议分离国内直连（DIRECT）、流媒体专属解锁、AI 大模型专用节点以及全球兜底走代理（PROXY）。</p>
    `
  },
  {
    slug: "singbox-mac",
    title: "Sing-box on macOS 原生客户端配置与命令行进阶使用 - ClashHub",
    h1: "Sing-box on macOS 原生客户端配置与高效使用全指南",
    desc: "新一代极简通用代理平台 Sing-box 在苹果 Mac 电脑上的 GUI 图形端与命令行运行指南，探索新一代跨平台核心性能。",
    category: "macOS",
    readTime: "6 分钟",
    content: `
      <h2>一、Sing-box 的设计哲学</h2>
      <p>Sing-box 作为新一代开源核心，舍弃了许多历史遗留负担，采用纯 Go 重构，资源消耗极小，原生支持 Linux/macOS/iOS/Windows 全平台。</p>
      <h2>二、图形化客户端快速上手</h2>
      <p>从官网下载 <code>Sing-box.dmg</code> 安装后，添加 Profile 导入机场提供的 Sing-box 原生 JSON 订阅链接，开启 System Proxy 即可秒级连通全球网络。</p>
    `
  },
  {
    slug: "mac-terminal-proxy",
    title: "Mac 终端命令行走代理教程 - Git/Homebrew/Curl 极速加速 - ClashHub",
    h1: "Mac 终端命令行配置代理全指南：加速 Git、Homebrew 与 Curl",
    desc: "教你在 Mac 的 Zsh / Bash 终端中配置 HTTP 与 Socks5 环境变量，解决终端下载速度极慢或连接超时的常见痛点。",
    category: "macOS",
    readTime: "5 分钟",
    content: `
      <h2>一、为什么终端不自动走系统代理？</h2>
      <p>macOS 的网络系统代理设置主要针对图形界面的浏览器和应用，而底层的命令行工具（如 <code>git</code>、<code>brew</code>、<code>npm</code>、<code>curl</code>）默认只认系统的环境变量 <code>http_proxy</code> 与 <code>https_proxy</code>。</p>
      <h2>二、一步搞定终端一键开关代理</h2>
      <p>打开你的终端配置文件（<code>~/.zshrc</code>），在末尾添加如下快捷函数：</p>
      <pre><code># 开启代理 (端口根据你的客户端如 7897 调整)
proxy_on() {
    export http_proxy="http://127.0.0.1:7897"
    export https_proxy="http://127.0.0.1:7897"
    export all_proxy="socks5://127.0.0.1:7897"
    echo "终端代理已开启"
}

# 关闭代理
proxy_off() {
    unset http_proxy https_proxy all_proxy
    echo "终端代理已关闭"
}</code></pre>
      <p>保存后运行 <code>source ~/.zshrc</code>，在终端输入 <code>proxy_on</code> 即可秒级开启代理，输入 <code>curl cip.cc</code> 即可验证当前 IP 已变为海外代理节点。</p>
    `
  },
  {
    slug: "shadowrocket-mac",
    title: "Apple Silicon Mac (M系列芯片) 侧载运行 Shadowrocket 教程 - ClashHub",
    h1: "在 M1/M2/M3/M4 Mac 电脑上直接运行小火箭 Shadowrocket 指南",
    desc: "无需虚拟机，教你利用 Apple Silicon 芯片原生运行 iOS 版 Shadowrocket，实现小巧低占用的全局科学上网。",
    category: "macOS",
    readTime: "6 分钟",
    content: `
      <h2>一、利用 Apple Silicon 原生运行 iOS App</h2>
      <p>搭载 M 系列芯片的 Mac 电脑原生兼容 iOS 架构应用。如果你在 iPhone 上已经购买过 Shadowrocket，可以直接在 Mac App Store 的「已购项目（iPhone 和 iPad App）」中下载并原生运行。</p>
      <h2>二、系统代理权限设置</h2>
      <p>运行后在 Shadowrocket 内部开启连接开关，系统会弹窗提示「添加 VPN 配置」，点击允许即可像在手机上一样优雅使用小火箭的分流与测速功能。</p>
    `
  },

  // 3. iOS / iPadOS Clients (6篇)
  {
    slug: "ios",
    title: "iOS小火箭Shadowrocket配置教程 - 订阅添加与分流规则 - ClashHub",
    h1: "iOS平台Shadowrocket添加机场节点配置指南",
    desc: "苹果 iPhone/iPad 设备使用 Shadowrocket (小火箭) 科学上网新手入门教程，涵盖海外 Apple ID 获取、扫码添加订阅与智能分流设置。",
    category: "iOS",
    readTime: "5 分钟",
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
    slug: "loon-ios-tutorial",
    title: "Loon 客户端从入门到精通 - 节点订阅、脚本与分流配置 - ClashHub",
    h1: "Loon 客户端从入门到精通：节点订阅、规则分流与插件脚本",
    desc: "iOS 平台高颜值网络代理工具 Loon 深度配置指引，手把手教你配置节点订阅、插件中心与广告净化规则。",
    category: "iOS",
    readTime: "7 分钟",
    content: `
      <h2>一、Loon 客户端的核心优势</h2>
      <p>Loon 拥有被誉为 iOS 代理工具中最清爽直观的 UI 设计。其内置强大的「插件中心 (Plugins)」，用户无需手动调试复杂的规则代码，只需一键点击即可开启去广告、流媒体解锁重定向与自动化签到功能。</p>
      <h2>二、订阅导入与策略组挑选</h2>
      <p>打开 Loon，进入「配置」标签页，在「订阅」部分点击「添加订阅」，粘贴专属订阅链接。随后在「策略」面板中为 Apple 服务、国内流媒体与海外 AI 配置独立的节点分配策略。</p>
    `
  },
  {
    slug: "quantumult-x-guide",
    title: "Quantumult X (圈X) 完整入门教程 - 规则分流与策略组详解 - ClashHub",
    h1: "Quantumult X (圈X) 完整入门教程：规则分流、重写与策略组实战",
    desc: "硬核代理工具圈X (QX) 新手从零上手手册，详解分流规则集 (Rule-Providers)、HTTP 重写 (Rewrite) 与 MitM 证书安装。",
    category: "iOS",
    readTime: "8 分钟",
    content: `
      <h2>一、为什么很多硬核玩家钟爱圈X？</h2>
      <p>Quantumult X 提供了极度精细的请求重写（Rewrite）、脚本自定义与策略组编排能力，是 iOS 生态下实现精细化流量控制的终极武器之一。</p>
      <h2>二、配置文件与远程资源更新</h2>
      <p>在圈X右下角风车菜单中找到「配置文件」→「下载」，填入预置规则模版地址；然后在「分流」中开启自动更新，轻松实现国内直连、海外智能分流。</p>
    `
  },
  {
    slug: "stash-ios-guide",
    title: "Stash for iOS (Clash 核心客户端) 配置与使用指南 - ClashHub",
    h1: "Stash for iOS 使用指南：在苹果手机上完美体验 Clash 规则",
    desc: "Stash 作为 Clash 核心在 iOS 上的最佳落地应用，本教程详述如何无缝导入 Clash YAML 规则、策略组切换与按需连接 (On Demand)。",
    category: "iOS",
    readTime: "6 分钟",
    content: `
      <h2>一、什么是 Stash？</h2>
      <p>Stash 是一款专为 iOS/iPadOS/macOS 设计的基于 Clash API 的高级网络工具。它原生支持 Clash 的所有配置文件语法（YAML），让习惯了电脑端 Clash 分流规则的用户无需重新学习即可在手机上无缝迁移。</p>
      <h2>二、订阅配置</h2>
      <p>点击 Stash 顶部的配置文件区域，选择「从 URL 下载」，直接粘贴机场提供的 Clash 订阅链接即可完成解析与自动节点加载。</p>
    `
  },
  {
    slug: "us-appleid-guide",
    title: "2026免信用卡注册美区 Apple ID 获取小火箭保姆级教程 - ClashHub",
    h1: "2026最新免信用卡注册美区 Apple ID 购买小火箭完整图文教程",
    desc: "手把手教你如何免绑定外币信用卡注册海外美区 Apple ID，并通过正规充值卡购买正版 Shadowrocket (小火箭) 客户端。",
    category: "iOS",
    readTime: "7 分钟",
    content: `
      <h2>一、注册前的准备工作</h2>
      <p>你需要一个从未注册过 Apple ID 的全新邮箱（如 Gmail 或 Outlook），以及一个能接收短信的国内手机号（苹果允许同一个手机号验证不同地区的 Apple ID）。</p>
      <h2>二、注册实操流程</h2>
      <ol>
        <li>使用电脑或手机浏览器打开苹果官网的 <code>appleid.apple.com</code> 注册页面。</li>
        <li>地区选择「美国 (United States)」，出生日期设置大于 18 岁。</li>
        <li>完成邮箱与手机号短信验证，账号即创建成功。</li>
        <li>在 iPhone 的 App Store 中退出当前账号，登录新美区账号；在首次检查时支付方式选择「None (无)」，填入免税州（如俄勒冈 Oregon）的合法账单地址即可。</li>
      </ol>
    `
  },
  {
    slug: "shadowrocket-nodes-grouping",
    title: "Shadowrocket 自动测速、负载均衡与节点分组实战教程 - ClashHub",
    h1: "Shadowrocket 进阶玩法：节点分组、延迟自动优选与故障转移",
    desc: "教你如何利用小火箭的高级配置，实现节点延迟自动探测、晚高峰故障自动无缝转移与各场景智能分流。",
    category: "iOS",
    readTime: "6 分钟",
    content: `
      <h2>一、痛点：手动频繁切节点的烦恼</h2>
      <p>很多用户在使用代理时，遇到某个节点拥堵或偶尔断连时不得不手动打开 App 切换节点。通过合理设置「负载均衡 (Load Balance)」或「自动优选 (Auto Test)」，小火箭可以在毫秒级别自动切走坏节点。</p>
      <h2>二、配置自动选路策略</h2>
      <p>在服务器分组中选择「自动」，配置测速 URL 为 <code>http://www.gstatic.com/generate_204</code>，测速间隔设为 300 秒，即可在节点异常时零感知切换。</p>
    `
  },

  // 4. Android Clients (6篇)
  {
    slug: "android",
    title: "Android平台Clash与Surfboard使用教程 - 节点测速与分流 - ClashHub",
    h1: "Android手机配置机场节点与客户端使用指南",
    desc: "安卓手机配置科学上网图文教程，详解 Clash Meta for Android (CMFA) 与 Surfboard 订阅导入、规则分流、电量优化与开机自启。",
    category: "Android",
    readTime: "6 分钟",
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
    slug: "clash-meta-android-tutorial",
    title: "Clash Meta for Android 详细图文与分流设置教程 - ClashHub",
    h1: "Clash Meta for Android (CMFA) 详细图文配置与分流进阶教程",
    desc: "掌握安卓端功能最完善的代理神器 CMFA，详解自定义规则集、应用排除代理与节点延迟分组。",
    category: "Android",
    readTime: "7 分钟",
    content: `
      <h2>一、CMFA 核心亮点</h2>
      <p>Clash Meta for Android 支持完整的 Meta 内核，具备 GEO 数据库自动更新、支持分应用代理、以及根据应用包名独立设定分流规则等众多强大特性。</p>
      <h2>二、排除国内应用走代理</h2>
      <p>在设置中开启「应用排除」功能，勾选微信、支付宝、网银等国内 App，确保这些应用完全不经过本地 VPN 隧道，彻底杜绝封号风控和延迟消耗。</p>
    `
  },
  {
    slug: "surfboard-android-setup",
    title: "Surfboard 安卓配置指南：最省电的代理工具 - ClashHub",
    h1: "Surfboard (冲浪板) 安卓配置教程：极简颜值与极致省电",
    desc: "Surfboard 客户端深度指引，兼容 Surge 配置文件规范，为安卓设备带来优雅低功耗的代理体验。",
    category: "Android",
    readTime: "5 分钟",
    content: `
      <h2>一、为什么 Surfboard 备受推崇？</h2>
      <p>许多安卓代理工具在后台常驻时耗电量惊人。Surfboard 对 Android 的省电机制和网络打盹模式（Doze Mode）做了极致适配，待机耗电几乎可以忽略不计。</p>
      <h2>二、一键配置流程</h2>
      <p>打开 Surfboard，在「Profile (配置)」界面点击右下角加号，选择「Import from URL」，填入订阅链接后长按设置为当前使用配置，返回主界面点击连接即可。</p>
    `
  },
  {
    slug: "v2rayng-setup",
    title: "v2rayNG 安卓客户端节点导入与路由分流实战教程 - ClashHub",
    h1: "v2rayNG 安卓客户端节点导入、订阅管理与分流设置",
    desc: "详细指导如何在安卓手机上安装与使用 v2rayNG，支持扫描二维码添加节点与订阅链接自动定时刷新。",
    category: "Android",
    readTime: "5 分钟",
    content: `
      <h2>一、v2rayNG 适用场景</h2>
      <p>对于只使用单节点或 VLESS Reality 协议、不想折腾复杂分流规则的用户，v2rayNG 是最直接、最轻快的选择。</p>
      <h2>二、订阅与分流实操</h2>
      <p>左滑菜单栏进入「订阅分组设置」，添加你的专属订阅 URL。返回主界面点击右上角三点菜单选择「更新订阅」。在左侧设置中将预定义规则改为「绕过局域网及大陆地址」即可保证日常体验。</p>
    `
  },
  {
    slug: "singbox-android",
    title: "Sing-box 安卓客户端配置与图形界面使用指南 - ClashHub",
    h1: "Sing-box 安卓原生客户端配置与开箱即用实操手册",
    desc: "手把手教你在安卓手机上配置 Sing-box 官方客户端，享受现代化网络核心带来的高速低开销体验。",
    category: "Android",
    readTime: "6 分钟",
    content: `
      <h2>一、Sing-box 的现代化网络架构</h2>
      <p>Sing-box 作为下一代通用代理平台，其安卓版本具有出色的原生代码集成度，启动和切换节点几乎零延迟。</p>
      <h2>二、导入与使用步骤</h2>
      <p>从 GitHub Release 下载官方构建的 APK 安装包，在 Profiles 标签页添加远程链接，选择你的机场 Sing-box 订阅即可完成无缝加载。</p>
    `
  },
  {
    slug: "android-background-keepalive",
    title: "彻底解决安卓手机代理客户端后台被系统杀进程的保活教程 - ClashHub",
    h1: "安卓手机后台代理保活攻略：防止断流与自动熄屏掉线",
    desc: "小米 MIUI/澎湃OS、华为鸿蒙、vivo OriginOS、OPPO ColorOS 等国产定制系统的后台冻结排查与保活设置全解。",
    category: "Android",
    readTime: "6 分钟",
    content: `
      <h2>一、为什么国产手机经常断连？</h2>
      <p>国产手机定制系统普遍配备极其激进的后台杀进程机制。当手机锁屏一段时间后，系统会将代理客户端从内存中强行抹除，导致断网。</p>
      <h2>二、三大必调设置</h2>
      <ol>
        <li><strong>电池优化白名单：</strong>进入系统设置「应用管理」→ 找到客户端 →「省电策略」改为「无限制」。</li>
        <li><strong>自启动权限开启：</strong>允许该应用开机自启与后台关联启动。</li>
        <li><strong>多任务界面加锁：</strong>在最近任务列表中长按该应用卡片，点击小锁图标完成锁定。</li>
      </ol>
    `
  },

  // 5. Special / Routers / Hardware (7篇)
  {
    slug: "openwrt-clash-guide",
    title: "软路由 OpenWrt 安装 OpenClash / ShellClash 全屋科学上网教程 - ClashHub",
    h1: "软路由 OpenWrt 部署 OpenClash 全屋无感科学上网指南",
    desc: "软路由极客玩家必看：在 OpenWrt 路由器上安装 OpenClash，实现全屋手机、电脑、电视盒子自动分流与超清视频加速。",
    category: "Special",
    readTime: "10 分钟",
    content: `
      <h2>一、软路由代理的核心价值</h2>
      <p>通过在家庭网关软路由中部署代理客户端，家里的所有设备（iPhone、iPad、智能电视、游戏机、IoT 设备）无需单独安装任何软件，连接 Wi-Fi 即可全自动享受高速加速。</p>
      <h2>二、OpenClash 模式挑选与防 DNS 污染</h2>
      <p>推荐采用「Fake-IP (TUN 模式)」，让路由器接管 DNS 解析，彻底终结 DNS 污染，并将国内域名交由运营商 DNS 直连解析，保障国内国外双重秒开。</p>
    `
  },
  {
    slug: "docker-clash-setup",
    title: "Linux 树莓派与 VPS 使用 Docker 部署 Clash 代理网关 - ClashHub",
    h1: "Docker 极速部署 Clash 核心网关：打造轻量级透明代理服务",
    desc: "利用 Docker 容器化技术在 Linux 服务器或家庭 NAS 上快速运行 Clash Meta 内核，提供高可用局域网代理服务。",
    category: "Special",
    readTime: "7 分钟",
    content: `
      <h2>一、容器化部署的优势</h2>
      <p>环境隔离、开箱即用、资源开销极低。无论是闲置的树莓派、群晖 NAS 还是 Linux 云主机，都可以轻松充当微型家庭旁路由网关。</p>
      <h2>二、一键 docker-compose 编排</h2>
      <pre><code>version: '3'
services:
  clash:
    image: metacubex/mihomo:latest
    container_name: clash-gateway
    restart: always
    network_mode: host
    volumes:
      - ./config.yaml:/root/.config/mihomo/config.yaml</code></pre>
    `
  },
  {
    slug: "ps5-switch-xbox-proxy",
    title: "主机游戏玩家福音：PS5 / Switch / Xbox 局域网加速配置教程 - ClashHub",
    h1: "PS5、Nintendo Switch 与 Xbox 主机局域网共享代理加速攻略",
    desc: "告别联机丢包与商店加载慢，手把手教你如何通过电脑或软路由将代理节点共享给家庭游戏主机。",
    category: "Special",
    readTime: "6 分钟",
    content: `
      <h2>一、主机平台网络痛点</h2>
      <p>PS5、Switch 和 Xbox 无法安装第三方客户端，往往面临 Nintendo eShop 打不开、PlayStation Store 下载卡死、日服美服联机高延迟等问题。</p>
      <h2>二、电脑开启「允许局域网连接」</h2>
      <p>在 Windows 或 Mac 的 Clash 客户端中打开「Allow LAN (允许局域网连接)」开关，记下电脑的局域网 IP（如 <code>192.168.1.100</code>）和 Mixed 端口（如 <code>7897</code>）。在游戏主机的网络高级设置中开启代理服务器，填入该 IP 与端口即可畅通无阻。</p>
    `
  },
  {
    slug: "apple-tv-shadowrocket",
    title: "Apple TV tvOS 安装 Shadowrocket / Surge 科学上网全屋旁路由教程 - ClashHub",
    h1: "Apple TV tvOS 部署 Shadowrocket 与 Surge：打造家庭娱乐视听中心",
    desc: "利用 tvOS 17 原生支持的 VPN API，在 Apple TV 4K 上运行 Shadowrocket 开启全局代理，并作为全屋网关旁路由。",
    category: "Special",
    readTime: "7 分钟",
    content: `
      <h2>一、tvOS 17 带来的革命性改变</h2>
      <p>从 tvOS 17 开始，苹果开放了系统级 VPN 网络接口。用户可以直接在 Apple TV 的 App Store 免费同步下载已购的 Shadowrocket，无需折腾复杂软路由即可秒开海外流媒体。</p>
      <h2>二、开启旁路由模式共享全屋</h2>
      <p>在 tvOS 的小火箭中勾选「启用代理网关 (Proxy Gateway)」，家庭其他设备只需将路由器网关指向 Apple TV 的 IP，即可全家无缝享受代理加速。</p>
    `
  },
  {
    slug: "telegram-proxy-mtproto",
    title: "Telegram (电报) 内置 MTProto 与 Socks5 代理设置教程 - ClashHub",
    h1: "Telegram 内置代理设置全指南：无需全局 VPN 直连收发消息",
    desc: "详解 Telegram 客户端内置的 MTProto 与 Socks5 代理配置方法，让 TG 在不开启系统全局代理的情况下独立极速运行。",
    category: "Special",
    readTime: "5 分钟",
    content: `
      <h2>一、为什么使用 Telegram 内置代理？</h2>
      <p>避免整机开启 VPN 带来的其他国内软件卡顿或定位异常。Telegram 拥有出色的底层网络转发设计，支持在应用内直接配置专属代理通道。</p>
      <h2>二、配置 Socks5 本地中转</h2>
      <p>进入 Telegram「Settings」→「Data and Storage」→「Proxy Settings」→ 点击「Add Proxy」，选择 Socks5，服务器填 <code>127.0.0.1</code>，端口填本地客户端端口（如 <code>7897</code>），开启即可秒级连接。</p>
    `
  },
  {
    slug: "git-proxy-ssh-config",
    title: "GitHub 访问慢？Git 命令行 SSH 与 HTTP 代理极速拉取配置 - ClashHub",
    h1: "彻底解决 GitHub 访问慢：Git 命令行 SSH 与 HTTP 代理极速拉取教程",
    desc: "国内程序员必备开发技能：教你如何配置 Git 的 HTTP 代理与 ~/.ssh/config 转发规则，让 git clone 与 push 速度飙升百倍。",
    category: "Special",
    readTime: "5 分钟",
    content: `
      <h2>一、Git 的两种协议代理设置</h2>
      <p>很多人只配置了 HTTP 代理，发现使用 <code>git@github.com:...</code> 的 SSH 协议拉取时依然超时失败。</p>
      <h2>二、SSH 代理配置 (~/.ssh/config)</h2>
      <pre><code>Host github.com
    User git
    # Windows 环境使用 connect.exe，macOS/Linux 使用 nc
    ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p</code></pre>
      <p>保存后，无论是 <code>git clone https://...</code> 还是 <code>git clone git@...</code> 均可通过本地代理秒级下载。</p>
    `
  },
  {
    slug: "docker-pull-proxy-mirror",
    title: "解决国内 Docker Hub 镜像无法拉取：本地代理网关配置 - ClashHub",
    h1: "解决国内 Docker Hub 镜像无法拉取：本地代理与镜像网关全攻略",
    desc: "针对国内服务器与开发机全面受阻的 Docker 镜像生态，提供配置 systemd Docker Daemon 代理与私有加速代理网关的最佳实践。",
    category: "Special",
    readTime: "6 分钟",
    content: `
      <h2>一、Docker Daemon 为什么不读取用户级代理？</h2>
      <p>Docker 是由 <code>dockerd</code> 系统守护进程管理的后台服务，它不读取普通用户的 Shell 环境变量。因此必须在 systemd 的服务层级显式注入代理参数。</p>
      <h2>二、配置步骤</h2>
      <p>创建目录 <code>/etc/systemd/system/docker.service.d/</code>，在其中创建 <code>http-proxy.conf</code>：</p>
      <pre><code>[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,docker-registry.local"</code></pre>
      <p>执行 <code>sudo systemctl daemon-reload && sudo systemctl restart docker</code> 即可流畅拉取任意官方镜像。</p>
    `
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { guidesData };
}
