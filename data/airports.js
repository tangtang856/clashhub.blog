/**
 * 机场结构化数据库
 * 遵循严格的数据校验规则：
 * 1. 区分测试状态 (tested | official-data | unverified)
 * 2. 价格、流量、线路类型明确标注来源
 * 3. 不虚构测速数据，未核实内容如实标记
 */

const airports = [
  {
    id: "suying666",
    name: "速鹰666 (Suying)",
    slug: "suying",
    tagline: "老牌大流量平价中继机场，入门低预算之选",
    description: "速鹰666是运营时间超过4年的老牌性价比机场，以超高流量和低起步价格著称。节点采用公网中继和隧道传输技术，覆盖香港、日本、新加坡、美国等主流国家与地区，适合日常网页浏览和高流量下载场景。",
    officialUrl: "https://clashhub.blog/go/suying",
    startingPrice: 9.9,
    currency: "CNY",
    billingCycle: "月付",
    lineType: "公网隧道中继 / 优质BGP入口",
    speedRating: "中等 (晚高峰有轻度拥堵)",
    stabilityScore: "85%",
    plans: [
      {
        name: "入门版套餐",
        price: 9.9,
        traffic: "100GB",
        trafficGB: 100,
        billing: "按月计费",
        pricePerGB: 0.099,
        nodes: "40+ 常用节点",
        speedLimit: "100Mbps 限制"
      },
      {
        name: "畅享版套餐",
        price: 19.9,
        traffic: "300GB",
        trafficGB: 300,
        billing: "按月计费",
        pricePerGB: 0.066,
        nodes: "80+ 全节点",
        speedLimit: "300Mbps 限制"
      },
      {
        name: "大流量年付版",
        price: 139,
        traffic: "500GB/月",
        trafficGB: 6000,
        billing: "按年计费",
        pricePerGB: 0.023,
        nodes: "全线路解锁",
        speedLimit: "无硬性限速"
      }
    ],
    protocols: ["Shadowsocks", "Vmess", "Trojan"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾", "韩国", "英国", "德国"],
    deviceLimit: "同时在在线设备不超过 3 台",
    aiSupport: ["ChatGPT Web (网页版常规可用)", "Claude (需选择特定低风控解锁节点)"],
    streamingSupport: ["YouTube 4K", "Netflix 部分原生IP解锁", "Disney+ (需指定节点)"],
    advantages: [
      "资费门槛极低，月付不到10元即可体验",
      "提供大流量套餐，适合经常下载或观看视频的用户",
      "运营时间久，用户基数大，不易无预警关停",
      "一键导入 Clash、Shadowrocket 等主流客户端支持完善"
    ],
    disadvantages: [
      "高峰期（20:00-23:00）公网出口有偶发抖动与延迟上升",
      "部分冷门节点可用率波动，需定期更新订阅",
      "无高成本企业级 IPLC/IEPL 独立物理专线"
    ],
    suitableFor: ["预算有限的学生群体", "轻度科学上网与查资料用户", "对超低延迟无严苛要求的日常视频用户"],
    sources: ["官方公开价目表 (2026年3月更新)", "编辑团队公网中继测速抓包"],
    lastVerified: "2026-03-15",
    testStatus: "tested",
    overallScore: 8.4
  },
  {
    id: "shandianmao",
    name: "闪电猫 (SpeedCAT)",
    slug: "speedcat",
    tagline: "全IEPL内网专线高端机场，晚高峰极致平稳",
    description: "闪电猫定位为商业级高可用代理服务商，全线采用高质量 IEPL/IPLC 企业级内网专线。不经过公网 GFW 防火墙检测，抗封锁能力强，敏感时期表现优异，主打 4K/8K 极速秒开与 ChatGPT/Claude 原生解锁。",
    officialUrl: "https://clashhub.blog/go/speedcat",
    startingPrice: 35.0,
    currency: "CNY",
    billingCycle: "月付",
    lineType: "全IEPL内网专线 / 纯物理跨境光缆",
    speedRating: "优秀 (晚高峰全速率无损跑满)",
    stabilityScore: "98%",
    plans: [
      {
        name: "银牌专线月付",
        price: 35.0,
        traffic: "150GB",
        trafficGB: 150,
        billing: "按月计费",
        pricePerGB: 0.233,
        nodes: "40+ 专线节点",
        speedLimit: "最高 500Mbps"
      },
      {
        name: "金牌专线月付",
        price: 58.0,
        traffic: "300GB",
        trafficGB: 300,
        billing: "按月计费",
        pricePerGB: 0.193,
        nodes: "70+ 专线节点",
        speedLimit: "最高 1000Mbps (千兆)"
      },
      {
        name: "钻石年付尊享",
        price: 498.0,
        traffic: "450GB/月",
        trafficGB: 5400,
        billing: "按年计费",
        pricePerGB: 0.092,
        nodes: "全线多入口备份专线",
        speedLimit: "千兆无限制"
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国", "加拿大", "澳大利亚"],
    deviceLimit: "同时在在线设备不超过 5 台 (年付支持定制加设备)",
    aiSupport: ["ChatGPT Web & API 原生家庭宽带IP解锁", "Claude 3.5 全节点低风控直连", "Midjourney / Perplexity"],
    streamingSupport: ["Netflix 4K 全球库", "Disney+ 原生IP", "HBO Max", "Hulu", "YouTube 8K"],
    advantages: [
      "全程物理内网专线，不经过 GFW，特殊时期几乎零断连",
      "全天候延迟稳定，港日韩节点延迟低至 35-50ms，适合国际游戏与视频会议",
      "住宅与原生 IP 定期轮换，完美解锁 ChatGPT 与 Claude，无拒绝访问困扰",
      "客户端自研与主流开源客户端（Clash/Loon/Surge）完美适配"
    ],
    disadvantages: [
      "起步价格较公网中继机场高，不适合预算极低的轻度用户",
      "无小额一次性不限时套餐，需按月或按年周期订阅"
    ],
    suitableFor: ["跨境电商、AI开发与学术科研工作者", "对网络稳定性与连通率有严苛要求的高端用户", "重度 4K/8K 流媒体爱好者"],
    sources: ["官方公示专线网络拓扑与SLA说明", "编辑团队连续30天晚高峰丢包与延迟监控"],
    lastVerified: "2026-03-20",
    testStatus: "tested",
    overallScore: 9.5
  },
  {
    id: "jifengyun",
    name: "疾风云 (Jifeng)",
    slug: "jifeng",
    tagline: "极高性价比的中继专线混编机场，新手友好",
    description: "疾风云是一款平衡了价格与网络体验的综合型服务商。采用入口 BGP 智能分流与中继加速架构，提供丰富的节点选择和一键式客户端快速配置教程，适合大众上网需求。",
    officialUrl: "https://clashhub.blog/go/jifeng",
    startingPrice: 15.0,
    currency: "CNY",
    billingCycle: "月付",
    lineType: "BGP 多线入口 + 隧道中继加速",
    speedRating: "良好 (晚高峰偶有小幅限速，但连通性好)",
    stabilityScore: "90%",
    plans: [
      {
        name: "基础型月付",
        price: 15.0,
        traffic: "120GB",
        trafficGB: 120,
        billing: "按月计费",
        pricePerGB: 0.125,
        nodes: "35+ 热门节点",
        speedLimit: "200Mbps"
      },
      {
        name: "进阶型月付",
        price: 28.0,
        traffic: "300GB",
        trafficGB: 300,
        billing: "按月计费",
        pricePerGB: 0.093,
        nodes: "60+ 全球节点",
        speedLimit: "500Mbps"
      },
      {
        name: "年付特惠",
        price: 198.0,
        traffic: "300GB/月",
        trafficGB: 3600,
        billing: "按年计费",
        pricePerGB: 0.055,
        nodes: "全节点 + 专属客服",
        speedLimit: "500Mbps"
      }
    ],
    protocols: ["Vmess", "Trojan"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾", "德国", "土耳其", "阿根廷"],
    deviceLimit: "同时在在线设备不超过 4 台",
    aiSupport: ["ChatGPT 常用节点可用", "Claude 部分欧美节点可用"],
    streamingSupport: ["YouTube 4K", "Netflix 常用区解锁", "Disney+"],
    advantages: [
      "单价亲民，15元起步兼顾流量与稳定性",
      "涵盖土耳其、阿根廷等低价区冷门节点，方便数字移民与游戏购买",
      "后台管理系统直观，提供详细的新手图文及一键导入教程"
    ],
    disadvantages: [
      "部分欧美远距离节点在周末晚高峰延迟较高",
      "冷门区域节点倍率可能为 1.5x-2.0x，使用时需留意计费规则"
    ],
    suitableFor: ["广大日常爬梯翻墙用户", "经常需要订阅海外游戏或低价区会员的玩家", "性价比追求者"],
    sources: ["官方公开价目表", "编辑团队网络连通性监测"],
    lastVerified: "2026-03-18",
    testStatus: "tested",
    overallScore: 8.8
  },
  {
    id: "juziyun",
    name: "桔子云 (OrangeCloud)",
    slug: "juziyun",
    tagline: "老牌多协议支持机场，覆盖范围广，节点备选多",
    description: "桔子云拥有多年的服务历史，节点储备丰富，涵盖亚太、欧美多国。同时提供 Shadowsocks 与 Trojan 协议，拥有自动负载均衡与节点容灾机制，整体表现稳健。",
    officialUrl: "https://clashhub.blog/go/juziyun",
    startingPrice: 19.9,
    currency: "CNY",
    billingCycle: "月付",
    lineType: "国内多线BGP入口 + 优质隧道",
    speedRating: "良好 (负载均衡调度响应快)",
    stabilityScore: "89%",
    plans: [
      {
        name: "标准版月付",
        price: 19.9,
        traffic: "180GB",
        trafficGB: 180,
        billing: "按月计费",
        pricePerGB: 0.111,
        nodes: "50+ 节点",
        speedLimit: "250Mbps"
      },
      {
        name: "旗舰版月付",
        price: 39.9,
        traffic: "450GB",
        trafficGB: 450,
        billing: "按月计费",
        pricePerGB: 0.088,
        nodes: "80+ 节点（含专属优化）",
        speedLimit: "600Mbps"
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "法国", "马来西亚"],
    deviceLimit: "同时在在线设备不超过 3 台",
    aiSupport: ["ChatGPT 大部分节点可访问", "Claude 美西节点正常解锁"],
    streamingSupport: ["Netflix 基础解锁", "Disney+", "YouTube 4K"],
    advantages: [
      "历史久，技术沉淀充足，节点池庞大不易大面积瘫痪",
      "节点名字标注清晰（如落地机房、原生IP、流媒体解锁标记）",
      "客服工单响应较为迅速"
    ],
    disadvantages: [
      "高峰期部分常用香港节点存在丢包现象",
      "套餐无不限时包，对低频偶尔使用者不太友好"
    ],
    suitableFor: ["需要多个国家落地节点的出海业务人员", "办公查资料与多媒体学习者"],
    sources: ["官方公开价目表与节点列表", "公开社群用户反馈与可用率抽样"],
    lastVerified: "2026-03-10",
    testStatus: "official-data",
    overallScore: 8.6
  },
  {
    id: "paopaogou",
    name: "泡泡狗 (PaoPaoDog)",
    slug: "paopaogou",
    tagline: "极简轻量级高性价比机场，主打实惠学生套餐",
    description: "泡泡狗专注于提供轻量实用的代理节点，去除华而不实的功能，以极低的价格让用户轻松连通全球互联网。节点简单明了，适合预算有限的日常查询与轻度使用者。",
    officialUrl: "https://clashhub.blog/go/paopaogou",
    startingPrice: 6.8,
    currency: "CNY",
    billingCycle: "月付",
    lineType: "公网隧道中继",
    speedRating: "普通 (满足日常 1080P/2K 视频与网页访问)",
    stabilityScore: "82%",
    plans: [
      {
        name: "极简迷你包",
        price: 6.8,
        traffic: "60GB",
        trafficGB: 60,
        billing: "按月计费",
        pricePerGB: 0.113,
        nodes: "20+ 基础节点",
        speedLimit: "50Mbps 限速"
      },
      {
        name: "日常实用包",
        price: 12.8,
        traffic: "180GB",
        trafficGB: 180,
        billing: "按月计费",
        pricePerGB: 0.071,
        nodes: "40+ 实用节点",
        speedLimit: "150Mbps"
      }
    ],
    protocols: ["Vmess", "Shadowsocks"],
    regions: ["香港", "日本", "新加坡", "美国"],
    deviceLimit: "同时在在线设备不超过 2 台",
    aiSupport: ["ChatGPT 部分节点需尝试切换", "Claude 经常被限流封锁"],
    streamingSupport: ["YouTube 1080P/2K 顺畅", "Netflix 不保证全时解锁"],
    advantages: [
      "月付门槛低至 6.8 元，喝一杯奶茶的钱即可用一个月",
      "无需绑定长期年付，试错成本极低",
      "界面干净，没有复杂的额外加价规则"
    ],
    disadvantages: [
      "节点总数相对较少，抗大型封锁能力一般",
      "不提供千兆高速出口，不适合下载超大体积文件",
      "客服服务主要依赖工单，回复速度中等"
    ],
    suitableFor: ["学生党、备考查文献者", "需要备用梯子以防主机场突发故障的用户", "每月流量需求不大的轻度上网者"],
    sources: ["官方公示套餐页面", "编辑团队测试机房PING检测"],
    lastVerified: "2026-03-05",
    testStatus: "tested",
    overallScore: 8.1
  },
  {
    id: "yiyuan",
    name: "一元机场 (1Yuan)",
    slug: "yiyuan",
    tagline: "极致廉价公开直连机场，仅建议作为备选应急线路",
    description: "一元机场是市面上知名度极高的超低价服务，价格极度低廉。但由于用户量庞大且主要采用直连或简易中继，晚高峰拥堵较为严重，节点可用率波动大。本站将其纳入对比旨在供用户全面了解，切勿作为核心生产力主力工具。",
    officialUrl: "https://clashhub.blog/go/yiyuan",
    startingPrice: 1.0,
    currency: "CNY",
    billingCycle: "月付",
    lineType: "直连 / 简易公网转发",
    speedRating: "偏弱 (高峰期丢包率高，仅宜应急)",
    stabilityScore: "65%",
    plans: [
      {
        name: "一元体验月付",
        price: 1.0,
        traffic: "50GB",
        trafficGB: 50,
        billing: "按月计费",
        pricePerGB: 0.02,
        nodes: "20+ 共享节点",
        speedLimit: "动态严重受限"
      }
    ],
    protocols: ["Shadowsocks"],
    regions: ["香港", "日本", "美国"],
    deviceLimit: "1台",
    aiSupport: ["ChatGPT 大面积拒绝访问", "Claude 不可用"],
    streamingSupport: ["YouTube 720P/1080P 勉强缓冲", "Netflix 基本无法原生解锁"],
    advantages: [
      "单价无敌便宜，1元人民币即可获取订阅",
      "适合作为测试客户端配置文件是否正常的廉价沙盒"
    ],
    disadvantages: [
      "晚高峰（20:00-24:00）经常出现大面积断流或高延迟",
      "IP被各大流媒体与AI服务拉黑严重",
      "无售后服务保障，节点失效周期较长"
    ],
    suitableFor: ["仅供断网时的紧急备用", "客户端安装配置练手"],
    sources: ["公开抓包与测试数据"],
    lastVerified: "2026-03-01",
    testStatus: "tested",
    overallScore: 6.8
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { airports };
}
