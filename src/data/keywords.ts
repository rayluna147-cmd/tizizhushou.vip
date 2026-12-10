export interface KeywordMapping {
  group: string;
  keyword: string;
  targetUrl: string;
  role: 'primary' | 'secondary' | 'alias';
}

export const KEYWORD_MATRIX: KeywordMapping[] = [
  // A. 核心推荐关键词
  { group: 'A. 核心推荐关键词', keyword: '梯子推荐', targetUrl: '/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '2026梯子推荐', targetUrl: '/tizi-tuijian-2026/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '好用梯子', targetUrl: '/tizi-ranking/', role: 'secondary' },
  { group: 'A. 核心推荐关键词', keyword: '稳定梯子', targetUrl: '/tizi-ranking/', role: 'secondary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子对比', targetUrl: '/tizi-compare/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子排行榜', targetUrl: '/tizi-ranking/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子测评', targetUrl: '/brands/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子怎么选', targetUrl: '/tizi-buying-guide/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子推荐哪个好', targetUrl: '/tizi-compare/', role: 'secondary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子购买指南', targetUrl: '/tizi-buying-guide/', role: 'secondary' },
  { group: 'A. 核心推荐关键词', keyword: '梯子价格对比', targetUrl: '/tizi-price-guide/', role: 'primary' },
  { group: 'A. 核心推荐关键词', keyword: '低价梯子推荐', targetUrl: '/tizi-price-guide/', role: 'secondary' },
  { group: 'A. 核心推荐关键词', keyword: '新手梯子推荐', targetUrl: '/tizi-buying-guide/', role: 'secondary' },
  { group: 'A. 核心推荐关键词', keyword: '长期使用梯子怎么选', targetUrl: '/tizi-buying-guide/', role: 'secondary' },

  // B. 线路类型关键词
  { group: 'B. 线路类型关键词', keyword: '中转梯子', targetUrl: '/routes/relay/', role: 'primary' },
  { group: 'B. 线路类型关键词', keyword: 'BGP梯子', targetUrl: '/routes/bgp/', role: 'primary' },
  { group: 'B. 线路类型关键词', keyword: '直连梯子', targetUrl: '/routes/direct/', role: 'primary' },
  { group: 'B. 线路类型关键词', keyword: '中转线路梯子', targetUrl: '/routes/relay/', role: 'secondary' },
  { group: 'B. 线路类型关键词', keyword: 'BGP线路梯子', targetUrl: '/routes/bgp/', role: 'secondary' },
  { group: 'B. 线路类型关键词', keyword: '直连线路梯子', targetUrl: '/routes/direct/', role: 'secondary' },
  { group: 'B. 线路类型关键词', keyword: '中转与直连区别', targetUrl: '/routes/relay/', role: 'secondary' },
  { group: 'B. 线路类型关键词', keyword: 'BGP与普通线路区别', targetUrl: '/routes/bgp/', role: 'secondary' },

  // C. IP 类型关键词
  { group: 'C. IP类型关键词', keyword: '原生IP梯子', targetUrl: '/ip/native/', role: 'primary' },
  { group: 'C. IP类型关键词', keyword: '家宽IP梯子', targetUrl: '/ip/home-broadband/', role: 'primary' },
  { group: 'C. IP类型关键词', keyword: '住宅IP梯子', targetUrl: '/ip/residential/', role: 'primary' },
  { group: 'C. IP类型关键词', keyword: '原生IP是什么意思', targetUrl: '/ip/native/', role: 'secondary' },
  { group: 'C. IP类型关键词', keyword: '家宽IP和住宅IP区别', targetUrl: '/ip/home-broadband/', role: 'secondary' },
  { group: 'C. IP类型关键词', keyword: '原生IP与机房IP区别', targetUrl: '/ip/native/', role: 'secondary' },

  // D. 协议关键词
  { group: 'D. 协议关键词', keyword: 'SS梯子', targetUrl: '/protocol/ss/', role: 'primary' },
  { group: 'D. 协议关键词', keyword: 'SSR梯子', targetUrl: '/protocol/ssr/', role: 'primary' },
  { group: 'D. 协议关键词', keyword: 'V2Ray梯子', targetUrl: '/protocol/v2ray/', role: 'primary' },
  { group: 'D. 协议关键词', keyword: 'Trojan梯子', targetUrl: '/protocol/trojan/', role: 'primary' },
  { group: 'D. 协议关键词', keyword: 'SS协议', targetUrl: '/protocol/ss/', role: 'secondary' },
  { group: 'D. 协议关键词', keyword: 'SSR协议', targetUrl: '/protocol/ssr/', role: 'secondary' },
  { group: 'D. 协议关键词', keyword: 'V2Ray协议', targetUrl: '/protocol/v2ray/', role: 'secondary' },
  { group: 'D. 协议关键词', keyword: 'Trojan协议', targetUrl: '/protocol/trojan/', role: 'secondary' },
  { group: 'D. 协议关键词', keyword: '不同协议的兼容性和区别', targetUrl: '/protocol/v2ray/', role: 'secondary' },

  // E. 通用客户端关键词
  { group: 'E. 通用客户端关键词', keyword: 'Clash梯子', targetUrl: '/clients/clash/', role: 'primary' },
  { group: 'E. 通用客户端关键词', keyword: 'V2RayN梯子', targetUrl: '/clients/v2rayn/', role: 'primary' },
  { group: 'E. 通用客户端关键词', keyword: 'Shadowrocket梯子', targetUrl: '/clients/shadowrocket/', role: 'primary' },
  { group: 'E. 通用客户端关键词', keyword: '小火箭梯子', targetUrl: '/clients/shadowrocket/', role: 'secondary' },
  { group: 'E. 通用客户端关键词', keyword: '梯子客户端', targetUrl: '/clients/', role: 'primary' },
  { group: 'E. 通用客户端关键词', keyword: '梯子订阅导入', targetUrl: '/tutorials/import-subscription/', role: 'primary' },
  { group: 'E. 通用客户端关键词', keyword: '梯子客户端选择', targetUrl: '/clients/clash/', role: 'secondary' },

  // F. Windows 关键词
  { group: 'F. Windows关键词', keyword: 'Windows梯子', targetUrl: '/devices/windows/', role: 'primary' },
  { group: 'F. Windows关键词', keyword: '梯子Windows客户端', targetUrl: '/devices/windows/', role: 'secondary' },
  { group: 'F. Windows关键词', keyword: 'Clash for Windows梯子', targetUrl: '/clients/clash-for-windows/', role: 'primary' },
  { group: 'F. Windows关键词', keyword: 'Clash Verge梯子', targetUrl: '/clients/clash-verge/', role: 'primary' },
  { group: 'F. Windows关键词', keyword: 'Clash Meta梯子', targetUrl: '/clients/clash-meta/', role: 'primary' },
  { group: 'F. Windows关键词', keyword: 'v2rayN梯子', targetUrl: '/clients/v2rayn/', role: 'secondary' },
  { group: 'F. Windows关键词', keyword: 'Windows梯子客户端推荐', targetUrl: '/devices/windows/', role: 'secondary' },
  { group: 'F. Windows关键词', keyword: 'Windows梯子配置教程', targetUrl: '/devices/windows/', role: 'secondary' },

  // G. Mac 关键词
  { group: 'G. Mac关键词', keyword: 'Mac梯子', targetUrl: '/devices/mac/', role: 'primary' },
  { group: 'G. Mac关键词', keyword: '梯子Mac客户端', targetUrl: '/devices/mac/', role: 'secondary' },
  { group: 'G. Mac关键词', keyword: 'Mac梯子客户端推荐', targetUrl: '/devices/mac/', role: 'secondary' },
  { group: 'G. Mac关键词', keyword: 'Mac梯子配置教程', targetUrl: '/devices/mac/', role: 'secondary' },

  // H. Android 关键词
  { group: 'H. Android关键词', keyword: 'Android梯子', targetUrl: '/devices/android/', role: 'primary' },
  { group: 'H. Android关键词', keyword: '安卓梯子', targetUrl: '/devices/android/', role: 'secondary' },
  { group: 'H. Android关键词', keyword: '梯子安卓客户端', targetUrl: '/devices/android/', role: 'secondary' },
  { group: 'H. Android关键词', keyword: 'v2rayNG梯子', targetUrl: '/clients/v2rayng/', role: 'primary' },
  { group: 'H. Android关键词', keyword: 'Android梯子配置教程', targetUrl: '/devices/android/', role: 'secondary' },
  { group: 'H. Android关键词', keyword: '安卓梯子客户端选择', targetUrl: '/devices/android/', role: 'secondary' },

  // I. iOS 关键词
  { group: 'I. iOS关键词', keyword: 'iOS梯子', targetUrl: '/devices/ios/', role: 'primary' },
  { group: 'I. iOS关键词', keyword: '梯子iPhone客户端', targetUrl: '/devices/ios/', role: 'secondary' },
  { group: 'I. iOS关键词', keyword: 'Quantumult X梯子', targetUrl: '/clients/quantumult-x/', role: 'primary' },
  { group: 'I. iOS关键词', keyword: 'Stash梯子', targetUrl: '/clients/stash/', role: 'primary' },
  { group: 'I. iOS关键词', keyword: 'iPhone梯子客户端', targetUrl: '/devices/ios/', role: 'secondary' },
  { group: 'I. iOS关键词', keyword: 'iOS梯子配置教程', targetUrl: '/devices/ios/', role: 'secondary' },

  // J. Linux 关键词
  { group: 'J. Linux关键词', keyword: 'Linux梯子', targetUrl: '/devices/linux/', role: 'primary' },
  { group: 'J. Linux关键词', keyword: 'liunx梯子', targetUrl: '/devices/linux/', role: 'alias' },
  { group: 'J. Linux关键词', keyword: 'sing-box梯子', targetUrl: '/clients/sing-box/', role: 'primary' },
  { group: 'J. Linux关键词', keyword: 'Linux梯子客户端', targetUrl: '/devices/linux/', role: 'secondary' },
  { group: 'J. Linux关键词', keyword: 'Linux梯子配置教程', targetUrl: '/devices/linux/', role: 'secondary' },

  // K. 衍生长尾词
  { group: 'K. 衍生长尾词', keyword: '梯子订阅怎么导入', targetUrl: '/tutorials/import-subscription/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子节点怎么选择', targetUrl: '/tutorials/client-setup/', role: 'primary' },
  { group: 'K. 衍生长尾词', keyword: '梯子流量怎么算', targetUrl: '/tizi-price-guide/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子套餐怎么选', targetUrl: '/tizi-buying-guide/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子客户端哪个好用', targetUrl: '/clients/clash/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子连接失败怎么办', targetUrl: '/tutorials/troubleshooting/', role: 'primary' },
  { group: 'K. 衍生长尾词', keyword: '梯子速度慢怎么办', targetUrl: '/tutorials/speed-troubleshooting/', role: 'primary' },
  { group: 'K. 衍生长尾词', keyword: '梯子无法更新订阅怎么办', targetUrl: '/tutorials/import-subscription/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '不同设备如何使用梯子', targetUrl: '/tutorials/device-compatibility/', role: 'primary' },
  { group: 'K. 衍生长尾词', keyword: '梯子协议怎么选择', targetUrl: '/protocol/v2ray/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子线路怎么区分', targetUrl: '/routes/relay/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子月付和年付哪个好', targetUrl: '/tizi-price-guide/', role: 'secondary' },
  { group: 'K. 衍生长尾词', keyword: '梯子套餐流量对比', targetUrl: '/tizi-price-guide/', role: 'secondary' },
];
