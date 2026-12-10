export interface ClientItem {
  slug: string;
  name: string;
  alias?: string;
  platforms: ('Windows' | 'Mac' | 'Android' | 'iOS' | 'Linux')[];
  license: string;
  difficulty: '新手友好' | '进阶规则' | '极客/开发者';
  core: string;
  protocols: string[];
  summary: string;
  url: string;
}

export const CLIENTS_DATA: ClientItem[] = [
  {
    slug: 'clash-verge',
    name: 'Clash Verge',
    alias: 'Clash Verge Rev',
    platforms: ['Windows', 'Mac', 'Linux'],
    license: '开源免费',
    difficulty: '新手友好',
    core: 'Mihomo (Clash Meta)',
    protocols: ['SS', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    summary: '当前桌面端最主流的 Clash 图形客户端，内置 Mihomo 内核，支持 TUN 模式、规则覆写与跨平台同步。',
    url: '/clients/clash-verge/',
  },
  {
    slug: 'clash-meta',
    name: 'Clash Meta',
    alias: 'Mihomo 内核',
    platforms: ['Windows', 'Mac', 'Android', 'Linux'],
    license: '开源免费',
    difficulty: '进阶规则',
    core: 'Mihomo',
    protocols: ['SS', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'WireGuard'],
    summary: '驱动现代 Clash 客户端的核心引擎，补齐了原版 Clash 缺失的新协议、Sniffer 域名嗅探与细粒度分流能力。',
    url: '/clients/clash-meta/',
  },
  {
    slug: 'clash-for-windows',
    name: 'Clash for Windows',
    alias: 'CFW（经典停更版）',
    platforms: ['Windows', 'Mac', 'Linux'],
    license: '已停止官方维护',
    difficulty: '新手友好',
    core: 'Clash Premium',
    protocols: ['SS', 'SSR', 'VMess', 'Trojan'],
    summary: '曾经最普及的桌面端 Clash 客户端；因已停更，建议老用户平滑迁移至 Clash Verge 或 sing-box 生态。',
    url: '/clients/clash-for-windows/',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platforms: ['Windows', 'Linux', 'Mac'],
    license: '开源免费',
    difficulty: '新手友好',
    core: 'Xray-core / sing-box',
    protocols: ['SS', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    summary: 'Windows 平台上轻量且高兼容的多核心代理客户端，单节点调试、测速与路由自定义都非常直观。',
    url: '/clients/v2rayn/',
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    platforms: ['Android'],
    license: '开源免费',
    difficulty: '新手友好',
    core: 'Xray-core',
    protocols: ['SS', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    summary: '安卓端装机量极高的轻量代理工具，支持分应用代理、订阅自动更新与本地局域网共享。',
    url: '/clients/v2rayng/',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    alias: '小火箭',
    platforms: ['iOS', 'Mac'],
    license: 'App Store 付费买断',
    difficulty: '新手友好',
    core: '自研多协议内核',
    protocols: ['SS', 'SSR', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    summary: 'iOS 平台普及度最高的代理客户端，扫码导入便捷，几乎兼容市面所有常见梯子订阅格式。',
    url: '/clients/shadowrocket/',
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X',
    alias: '圈X',
    platforms: ['iOS', 'Mac'],
    license: 'App Store 付费买断',
    difficulty: '进阶规则',
    core: '自研规则引擎',
    protocols: ['SS', 'SSR', 'VMess', 'Trojan'],
    summary: '面向进阶用户的 iOS 规则与脚本工具，擅长重写、MitM 调试与高度定制的分流策略。',
    url: '/clients/quantumult-x/',
  },
  {
    slug: 'stash',
    name: 'Stash',
    platforms: ['iOS', 'Mac'],
    license: 'App Store 付费买断',
    difficulty: '进阶规则',
    core: '兼容 Clash 规则',
    protocols: ['SS', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    summary: '在 iOS 与 macOS 上直接兼容 Clash YAML 配置文件的现代化客户端，适合桌面与手机共享同一套规则的用户。',
    url: '/clients/stash/',
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    platforms: ['Windows', 'Mac', 'Android', 'iOS', 'Linux'],
    license: '开源免费',
    difficulty: '极客/开发者',
    core: 'sing-box 统一平台',
    protocols: ['SS', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: '新一代高性能全平台通用代理内核，资源占用低、JSON 配置严谨，深受 Linux 服务器与极客用户喜爱。',
    url: '/clients/sing-box/',
  },
];
