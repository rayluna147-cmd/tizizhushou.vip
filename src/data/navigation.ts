export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '梯子推荐',
    href: '/tizi-tuijian-2026/',
    children: [
      { label: '2026 梯子推荐总榜', href: '/tizi-tuijian-2026/', description: '六家品牌套餐与推荐顺序总览' },
      { label: '梯子排行榜', href: '/tizi-ranking/', description: '好用与稳定梯子的筛选逻辑' },
      { label: '梯子购买指南', href: '/tizi-buying-guide/', description: '新手入门与长期使用选购思路' },
      { label: '梯子价格对比', href: '/tizi-price-guide/', description: '低价月付、年付小包与不限时拆解' },
    ],
  },
  {
    label: '品牌对比',
    href: '/tizi-compare/',
    children: [
      { label: '品牌横向对比', href: '/tizi-compare/', description: '交互式多品牌套餐与优惠码对比' },
      { label: '全部品牌索引', href: '/brands/', description: '可扩展品牌数据库全部收录' },
      { label: '01 光年梯测评', href: '/brands/guangnianti/', description: '¥89/年 限时年付小包 · 优惠码 GNT80' },
      { label: '02 极连云测评', href: '/brands/jilianyun/', description: '¥96/年 + ¥399 不限时 · 优惠码 JLY888' },
      { label: '03 快狸测评', href: '/brands/kuaili/', description: '¥15/月起步五档月付 · 优惠码 kl888' },
      { label: '04 速界测评', href: '/brands/sujie/', description: '50GB 至 1TB 线性梯度 · 优惠码 sujie888' },
      { label: '05 边缘节点测评', href: '/brands/bianyuanjiedian/', description: '折前 ¥25/月 100GB · 优惠码 xk808' },
      { label: '06 可信云测评', href: '/brands/kexinyun/', description: '60GB 至 1.2TB 五档 · 优惠码 kxy80' },
    ],
  },
  {
    label: '客户端教程',
    href: '/clients/',
    children: [
      { label: '客户端总览与选择器', href: '/clients/', description: '按系统与需求挑选客户端' },
      { label: 'Clash 梯子专题', href: '/clients/clash/', description: 'Clash 生态与规则分流总解' },
      { label: 'Clash Verge', href: '/clients/clash-verge/', description: '桌面端主流开源分支配置' },
      { label: 'Clash Meta (Mihomo)', href: '/clients/clash-meta/', description: '内核特性与多协议兼容' },
      { label: 'Clash for Windows', href: '/clients/clash-for-windows/', description: '经典桌面客户端迁移与维护' },
      { label: 'Shadowrocket 小火箭', href: '/clients/shadowrocket/', description: 'iOS 端经典代理工具详解' },
      { label: 'Quantumult X', href: '/clients/quantumult-x/', description: 'iOS 高级分流与重写规则' },
      { label: 'Stash', href: '/clients/stash/', description: 'iOS 上兼容 Clash 配置的方案' },
      { label: 'v2rayN', href: '/clients/v2rayn/', description: 'Windows 轻量多核心客户端' },
      { label: 'v2rayNG', href: '/clients/v2rayng/', description: 'Android 端轻量代理工具' },
      { label: 'sing-box', href: '/clients/sing-box/', description: '新一代跨平台通用代理内核' },
    ],
  },
  {
    label: '线路与协议',
    href: '/routes/',
    children: [
      { label: '中转梯子详解', href: '/routes/relay/', description: '中转链路原理与直连差异' },
      { label: 'BGP 梯子详解', href: '/routes/bgp/', description: 'BGP 多线路由与普通线路区别' },
      { label: '直连梯子详解', href: '/routes/direct/', description: '直连架构特点与晚高峰变量' },
      { label: '原生 IP 梯子', href: '/ip/native/', description: '原生 IP 定义与机房 IP 区别' },
      { label: '家宽 IP 梯子', href: '/ip/home-broadband/', description: '家庭宽带出口与住宅 IP 辨析' },
      { label: '住宅 IP 梯子', href: '/ip/residential/', description: '住宅 IP 识别维度与适用场景' },
      { label: 'SS 协议专题', href: '/protocol/ss/', description: 'Shadowsocks 原理与演变' },
      { label: 'SSR 协议专题', href: '/protocol/ssr/', description: 'ShadowsocksR 历史与兼容现状' },
      { label: 'V2Ray 协议专题', href: '/protocol/v2ray/', description: 'VMess / VLESS 架构与选型' },
      { label: 'Trojan 协议专题', href: '/protocol/trojan/', description: 'TLS 伪装特征与客户端支持' },
    ],
  },
  {
    label: '设备指南',
    href: '/devices/',
    children: [
      { label: 'Windows 梯子指南', href: '/devices/windows/', description: 'Windows 客户端推荐与系统代理' },
      { label: 'Mac 梯子指南', href: '/devices/mac/', description: 'macOS Apple Silicon 与 Intel 配置' },
      { label: 'Android 安卓梯子', href: '/devices/android/', description: '安卓分应用代理与后台保活' },
      { label: 'iOS / iPhone 梯子', href: '/devices/ios/', description: 'App Store 外区与 iOS 代理配置' },
      { label: 'Linux 梯子指南', href: '/devices/linux/', description: 'Linux 桌面、CLI 与 sing-box 方案' },
    ],
  },
  {
    label: '网络知识',
    href: '/tutorials/',
    children: [
      { label: '订阅导入教程', href: '/tutorials/import-subscription/', description: '订阅链接导入与更新失败排查' },
      { label: '客户端配置与节点选择', href: '/tutorials/client-setup/', description: '节点挑选、延迟理解与规则模式' },
      { label: '连接失败排查', href: '/tutorials/troubleshooting/', description: '系统时间、DNS 与代理端口排错' },
      { label: '速度慢优化思路', href: '/tutorials/speed-troubleshooting/', description: '本地带宽、节点负载与协议排查' },
      { label: '多设备兼容指南', href: '/tutorials/device-compatibility/', description: '跨平台同步与局域网共享方案' },
    ],
  },
];
