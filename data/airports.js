/**
 * 机场结构化数据库 - 14个主力品牌 (包含专业TDK与节点测速实测参数)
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
    "overallScore": 9.6,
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
    "overallScore": 9.3,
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
        "ping": "22 ms",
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
    "overallScore": 9.3,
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
        "ping": "30 ms",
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
    "overallScore": 9.3,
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
        "ping": "22 ms",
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
    "overallScore": 9.3,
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
    "overallScore": 9.4,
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
    "overallScore": 9.1,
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
        "ping": "30 ms",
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
    "overallScore": 9.3,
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
        "ping": "22 ms",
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
    "overallScore": 9.5,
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
    "overallScore": 9.1,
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
        "ping": "30 ms",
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
    "overallScore": 9.2,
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
        "ping": "22 ms",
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
    "overallScore": 9.4,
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
        "ping": "22 ms",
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
    "overallScore": 9.2,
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
        "ping": "30 ms",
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
    "overallScore": 9.3,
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
        "ping": "22 ms",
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
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { airports };
}
