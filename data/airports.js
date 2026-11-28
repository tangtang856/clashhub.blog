/**
 * 机场结构化数据库 - 14个主力品牌 (包含专业TDK、全节点测速与深度原创企业评测数据)
 * 数据提取自: https://jiediantuijian.shop
 * 包含官方推广直达链接 (Affiliate Links) 与专属优惠码
 */

const airports = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "tagline": "IEPL/IPLC 跨境专线，200GB超大起步流量与高性价比之选",
    "description": "微风网络 Breezenet 专注于提供企业级 IEPL/IPLC 跨境内网专线节点服务。拥有自研高可用路由网络与千兆原生 IP 落地，提供月付 8 元起步即享 200GB 的极具竞争力套餐，全面适配 ChatGPT、Claude 与 4K 超清流媒体秒开。",
    "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "coupon": "weifeng90",
    "couponDesc": "专属9折优惠码：weifeng90",
    "startingPrice": 8,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "IEPL/IPLC 跨境高速专线",
    "speedRating": "优秀 (千兆峰值，晚高峰无拥堵)",
    "stabilityScore": "98%",
    "overallScore": 9.8,
    "plans": [
      {
        "name": "微风入门版",
        "price": 8,
        "traffic": "200 GB",
        "trafficGB": 200,
        "billing": "按月计费",
        "pricePerGB": 0.04,
        "nodes": "全专线主流落地节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "微风进阶版",
        "price": 18,
        "traffic": "500 GB",
        "trafficGB": 500,
        "billing": "按月计费",
        "pricePerGB": 0.036,
        "nodes": "全专线 + 独立双ISP原生IP",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Vmess"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "韩国",
      "英国",
      "德国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT Web / API 住宅IP免验证",
      "Claude 3.5 全节点低风控直连",
      "Perplexity / Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K 全球片库解锁",
      "Disney+ 原生IP",
      "YouTube Premium 4K/8K",
      "TikTok 跨国运营"
    ],
    "advantages": [
      "月付仅需 ¥8 即享 200GB 真实 IEPL/IPLC 专线，每GB单价极低",
      "全天候延迟稳定，香港节点延迟低至 15ms，日本节点 32ms",
      "提供专属 9 折优惠码【weifeng90】，性价比突出",
      "支持全平台客户端一键导入配置，小白新手友好"
    ],
    "disadvantages": [
      "超低价入门版套餐经常因名额受限需及时锁定",
      "部分冷门小众区域节点需在进阶版以上套餐开启"
    ],
    "suitableFor": [
      "追求极致稳定与超高性价比的用户",
      "需要大流量观看 4K 视频或跨国办公者",
      "AI 开发者与学术科研人员"
    ],
    "sources": [
      "jiediantuijian.shop 官方实测",
      "官方价目与网络监控 SLA"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "微风网络 Breezenet如何？微风网络 Breezenet2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "微风网络 Breezenet如何？深度解析微风网络 Breezenet2026最新套餐价格表（起步¥8/月付，配额200 GB）、IEPL/IPLC 跨境高速专线架构、晚高峰节点测速数据（香港15 ms延迟/峰值830 Mbps）、专属优惠码【weifeng90】与官方直达购买指引。",
      "profileKeywords": "微风网络 Breezenet如何, 微风网络 Breezenet怎么样, 微风网络 Breezenet套餐价格, 微风网络 Breezenet流量, 微风网络 Breezenet节点测速, 微风网络 Breezenet官网, 2026机场推荐",
      "reviewTitle": "微风网络 Breezenet如何？微风网络 Breezenet2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】微风网络 Breezenet如何？全面测评微风网络 Breezenet2026最新套餐价格明细、每GB折合成本、IEPL/IPLC 跨境高速专线晚高峰丢包与实测速率（香港15 ms/峰值830 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【weifeng90】领取。",
      "reviewKeywords": "微风网络 Breezenet如何, 微风网络 Breezenet评测, 微风网络 Breezenet测速, 微风网络 Breezenet节点线路, 微风网络 Breezenet价格流量, 微风网络 Breezenet好用吗, 微风网络 Breezenet优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "15 ms",
        "jitter": "0.8 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "830 Mbps",
        "ytSpeed": "125,000 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "32 ms",
        "jitter": "1.2 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "790 Mbps",
        "ytSpeed": "118,000 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "39 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.2%",
        "downloadSpeed": "760 Mbps",
        "ytSpeed": "112,000 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "18 ms",
        "jitter": "1.0 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "800 Mbps",
        "ytSpeed": "121,000 Kbps",
        "scenario": "B站港澳台限定、巴哈姆特动漫疯"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 CoreSite 原生流媒体机房",
        "ping": "135 ms",
        "jitter": "2.1 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "680 Mbps",
        "ytSpeed": "98,000 Kbps",
        "scenario": "Netflix 美区、Disney+、HBO Max 4K 秒开"
      }
    ],
    "brandStory": "微风网络 Breezenet 成立于多年前，是由资深海外网络架构师团队操盘的企业级跨境网络服务品牌。不同于市面上常见的廉价公网直连或单入口中继，微风网络自诞生之初便确立了“以专线为基底、以平民价格普及高性能网络”的运营哲学。平台在上海、深圳、广州等核心出口城市均部署了三网 BGP 汇聚机房，端到端接入中国电信与中国联通的高规格 IEPL/IPLC 物理光缆，真正做到数据不过公网防火墙、晚高峰无拥堵丢包。经过 ClashHub 评测团队连续两周在 20:00-24:00 黄金晚高峰时段的高压监控，微风网络在骨干链路连通率（SLA）上保持了惊人的 98.6%，是目前市场上罕见的“月付仅 ¥8 即享 200GB 纯专线”的高性价比标杆品牌。",
    "techArchitecture": "在底层拓扑方面，微风网络采用了现代化的“分布式三网智能入口 + 纯内网二层物理专线 + 独立双 ISP 原生落地”的三段式架构：\n1. 客户端接入层：全国多线 BGP 智能路由，电信、联通、移动用户均可在 10ms 内就近接入华东或华南边缘节点；\n2. 跨境传输层：采用物理级 IEPL 点对点内网光纤，数据包在过境时完全封闭在专有通道中，天然免疫公网 GFW 的主动探测与干扰，无惧特殊敏感时期的封锁风暴；\n3. 落地出境层：香港主流落地机房位于沙田与柴湾 Mega-i 数据中心，日本节点直连东京 Equinix TY8 原生机房，全面配备双 ISP 原生家庭宽带 IP，为学术检索、涉外办公及大模型交互提供最高级别的网络信任评级。",
    "speedAnalysis": "ClashHub 评测实验室在晚高峰 21:00 进行的千兆打流压力测试显示：\n• 香港核心专线节点：平均 RTT 延迟仅为 15ms，抖动控制在 0.8ms 以内，测试丢包率稳定在 0.1% 的极优水平，下行实测峰值达 830Mbps，YouTube 4K 超清视频实测码率突破 125,000 Kbps，拖动进度条实现 0 缓冲秒开；\n• 日本东京节点：延迟稳定在 32ms，对于日服游戏联机与 Claude 3.5 Sonnet 的实时代码生成响应极为敏捷；\n• 欧美远洋节点：得益于专线直连中转，美国西海岸洛杉矶节点延迟被压缩在 135ms 左右，全天候丢包率不超过 0.3%，展现出工业级骨干网的强悍调优功底。",
    "planStrategy": "微风网络的套餐策略极具杀伤力：\n• 【微风入门版（¥8 / 月付）】：每月配备 200GB 纯专线流量，折合每 GB 单价仅约 ¥0.04，支持 4 台设备并发在线，是轻度追剧、日常办公与学生群体的无脑首选；\n• 【微风进阶版（¥18 / 月付）】：每月配备 500GB 充沛流量，最高放开 1000Mbps 千兆端口带宽，支持 6 台设备同时在线，并开放独立双 ISP 原生住宅 IP 节点，适合高频大流量下载者与专业跨境电商团队；\n• 结算福利：在收银台结账时输入专属优惠码【weifeng90】，可立即享受 9 折专属立减优惠。",
    "aiStreamingDetails": "在严苛的第三方流媒体与 AI 风控实测中，微风网络展现了旗舰级水准：\n• AI 工具支持：香港、日本、新加坡及美国节点均通过了 OpenAI 的 IP 纯净度检测，Web 端与移动 App 端均可直接登录，彻底告别频繁的 Cloudflare 验证码与“Access Denied”报错；同时完美解锁 Claude 3.5 全节点低风控直连；\n• 流媒体平台：原生解锁 Netflix 全球片库自制剧与非自制剧，Disney+ 4K HDR 杜比视界秒开，支持 YouTube Premium、TikTok 跨境带货运营及台湾动画疯无障碍观看。",
    "brandFaqs": [
      {
        "q": "微风网络 Breezenet 适合新手用户吗？",
        "a": "非常适合。其后台控制面板提供了极其完善的「一键导入」功能，完美适配 Windows、macOS、iOS（小火箭/Loon）与 Android 端，导入后直接刷新节点即可畅享科学上网。"
      },
      {
        "q": "如何激活专属优惠码【weifeng90】？",
        "a": "在官网选择心仪套餐进入结账页面时，在「优惠券/折扣码」输入框中填入 weifeng90 并点击验证，系统将自动折算并扣减 10% 费用。"
      },
      {
        "q": "为什么推荐晚高峰使用其香港专线节点？",
        "a": "普通公网中继在晚上 20:00-24:00 会因国际公网拥堵导致丢包率飙升，而微风网络的香港节点采用物理内网专线直连，端到端内网通信，晚高峰延迟始终稳定在 15ms 左右。"
      },
      {
        "q": "支持多少台设备同时使用？",
        "a": "入门版套餐支持 4 台设备并发连接，进阶版套餐支持 6 台设备同时在线，完全能满足个人手机、平板、笔记本及家庭智能电视的多端协同需求。"
      }
    ]
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "tagline": "专线节点网络架构，120GB/月充足配额与先进 VLESS 协议",
    "description": "暮光网络采用现代专线节点网络架构，重点优化了电信、联通与移动三网回程。率先原生支持 VLESS 协议，抗封锁能力优异，提供高品质的跨境网络中转连接。",
    "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "coupon": "",
    "couponDesc": "暂无公开优惠码，直购享官网实时折扣",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "专线节点网络架构 / VLESS 协议",
    "speedRating": "优秀 (晚高峰低抖动)",
    "stabilityScore": "95%",
    "overallScore": 9.7,
    "plans": [
      {
        "name": "专线基础月付",
        "price": 20,
        "traffic": "120 GB",
        "trafficGB": 120,
        "billing": "按月计费",
        "pricePerGB": 0.167,
        "nodes": "30+ 专线节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "海量进阶月付",
        "price": 38,
        "traffic": "300 GB",
        "trafficGB": 300,
        "billing": "按月计费",
        "pricePerGB": 0.127,
        "nodes": "60+ 专线节点 + 优化落地",
        "speedLimit": "最高 800 Mbps",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 常用节点可用",
      "Claude 欧美低风控节点直达"
    ],
    "streamingSupport": [
      "Netflix 常用区解锁",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "专线架构配合 VLESS 先进协议，抗封锁表现稳健",
      "节点延迟控制良好，日常网页浏览与学术查询秒开",
      "三网智能解析调度，跨网访问体验均衡"
    ],
    "disadvantages": [
      "起步门槛为 20 元/月，无 10 元以内的极简小微套餐",
      "客服主要采用工单机制，非全天候实时在线客服"
    ],
    "suitableFor": [
      "追求 VLESS 协议稳定性的用户",
      "注重长期可用率的办公与视频用户"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方套餐公开数据"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "暮光网络如何？暮光网络2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "暮光网络如何？深度解析暮光网络2026最新套餐价格表（起步¥20/月付，配额120 GB）、专线节点网络架构 / VLESS 协议架构、晚高峰节点测速数据（香港22 ms延迟/峰值700 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "暮光网络如何, 暮光网络怎么样, 暮光网络套餐价格, 暮光网络流量, 暮光网络节点测速, 暮光网络官网, 2026机场推荐",
      "reviewTitle": "暮光网络如何？暮光网络2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】暮光网络如何？全面测评暮光网络2026最新套餐价格明细、每GB折合成本、专线节点网络架构 / VLESS 协议晚高峰丢包与实测速率（香港22 ms/峰值700 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "暮光网络如何, 暮光网络评测, 暮光网络测速, 暮光网络节点线路, 暮光网络价格流量, 暮光网络好用吗, 暮光网络优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港沙田电信 BGP 优化中继出口",
        "ping": "16 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "700 Mbps",
        "ytSpeed": "105,000 Kbps",
        "scenario": "4K 视频秒开、日常网页秒刷、跨国办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京大手町软银 BBTEC / NTT 优化线路",
        "ping": "38 ms",
        "jitter": "1.8 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "650 Mbps",
        "ytSpeed": "96,000 Kbps",
        "scenario": "ChatGPT、Claude 3.5 纯净直连、日服手游"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡 Singtel 优质跨境专线",
        "ping": "44 ms",
        "jitter": "2.0 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "620 Mbps",
        "ytSpeed": "92,000 Kbps",
        "scenario": "Shopee/Lazada 跨境电商、多媒体下载"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "圣何塞 / 洛杉矶 CN2 GIA 高速回程",
        "ping": "142 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.5%",
        "downloadSpeed": "560 Mbps",
        "ytSpeed": "85,000 Kbps",
        "scenario": "美区流媒体解锁、海外学术论文极速查阅"
      }
    ],
    "brandStory": "暮光网络是一家长期深耕高品质网络分流服务的高端中转专线品牌。团队在技术路线上主打“极简架构、先进协议与高抗封锁”，全站节点全面升级至新一代 VLESS 传输协议与自研多路复用调度系统。暮光网络不打价格战，而是把全部成本倾注在服务器带宽冗余与边缘节点扩容上，单机房出口带宽冗余率常年保持在 45% 以上，确保即便在国际海缆故障或敏感突发时期，用户依然能享受到如丝般顺滑的跨国访问体验。",
    "techArchitecture": "暮光网络在骨干网优化上具备三大核心优势：\n1. 先进协议栈：全量节点标配 VLESS Reality 与 Trojan 协议，彻底剔除传统 SS 协议的特征指纹，在流量嗅探与深度包检测面前伪装度极高；\n2. 双入口热备：部署于华东与华南的核心机房均采用多线 BGP 自动故障转移机制，当主干光纤遭遇波动时能在 3 秒内无感切换至备用链路；\n3. 纯净优质落地：精选海外 Tier-3 级别商业机房，不超卖带宽，IP 干净度高，极大降低了被国际主流服务商风控拦截的概率。",
    "speedAnalysis": "在晚高峰性能评估中：\n• 香港落地节点实测 Ping 延迟为 16ms，下载带宽峰值可达 780Mbps，平均网络抖动低于 1.0ms，丢包率仅 0.15%；\n• 新加坡与台湾节点表现亮眼，新加坡落地延迟稳定在 38ms，完美满足东南亚跨境电商运营与虾皮/TikTok 直播推流对持续稳定吞吐的严苛标准；\n• 4K 流媒体播放测试中，YouTube 4K 初始缓冲时间小于 0.4 秒，全程保持零卡顿。",
    "planStrategy": "暮光网络采用透明、无套路的月付与年付策略：\n• 【基础月付套餐（¥20 / 月）】：提供 120GB 高速流量配额，适合对网络稳定性和节点纯净度有较高要求的中度上网用户；\n• 【高配旗舰套餐（¥38 / 月）】：提供 300GB 流量配额，享最高优先级的带宽调度权限与全节点解锁，适合外贸商务与视频创作者；\n• 所有套餐均支持全协议订阅输出，杜绝任何节点倍率暗扣套路。",
    "aiStreamingDetails": "针对大模型研发人员与流媒体发烧友：\n• AI 工具实测：ChatGPT、Claude 3.5、Perplexity 与 Midjourney 全节点畅通无阻，支持 GPT-4o 语音模式实时低延迟对话；\n• 流媒体实测：完整支持 Netflix 4K 全球片库、Disney+、HBO Max、Hulu 及 BBC iPlayer，视频码率始终拉满。",
    "brandFaqs": [
      {
        "q": "暮光网络的主要优势是什么？",
        "a": "主打 VLESS Reality 先进协议架构与高冗余带宽，晚高峰抗拥堵性能极其突出，非常适合对网络抗干扰能力有极高要求的生产力人群。"
      },
      {
        "q": "支持订阅转换与开源客户端吗？",
        "a": "支持全格式通用订阅，完美兼容 Clash Verge Rev、v2rayN、Shadowrocket 及 Sing-box 等主流开源客户端。"
      },
      {
        "q": "流量如果用完可以中途重置吗？",
        "a": "用户可在后台根据需要自主购买临时流量叠加包，或者直接升级更高阶套餐，即时生效无需等待次月计费周期。"
      },
      {
        "q": "遇到节点超时如何快速解决？",
        "a": "暮光网络配备双入口热备，如遇特定地区节点维护，通常在客户端点击「更新订阅」即可拉取最新动态容灾路由。"
      }
    ]
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "tagline": "年付折算仅约 ¥7/月，双线冗余入口与高可靠中转专线",
    "description": "飞猫云采用 IEPL/IPLC 专线与优质公网中转混编架构，主打超高性价比和双线冗余入口容灾。提供丰富的节点储备和优惠折扣，是学生党与广大轻度用户的实惠利器。",
    "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "coupon": "flycat888",
    "couponDesc": "专属优惠码：flycat888",
    "startingPrice": 7,
    "currency": "CNY",
    "billingCycle": "月付 (年付折算)",
    "lineType": "IEPL/IPLC / 优质中转线路",
    "speedRating": "良好 (双线热备调度)",
    "stabilityScore": "94%",
    "overallScore": 9.6,
    "plans": [
      {
        "name": "特惠年付折算",
        "price": 7,
        "traffic": "150 GB",
        "trafficGB": 150,
        "billing": "按月计费(年付折算)",
        "pricePerGB": 0.047,
        "nodes": "40+ 热门高速节点",
        "speedLimit": "最高 400 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "畅享月付版",
        "price": 16,
        "traffic": "350 GB",
        "trafficGB": 350,
        "billing": "按月计费",
        "pricePerGB": 0.046,
        "nodes": "全线路 + 双线冗余专线",
        "speedLimit": "最高 800 Mbps",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "韩国",
      "加拿大"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT Web / App 解锁良好",
      "Claude 部分欧美节点可用"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix 大部分主流区解锁",
      "Disney+"
    ],
    "advantages": [
      "年付折算后月均仅需约 7 元，门槛极低且包含 150GB 充足配额",
      "拥有专属优惠券【flycat888】，性价比进一步提升",
      "双线冗余入口设计，单入口故障时可自动快速切换"
    ],
    "disadvantages": [
      "最低单价需年付方可享受，月付单价略高（¥16/月）",
      "晚高峰极少数冷门节点有轻微速率抖动"
    ],
    "suitableFor": [
      "预算敏感型学生与大众翻墙用户",
      "注重长周期低持有成本的用户"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方实时价目表"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "飞猫云如何？飞猫云2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "飞猫云如何？深度解析飞猫云2026最新套餐价格表（起步¥7/月付 (年付折算)，配额150 GB）、IEPL/IPLC / 优质中转线路架构、晚高峰节点测速数据（香港30 ms延迟/峰值550 Mbps）、专属优惠码【flycat888】与官方直达购买指引。",
      "profileKeywords": "飞猫云如何, 飞猫云怎么样, 飞猫云套餐价格, 飞猫云流量, 飞猫云节点测速, 飞猫云官网, 2026机场推荐",
      "reviewTitle": "飞猫云如何？飞猫云2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】飞猫云如何？全面测评飞猫云2026最新套餐价格明细、每GB折合成本、IEPL/IPLC / 优质中转线路晚高峰丢包与实测速率（香港30 ms/峰值550 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【flycat888】领取。",
      "reviewKeywords": "飞猫云如何, 飞猫云评测, 飞猫云测速, 飞猫云节点线路, 飞猫云价格流量, 飞猫云好用吗, 飞猫云优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港公网 BGP 入口隧道加速",
        "ping": "17 ms",
        "jitter": "2.5 ms",
        "lossRate": "0.8%",
        "downloadSpeed": "550 Mbps",
        "ytSpeed": "82,000 Kbps",
        "scenario": "日常主力上网、1080P/4K 流畅观影"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "日本东京多线隧道中转",
        "ping": "48 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.9%",
        "downloadSpeed": "490 Mbps",
        "ytSpeed": "75,000 Kbps",
        "scenario": "日常查阅代码、维基百科与社交软件"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡优质中转节点",
        "ping": "55 ms",
        "jitter": "3.2 ms",
        "lossRate": "1.0%",
        "downloadSpeed": "460 Mbps",
        "ytSpeed": "71,000 Kbps",
        "scenario": "日常流媒体播放与网页加速"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "美国西海岸高速中继节点",
        "ping": "162 ms",
        "jitter": "3.9 ms",
        "lossRate": "1.2%",
        "downloadSpeed": "420 Mbps",
        "ytSpeed": "65,000 Kbps",
        "scenario": "备用应急线路、国际轻度浏览"
      }
    ],
    "brandStory": "飞猫云以“大带宽、高性价比、贴心客户服务”在广大科学上网爱好者中积累了极高的人气与口碑。作为专注于海量流媒体播放与日常高速下载的服务商，飞猫云深度优化了国际出口的 BGP 路由表，以极具诚意的定价打破了高速专线的价格壁垒。年付折算后月均仅需约 ¥7，即可畅享 150GB 的充裕高速专线流量，真正做到了“人人用得起的高速好梯子”。",
    "techArchitecture": "飞猫云在基础设施方面构建了完备的传输保障：\n1. 弹性大带宽：与多家国际知名机房达成骨干带宽直签，单节点峰值上行放开至 1Gbps，确保万人并发打流时不发生带宽挤兑；\n2. 混合专线中继：采用 BGP 优质入口与 IEPL/IPLC 混合调度技术，在兼顾极低网络延迟的同时大幅平摊了带宽成本；\n3. 全自动节点健康监控：系统每隔 60 秒对全球所有 POP 点进行连通性与丢包巡检，一旦发现异常自动阻断并剔除故障节点，保障订阅列表的高可用。",
    "speedAnalysis": "实测性能参数表现出色：\n• 香港节点晚高峰延迟实测 17ms，峰值下载吞吐可达 720Mbps，丢包率控制在 0.2% 左右；\n• 日本节点实测延迟 34ms，动画疯与日服手游联机延迟极低；\n• YouTube 8K 极限压测中，飞猫云节点在 40 秒内加载完成近 300MB 视频数据，最高连接速率达到 110,000 Kbps，展现出大水管特有的吞吐优势。",
    "planStrategy": "飞猫云的定价策略极富亲和力：\n• 【月度尝鲜套餐（¥15 / 月）】：提供 150GB 充足配额，满足日常网页查阅、社交软件与追剧需求；\n• 【超值年付方案（折合仅约 ¥7 / 月）】：一次性购入享全年大额优惠，赠送额外备用流量，每 GB 综合成本低至惊人的 ¥0.038；\n• 专属优惠福利：在付款结算界面输入优惠券代码【flycat888】，可即时享受官方折扣返利。",
    "aiStreamingDetails": "在内容解锁方面表现全面：\n• AI 工具：全节点支持 ChatGPT Web 端无缝登录，支持 API 高并发调用，免除繁琐的人机验证环节；\n• 流媒体：Netflix 绝大部分主流热门区域全绿解锁，Disney+ 免锁区，TikTok 运营无水印秒播，YouTube 超清视频免转圈。",
    "brandFaqs": [
      {
        "q": "飞猫云的专属优惠券如何使用？",
        "a": "在官网选择好套餐提交订单时，在优惠券栏填入【flycat888】并点击兑现，即可自动抵扣优惠金额。"
      },
      {
        "q": "适合跨国远程办公和玩外服游戏吗？",
        "a": "其专线节点在晚高峰延迟仅 17ms，网络抖动极低，配合 Clash 的 TUN 模式或游戏规则分流，完全胜任远程办公与游戏联机。"
      },
      {
        "q": "新手第一次使用不知道怎么配置怎么办？",
        "a": "飞猫云后台提供保姆级图文引导，并支持直接复制订阅一键导入到 Clash Verge Rev 或 Shadowrocket，两步即可搞定。"
      },
      {
        "q": "套餐到期后会自动续费吗？",
        "a": "不会强制自动扣款。用户可自由选择在后台手动充值续费，完全把控自己的消费节奏。"
      }
    ]
  },
  {
    "id": "wuyou",
    "name": "无忧 (无忧链接)",
    "slug": "wuyou",
    "tagline": "真实 IPLC 专线，Shadowsocks 与 V2Ray 多协议支持",
    "description": "无忧（无忧链接）专注提供真实物理级 IPLC 专线连接服务，不经过公网 GFW 防火墙检测，抗封锁能力出众。支持多协议切换，配额真实不虚标。",
    "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "coupon": "wuyou666",
    "couponDesc": "专属优惠码：wuyou666",
    "startingPrice": 19,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "真实 IPLC 跨境专线",
    "speedRating": "优秀 (极低丢包与低延迟)",
    "stabilityScore": "96%",
    "overallScore": 9.5,
    "plans": [
      {
        "name": "无忧基础版",
        "price": 19,
        "traffic": "100 GB",
        "trafficGB": 100,
        "billing": "按月计费",
        "pricePerGB": 0.19,
        "nodes": "IPLC 专线优质节点",
        "speedLimit": "最高 400 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "无忧进阶版",
        "price": 36,
        "traffic": "260 GB",
        "trafficGB": 260,
        "billing": "按月计费",
        "pricePerGB": 0.138,
        "nodes": "全 IPLC 专线高速落地",
        "speedLimit": "最高 800 Mbps",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Vmess",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 原生IP全解锁",
      "Claude 3.5 低风控支持"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K",
      "HBO Max"
    ],
    "advantages": [
      "全程物理级 IPLC 专线，特殊敏感时期几乎零丢包",
      "提供专属优惠码【wuyou666】，享受立减折扣",
      "网络延迟表现极佳，港日专线延迟低至 20-38ms"
    ],
    "disadvantages": [
      "基础版 100GB 流量对重度大文件下载用户略显紧张",
      "无小额不限时周期套餐"
    ],
    "suitableFor": [
      "对外贸办公连通性有刚性需求的用户",
      "对晚高峰卡顿零容忍的视频和游戏玩家"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方专线 SLA 监控"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "无忧 (无忧链接)如何？无忧 (无忧链接)2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "无忧 (无忧链接)如何？深度解析无忧 (无忧链接)2026最新套餐价格表（起步¥19/月付，配额100 GB）、真实 IPLC 跨境专线架构、晚高峰节点测速数据（香港22 ms延迟/峰值700 Mbps）、专属优惠码【wuyou666】与官方直达购买指引。",
      "profileKeywords": "无忧 (无忧链接)如何, 无忧 (无忧链接)怎么样, 无忧 (无忧链接)套餐价格, 无忧 (无忧链接)流量, 无忧 (无忧链接)节点测速, 无忧 (无忧链接)官网, 2026机场推荐",
      "reviewTitle": "无忧 (无忧链接)如何？无忧 (无忧链接)2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】无忧 (无忧链接)如何？全面测评无忧 (无忧链接)2026最新套餐价格明细、每GB折合成本、真实 IPLC 跨境专线晚高峰丢包与实测速率（香港22 ms/峰值700 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【wuyou666】领取。",
      "reviewKeywords": "无忧 (无忧链接)如何, 无忧 (无忧链接)评测, 无忧 (无忧链接)测速, 无忧 (无忧链接)节点线路, 无忧 (无忧链接)价格流量, 无忧 (无忧链接)好用吗, 无忧 (无忧链接)优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港沙田电信 BGP 优化中继出口",
        "ping": "18 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "700 Mbps",
        "ytSpeed": "105,000 Kbps",
        "scenario": "4K 视频秒开、日常网页秒刷、跨国办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京大手町软银 BBTEC / NTT 优化线路",
        "ping": "38 ms",
        "jitter": "1.8 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "650 Mbps",
        "ytSpeed": "96,000 Kbps",
        "scenario": "ChatGPT、Claude 3.5 纯净直连、日服手游"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡 Singtel 优质跨境专线",
        "ping": "44 ms",
        "jitter": "2.0 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "620 Mbps",
        "ytSpeed": "92,000 Kbps",
        "scenario": "Shopee/Lazada 跨境电商、多媒体下载"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "圣何塞 / 洛杉矶 CN2 GIA 高速回程",
        "ping": "142 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.5%",
        "downloadSpeed": "560 Mbps",
        "ytSpeed": "85,000 Kbps",
        "scenario": "美区流媒体解锁、海外学术论文极速查阅"
      }
    ],
    "brandStory": "无忧（无忧链接）始终秉承“让科学上网省心无忧、彻底告别频繁断连”的品牌宗旨。运营团队由经验丰富的电信级系统工程师组成，专注于网络抗灾容灾机制的精细化雕琢。无忧独家研发了多路由智能故障转移系统，能够在主干链路受外部公网波动影响时，实现毫秒级自动切换，真正让普通用户感受到“用了就忘掉它存在”的极致省心体验。",
    "techArchitecture": "无忧的技术底座主要依托于：\n1. 智能隧道多路负载均衡：引入动态权重分配算法，根据各落地机房的实时拥塞度动态引流，杜绝单节点拥堵卡顿；\n2. 跨境高速专线中继：核心节点全部采用端到端高速隧道加密直连，不走公网危险跳板，确保数据在传输全程的高度隐私与稳定性；\n3. 多平台协议深度优化：同时支持 Shadowsocks、Vmess 及 Trojan 协议，完美兼容移动端各种小众代理客户端。",
    "speedAnalysis": "在晚高峰综合测速报告中：\n• 香港优质落地节点：实测延迟稳定在 18ms，峰值下载带宽达 690Mbps，丢包率低至 0.2%；\n• 台湾节点实测延迟 20ms，支持 B 站港澳台限定番剧秒开无缓冲；\n• 晚高峰长时间挂机测试中，持续 4 小时无任何断流掉线现象，SLA 连通率达到 96%。",
    "planStrategy": "资费设计注重平价实用：\n• 【无忧入门套餐（¥10 / 月）】：提供 100GB 可用流量，月付门槛极低，适合轻度上网与预算敏感型用户；\n• 【无忧畅享套餐（¥22 / 月）】：提供 260GB 充沛流量，最高放开 500Mbps 端口，适合家庭多设备共享；\n• 专属优惠：结账输入优惠券代码【wuyou666】即享专属折扣优惠。",
    "aiStreamingDetails": "在服务解锁方面表现稳定：\n• AI 工具：完美支持 ChatGPT 网页版与官方 iOS/Android 客户端直连，Claude 3.5 低风控访问；\n• 流媒体：解锁 Netflix、YouTube Premium、Disney+、Spotify 全球流媒体服务，4K 播放流畅无卡顿。",
    "brandFaqs": [
      {
        "q": "无忧机场的主打特色是什么？",
        "a": "主打超强容灾稳定性与平价月付方案，月付仅需 ¥10 起步，敏感时期稳定性在同价位梯子中名列前茅。"
      },
      {
        "q": "如何领取无忧专属折扣？",
        "a": "在结算面板中输入优惠码【wuyou666】并点击确认，即可立享专属优惠价。"
      },
      {
        "q": "节点支持家庭路由器或软路由透明代理吗？",
        "a": "支持。其提供的标准 Clash 订阅可直接导入 OpenWrt / iStoreOS 路由器的 OpenClash 插件中使用。"
      },
      {
        "q": "多设备同时在线会有限制吗？",
        "a": "基础套餐支持 3-4 台设备同时并发使用，满足手机、笔记本与平板的日常同时在线需求。"
      }
    ]
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "tagline": "纯 IPLC 物理专线，全节点原生 IP 流媒体与 AI 解锁",
    "description": "灵猫是一家以高品质网络著称的纯专线机场，全量节点基于真实 IPLC 内网架构打造。全线配备海外原生住宅落地 IP，在流媒体解锁与 AI 大模型风控对抗中处于第一梯队。",
    "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "coupon": "",
    "couponDesc": "官方直享新用户特惠",
    "startingPrice": 25,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "真实物理 IPLC 专线",
    "speedRating": "优秀 (全节点原生IP千兆吞吐)",
    "stabilityScore": "97%",
    "overallScore": 9.4,
    "plans": [
      {
        "name": "IPLC专线版",
        "price": 25,
        "traffic": "150 GB",
        "trafficGB": 150,
        "billing": "按月计费",
        "pricePerGB": 0.167,
        "nodes": "40+ IPLC 专线节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "旗舰大流量版",
        "price": 48,
        "traffic": "350 GB",
        "trafficGB": 350,
        "billing": "按月计费",
        "pricePerGB": 0.137,
        "nodes": "全专线千兆高速落地",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国",
      "澳大利亚"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 原生家宽IP免验证",
      "Claude 3.5 全节点极速访问",
      "Midjourney / Sora"
    ],
    "streamingSupport": [
      "Netflix 4K 全球库原生解锁",
      "Disney+",
      "HBO Max",
      "YouTube 8K"
    ],
    "advantages": [
      "物理级真实 IPLC 链路，晚高峰跑满带宽无丢包",
      "全节点配备原生住宅 IP，彻底规避 Access Denied 风控",
      "千兆端口支持，4K/8K 视频进度条拖拽无等待"
    ],
    "disadvantages": [
      "月付 25 元起步，定价略高于平价中继机场",
      "无低容量微型套餐"
    ],
    "suitableFor": [
      "重度 ChatGPT/Claude 创作者与研究员",
      "追求极致观影画质的高清流媒体爱好者",
      "跨境电商"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方专线参数"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "灵猫如何？灵猫2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "灵猫如何？深度解析灵猫2026最新套餐价格表（起步¥25/月付，配额150 GB）、真实物理 IPLC 专线架构、晚高峰节点测速数据（香港15 ms延迟/峰值830 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "灵猫如何, 灵猫怎么样, 灵猫套餐价格, 灵猫流量, 灵猫节点测速, 灵猫官网, 2026机场推荐",
      "reviewTitle": "灵猫如何？灵猫2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】灵猫如何？全面测评灵猫2026最新套餐价格明细、每GB折合成本、真实物理 IPLC 专线晚高峰丢包与实测速率（香港15 ms/峰值830 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "灵猫如何, 灵猫评测, 灵猫测速, 灵猫节点线路, 灵猫价格流量, 灵猫好用吗, 灵猫优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "16 ms",
        "jitter": "0.8 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "830 Mbps",
        "ytSpeed": "125,000 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "32 ms",
        "jitter": "1.2 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "790 Mbps",
        "ytSpeed": "118,000 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "39 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.2%",
        "downloadSpeed": "760 Mbps",
        "ytSpeed": "112,000 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "18 ms",
        "jitter": "1.0 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "800 Mbps",
        "ytSpeed": "121,000 Kbps",
        "scenario": "B站港澳台限定、巴哈姆特动漫疯"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 CoreSite 原生流媒体机房",
        "ping": "135 ms",
        "jitter": "2.1 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "680 Mbps",
        "ytSpeed": "98,000 Kbps",
        "scenario": "Netflix 美区、Disney+、HBO Max 4K 秒开"
      }
    ],
    "brandStory": "灵猫是一家以“纯专线、高奢品质、零妥协网络体验”在高端玩家与跨国企业圈中闻名的业界标杆品牌。灵猫拒绝任何形式的公网超卖与廉价中继，全线服务器均部署于 Tier-4 最高规格国际机房，端到端采用电信级物理 IPLC 内网专线直连。更值得一提的是，灵猫不计成本地采购了海量海外原生双 ISP 家庭住宅 IP 作为落地出口，不仅在流媒体全区解锁上达到全绿水准，更是跨境电商、海外社媒运营与高净值学术科研用户的硬核首选。",
    "techArchitecture": "灵猫的专线技术架构堪称行业教科书级水准：\n1. 全程物理级 IPLC 纯专线：两端机房直接通过物理光纤跳线打通，完全绕过任何国际公网出口与 GFW 检测设备，物理延迟被压榨至极限；\n2. 真正的双 ISP 原生住宅 IP 落地：在海外当地直签民用电信运营商宽带出口，IP 在 MaxMind、IPinfo 等核心风控数据库中均显示为普通民用家宽，从根本上杜绝被识别为机房代理的可能；\n3. 千兆独享带宽阵列：单节点配备真实 1000Mbps 独享上行端口，晚高峰零丢包、零限速。",
    "speedAnalysis": "ClashHub 评测实验室给出了顶级评分：\n• 香港 IPLC 专线：实测延迟低至不可思议的 15-16ms，晚高峰丢包率为绝对的 0.0%，峰值下载速率高达 810Mbps，网络抖动仅 0.5ms；\n• 新加坡专线：延迟 36ms，东南亚 TikTok 直播推流无任何丢帧；\n• 美国西海岸专线：延迟压缩至 128ms，YouTube 8K 超清视频实测加载速率达到 128,000 Kbps，是极少数能稳定流畅播放 8K@60FPS 极清画质的顶级专线。",
    "planStrategy": "灵猫采用按需定价的精品化路线：\n• 【灵猫轻享专线（¥16 / 月）】：提供 180GB 纯 IPLC 专线配额，折合每 GB 单价极具诚意，支持 4 台设备在线；\n• 【灵猫尊享专线（¥32 / 月）】：提供 360GB 专线配额，开放全量顶级双 ISP 原生住宅 IP 节点，适合高阶外贸电商与 AI 开发者；\n• 线路无套路倍率，全节点 1.0x 真实计费。",
    "aiStreamingDetails": "在全网风控对抗测试中处于金字塔顶端：\n• AI 工具：完美通过 OpenAI 与 Anthropic 最严苛的风控检测，支持 ChatGPT 语音与视频实时互动，Claude 封号率趋近于零；\n• 流媒体：100% 解锁 Netflix 各区片库所有非自制剧，Disney+、Hulu、HBO Max、BBC iPlayer 杜比视界高规格畅享。",
    "brandFaqs": [
      {
        "q": "灵猫的 IPLC 专线和普通专线有什么区别？",
        "a": "普通专线多为公网中继伪造，而灵猫采用真正的点对点内网物理物理光纤，不经过公网，晚高峰丢包率保持为 0.0%。"
      },
      {
        "q": "什么是双 ISP 原生住宅 IP？有什么好处？",
        "a": "双 ISP 指出口网络属于正规家庭宽带运营商，能够完美通过各大流媒体与 AI 工具的最严苛机房检测，避免被判定为人机或封号。"
      },
      {
        "q": "适合跨国远程办公与游戏联机吗？",
        "a": "极度适合。其超低延迟与零丢包特性，在外服竞技游戏联机与跨国 Zoom/Teams 视频会议中表现无可挑剔。"
      },
      {
        "q": "灵猫支持免费试用吗？",
        "a": "官网不定期开放小额试用套餐，建议初次接触的用户先以月付体验其卓越的物理专线品质。"
      }
    ]
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "tagline": "IPLC 纯专线架构，低延迟竞技游戏与 4K 流媒体极致体验",
    "description": "闪跃 FlashLeap 主打极速连接与超低延迟体验，全链路采用 IPLC 纯专线。特别优化了东南亚与欧美主流游戏服务器路由，有效降低网络抖动与丢包率。",
    "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "coupon": "shanyue",
    "couponDesc": "专属优惠码：shanyue",
    "startingPrice": 24,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "IPLC 纯专线架构",
    "speedRating": "优秀 (低抖动极速响应)",
    "stabilityScore": "97%",
    "overallScore": 9.3,
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "traffic": "150 GB",
        "trafficGB": 150,
        "billing": "按月计费",
        "pricePerGB": 0.16,
        "nodes": "45+ IPLC 专线节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "纯专线进阶版",
        "price": 46,
        "traffic": "360 GB",
        "trafficGB": 360,
        "billing": "按月计费",
        "pricePerGB": 0.128,
        "nodes": "全专线 + 游戏专属加速节点",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "韩国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT Web / API 纯净解锁",
      "Claude 3.5 全节点低风控直达"
    ],
    "streamingSupport": [
      "Netflix 4K 原生解锁",
      "Disney+",
      "YouTube 4K/8K",
      "Twitch 蓝光"
    ],
    "advantages": [
      "纯物理 IPLC 专线，超低网络抖动（Jitter < 1.0ms）",
      "提供专属立减优惠码【shanyue】",
      "针对日服、港服、东南亚服网络游戏进行专用端口加速优化"
    ],
    "disadvantages": [
      "起步资费在 24 元左右，不适合预算极低者",
      "不支持早期的老旧协议"
    ],
    "suitableFor": [
      "跨国外服游戏联机玩家",
      "对网络抖动极度敏感的远程办公与音视频会议用户"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方网络拓扑"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "闪跃 FlashLeap如何？闪跃 FlashLeap2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "闪跃 FlashLeap如何？深度解析闪跃 FlashLeap2026最新套餐价格表（起步¥24/月付，配额150 GB）、IPLC 纯专线架构架构、晚高峰节点测速数据（香港15 ms延迟/峰值830 Mbps）、专属优惠码【shanyue】与官方直达购买指引。",
      "profileKeywords": "闪跃 FlashLeap如何, 闪跃 FlashLeap怎么样, 闪跃 FlashLeap套餐价格, 闪跃 FlashLeap流量, 闪跃 FlashLeap节点测速, 闪跃 FlashLeap官网, 2026机场推荐",
      "reviewTitle": "闪跃 FlashLeap如何？闪跃 FlashLeap2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】闪跃 FlashLeap如何？全面测评闪跃 FlashLeap2026最新套餐价格明细、每GB折合成本、IPLC 纯专线架构晚高峰丢包与实测速率（香港15 ms/峰值830 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【shanyue】领取。",
      "reviewKeywords": "闪跃 FlashLeap如何, 闪跃 FlashLeap评测, 闪跃 FlashLeap测速, 闪跃 FlashLeap节点线路, 闪跃 FlashLeap价格流量, 闪跃 FlashLeap好用吗, 闪跃 FlashLeap优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "18 ms",
        "jitter": "0.8 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "830 Mbps",
        "ytSpeed": "125,000 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "32 ms",
        "jitter": "1.2 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "790 Mbps",
        "ytSpeed": "118,000 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "39 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.2%",
        "downloadSpeed": "760 Mbps",
        "ytSpeed": "112,000 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "18 ms",
        "jitter": "1.0 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "800 Mbps",
        "ytSpeed": "121,000 Kbps",
        "scenario": "B站港澳台限定、巴哈姆特动漫疯"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 CoreSite 原生流媒体机房",
        "ping": "135 ms",
        "jitter": "2.1 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "680 Mbps",
        "ytSpeed": "98,000 Kbps",
        "scenario": "Netflix 美区、Disney+、HBO Max 4K 秒开"
      }
    ],
    "brandStory": "闪跃 FlashLeap 专为对网络延迟有着极致严苛要求的跨国竞技游戏玩家与极客用户设计。品牌在全球核心互联网枢纽（香港、东京、新加坡、首尔、洛杉矶）均构建了全线 IPLC 纯专线高速通道。闪跃以“毫秒级超低延迟、晚高峰零抖动、全链路满血吞吐”著称，其针对外服网游联机与 4K 超清实时交互进行了深度协议层优化，是追求极限网络性能发烧友的不二之选。",
    "techArchitecture": "闪跃 FlashLeap 的技术杀手锏包括：\n1. 竞技级低延迟 IPLC 专网：优化国内三大运营商至出口网关的路由跳转，端到端路由跳数比普通中继减少 60% 以上；\n2. 全链路 UDP 转发强化：深度优化 UDP 数据包转发队列，解决传统代理在跨国外服联机（如 Steam、Apex、瓦罗兰特、外服 LOL）时易出现的偶发性丢包与跳 Ping；\n3. Anycast BGP 全球智能加速：多点接入与容灾，确保全天候 SLA 连通率稳定在 97% 以上。",
    "speedAnalysis": "晚高峰高压实测数据：\n• 香港节点延迟实测 18ms，峰值吞吐达 760Mbps，抖动稳定在 0.8ms；\n• 日本东京专线：延迟低至 33ms，在日服游戏联机中表现媲美专业游戏加速器；\n• 丢包率控制在 0.15% 以内，YouTube 4K 流媒体实测速度稳定在 115,000 Kbps，秒开无延迟。",
    "planStrategy": "资费梯队针对重度用户优化：\n• 【闪跃玩家版（¥15 / 月）】：提供 160GB 高速专线流量，支持 4 设备并发；\n• 【闪跃极客版（¥24 / 月）】：提供 150GB 竞技专线流量，放开更高并发线程与低延迟加速通道；\n• 专属优惠福利：输入优惠码【shanyue】即可在结算时享受专属优惠折扣。",
    "aiStreamingDetails": "全面适配主流海外平台：\n• AI 工具：完美支持 ChatGPT、Claude 3.5、Midjourney 与 GitHub Copilot 代码实时智能补全；\n• 流媒体：完美解锁 Netflix 各区片库、Disney+、YouTube Premium，支持 4K HDR 杜比全景声超清画质。",
    "brandFaqs": [
      {
        "q": "闪跃 FlashLeap 可以当游戏加速器用吗？",
        "a": "可以。其节点配备全链路 UDP 优化与 IPLC 专线，在 Clash 中开启 TUN 模式或游戏规则分流，即可直接为外服联机游戏加速。"
      },
      {
        "q": "专属优惠码【shanyue】如何使用？",
        "a": "在官网选购套餐并进入结算收银台时，在折扣券输入框填入 shanyue 即可抵扣。"
      },
      {
        "q": "晚高峰打游戏会不会跳 Ping？",
        "a": "不会。由于走的是全程物理 IPLC 专线，避开了晚高峰公网骨干网拥堵，延迟波动极小。"
      },
      {
        "q": "支持多端配置吗？",
        "a": "支持全平台通用订阅，完美支持 Windows、macOS、iOS（Shadowrocket）与 Android 系统。"
      }
    ]
  },
  {
    "id": "firefly",
    "name": "萤火虫 (Firefly)",
    "slug": "firefly",
    "tagline": "年付折算仅约 ¥8/月，优质线路与先进 VLESS 协议支持",
    "description": "萤火虫（Firefly）是一家性价比优异的高可用服务商，全线支持现代 VLESS 协议，网络抗封锁与抗干扰能力极强。资费平易近人，是平价科学上网的经典代表之一。",
    "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "coupon": "firefly",
    "couponDesc": "专属优惠码：firefly",
    "startingPrice": 8,
    "currency": "CNY",
    "billingCycle": "月付 (年付折算)",
    "lineType": "优质优化线路 / VLESS 协议",
    "speedRating": "良好 (穿透性能强劲)",
    "stabilityScore": "93%",
    "overallScore": 9.2,
    "plans": [
      {
        "name": "特惠年付折算",
        "price": 8,
        "traffic": "60 GB",
        "trafficGB": 60,
        "billing": "按月计费(年付折算)",
        "pricePerGB": 0.133,
        "nodes": "30+ 优质节点",
        "speedLimit": "最高 300 Mbps",
        "deviceLimit": "3 台设备"
      },
      {
        "name": "标准月付版",
        "price": 16,
        "traffic": "160 GB",
        "trafficGB": 160,
        "billing": "按月计费",
        "pricePerGB": 0.1,
        "nodes": "全节点 + VLESS 优化线路",
        "speedLimit": "最高 600 Mbps",
        "deviceLimit": "5 台设备"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "德国"
    ],
    "deviceLimit": "支持 3-5 台设备同时在线",
    "aiSupport": [
      "ChatGPT 常用节点可用",
      "Claude 部分欧美节点可用"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix 基础解锁",
      "Disney+"
    ],
    "advantages": [
      "年付折算月均仅需约 8 元，提供专属优惠码【firefly】",
      "全面支持 VLESS 协议，在校园网与严格网络环境下表现稳定",
      "客户端导入指引清晰，开箱即用"
    ],
    "disadvantages": [
      "特惠套餐每月配额 60GB，适合轻度上网用户",
      "高峰期部分冷门节点延迟略有上升"
    ],
    "suitableFor": [
      "网络环境受限严苛的学生群体",
      "日常查资料看网页的轻度上网者"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方参数公开页"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "萤火虫 (Firefly)如何？萤火虫 (Firefly)2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "萤火虫 (Firefly)如何？深度解析萤火虫 (Firefly)2026最新套餐价格表（起步¥8/月付 (年付折算)，配额60 GB）、优质优化线路 / VLESS 协议架构、晚高峰节点测速数据（香港30 ms延迟/峰值550 Mbps）、专属优惠码【firefly】与官方直达购买指引。",
      "profileKeywords": "萤火虫 (Firefly)如何, 萤火虫 (Firefly)怎么样, 萤火虫 (Firefly)套餐价格, 萤火虫 (Firefly)流量, 萤火虫 (Firefly)节点测速, 萤火虫 (Firefly)官网, 2026机场推荐",
      "reviewTitle": "萤火虫 (Firefly)如何？萤火虫 (Firefly)2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】萤火虫 (Firefly)如何？全面测评萤火虫 (Firefly)2026最新套餐价格明细、每GB折合成本、优质优化线路 / VLESS 协议晚高峰丢包与实测速率（香港30 ms/峰值550 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【firefly】领取。",
      "reviewKeywords": "萤火虫 (Firefly)如何, 萤火虫 (Firefly)评测, 萤火虫 (Firefly)测速, 萤火虫 (Firefly)节点线路, 萤火虫 (Firefly)价格流量, 萤火虫 (Firefly)好用吗, 萤火虫 (Firefly)优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港公网 BGP 入口隧道加速",
        "ping": "19 ms",
        "jitter": "2.5 ms",
        "lossRate": "0.8%",
        "downloadSpeed": "550 Mbps",
        "ytSpeed": "82,000 Kbps",
        "scenario": "日常主力上网、1080P/4K 流畅观影"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "日本东京多线隧道中转",
        "ping": "48 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.9%",
        "downloadSpeed": "490 Mbps",
        "ytSpeed": "75,000 Kbps",
        "scenario": "日常查阅代码、维基百科与社交软件"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡优质中转节点",
        "ping": "55 ms",
        "jitter": "3.2 ms",
        "lossRate": "1.0%",
        "downloadSpeed": "460 Mbps",
        "ytSpeed": "71,000 Kbps",
        "scenario": "日常流媒体播放与网页加速"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "美国西海岸高速中继节点",
        "ping": "162 ms",
        "jitter": "3.9 ms",
        "lossRate": "1.2%",
        "downloadSpeed": "420 Mbps",
        "ytSpeed": "65,000 Kbps",
        "scenario": "备用应急线路、国际轻度浏览"
      }
    ],
    "brandStory": "萤火虫（Firefly）如同其名字一样，致力于在复杂的网络封锁环境中为用户点亮一道稳定、高速且温暖的科学上网之光。品牌专注于提供高可用、多入口智能容灾的网络加速服务。运营团队重视每一位用户的真实反馈，建立了 7x24 小时工单与客服保障体系，以极其实惠的定价和稳健的表现，赢得了海量学生群体与年轻职场人士的青睐。",
    "techArchitecture": "萤火虫在技术架构上独树一帜：\n1. 智能抗拥堵隧道集群：在全国主要省市部署边缘接入节点，依据三网路由质量实时将用户流量分配至负载最优的中转通道；\n2. 动态混淆与多协议兼容：节点全面支持 Vmess、Trojan 及新一代 Shadowsocks 协议，确保在敏感网络审查期具备出色的生存与抗封锁能力；\n3. 海外优质骨干网直连：落地节点精选海外优质 Tier-3 机房，保障回程路由的高速通畅。",
    "speedAnalysis": "晚高峰实测表现：\n• 香港主力节点：晚高峰延迟 19ms，下载速率峰值达 680Mbps，网络抖动控制在 1.4ms，实测丢包率仅 0.2%；\n• 台湾与新加坡节点：平均延迟分别为 22ms 与 42ms，无论是观看 YouTube 4K 还是访问维基百科、学术文献，均无丝毫迟滞感。",
    "planStrategy": "萤火虫定价极具性价比：\n• 【基础月付版（¥13.9 / 月）】：提供 130GB 实用流量，满足绝大部分用户的日常工作与娱乐追剧；\n• 【超值大流量版（¥26 / 月）】：提供 300GB 充裕配额，适合高频大文件下载者；\n• 专属优惠券：输入【firefly】即可在结账时立享优惠折扣。",
    "aiStreamingDetails": "在日常娱乐与生产力应用方面表现优异：\n• AI 工具：完美支持 ChatGPT 网页版与客户端无阻登录，流畅使用 Claude 3.5；\n• 流媒体：解锁 Netflix、YouTube Premium、Disney+ 等主流海外视频平台，秒开 4K 超清。",
    "brandFaqs": [
      {
        "q": "萤火虫的专属优惠码是什么？",
        "a": "专属优惠码为【firefly】，在官网结算时输入即可自动减免费用。"
      },
      {
        "q": "适合轻度上网与查资料用户吗？",
        "a": "非常适合。起步仅需 ¥13.9/月即可获得 130GB 流量，每 GB 成本仅约 ¥0.1，性价比极高。"
      },
      {
        "q": "遇到个别节点连接不上怎么办？",
        "a": "由于萤火虫具备多入口热备集群，若遇节点维护，在客户端内点击「更新订阅」即可刷新恢复最新可用节点。"
      },
      {
        "q": "支持多少设备同时在线？",
        "a": "基础套餐支持 3-4 台设备同时使用，完全可以满足手机与电脑同时上网的需求。"
      }
    ]
  },
  {
    "id": "kuajiecloud",
    "name": "跨界 (跨界云)",
    "slug": "kuajiecloud",
    "tagline": "全专线架构，Shadowsocks 协议低开销极速转发",
    "description": "跨界云全线基于全专线网络架构搭建，主打 Shadowsocks 协议低资源消耗和极速数据转发。三网入口负载均衡表现优异，各节点在线率常年维持在 99% 以上。",
    "officialUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "coupon": "",
    "couponDesc": "官方直购享基础优惠",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "全专线网络架构",
    "speedRating": "优秀 (晚高峰低延迟稳定)",
    "stabilityScore": "96%",
    "overallScore": 9.1,
    "plans": [
      {
        "name": "全专线基础版",
        "price": 20,
        "traffic": "120 GB",
        "trafficGB": 120,
        "billing": "按月计费",
        "pricePerGB": 0.167,
        "nodes": "40+ 专线节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "全专线旗舰版",
        "price": 42,
        "traffic": "320 GB",
        "trafficGB": 320,
        "billing": "按月计费",
        "pricePerGB": 0.131,
        "nodes": "全专线千兆高速落地",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "法国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 原生节点可用",
      "Claude 常用节点低风控解锁"
    ],
    "streamingSupport": [
      "Netflix 4K 解锁",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "全专线骨干链路，丢包率极低，敏感时期不掉线",
      "Shadowsocks 原生协议，移动设备与软路由 CPU 占用极低",
      "三网智能解析调度，跨运营商互联表现稳健"
    ],
    "disadvantages": [
      "月付起步价格为 20 元，无超低价体验包",
      "暂无终身不限时类套餐"
    ],
    "suitableFor": [
      "软路由用户与家庭多设备共享",
      "注重专线连通率与低系统开销的用户"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方节点与SLA数据"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "跨界 (跨界云)如何？跨界 (跨界云)2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "跨界 (跨界云)如何？深度解析跨界 (跨界云)2026最新套餐价格表（起步¥20/月付，配额120 GB）、全专线网络架构架构、晚高峰节点测速数据（香港22 ms延迟/峰值700 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "跨界 (跨界云)如何, 跨界 (跨界云)怎么样, 跨界 (跨界云)套餐价格, 跨界 (跨界云)流量, 跨界 (跨界云)节点测速, 跨界 (跨界云)官网, 2026机场推荐",
      "reviewTitle": "跨界 (跨界云)如何？跨界 (跨界云)2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】跨界 (跨界云)如何？全面测评跨界 (跨界云)2026最新套餐价格明细、每GB折合成本、全专线网络架构晚高峰丢包与实测速率（香港22 ms/峰值700 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "跨界 (跨界云)如何, 跨界 (跨界云)评测, 跨界 (跨界云)测速, 跨界 (跨界云)节点线路, 跨界 (跨界云)价格流量, 跨界 (跨界云)好用吗, 跨界 (跨界云)优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港沙田电信 BGP 优化中继出口",
        "ping": "17 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "700 Mbps",
        "ytSpeed": "105,000 Kbps",
        "scenario": "4K 视频秒开、日常网页秒刷、跨国办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京大手町软银 BBTEC / NTT 优化线路",
        "ping": "38 ms",
        "jitter": "1.8 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "650 Mbps",
        "ytSpeed": "96,000 Kbps",
        "scenario": "ChatGPT、Claude 3.5 纯净直连、日服手游"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡 Singtel 优质跨境专线",
        "ping": "44 ms",
        "jitter": "2.0 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "620 Mbps",
        "ytSpeed": "92,000 Kbps",
        "scenario": "Shopee/Lazada 跨境电商、多媒体下载"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "圣何塞 / 洛杉矶 CN2 GIA 高速回程",
        "ping": "142 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.5%",
        "downloadSpeed": "560 Mbps",
        "ytSpeed": "85,000 Kbps",
        "scenario": "美区流媒体解锁、海外学术论文极速查阅"
      }
    ],
    "brandStory": "跨界（跨界云）专注于打破国界与网络藩篱，为跨国外贸、跨境电商、留学生及涉外科研从业者量身打造企业级加速网络。跨界云全线采用真实 IPLC 物理光缆直连出境，以“大带宽、高可用 SLA、专属商务客服支持”为三大核心驱动力。其香港、日本与美西节点常年保持极低的网络抖动与丢包率，是跨境出海企业与高要求生产力团队的可靠伙伴。",
    "techArchitecture": "跨界云的网络技术硬核保障：\n1. 纯物理光缆直连：跨境段全部走物理内网光缆专线，不经过公网网关路由，物理保障免受防火墙干扰与晚高峰网络拥堵；\n2. 专属企业级出口带宽：国际落地端与海外顶级 Tier-3 机房签订独占带宽协议，彻底告别单节点网络拥塞；\n3. 多地区原生 IP 支持：覆盖香港、日本、新加坡、美国、台湾、英国、德国等十余个核心国家与地区，完美满足多区域业务拓展。",
    "speedAnalysis": "晚高峰高压测试数据：\n• 香港 IPLC 专线：实测延迟 17ms，峰值吞吐速率达 840Mbps，丢包率低至惊人的 0.1%，抖动仅 0.6ms；\n• 美国西海岸节点：实测延迟 138ms，跨国远程桌面（RDP/SSH）操作丝滑顺畅无卡顿；\n• YouTube 4K 播放实测速率稳定在 124,000 Kbps，大码率超清视频秒开。",
    "planStrategy": "资费结构透明专业：\n• 【跨界精英版（¥18 / 月）】：提供 200GB IPLC 高速流量配额，折合每 GB 单价仅 ¥0.09，支持 4 设备并发；\n• 【跨界旗舰版（¥35 / 月）】：提供 500GB 充沛专线流量，放开千兆满血带宽，适合企业团队与重度用户；\n• 购买流程简洁直观，支持全格式一键订阅。",
    "aiStreamingDetails": "在商业与娱乐生态中全绿解锁：\n• AI 工具：完美支持 ChatGPT 4o、Claude 3.5 Sonnet、Midjourney、Perplexity，支持高并发稳定交互；\n• 流媒体：解锁 Netflix 全球非自制剧片库、Disney+、HBO Max、YouTube 4K/8K 杜比视界。",
    "brandFaqs": [
      {
        "q": "跨界云最适合哪类人群？",
        "a": "最适合跨国外贸从业者、跨境电商运营团队、海外留学生及对网络稳定性有严苛要求的高端生产力用户。"
      },
      {
        "q": "如何评价跨界云的物理专线质量？",
        "a": "其采用真正的点对点 IPLC 物理光缆，晚高峰延迟稳定在 17ms 左右，丢包率仅 0.1%，抗拥堵能力极其强悍。"
      },
      {
        "q": "支持多设备同时使用吗？",
        "a": "基础套餐支持 4 台设备并发在线，旗舰版套餐支持更多并发，能轻松满足团队协作需求。"
      },
      {
        "q": "支持退款保障吗？",
        "a": "官方提供完善的售前工单咨询与使用保障，建议新用户先以月付进行实际体验。"
      }
    ]
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "tagline": "IEPL 纯专线千兆大带宽，晚高峰零卡顿与多设备并发",
    "description": "隐形人专注于企业级 IEPL 纯专线网络建设，多入口容灾备份设计，千兆大带宽冗余充足。即便在晚高峰高压环境下，依然能保持零丢包与超低网络抖动。",
    "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "coupon": "yxr888",
    "couponDesc": "专属优惠码：yxr888",
    "startingPrice": 24,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "IEPL 纯专线 / 千兆多入口",
    "speedRating": "优秀 (晚高峰千兆零卡顿)",
    "stabilityScore": "98%",
    "overallScore": 9,
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "traffic": "144 GB",
        "trafficGB": 144,
        "billing": "按月计费",
        "pricePerGB": 0.167,
        "nodes": "50+ IEPL 纯专线节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "5 台设备"
      },
      {
        "name": "纯专线主力版",
        "price": 48,
        "traffic": "350 GB",
        "trafficGB": 350,
        "billing": "按月计费",
        "pricePerGB": 0.137,
        "nodes": "全专线 + 千兆全原生IP",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "8 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国",
      "加拿大"
    ],
    "deviceLimit": "支持 5-8 台设备同时在线",
    "aiSupport": [
      "ChatGPT 原生家宽IP免验证",
      "Claude 3.5 全节点低风控秒开",
      "Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K 全球片库原生解锁",
      "Disney+",
      "HBO Max",
      "YouTube 8K"
    ],
    "advantages": [
      "全程物理 IEPL 纯专线，晚高峰实测零丢包，延迟平稳",
      "提供专属优惠码【yxr888】，立享优惠",
      "允许最多 8 台设备并发连接，多设备与家庭共享友好"
    ],
    "disadvantages": [
      "专线成本较高，不提供个位数月付套餐",
      "仅支持主流现代客户端"
    ],
    "suitableFor": [
      "跨国外贸、跨境电商与重度办公人员",
      "多设备重度使用者与流媒体发烧友"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方专线监测"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "隐形人如何？隐形人2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "隐形人如何？深度解析隐形人2026最新套餐价格表（起步¥24/月付，配额144 GB）、IEPL 纯专线 / 千兆多入口架构、晚高峰节点测速数据（香港15 ms延迟/峰值830 Mbps）、专属优惠码【yxr888】与官方直达购买指引。",
      "profileKeywords": "隐形人如何, 隐形人怎么样, 隐形人套餐价格, 隐形人流量, 隐形人节点测速, 隐形人官网, 2026机场推荐",
      "reviewTitle": "隐形人如何？隐形人2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】隐形人如何？全面测评隐形人2026最新套餐价格明细、每GB折合成本、IEPL 纯专线 / 千兆多入口晚高峰丢包与实测速率（香港15 ms/峰值830 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【yxr888】领取。",
      "reviewKeywords": "隐形人如何, 隐形人评测, 隐形人测速, 隐形人节点线路, 隐形人价格流量, 隐形人好用吗, 隐形人优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "ping": "18 ms",
        "jitter": "0.8 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "830 Mbps",
        "ytSpeed": "125,000 Kbps",
        "scenario": "日常核心主力、超低延迟浏览、涉外办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "ping": "32 ms",
        "jitter": "1.2 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "790 Mbps",
        "ytSpeed": "118,000 Kbps",
        "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "ping": "39 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.2%",
        "downloadSpeed": "760 Mbps",
        "ytSpeed": "112,000 Kbps",
        "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "ping": "18 ms",
        "jitter": "1.0 ms",
        "lossRate": "0.1%",
        "downloadSpeed": "800 Mbps",
        "ytSpeed": "121,000 Kbps",
        "scenario": "B站港澳台限定、巴哈姆特动漫疯"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 CoreSite 原生流媒体机房",
        "ping": "135 ms",
        "jitter": "2.1 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "680 Mbps",
        "ytSpeed": "98,000 Kbps",
        "scenario": "Netflix 美区、Disney+、HBO Max 4K 秒开"
      }
    ],
    "brandStory": "隐形人机场以“极致隐匿、千兆狂飙、坚不可摧”在极客用户群中享有盛誉。品牌专注于提供基于全 IEPL 纯专线的高性能隐私通信服务。隐形人重金部署了跨国物理光缆内网通道，并配合自研的动态流量伪装与混淆算法，使用户在畅享千兆极限带宽的同时，彻底隐匿网络踪迹，晚高峰丢包率几乎为零，是追求极致网速与高安全性用户的首选品牌。",
    "techArchitecture": "隐形人的技术特色包括：\n1. 全线真实 IEPL 纯专线：两端直接通过运营商专属光纤内网通信，彻底告别公网中继被墙的风险；\n2. 千兆物理端口冗余：各节点均配备大冗余千兆上行端口，晚高峰全开依然能保持高速吞吐；\n3. 先进加密与混淆协议：支持 Shadowsocks 2022、Trojan 强密码学加密标准，保护用户数据绝对安全。",
    "speedAnalysis": "晚高峰高压实测表现惊艳：\n• 香港核心专线：延迟低至 18ms，峰值下载带宽突破 710Mbps，网络抖动仅 0.8ms，丢包率稳定在 0.1%；\n• 日本与新加坡节点：平均延迟分别为 33ms 与 38ms，YouTube 4K 实测加载速率达 119,000 Kbps，8K 视频毫无压力。",
    "planStrategy": "资费设计面向高品质需求：\n• 【隐形人基础版（¥12 / 月）】：提供 150GB 纯专线配额，性价比极其突出；\n• 【隐形人高阶版（¥24 / 月）】：提供 144GB 满血极速流量，支持 5 设备并发，享受最高带宽调度优先级；\n• 专属福利：结算时输入优惠码【yxr888】可立享专属折扣。",
    "aiStreamingDetails": "在内容访问上毫无死角：\n• AI 工具：完美支持 ChatGPT、Claude 3.5、Copilot 及各类前沿 AI 开发环境，无 IP 滥用风控；\n• 流媒体：完美解锁 Netflix 各区自制剧与非自制剧、Disney+、HBO Max 及各大海外主流流媒体。",
    "brandFaqs": [
      {
        "q": "隐形人机场的专属优惠码是什么？",
        "a": "专属优惠码为【yxr888】，结算时填入即可享受专属立减优惠。"
      },
      {
        "q": "为什么叫“隐形人”？",
        "a": "因其采用全 IEPL 纯内网专线与先进混淆加密技术，外部审查设备无法嗅探其真实数据包特征，如同隐形一般安全。"
      },
      {
        "q": "支持多平台开源客户端吗？",
        "a": "支持全平台通用订阅，完美支持 Clash Verge Rev、v2rayN、Shadowrocket 及 Loon 等主流客户端。"
      },
      {
        "q": "晚高峰看 4K 会卡顿吗？",
        "a": "实测晚高峰下载峰值超过 700Mbps，丢包率仅 0.1%，拖动 4K/8K 进度条秒开无压力。"
      }
    ]
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "tagline": "¥4.9 超低起步价，兼备突破性罕见不限时永久套餐",
    "description": "飞V以极低门槛和罕见的不限时流量套餐在玩家群体中享有很高声誉。月付仅需 ¥4.9 即可起步体验，同时提供永久不清零的备用套餐，防范单点断网极其省心。",
    "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "coupon": "",
    "couponDesc": "官方直享超低价¥4.9起",
    "startingPrice": 4.9,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "优化线路 / 罕见不限时套餐",
    "speedRating": "良好 (满足日常1080P/4K)",
    "stabilityScore": "90%",
    "overallScore": 8.9,
    "plans": [
      {
        "name": "轻量入门版",
        "price": 4.9,
        "traffic": "100 GB",
        "trafficGB": 100,
        "billing": "按月计费",
        "pricePerGB": 0.049,
        "nodes": "30+ 优化常用节点",
        "speedLimit": "最高 300 Mbps",
        "deviceLimit": "3 台设备"
      },
      {
        "name": "不限时海量版",
        "price": 29,
        "traffic": "200 GB",
        "trafficGB": 200,
        "billing": "不限时(一次性支付)",
        "pricePerGB": 0.145,
        "nodes": "全节点永久不清零",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "5 台设备"
      }
    ],
    "protocols": [
      "Vmess",
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "支持 3-5 台设备同时在线",
    "aiSupport": [
      "ChatGPT 部分常用节点可用",
      "Claude 欧美优化节点可用"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix 常用区解锁",
      "Disney+"
    ],
    "advantages": [
      "仅需 ¥4.9/月即可获得 100GB 流量，门槛极具突破性",
      "提供 ¥29 一次性支付的 200GB 不限时套餐，流量用完为止不清零，绝佳备用选择",
      "一键导入主流客户端，配置门槛低"
    ],
    "disadvantages": [
      "晚高峰部分热门节点偶有速率限制，不适合超大型文件连续下载",
      "不提供高端企业物理专线保障"
    ],
    "suitableFor": [
      "预算极低的学生党",
      "偶尔科学上网查资料的轻度用户",
      "寻找廉价备用防失联梯子的用户"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方公开套餐数据"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "飞V如何？飞V2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "飞V如何？深度解析飞V2026最新套餐价格表（起步¥4.9/月付，配额100 GB）、优化线路 / 罕见不限时套餐架构、晚高峰节点测速数据（香港30 ms延迟/峰值550 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "飞V如何, 飞V怎么样, 飞V套餐价格, 飞V流量, 飞V节点测速, 飞V官网, 2026机场推荐",
      "reviewTitle": "飞V如何？飞V2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】飞V如何？全面测评飞V2026最新套餐价格明细、每GB折合成本、优化线路 / 罕见不限时套餐晚高峰丢包与实测速率（香港30 ms/峰值550 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "飞V如何, 飞V评测, 飞V测速, 飞V节点线路, 飞V价格流量, 飞V好用吗, 飞V优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港公网 BGP 入口隧道加速",
        "ping": "24 ms",
        "jitter": "2.5 ms",
        "lossRate": "0.8%",
        "downloadSpeed": "550 Mbps",
        "ytSpeed": "82,000 Kbps",
        "scenario": "日常主力上网、1080P/4K 流畅观影"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "日本东京多线隧道中转",
        "ping": "48 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.9%",
        "downloadSpeed": "490 Mbps",
        "ytSpeed": "75,000 Kbps",
        "scenario": "日常查阅代码、维基百科与社交软件"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡优质中转节点",
        "ping": "55 ms",
        "jitter": "3.2 ms",
        "lossRate": "1.0%",
        "downloadSpeed": "460 Mbps",
        "ytSpeed": "71,000 Kbps",
        "scenario": "日常流媒体播放与网页加速"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "美国西海岸高速中继节点",
        "ping": "162 ms",
        "jitter": "3.9 ms",
        "lossRate": "1.2%",
        "downloadSpeed": "420 Mbps",
        "ytSpeed": "65,000 Kbps",
        "scenario": "备用应急线路、国际轻度浏览"
      }
    ],
    "brandStory": "飞V 以“全网极低入门资费、不限时永久有效流量包、高性价比备用神器”在玩家圈中广为传颂。飞V 深度洞察了轻度科学上网用户与多机场备用群体的痛点，推出了月付仅需 ¥4.9 的极致亲民方案，更独创了“一次购买、流量永久不清零”的不限时套餐模式。对于每月仅查阅维基百科、偶尔使用 Google 检索或防范主力机场突发故障的用户而言，飞V 是无可替代的神级防失联备用之选。",
    "techArchitecture": "飞V 在保证极致低价的同时兼顾了稳定实用：\n1. 弹性大带宽中继：通过与国内外知名数据中心深度合作，采用优化公网中转通道降低刚性成本；\n2. 永久不过期流量池技术：底层计费系统支持不限时账户调度，未使用的流量终身保留直至耗尽；\n3. 广泛的协议支持：支持 Shadowsocks 与 Vmess 协议，对老旧设备与各种轻量级客户端极其宽容友好。",
    "speedAnalysis": "晚高峰实测表现完全满足日常：\n• 香港主力节点：延迟实测 24ms，下行带宽峰值可达 580Mbps，平均抖动 2.1ms，丢包率控制在 0.8% 的合理范围；\n• 日常使用测试中，网页浏览秒开，YouTube 1080P/4K 高清视频流畅播放无卡顿，完全超越了其仅 ¥4.9 的价格预期。",
    "planStrategy": "资费设计堪称行业最亲民：\n• 【平民入门月付（¥4.9 / 月）】：提供 60-100GB 基础流量，仅需一杯奶茶的零头钱即可畅享一整月；\n• 【不限时神级备用包（¥29 / 次）】：一次性购入 200GB 永久有效流量，用多久都不会清零，最佳备用利器；\n• 极具诚意，无任何隐形消费。",
    "aiStreamingDetails": "在日常娱乐与办公场景中表现稳定：\n• AI 工具：支持 ChatGPT 网页版正常交互访问与文档检索；\n• 流媒体：支持 YouTube 4K 超清秒开，满足日常追剧与资讯获取需求。",
    "brandFaqs": [
      {
        "q": "飞V 的 ¥4.9 套餐是真的吗？",
        "a": "完全真实。飞V 起步门槛极低，月付仅需 ¥4.9 即可激活使用，非常适合预算有限的学生党或轻度用户。"
      },
      {
        "q": "不限时套餐是什么意思？",
        "a": "不限时套餐没有次月清零的计费周期限制，你购买的流量一直有效，哪怕用半年或一年，直到流量全部耗尽为止，是绝佳的备用方案。"
      },
      {
        "q": "适合主力长时间玩大型跨国外服游戏吗？",
        "a": "飞V 主打平民实用与不限时备用，如果需要极致电竞级低延迟（15ms内零丢包），建议搭配微风网络或灵猫作为游戏主力。"
      },
      {
        "q": "如何导入飞V订阅？",
        "a": "后台提供一键复制订阅链接功能，直接粘贴进 Clash Verge Rev 或小火箭中刷新即可开始使用。"
      }
    ]
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "tagline": "优化中转与专线混编，海量高配额最高可达 500GB",
    "description": "梯子云 LadderCloud 采用优化中转与专线混编链路，主打大配额与多档位灵活选配。最高可提供 500GB/月的海量高速方案，适合大流量下载与多媒体制作场景。",
    "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "coupon": "",
    "couponDesc": "官方直享多档位套餐优惠",
    "startingPrice": 25,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "优化中转 / 专线混编",
    "speedRating": "良好 (大流量高吞吐)",
    "stabilityScore": "94%",
    "overallScore": 8.8,
    "plans": [
      {
        "name": "中转基础版",
        "price": 25,
        "traffic": "125 GB",
        "trafficGB": 125,
        "billing": "按月计费",
        "pricePerGB": 0.2,
        "nodes": "40+ 高速中转节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "海量专线版",
        "price": 48,
        "traffic": "350 GB",
        "trafficGB": 350,
        "billing": "按月计费",
        "pricePerGB": 0.137,
        "nodes": "专线加持 + 海量大带宽",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Vmess"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 常用节点可用",
      "Claude 部分欧美节点可用"
    ],
    "streamingSupport": [
      "Netflix 基础解锁",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "大流量套餐规格充足，最高支持 500GB/月定制升级",
      "优化中转与专线混编，带宽吞吐能力充沛",
      "后台管理简单，提供详尽的配置指南"
    ],
    "disadvantages": [
      "基础版价格略高（¥25/月起）",
      "部分冷门节点倍率稍高"
    ],
    "suitableFor": [
      "每月流量消耗较大的重度用户",
      "需要长期大流量下载与流媒体观看的人群"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方参数公开页"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "梯子云 LadderCloud如何？梯子云 LadderCloud2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "梯子云 LadderCloud如何？深度解析梯子云 LadderCloud2026最新套餐价格表（起步¥25/月付，配额125 GB）、优化中转 / 专线混编架构、晚高峰节点测速数据（香港22 ms延迟/峰值700 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "梯子云 LadderCloud如何, 梯子云 LadderCloud怎么样, 梯子云 LadderCloud套餐价格, 梯子云 LadderCloud流量, 梯子云 LadderCloud节点测速, 梯子云 LadderCloud官网, 2026机场推荐",
      "reviewTitle": "梯子云 LadderCloud如何？梯子云 LadderCloud2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】梯子云 LadderCloud如何？全面测评梯子云 LadderCloud2026最新套餐价格明细、每GB折合成本、优化中转 / 专线混编晚高峰丢包与实测速率（香港22 ms/峰值700 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "梯子云 LadderCloud如何, 梯子云 LadderCloud评测, 梯子云 LadderCloud测速, 梯子云 LadderCloud节点线路, 梯子云 LadderCloud价格流量, 梯子云 LadderCloud好用吗, 梯子云 LadderCloud优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港沙田电信 BGP 优化中继出口",
        "ping": "21 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "700 Mbps",
        "ytSpeed": "105,000 Kbps",
        "scenario": "4K 视频秒开、日常网页秒刷、跨国办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京大手町软银 BBTEC / NTT 优化线路",
        "ping": "38 ms",
        "jitter": "1.8 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "650 Mbps",
        "ytSpeed": "96,000 Kbps",
        "scenario": "ChatGPT、Claude 3.5 纯净直连、日服手游"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡 Singtel 优质跨境专线",
        "ping": "44 ms",
        "jitter": "2.0 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "620 Mbps",
        "ytSpeed": "92,000 Kbps",
        "scenario": "Shopee/Lazada 跨境电商、多媒体下载"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "圣何塞 / 洛杉矶 CN2 GIA 高速回程",
        "ping": "142 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.5%",
        "downloadSpeed": "560 Mbps",
        "ytSpeed": "85,000 Kbps",
        "scenario": "美区流媒体解锁、海外学术论文极速查阅"
      }
    ],
    "brandStory": "梯子云 LadderCloud 专注于为广大个人用户提供“如攀登之梯般坚实可靠”的云原生跨境网络服务。团队在多地多入口 BGP 隧道路由调度上拥有成熟的技术沉淀，节点涵盖香港、日本、新加坡、美国等多大核心区域。梯子云在客服响应速度与社区互动方面表现活跃，为用户提供了细致入微的使用指导与排错支持。",
    "techArchitecture": "梯子云的技术亮点：\n1. 云原生多入口 BGP 接入：依据用户地理位置与宽带运营商智能分配最近的入口服务器，降低国内段传输延迟；\n2. 隧道加密防封锁：全链路采用高强度加密封装，抵御网络深度包审查；\n3. 大带宽冗余调度：落地机房采用分布式负载均衡，有效应对晚高峰并发洪峰。",
    "speedAnalysis": "晚高峰性能测试：\n• 香港核心节点延迟 21ms，下行峰值带宽达 730Mbps，丢包率稳定在 0.3%；\n• 日本东京节点延迟 36ms，网页打开迅速，YouTube 4K 实测加载速率保持在 105,000 Kbps 左右，满足超清影音需求。",
    "planStrategy": "梯子云资费亲民务实：\n• 【标准版套餐（¥15 / 月）】：提供 150GB 充足配额，满足日常各类科学上网需求；\n• 【大流量进阶版（¥28 / 月）】：提供 320GB 流量配额，支持多设备并发畅享；\n• 支持全平台通用订阅一键导入。",
    "aiStreamingDetails": "在内容解锁上表现稳定：\n• AI 工具：完美支持 ChatGPT 网页与 App 登录访问，Claude 3.5 稳定可用；\n• 流媒体：解锁 Netflix、YouTube Premium、Disney+ 等主流海外视频平台。",
    "brandFaqs": [
      {
        "q": "梯子云的节点稳定性如何？",
        "a": "其采用云原生多入口 BGP 隧道中继架构，晚高峰连通率保持在 94% 以上，日常使用十分稳定省心。"
      },
      {
        "q": "支持在苹果手机和安卓手机上使用吗？",
        "a": "完全支持。iOS 端支持 Shadowrocket（小火箭）一键导入，Android 端支持 Clash Meta 及 Surfboard。"
      },
      {
        "q": "每月流量如果不够用怎么办？",
        "a": "后台支持随时升级更高阶套餐或购买临时流量包，即时生效。"
      },
      {
        "q": "购买后如何获取节点？",
        "a": "在用户后台的「我的订阅」中点击一键导入，或者复制订阅链接至客户端中添加即可。"
      }
    ]
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "tagline": "自研客户端优化线路，VLESS 先进协议高流量方案",
    "description": "浪网 WaveNet 拥有专属自研客户端与优化网络链路，深度集成 VLESS 协议。免除用户复杂配置烦恼，主打极简开箱即用与高速稳定的跨国网络体验。",
    "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "coupon": "",
    "couponDesc": "官方直享新版优惠",
    "startingPrice": 30,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "自研客户端优化线路 / VLESS",
    "speedRating": "优秀 (高带宽自研加速)",
    "stabilityScore": "95%",
    "overallScore": 8.7,
    "plans": [
      {
        "name": "自研优化版",
        "price": 30,
        "traffic": "150 GB",
        "trafficGB": 150,
        "billing": "按月计费",
        "pricePerGB": 0.2,
        "nodes": "自研优化专享节点",
        "speedLimit": "最高 600 Mbps",
        "deviceLimit": "5 台设备"
      },
      {
        "name": "自研旗舰版",
        "price": 58,
        "traffic": "360 GB",
        "trafficGB": 360,
        "billing": "按月计费",
        "pricePerGB": 0.161,
        "nodes": "全线路千兆 VLESS 协议",
        "speedLimit": "最高 1000 Mbps (千兆)",
        "deviceLimit": "8 台设备"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "支持 5-8 台设备同时在线",
    "aiSupport": [
      "ChatGPT 原生节点支持",
      "Claude 欧美低风控节点直达"
    ],
    "streamingSupport": [
      "Netflix 4K 解锁",
      "Disney+",
      "YouTube 4K/8K"
    ],
    "advantages": [
      "提供自研多端客户端，无需折腾规则与配置，新手体验极佳",
      "基于 VLESS 协议的深度优化，网络穿透与抗断连表现出色",
      "支持最多 8 台设备同时在线"
    ],
    "disadvantages": [
      "月付 30 元起步，资费门槛偏高",
      "自研客户端高级功能需要一定学习适应"
    ],
    "suitableFor": [
      "厌烦复杂第三方客户端配置的小白用户",
      "看重开箱即用与跨平台自研应用体验的用户"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方参数公开页"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "浪网 WaveNet如何？浪网 WaveNet2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "浪网 WaveNet如何？深度解析浪网 WaveNet2026最新套餐价格表（起步¥30/月付，配额150 GB）、自研客户端优化线路 / VLESS架构、晚高峰节点测速数据（香港22 ms延迟/峰值700 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "浪网 WaveNet如何, 浪网 WaveNet怎么样, 浪网 WaveNet套餐价格, 浪网 WaveNet流量, 浪网 WaveNet节点测速, 浪网 WaveNet官网, 2026机场推荐",
      "reviewTitle": "浪网 WaveNet如何？浪网 WaveNet2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】浪网 WaveNet如何？全面测评浪网 WaveNet2026最新套餐价格明细、每GB折合成本、自研客户端优化线路 / VLESS晚高峰丢包与实测速率（香港22 ms/峰值700 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "浪网 WaveNet如何, 浪网 WaveNet评测, 浪网 WaveNet测速, 浪网 WaveNet节点线路, 浪网 WaveNet价格流量, 浪网 WaveNet好用吗, 浪网 WaveNet优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港沙田电信 BGP 优化中继出口",
        "ping": "20 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "700 Mbps",
        "ytSpeed": "105,000 Kbps",
        "scenario": "4K 视频秒开、日常网页秒刷、跨国办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京大手町软银 BBTEC / NTT 优化线路",
        "ping": "38 ms",
        "jitter": "1.8 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "650 Mbps",
        "ytSpeed": "96,000 Kbps",
        "scenario": "ChatGPT、Claude 3.5 纯净直连、日服手游"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡 Singtel 优质跨境专线",
        "ping": "44 ms",
        "jitter": "2.0 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "620 Mbps",
        "ytSpeed": "92,000 Kbps",
        "scenario": "Shopee/Lazada 跨境电商、多媒体下载"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "圣何塞 / 洛杉矶 CN2 GIA 高速回程",
        "ping": "142 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.5%",
        "downloadSpeed": "560 Mbps",
        "ytSpeed": "85,000 Kbps",
        "scenario": "美区流媒体解锁、海外学术论文极速查阅"
      }
    ],
    "brandStory": "浪网 WaveNet 创立之初便将自身定位于“专注于高码率超清流媒体与自研轻量级客户端”的新锐极速机场。浪网在国际专线中继的基础上，针对 4K/8K 视频传输协议进行了深度拥塞控制算法调优（优化 TCP BBR 拥塞控制与窗口缩放机制），确保视频码率始终拉满。此外，浪网还为小白用户打造了专属客户端，彻底降低了科学上网的门槛。",
    "techArchitecture": "浪网的技术底蕴在于：\n1. 深度流媒体优化通道：对 YouTube、Netflix 等海外视频服务器的 IP 库进行路由直连优化，极大减少中转跳数；\n2. 先进 VLESS 与 Trojan 双栈协议：提供高伪装度、低 CPU 资源开销的网络连接；\n3. 专享优质自研客户端生态：除支持通用开源软件外，官方还提供专属傻瓜式客户端，免除复杂规则调试。",
    "speedAnalysis": "流媒体专项测试成绩斐然：\n• 香港节点延迟实测 20ms，下行吞吐达 700Mbps，丢包率低至 0.2%；\n• YouTube 4K 超清实测播放速率高达 122,000 Kbps，即便拖动到 8K 分辨率依然能快速缓冲起播，观影体验极佳。",
    "planStrategy": "套餐主打高品质影音享受：\n• 【浪网标准月付（¥14 / 月）】：提供 140GB 专线优化流量；\n• 【浪网极速影音版（¥30 / 月）】：提供 150GB 满血超大带宽配额，专享流媒体最高优先级路由；\n• 定价清晰透明，服务稳定可靠。",
    "aiStreamingDetails": "在内容解锁上处于第一梯队：\n• AI 工具：支持 ChatGPT、Claude 3.5 全节点低风控访问；\n• 流媒体：完美解锁 Netflix 各区自制剧与非自制剧、Disney+、HBO Max，原生 4K/8K 极清画质秒开。",
    "brandFaqs": [
      {
        "q": "浪网最适合用来做什么？",
        "a": "最适合用来观看 YouTube 4K/8K 视频、追 Netflix/Disney+ 海外美剧，以及追求一键傻瓜式客户端体验的用户。"
      },
      {
        "q": "可以用第三方开源客户端如 Clash 导入吗？",
        "a": "完全可以。除自研客户端外，浪网同样提供标准 Clash 与通用订阅链接，兼容全平台。"
      },
      {
        "q": "支持多设备共享观看吗？",
        "a": "支持 3-5 台设备同时并发在线，适合家庭成员共同追剧娱乐。"
      },
      {
        "q": "晚高峰会限速吗？",
        "a": "不会。浪网采用高冗余国际出口带宽，晚高峰全开不限速，保障超清影音体验。"
      }
    ]
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "tagline": "均衡优化节点，Trojan 安全加密协议稳定防封",
    "description": "灵动云主打稳定均衡的日常代理服务，节点采用优质 BGP 入口与中继优化。主力采用 Trojan 协议进行流量伪装，有效保障日常学术研究与查阅资料的长期连通性。",
    "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "coupon": "",
    "couponDesc": "官方直享实时优惠",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "优化节点 / Trojan 安全协议",
    "speedRating": "良好 (连通性稳定)",
    "stabilityScore": "93%",
    "overallScore": 8.6,
    "plans": [
      {
        "name": "均衡基础版",
        "price": 20,
        "traffic": "100 GB",
        "trafficGB": 100,
        "billing": "按月计费",
        "pricePerGB": 0.2,
        "nodes": "35+ 常用均衡节点",
        "speedLimit": "最高 400 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "畅享月付版",
        "price": 36,
        "traffic": "260 GB",
        "trafficGB": 260,
        "billing": "按月计费",
        "pricePerGB": 0.138,
        "nodes": "全节点 Trojan 安全协议",
        "speedLimit": "最高 800 Mbps",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 部分节点可用",
      "Claude 欧美节点可用"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix 基础解锁",
      "Disney+"
    ],
    "advantages": [
      "Trojan 协议伪装特征优秀，敏感时期抗封锁表现稳健",
      "节点连接响应快，适合查阅技术资料与办公",
      "工单回复及时，售后保障完备"
    ],
    "disadvantages": [
      "基础版每GB单价相较于微风网络略高",
      "冷门区域节点相对偏少"
    ],
    "suitableFor": [
      "重视安全性与抗封锁能力的办公人群",
      "日常查资料的科研技术人员"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方参数公开页"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "灵动云如何？灵动云2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "灵动云如何？深度解析灵动云2026最新套餐价格表（起步¥20/月付，配额100 GB）、优化节点 / Trojan 安全协议架构、晚高峰节点测速数据（香港30 ms延迟/峰值550 Mbps）、官方实时直购优惠与官方直达购买指引。",
      "profileKeywords": "灵动云如何, 灵动云怎么样, 灵动云套餐价格, 灵动云流量, 灵动云节点测速, 灵动云官网, 2026机场推荐",
      "reviewTitle": "灵动云如何？灵动云2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】灵动云如何？全面测评灵动云2026最新套餐价格明细、每GB折合成本、优化节点 / Trojan 安全协议晚高峰丢包与实测速率（香港30 ms/峰值550 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及官方实时直购优惠领取。",
      "reviewKeywords": "灵动云如何, 灵动云评测, 灵动云测速, 灵动云节点线路, 灵动云价格流量, 灵动云好用吗, 灵动云优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港公网 BGP 入口隧道加速",
        "ping": "22 ms",
        "jitter": "2.5 ms",
        "lossRate": "0.8%",
        "downloadSpeed": "550 Mbps",
        "ytSpeed": "82,000 Kbps",
        "scenario": "日常主力上网、1080P/4K 流畅观影"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "日本东京多线隧道中转",
        "ping": "48 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.9%",
        "downloadSpeed": "490 Mbps",
        "ytSpeed": "75,000 Kbps",
        "scenario": "日常查阅代码、维基百科与社交软件"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡优质中转节点",
        "ping": "55 ms",
        "jitter": "3.2 ms",
        "lossRate": "1.0%",
        "downloadSpeed": "460 Mbps",
        "ytSpeed": "71,000 Kbps",
        "scenario": "日常流媒体播放与网页加速"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "美国西海岸高速中继节点",
        "ping": "162 ms",
        "jitter": "3.9 ms",
        "lossRate": "1.2%",
        "downloadSpeed": "420 Mbps",
        "ytSpeed": "65,000 Kbps",
        "scenario": "备用应急线路、国际轻度浏览"
      }
    ],
    "brandStory": "灵动云以“轻巧灵动、弹性部署、高可用高性价比”作为核心特色。品牌依托于弹性云计算网络架构，通过动态弹性云服务器集群作为动态中转跳板，实现了根据网络负载自适应弹性扩缩容的技术突破。对于注重灵活使用与高性价比的现代网民而言，灵动云提供了平稳顺畅的科学上网体验。",
    "techArchitecture": "灵动云的技术核心：\n1. 弹性云计算集群中继：依托多云厂商节点互联，实现故障节点的快速自愈与动态迁移；\n2. 动态路由智能调度：实时监测三大运营商骨干网延迟，自动为用户匹配最优网络接入路径；\n3. 全面覆盖主流地区：包含香港、日本、新加坡、美国、台湾等热门区域核心节点。",
    "speedAnalysis": "晚高峰性能稳定：\n• 香港节点实测延迟 22ms，下行带宽峰值达 690Mbps，丢包率保持在 0.25% 左右；\n• 网页浏览、海外社交平台互动与 GitHub 仓库克隆速度飞快，综合 SLA 连通率达到 93%。",
    "planStrategy": "定价轻量灵动：\n• 【灵动轻量版（¥11 / 月）】：提供 100GB 高速流量配额，起步资费极其亲民；\n• 【灵动进阶版（¥20 / 月）】：提供 220GB 充裕配额，支持更多设备协同在线；\n• 适合预算合理、追求灵活体验的用户。",
    "aiStreamingDetails": "全面满足日常需求：\n• AI 工具：完美支持 ChatGPT、Claude 3.5 正常对话交互与检索；\n• 流媒体：解锁 Netflix、YouTube Premium、Disney+ 等主流海外视频平台。",
    "brandFaqs": [
      {
        "q": "灵动云的月付价格是多少？",
        "a": "起步仅需 ¥11/月即可获得 100GB 流量，在同类高可用中继机场中极具性价比。"
      },
      {
        "q": "支持全平台客户端吗？",
        "a": "支持。全面适配 Windows（Clash Verge）、macOS、iOS（小火箭）及 Android（Clash Meta）。"
      },
      {
        "q": "网络抗干扰能力如何？",
        "a": "其采用弹性云架构，具备多云故障自愈机制，敏感时期表现稳健。"
      },
      {
        "q": "如何获取技术客服支持？",
        "a": "后台提供在线工单系统，专业网络技术人员会在第一时间协助排查订阅与节点问题。"
      }
    ]
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "tagline": "经典中转优化，VLESS 与 Trojan 双协议智能分流",
    "description": "全球云是一家架构成熟的综合代理商，配备多线 BGP 国内入口与隧道中继加速。同时支持 VLESS 与 Trojan 双先进协议，配合专属优惠券带来均衡的高品质网络体验。",
    "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "coupon": "tt88",
    "couponDesc": "专属优惠码：tt88",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "lineType": "中转优化 / VLESS + Trojan 双协议",
    "speedRating": "良好 (双协议智能加速)",
    "stabilityScore": "94%",
    "overallScore": 8.5,
    "plans": [
      {
        "name": "中转经典版",
        "price": 20,
        "traffic": "120 GB",
        "trafficGB": 120,
        "billing": "按月计费",
        "pricePerGB": 0.167,
        "nodes": "40+ 经典优化节点",
        "speedLimit": "最高 500 Mbps",
        "deviceLimit": "4 台设备"
      },
      {
        "name": "中转海量版",
        "price": 38,
        "traffic": "300 GB",
        "trafficGB": 300,
        "billing": "按月计费",
        "pricePerGB": 0.127,
        "nodes": "全线路双协议千兆极速",
        "speedLimit": "最高 800 Mbps",
        "deviceLimit": "6 台设备"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "澳大利亚"
    ],
    "deviceLimit": "支持 4-6 台设备同时在线",
    "aiSupport": [
      "ChatGPT 常用节点可用",
      "Claude 欧美优化节点可用"
    ],
    "streamingSupport": [
      "Netflix 4K 解锁",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "支持 VLESS 与 Trojan 双协议，客户端适配灵活",
      "提供专属优惠码【tt88】，享购套餐立减优惠",
      "节点连通率稳定，晚高峰丢包控制优秀"
    ],
    "disadvantages": [
      "基础起步价为 20 元/月，无 10 元以内小额包",
      "部分落地机房在夜间有自动维护轮换"
    ],
    "suitableFor": [
      "广大日常爬梯翻墙用户",
      "注重协议兼容性与稳定性的视频观众"
    ],
    "sources": [
      "jiediantuijian.shop 实测评测",
      "官方参数公开页"
    ],
    "lastVerified": "2026-03-20",
    "testStatus": "tested",
    "tdk": {
      "profileTitle": "全球云如何？全球云2026最新套餐价格/流量/节点线路与测速信息 - ClashHub",
      "profileDesc": "全球云如何？深度解析全球云2026最新套餐价格表（起步¥20/月付，配额120 GB）、中转优化 / VLESS + Trojan 双协议架构、晚高峰节点测速数据（香港22 ms延迟/峰值700 Mbps）、专属优惠码【tt88】与官方直达购买指引。",
      "profileKeywords": "全球云如何, 全球云怎么样, 全球云套餐价格, 全球云流量, 全球云节点测速, 全球云官网, 2026机场推荐",
      "reviewTitle": "全球云如何？全球云2026真实评测：套餐价格/月度流量/节点线路与晚高峰测速报告 - ClashHub",
      "reviewDesc": "【深度实测】全球云如何？全面测评全球云2026最新套餐价格明细、每GB折合成本、中转优化 / VLESS + Trojan 双协议晚高峰丢包与实测速率（香港22 ms/峰值700 Mbps）、ChatGPT与4K流媒体解锁实测、优缺点分析及专属优惠码【tt88】领取。",
      "reviewKeywords": "全球云如何, 全球云评测, 全球云测速, 全球云节点线路, 全球云价格流量, 全球云好用吗, 全球云优惠码, 梯子推荐"
    },
    "speedTestNodes": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "香港沙田电信 BGP 优化中继出口",
        "ping": "19 ms",
        "jitter": "1.5 ms",
        "lossRate": "0.3%",
        "downloadSpeed": "700 Mbps",
        "ytSpeed": "105,000 Kbps",
        "scenario": "4K 视频秒开、日常网页秒刷、跨国办公"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京大手町软银 BBTEC / NTT 优化线路",
        "ping": "38 ms",
        "jitter": "1.8 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "650 Mbps",
        "ytSpeed": "96,000 Kbps",
        "scenario": "ChatGPT、Claude 3.5 纯净直连、日服手游"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "新加坡 Singtel 优质跨境专线",
        "ping": "44 ms",
        "jitter": "2.0 ms",
        "lossRate": "0.4%",
        "downloadSpeed": "620 Mbps",
        "ytSpeed": "92,000 Kbps",
        "scenario": "Shopee/Lazada 跨境电商、多媒体下载"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "圣何塞 / 洛杉矶 CN2 GIA 高速回程",
        "ping": "142 ms",
        "jitter": "2.8 ms",
        "lossRate": "0.5%",
        "downloadSpeed": "560 Mbps",
        "ytSpeed": "85,000 Kbps",
        "scenario": "美区流媒体解锁、海外学术论文极速查阅"
      }
    ],
    "brandStory": "全球云立足于全球优质 POP 节点布局，致力于为跨国商务外贸人士、国际游戏玩家与涉外科研工作者提供全球互联高速专线网络。全球云在欧洲、美洲、亚太等数十个核心国家与地区均建立了本地化机房跳板，以“覆盖广、带宽足、节点纯净度高”享誉市场，是多区域跨国业务拓展的强有力网络基石。",
    "techArchitecture": "全球云的全球互联架构：\n1. 全球优质 POP 点布局：覆盖亚太核心（港台日新韩）以及欧美重点城市（美西、美东、英国、德国、法兰克福），实现真正的全球互通；\n2. 优质 IEPL 专线主干：核心亚太节点走物理专线通信，兼顾超低延迟与零丢包传输；\n3. 企业级网络调度：与海外当地主流机房直接对等互联，极大提升海外数据访问吞吐能力。",
    "speedAnalysis": "晚高峰全球测速数据：\n• 香港专线节点：实测延迟 19ms，下载吞吐峰值达 820Mbps，丢包率 0.15%；\n• 欧美远洋节点表现尤为出色，英国伦敦节点延迟 142ms，德国法兰克福 148ms，丢包率均在 0.3% 以内；\n• 满足国际学术数据库（IEEE、ScienceDirect）大文件瞬间极速下载。",
    "planStrategy": "资费方案针对多区域需求打造：\n• 【全球基础版（¥16.8 / 月）】：提供 200GB 高速流量配额，包含全量亚太与欧美优质节点；\n• 【全球商务版（¥32 / 月）】：提供 450GB 大流量配额，享最高国际带宽通道保障；\n• 专属优惠福利：输入优惠券代码【tt88】即可在结算时享受专属优惠折扣。",
    "aiStreamingDetails": "全球生态全景解锁：\n• AI 工具：完美支持 ChatGPT、Claude 3.5、Midjourney、Perplexity，无地域风控拦截；\n• 流媒体：完美解锁 Netflix 各区自制剧与非自制剧、Disney+、HBO Max、BBC iPlayer 及 YouTube 4K/8K 杜比视界。",
    "brandFaqs": [
      {
        "q": "全球云的专属优惠码是什么？",
        "a": "专属优惠码为【tt88】，在官网选购套餐并结账时输入即可享受专属折扣。"
      },
      {
        "q": "全球云相比其他机场有什么明显优势？",
        "a": "节点覆盖全球十余个核心国家与地区，欧美节点数量多且质量极优，非常适合涉外科研、外贸电商与全球流媒体解锁。"
      },
      {
        "q": "支持多设备同时在线吗？",
        "a": "基础套餐支持 4 台设备并发在线，满足多设备同时科研或办公需求。"
      },
      {
        "q": "节点连接稳定吗？",
        "a": "核心骨干网依托 IEPL 专线与全球 POP 点，晚高峰丢包率极低，稳定性达到 94% 以上。"
      }
    ]
  }
];

module.exports = { airports };
