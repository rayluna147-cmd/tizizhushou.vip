---
title: "sing-box 梯子深度解析：统一代理内核、JSON 配置架构、Rule-Set 优化与 Linux 透明代理实战"
seoTitle: "sing-box梯子配置指南（2026）：通用代理内核原理、全平台客户端与Mihomo/Xray对比"
description: "全面剖析新一代通用代理平台 sing-box 的统一内核设计，详解全平台官方与第三方客户端矩阵、JSON 六大核心模块（log/dns/inbounds/outbounds/route/experimental）、二进制 Rule-Set 内存优化机制、Linux systemd 守护进程与透明代理思路，以及与 Mihomo、Xray-core 的深度选型对比。"
url: "/clients/sing-box/"
category: "client"
categoryLabel: "客户端专题"
primaryKeyword: "sing-box梯子"
secondaryKeywords:
  - "sing-box配置"
  - "通用代理内核"
  - "Linux梯子客户端"
  - "全平台代理"
targetWordCount: 10000
updatedAt: "2026-12-10"
publishedAt: "2026-12-10"
author: "梯子助手编辑部"
readingNote: "本文聚焦新一代开源代理内核 sing-box 的底层架构、JSON 配置逻辑、Rule-Set 分流优化及多平台部署方式。各梯子品牌是否直接提供 sing-box 订阅格式、具体支持的协议与节点分布以官网实时信息为准。"
faqs:
  - question: "sing-box 和 Clash（Mihomo）、Xray-core 相比，最大的核心优势是什么？"
    answer: "sing-box 的核心优势在于“全平台统一架构”与“极致内存控制”。它从零设计，原生覆盖客户端与服务端，同时整合了 VLESS/REALITY、Trojan、Shadowsocks、Hysteria2、TUIC、WireGuard 等现代协议，并通过按需加载的二进制 Rule-Set 彻底替代了庞大的传统 GeoIP/GeoSite 数据库，在 iOS 严苛的内存限制环境与低内存软路由上稳定性优势明显。"
  - question: "普通梯子用户不会手写 JSON 配置文件，还能用 sing-box 吗？"
    answer: "完全可以。普通用户不必手写几百行 JSON，一方面越来越多梯子服务商开始在后台提供原生 sing-box 订阅链接，另一方面你也可以选用 Hiddify、GUI.for.SingBox、NekoBox 或新版 v2rayN 等集成 sing-box 内核的图形客户端，它们能自动将通用订阅或常见节点格式转换为 sing-box 可执行的运行配置。"
  - question: "为什么升级 sing-box 版本后，以前能跑的配置文件突然报错无法启动？"
    answer: "sing-box 的开发风格偏向高标准与激进演进，经常在新版本中废弃旧语法（例如淘汰传统 geoip/geosite 字段改用 rule_set，以及在路由中引入 sniff、hijack-dns 等 action 机制）。因此每次升级主版本前，务必先在终端执行 sing-box check -c config.json 进行语法校验，并查阅对应版本的迁移说明，不要在生产网关或软路由上盲目无脑覆盖升级。"
  - question: "在 Linux 桌面或服务器上部署 sing-box，应该选 TUN 模式还是 TPROXY 透明代理？"
    answer: "如果你是在个人 Linux 桌面（如 Ubuntu、Arch、Fedora）或单台开发机上使用，优先选择 TUN 模式配合 auto_route，配置最简单，不需要手写复杂的防火墙规则，且能自动接管绝大多数终端和图形程序流量。如果你是在 OpenWrt 软路由或 Linux 旁路由上为整个局域网设备提供无感网关转发，TPROXY 配合 nftables 绕过了用户态虚拟网卡封装，吞吐效率更高、CPU 占用更低。"
  - question: "sing-box 里的 Rule-Set（.srs 文件）为什么能大幅降低内存占用？"
    answer: "传统 GeoSite/GeoIP 文件把全球几万条域名和 IP 段打包在同一个巨型文件里，启动时必须全量读入内存解析，即便你只用到其中两类规则。而 sing-box 的 Rule-Set 将规则按类别拆分为独立的编译后二进制文件（.srs），内核只加载你在配置中明确声明的那几个规则集，且采用紧凑的内存数据结构，内存开销往往只有传统方案的几分之一。"
  - question: "为什么商业梯子给的 Clash 订阅链接不能直接放进官方 sing-box 客户端（SFI/SFM/SFA）里？"
    answer: "因为官方 sing-box 客户端严格只认标准 sing-box JSON 配置文件，而 Clash 订阅是 YAML 格式，两者的字段结构与路由语法完全不同。使用官方 SFI/SFM/SFA 时，需要优先从服务商后台获取专用的 sing-box 订阅，或者通过自己部署在本地/私人服务器上的开源订阅转换模板生成标准 JSON，切忌将包含密钥的订阅链接随意提交到来源不明的公共在线转换网站。"
howtoSteps:
  - name: "按设备平台选择合适的 sing-box 运行形态"
    text: "Linux 与服务器环境直接通过官方软件源或 Release 安装 CLI 二进制；macOS、iOS 与 Android 进阶用户可选用官方 SFM/SFI/SFA；希望开箱即用且自动解析通用订阅的用户可优先选择 Hiddify、GUI.for.SingBox 或新版 v2rayN。"
  - name: "规划 JSON 六大核心配置模块与分流逻辑"
    text: "梳理 log、dns、inbounds、outbounds、route 与 experimental 六个区块，为国内与海外域名分别指定独立的 DNS 服务器，并配置 mixed 或 tun 入站接管本地流量。"
  - name: "引入二进制 Rule-Set 替代传统 Geo 数据库"
    text: "在 route.rule_set 中按需声明远程或本地 .srs 规则集（如国内直连域名与 IP 段），同时在 experimental.cache_file 中开启缓存持久化，避免每次重启重复拉取。"
  - name: "上线前执行严格的配置语法预检"
    text: "在终端运行 sing-box check -c /etc/sing-box/config.json，确认无语法错误及已废弃字段警告，再正式启动服务。"
  - name: "在 Linux 端通过 systemd 配置守护进程与自动拉起"
    text: "编写或启用官方提供的 sing-box.service 单元文件，通过 systemctl enable --now sing-box 实现开机自启，并借助 journalctl 实时查看握手与分流日志。"
  - name: "对接 Web 面板实现节点可视化切换与策略维护"
    text: "在 experimental.clash_api 中暴露本地管理端口并设置访问密钥，配合浏览器端控制面板实现节点测速、手动切线与实时连接监控。"
relatedUrls:
  - "/clients/v2rayng/"
  - "/clients/clash-meta/"
  - "/clients/v2rayn/"
  - "/protocol/v2ray/"
  - "/routes/relay/"
  - "/tizi-tuijian-2026/"
---

手里同时握着一台 Linux 开发机、一台 macOS 笔记本、一部安卓手机和一台家里常年开机的软路由，是一种怎样的网络维护体验？在过去很长一段时间里，答案只有一个字：割裂。

Windows 和安卓上你得维护一套 V2Ray/Xray 通用订阅，Mac 上装着 Clash Verge 跑 YAML 规则，iPhone 上开着另一套独立商业客户端，Linux 终端里拉 Docker 镜像或 `git clone` 还得手动 `export http_proxy` 甚至折腾一堆半死不活的透明代理脚本。但凡你要加一条公司内网域名直连规则，或者把某个新上线的 AI 接口指定走特定节点，就得把四五个完全不兼容的配置文件挨个翻出来改一遍。

**sing-box 梯子**生态的爆发，正是精准戳中了这个全平台碎片化的痛点。项目主页上那句极具野心的副标题——“The universal proxy platform（通用代理平台）”——并不是一句营销口号。它试图用一套完全从零重写、摒弃历史包袱的现代化 Go 语言内核，把代理协议、多端客户端、服务端部署、TUN 虚拟网卡以及轻量化路由规则全部收归同一套标准体系之下。

不过，sing-box 也绝不是一个“无脑点两下就能完全懂”的玩具。它严谨甚至略显严苛的 JSON 语法、激进的版本迭代节奏，以及彻底抛弃旧式 Geo 数据库改用二进制 Rule-Set 的设计，让很多从传统客户端转过来的用户一上来就被满屏报错劝退。这篇文章不堆砌空洞吹捧，我们从内核设计哲学出发，把 **sing-box 配置** 的六大核心 JSON 块、Rule-Set 内存优化底层逻辑、Linux `systemd` 与透明代理部署思路，以及它与 Mihomo、Xray-core 的真实差异一次拆透。

---

## 一、统一内核设计理念：sing-box 为什么能重塑代理生态

在 sing-box 出现之前，开源代理界长期呈现“各管一摊”的格局：Xray-core 擅长协议前沿创新与服务端部署，但客户端多策略组分流偏弱；Clash 及其继任者 Mihomo（原 Clash Meta）统治了桌面端与规则分流，但只做客户端不做服务端，且历史配置负担沉重；Hysteria、TUIC、WireGuard 等基于 UDP/QUIC 的高速新协议又各自为战，互相不兼容。

### 1.1 打破“客户端内核”与“服务端内核”的边界

sing-box 由原 Android 端知名开源客户端 SagerNet 的核心作者从零重构。它最根本的设计理念是**全栈统一**：同一个 `sing-box` 二进制可执行文件，既可以作为你电脑、手机、路由器上的客户端运行，也可以直接部署在海外服务器上作为多协议服务端使用。

这种统一架构带来了三个直接的工程红利：
- **协议覆盖面极其完整**：原生整合了 Shadowsocks（含现代 2022 AEAD 协议）、VMess、VLESS（含 XTLS-Vision 与 REALITY）、Trojan、Hysteria / Hysteria2、TUIC、WireGuard、SSH、ShadowTLS 等几乎所有主流协议，不需要为了跑某一个新协议再去外挂额外的独立二进制进程。
- **跨平台代码复用率极高**：借助 `gomobile` 与 C-ABI 封装（`libbox`），官方直接将同一套核心代码编译进 macOS、iOS、tvOS、Android、Windows、Linux 和 FreeBSD，确保同一份 JSON 配置文件丢到任何一台设备上，路由判定和 DNS 行为完全一致。
- **内置现代化 TUN 虚拟网卡栈**：不同于早期工具必须依赖第三方 `tun2socks` 进程来回拷贝数据包，sing-box 将 TUN 网卡处理直接集成在内核中，并提供三种可选网络栈：
  - `system`：完全借用操作系统原生 TCP/IP 协议栈处理转发，吞吐性能最高、内存占用最低，适合绝大多数桌面与服务器环境。
  - `gvisor`：在用户态运行 Google 开源的独立网络栈，隔离性极强，能规避部分系统防火墙或特殊路由表冲突，但 CPU 和内存开销相对较高。
  - `mixed`（默认推荐）：TCP 流量走高性能的 `system` 栈，UDP 流量交由 `gvisor` 栈接管，在吞吐效率与 UDP 兼容性（如游戏、语音通话、QUIC 传输）之间取得了最佳平衡。

### 1.2 “强校验”与“零历史包袱”的双刃剑

很多老玩家第一次接触 sing-box 时，会对它近乎偏执的严格校验感到不适应：配置里多了一个多余字段、少了一个逗号、或者沿用了两个版本前已经废弃的路由写法，内核会直接拒绝启动并抛出精确的错误行号。

这其实是开发者有意为之的工程取舍。老牌代理软件在运行多年后，往往为了照顾五年前的旧配置而保留大量隐式转换和容错分支，结果导致代码库日益臃肿、内存泄漏难以排查，甚至出现“配置写错了软件却默默忽略、用户以为生效了其实一直在裸奔”的安全隐患。sing-box 选择在启动阶段就通过 `sing-box check` 把所有歧义消灭掉，虽然增加了版本大升级时的维护成本，却换来了极高的运行时确定性与极低的资源消耗。

---

## 二、全平台生态版图：官方客户端与衍生前端怎么选

谈到 **全平台代理**，很多新手容易把“sing-box 内核”和“带界面的客户端软件”混为一谈。其实，sing-box 本身是一个没有图形界面的命令行内核（CLI），而围绕它已经生长出了非常成熟的官方与第三方客户端矩阵。

### 2.1 官方原生客户端矩阵（极简、低耗、强标准）

sing-box 官方团队针对主流操作系统亲自维护了一套原生客户端，统称为“官方图形端”：

- **Apple 生态（SFM / SFI / SFT）**：
  - `sing-box for macOS`（SFM）、`sing-box for iOS`（SFI）与 `sing-box for tvOS`（SFT）均基于原生 Swift 与苹果 `NetworkExtension` 框架开发，直接在 App Store 分发（部分地区需外区 Apple ID）。
  - 苹果 iOS 对后台 VPN 扩展进程（PacketTunnelProvider）施加了极其严苛的 **50MB 物理内存硬上限**，一旦超过就会被系统瞬间强杀断流。官方 SFI 配合二进制 Rule-Set，内存常驻可以稳稳压在红线以下，这是它在 iOS 与 Apple TV 端口碑极佳的核心原因。
- **Android 生态（SFA）**：
  - `sing-box for Android`（SFA）由官方直接基于 Kotlin 与 `libbox` 构建，支持分应用代理、远程配置更新与常驻通知栏控制。
- **Linux / Windows / FreeBSD**：
  - 官方直接提供标准预编译压缩包，同时维护了 Debian/Ubuntu（APT）、Fedora/CentOS（RPM）、Arch Linux（AUR）、macOS（Homebrew）以及官方 Docker 镜像，非常适合追求自动化运维的开发者。

官方图形端的特点非常鲜明：**干净、轻快、无广告、内存极低，但只认标准 sing-box JSON 配置文件**，不内置五花八门的订阅格式转换器。

### 2.2 第三方图形客户端与软路由集成（开箱即用）

如果你的梯子服务商目前只提供通用的 Base64 节点订阅或 Clash YAML 订阅，又不想自己研究 JSON 模板，那么选用集成了 sing-box 内核的第三方图形客户端会顺手得多：

- **Hiddify（全平台覆盖）**：覆盖 Windows、macOS、Linux、Android 和 iOS，界面现代、上手门槛极低，底层直接驱动 sing-box 内核，能够自动识别并导入常见的通用订阅与 Clash 链接，非常适合想体验 sing-box 性能但不想碰配置文件的普通用户。
- **GUI.for.SingBox（桌面端精细管理）**：专为 sing-box 打造的桌面图形界面（支持 Windows/macOS/Linux），把订阅转换、规则集管理、内核升级与面板控制全部可视化，适合习惯图形化操作又想深度发挥 sing-box 特性的进阶玩家。
- **v2rayN 新版 / NekoBox（多内核自由切换）**：经典的 [v2rayN 客户端](/clients/v2rayn/) 在新版中已经原生集成了 sing-box 核心选项，支持一键在 Xray-core 与 sing-box 之间切换，同时沿用熟悉的节点列表管理逻辑；NekoBox 则是 Linux 与 Windows 桌面端另一款老牌多内核图形前端。
- **OpenWrt 软路由生态（HomeProxy 等）**：在嵌入式路由器领域，基于 sing-box 的 HomeProxy 等插件正迅速成为热门选择，得益于 Rule-Set 的低内存优势，即便是在内存捉襟见肘的硬路由和轻量级 ARM 软路由上也能流畅运行。

---

## 三、拆解 sing-box 配置文件：六大核心 JSON 块深度解析

哪怕你平时用图形客户端自动生成配置，只要读懂一份标准 `config.json` 的六个顶层模块，以后遇到任何 DNS 泄露、分流失效、节点连不上或端口冲突，你都能一眼看穿根因，不再盲目重装软件。

在 sing-box 的规范中，一份完整可用的客户端配置通常由六个核心 JSON 对象组成：`log`、`dns`、`inbounds`、`outbounds`、`route` 和 `experimental`。下面给出一个精简后的逻辑骨架（仅作结构示意，具体参数需按实际版本与节点信息填写）：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      { "tag": "dns_remote", "address": "https://1.1.1.1/dns-query", "detour": "proxy_select" },
      { "tag": "dns_local", "address": "223.5.5.5", "detour": "direct" }
    ],
    "rules": [
      { "outbound": "any", "server": "dns_local" },
      { "rule_set": "geosite-cn", "server": "dns_local" }
    ],
    "final": "dns_remote",
    "strategy": "prefer_ipv4"
  },
  "inbounds": [
    { "type": "mixed", "tag": "mixed-in", "listen": "127.0.0.1", "listen_port": 7890 },
    { "type": "tun", "tag": "tun-in", "address": ["172.19.0.1/30"], "auto_route": true, "strict_route": true, "stack": "mixed" }
  ],
  "outbounds": [
    { "type": "selector", "tag": "proxy_select", "outbounds": ["auto_fast", "node_example_1", "direct"] },
    { "type": "urltest", "tag": "auto_fast", "outbounds": ["node_example_1"], "url": "https://www.gstatic.com/generate_204", "interval": "5m" },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      { "tag": "geosite-cn", "type": "remote", "format": "binary", "url": "https://example.org/geosite-cn.srs", "download_detour": "proxy_select" },
      { "tag": "geoip-cn", "type": "remote", "format": "binary", "url": "https://example.org/geoip-cn.srs", "download_detour": "proxy_select" }
    ],
    "final": "proxy_select",
    "auto_detect_interface": true
  },
  "experimental": {
    "clash_api": { "external_controller": "127.0.0.1:9090", "secret": "your-secret-token" },
    "cache_file": { "enabled": true, "path": "cache.db" }
  }
}
```

### 3.1 `log`：排障的第一现场

`log` 模块非常简洁，但在排错时价值极高。日常稳定运行时把 `level` 设为 `warn` 或 `info` 即可，避免高频磁盘写入；一旦遇到某个网站打不开、规则没命中或握手失败，临时改成 `debug` 重启内核，你能清楚看到每一条连接命中了哪条路由规则、向哪个 DNS 服务器发起了查询、最终从哪个出站转发出去，所有黑盒瞬间透明。

### 3.2 `dns`：最强大也最容易配出“死循环”的模块

在所有代理内核中，sing-box 的 DNS 分流引擎设计得最严谨，同时也是新手报错重灾区。要理解它，只需抓住两条铁律：

1. **避免“鸡生蛋”解析死循环**：如果你的代理节点服务器地址是一个域名（比如 `hk.example.com`），当 sing-box 启动并试图连接这个节点时，它必须先向 DNS 查询这个域名对应的 IP。如果你没有在 `dns.rules` 顶部加上一条 `{"outbound": "any", "server": "dns_local"}`（意思是：凡是节点出站本身发起的域名解析，强制走本地直连 DNS），内核就会试图通过还没连上的代理通道去查代理服务器的 IP，直接陷入死循环。
2. **国内外 DNS 严格分治与防泄露**：命中 `geosite-cn` 的国内域名交给 `dns_local`（直连国内公共 DNS），保证国内大厂 CDN 解析到离你最近的省内边缘节点，看国内视频和刷购物网站不绕路；其余海外域名兜底走 `dns_remote`（通过代理出站发起加密 DoH/DoT 查询），彻底杜绝本地运营商 DNS 污染。

此外，`strategy` 字段的设置极为关键。如果你所在的家庭宽带或服务器对 IPv6 路由支持不佳，设为 `prefer_ipv4` 甚至 `ipv4_only`，能立刻解决大量“连上梯子但部分网页半天刷不出来”的双栈黑洞问题。

### 3.3 `inbounds`：接管本地流量的三扇大门

入站模块决定本地操作系统的流量怎么进入 sing-box：
- **`mixed`（混合端口）**：用一个端口同时兼容 HTTP 代理和 SOCKS5 代理。对于只希望给浏览器、终端（`curl`/`git`/`pip`）或特定软件配置局部代理的用户，开一个 `127.0.0.1:7890` 的 `mixed` 入站最干净，不碰系统网卡。
- **`tun`（虚拟网卡全局接管）**：创建一张虚拟网卡接管整机流量。重点注意两个布尔参数：
  - `auto_route: true`：让 sing-box 自动接管操作系统的默认路由表，把所有非局域网流量导向 TUN。
  - `strict_route: true`：启用严格路由，防止部分操作系统（尤其是 Windows 和部分 Linux 发行版）在多网卡环境下偷偷把 DNS 请求绕过 TUN 直接从物理网卡发出去，从而防止 DNS 泄露。
- **`tproxy` / `redirect`**：Linux 平台专属的内核级透明代理入站，配合防火墙策略做局域网旁路由网关使用，下文会专门展开。

### 3.4 `outbounds`：出站节点、策略组与链式代理

`outbounds` 数组里放着所有流量最终的去向：
- **基础出站**：`direct`（直连出口）和具体协议的代理节点（例如 `type` 为 `vless`、`trojan`、`shadowsocks`、`hysteria2` 等）。
- **逻辑策略组**：
  - `selector`：手动选择组，你可以把不同地区的节点放进去，通过外部控制面板随时手动切换。
  - `urltest`：自动测速容灾组，内核会按 `interval` 设定的周期向探测地址发起轻量级真连接测试，自动把流量切到当前响应最快且可用的节点上。
- **链式代理（`detour` 字段）**：sing-box 的链式代理语法极其优雅。如果你想先经过一个高速 [中转梯子](/routes/relay/) 节点，再跳板连接自己手里的一台静态家宽落地机，只需要在落地机出站配置里加一行 `"detour": "前置中转节点的tag"`，内核就会自动完成嵌套封装，省去了极其繁琐的底层端口转发配置。

### 3.5 `route`：动作驱动的新一代路由引擎

如果你对照过早期版本（如 1.8）与较新版本（1.11+）的 sing-box 配置，会发现 `route.rules` 发生了一次极具前瞻性的重构——引入了 **`action`（路由动作）** 概念。

过去需要单独配置 `sniff` 入站开关、单独写一个 `type: "dns"` 的虚拟出站和 `type: "block"` 的黑洞出站来配合路由拦截；而在新版规范里，这些全部被抽象成了路由表里的直接动作：
- `"action": "sniff"`：对进入路由的流量执行协议嗅探，从 TLS 握手的 SNI 字段或 HTTP Host 头中提取出真实访问的域名，即便客户端发来的是裸 IP 请求（例如某些软件自己缓存了 IP），内核也能还原出真实域名再精准分流。
- `"protocol": "dns", "action": "hijack-dns"`：只要嗅探出是标准 DNS 协议请求，直接由内核劫持交给 `dns` 模块处理，不再需要虚拟 `dns-out` 出站。
- `"action": "reject"`：直接拒绝并丢弃连接（替代旧版 `block` 出站），常用来拦截广告域名或屏蔽 QUIC（UDP 443）以防部分视频平台绕过 TCP 优化策略。

另外，在桌面端或 Linux 宿主机上运行 TUN 模式时，务必在 `route` 块底部加上 `"auto_detect_interface": true`，它能让内核自动绑定当前活跃的物理出口网卡（比如自动识别你插着网线还是连着 Wi-Fi），防止直连流量再次被吸回 TUN 虚拟网卡形成回环死锁。

### 3.6 `experimental`：可视化面板与状态持久化

虽然名字叫“实验性功能”，但 `experimental` 里的两个子模块其实是日常使用的刚需：
- **`clash_api`**：暴露与 Clash 完全兼容的 RESTful API 接口。开启后，你可以直接在浏览器打开开源 Web 面板（如 Metacubexd、Yacd 或 Zashboard），输入 `127.0.0.1:9090` 和你设定的 `secret`，就能像使用桌面图形软件一样，可视化地切换策略组节点、查看每一条实时连接的域名与流量走向、实时追踪日志。
- **`cache_file`**：开启本地缓存数据库（如 `cache.db`）。它干三件极其重要的事：记住你上次在面板里手动选中的节点（重启软件后不会重置回默认第一个）、持久化 FakeIP 映射表、以及把从远程拉取下来的 `.srs` 规则集缓存在本地磁盘（哪怕断网重启，内核依然能直接加载本地缓存的规则集正常分流，不会因为拉不到远程规则而罢工）。

---

## 四、Rule-Set 革命：彻底淘汰 GeoIP / GeoSite 的内存账

在代理工具的发展史上，sing-box 做出过一个在当时颇具争议、如今却被整个行业跟进效仿的决定：**从 1.8 版本起逐步废弃传统的 `geoip.dat` 和 `geosite.dat`，全面转向模块化的 Rule-Set（规则集）**。

### 4.1 传统 Geo 数据库为什么成了移动端和路由器的噩梦

使用过早期 V2Ray 或 Clash 的老玩家，一定见过那两个动辄十几兆甚至二十多兆的 `geosite.dat` 和 `geoip.dat` 文件。

表面上看，十几兆在今天动辄 256GB 的手机存储里微不足道；但问题出在**运行时内存（RAM）**上。当代理内核启动并解析一份包含数十万条域名、正则表达式和全球两百多个国家 IP 段的单一大文件时，把它反序列化为内存中的树状索引结构，内存占用会瞬间膨胀数倍，动辄吃掉 40MB—80MB 甚至上百兆内存。

更荒诞的是，99% 的普通用户整套分流规则里，真正用到的可能只有 `geosite-cn`（中国大陆域名）、`geoip-cn`（中国大陆 IP）和 `geosite-category-ads-all`（广告拦截）这区区两三个标签。为了用这 5% 的数据，却不得不把剩下 95% 永远用不到的冷门国家与站点规则全部常驻在内存里。在 iOS 那条 50MB 的 `NetworkExtension` 生死红线下，或者在内存只有 128MB 的家用路由器上，这种浪费直接导致了频繁的 OOM（内存溢出崩溃）和后台莫名断流。

### 4.2 二进制 `.srs` 规则集的工程巧思

sing-box 推出的 **Rule-Set** 彻底拆解了这个死结：

1. **按需声明，绝不浪费**：全球各类域名、IP 段按单一主题拆分成独立的小文件（例如 `geosite-cn.srs`、`geoip-cn.srs`、`geosite-openai.srs`）。你在 `route.rule_set` 里只声明自己真正需要的三五个规则集，内核就只加载这几份，彻底告别全量载入。
2. **预编译二进制格式（`.srs`）**：区别于纯文本的 `.json` 或 `.yaml` 规则列表（每次启动都要耗费大量 CPU 逐行正则解析），`.srs`（sing-box rule-set）是经过 `sing-box rule-set compile` 预编译的紧凑二进制文件。内核读取时几乎无需二次解析，启动速度极快，内存占用往往能压缩到传统全量 Geo 方案的几分之一。
3. **支持远程热更新与自动代理拉取**：在配置中将 `type` 设为 `remote`、填入托管在 GitHub 或镜像源的 `.srs` 链接，并指定 `download_detour` 走代理出站（防止本地直连拉取失败），再设置 `update_interval`（例如 `24h` 或 `7d`），内核就会在后台静默保持规则库最新，完全不用人工手动替换文件。

对于从旧版 V2Ray 或 Clash 迁移过来的用户，也可以通过开源社区维护的标准规则集仓库（如 `SagerNet/sing-geosite` 与 `SagerNet/sing-geoip` 的 rule-set 分支，或 MetaCubeX 同步维护的二进制 `.srs` 仓库）直接按标签名引用，平滑完成过渡。

### 4.3 私有规则集编译与大版本升级避坑指南

如果你有自己的公司内网域名清单、私有开发测试环境或者特定的广告屏蔽列表，完全不必每次都把几百条域名硬编码塞进主配置文件的 `route.rules` 里。你可以把这些规则单独写成一个清爽的 JSON 源文件（`version` 配合 `rules` 数组），然后直接在终端运行 `sing-box rule-set compile custom.json -o custom.srs`，一秒就能产出体积微小的二进制规则集，再通过 `type: "local"` 在主配置中引用。这样一来，主配置骨架可以一年不动，日常增删规则只需要维护独立的小文件即可。

不过，享受 Rule-Set 红利的同时，也必须正视 sing-box 激进的版本演进节奏。从 1.8 一路走到 1.11 及更新版本，官方陆续清理了大量早期过渡语法。如果你在网上照搬了一两年前的旧教程模板，十有八九会在 `sing-box check` 阶段被满屏废弃警告或报错拦住，最常见的四处变更包括：

- **旧式 Geo 字段彻底退场**：曾经写在 `route.rules` 里的 `geoip`、`geosite` 以及 `route.geoip`、`route.geosite` 路径配置均已废弃并移除，必须统一改写为 `route.rule_set` 声明加规则内的 `rule_set` 标签引用。
- **虚拟出站向路由动作迁移**：早期必须手动定义的 `type: "block"` 和 `type: "dns"` 虚拟出站，以及写在入站里的 `sniff: true`、`sniff_override_destination` 开关，在新版中已全面收敛为 `route.rules` 里的 `action: "reject"`、`action: "hijack-dns"` 与 `action: "sniff"`。
- **TUN 地址字段合并**：旧配置里把 IPv4 和 IPv6 拆成 `inet4_address` 和 `inet6_address` 两个独立字段，新版已经统一合并为单一数组字段 `address`（例如 `["172.19.0.1/30"]`）。
- **DNS 服务器与策略细化**：DNS 规则的匹配顺序更加严格，旧版里依赖隐式兜底的模糊写法在新版中容易触发警告。

工程上最稳妥的升级习惯是：**永远不要在软路由或远程服务器上直接执行无脑覆盖升级**。每次跨小版本升级前，先在本地用新版本二进制对现有 `config.json` 跑一遍 `sing-box check`，把所有 `deprecated` 提示逐一修正干净，再平滑替换生产环境文件。

---

## 五、Linux 实战：systemd 守护进程与透明代理网关思路

在 Windows 和 macOS 上，你有大把带漂亮界面的客户端可以挑；但一旦踏入 **Linux 梯子客户端** 的领地——无论是 Ubuntu/Arch 桌面主力机、实验室里的 AI 训练工作站，还是客厅角落里那台刷了 Debian/OpenWrt 的低功耗 x86 软路由——sing-box 几乎是当下综合体验最顺手的选择。

### 5.1 标准化安装与 `systemd` 守护进程托管

相比到处找压缩包手动解压、`nohup` 挂后台结果重启就丢的野路子，Linux 上部署 sing-box 最规范的做法是直接走官方软件源 + `systemd` 托管：

- **安装与目录规范**：在 Debian/Ubuntu 上添加官方仓库执行 `apt install sing-box`（或在 Arch 上安装对应包）后，系统会自动为你创建好标准配置路径 `/etc/sing-box/config.json` 和对应的 `systemd` 服务单元文件 `/usr/lib/systemd/system/sing-box.service`。
- **上线前强制预检**：每次修改完 `/etc/sing-box/config.json`，切忌直接重启服务，先跑一遍校验命令：
  ```bash
  sudo sing-box check -c /etc/sing-box/config.json
  ```
  如果终端没有任何报错并正常退出，再执行平滑重启：
  ```bash
  sudo systemctl enable --now sing-box
  sudo systemctl restart sing-box
  ```
- **实时追踪排障**：遇到拉取 Docker 镜像超时、GitHub 克隆卡顿或 SSH 转发异常，直接调出 `systemd` 日志流：
  ```bash
  journalctl -u sing-box -f --no-pager
  ```
  配合配置里的 `log.level: "info"`，每一条出站连接的域名、目标 IP 和命中的路由规则都会实时滚屏打印，排障效率比图形客户端弹窗报错高出不止一个量级。

### 5.2 Linux 透明代理的两条技术路线：TUN vs TPROXY

在 Linux 环境下，仅靠 `export http_proxy=http://127.0.0.1:7890` 只能覆盖遵守环境变量的命令行工具，一旦遇到 Docker daemon、某些 Go/Rust 编译的原生二进制、或者你想让局域网里的游戏机和电视也无感联网，就必须上**透明代理**。sing-box 在 Linux 上支持两条截然不同的实现路径：

#### 路线一：TUN 模式（单机桌面与开发机首选）
只需在 `inbounds` 中配置一个 `tun` 入站，开启 `auto_route: true` 与 `strict_route: true`，同时在 `route` 中开启 `auto_detect_interface: true`，并用具备 `CAP_NET_ADMIN` 权限的 `systemd` 服务启动 sing-box 即可。
- **原理与优点**：内核启动后会自动创建虚拟网卡，并自动向 Linux 内核写入 `ip rule` 策略路由，接管整机绝大多数 TCP、UDP 和 ICMP 流量；关闭服务时会自动清理路由表，不会把宿主机网络搞乱。
- **注意坑点**：如果这台 Linux 机器同时跑着 Docker 容器，要注意 TUN 的虚拟网段（例如 `172.19.0.1/30`）不要与 Docker 默认桥接网段（`172.17.0.0/16`）或公司内网 VPN 网段重叠；同时要在 `route.rules` 中确保 `ip_is_private: true` 走 `direct`，防止本地容器互访或 SSH 管理连接被意外吸进代理隧道。

#### 路线二：TPROXY + nftables（旁路由与局域网透明网关首选）
如果你有一台常年开机的低功耗小主机（如 N100 迷你主机或树莓派）接在家里主路由器下面，想让全屋的手机、Apple TV、Switch、智能音箱不用装任何客户端就能自动分流，那么 **TPROXY 透明网关** 是更硬核的方案。
- **原理与优点**：Linux 内核原生的 `TPROXY` 目标允许防火墙（现代 Linux 发行版推荐使用 `nftables` 替代老旧的 `iptables`）在不修改数据包原始目标地址、也不经过虚拟网卡二次封包的前提下，直接把发往局域网外的 TCP 和 UDP 流量透明牵引到 sing-box 的 `tproxy` 入站端口。因为少了一层 TUN 虚拟网卡的用户态/内核态拷贝，千兆宽带下的转发吞吐更高、CPU 占用更低。
- **核心防坑——回环风暴**：做透明网关最致命的失误是“流量死循环”——sing-box 自己发往海外代理服务器的加密包，如果没有被防火墙放行，就会再次被 `nftables` 规则抓回 sing-box，瞬间把 CPU 跑满并彻底断网。标准解法是在 sing-box 的直连与代理出站（或全局 `route.default_mark`）中打上一个专属的内核防火墙标记（例如 `routing_mark: 255`），然后在 `nftables` 规则最顶部放行所有带有 `meta mark 255` 的数据包，让内核直接将其从物理网卡送出，彻底隔绝回环风险。

### 5.3 FakeIP 在透明网关中的工程权衡：为什么快，又为什么会误伤

在配置 Linux 透明代理或软路由网关时，你几乎一定会遇到一个经典分叉口：DNS 解析究竟是用传统 **Redir-Host（真实 IP 解析）**，还是启用 **FakeIP（虚拟 IP 映射）**？

FakeIP 的核心思想非常巧妙：当客厅里的手机或电脑向软路由查询一个海外域名（比如 `github.com`）时，sing-box 根本不等远端海外 DNS 返回真实的公网 IP，而是瞬间从保留的基准测试网段（通常是 `198.18.0.0/15`）里挑一个虚拟 IP 塞回给终端设备，同时在内存里记下“这个虚拟 IP 对应 `github.com`”。紧接着，终端设备向这个虚拟 IP 发起 TCP/UDP 连接，流量到达 sing-box 后，内核立刻查表还原出真实域名 `github.com`，再把域名直接送给海外代理节点去远端解析并建连。

这种机制在全屋透明网关里有两个立竿见影的好处：
1. **彻底抹平本地首包 DNS 等待时间**：终端毫秒级拿到 IP 立刻发包，无需先在本地走一趟跨国 DNS 往返，网页首屏打开体感明显更利落。
2. **完全避免终端 DNS 泄露与污染**：即便局域网里的某些电视盒子或游戏机死活不走代理 DNS、或者只认 IP 发起连接，FakeIP 都能强行把域名上下文保留到代理内核层。

但 FakeIP 绝不是没有代价的银弹。在下面三类场景中，盲目全局开启 FakeIP 反而会制造隐蔽故障：
- **依赖真实 IP 校验的网络工具与游戏**：当你用 `ping`、`traceroute`、`nslookup` 排查线路，或者运行某些会校验连接目标真实 IP 段的企业内网 VPN、联机游戏反作弊程序时，拿到一个 `198.18.x.x` 的假地址往往会导致程序直接报错退出。
- **局域网与国内直连域名误入 FakeIP**：如果 DNS 规则没写严谨，把国内域名或公司内网私有域名也分配了 FakeIP，直连出站时就会因为需要二次反查而平添延迟甚至解析失败。因此标准做法是在 `dns.rules` 中，**仅对需要走代理的海外域名启用 FakeIP 服务器，国内域名与私有内网域名严格交由本地真实 DNS 解析**。
- **重启服务后的旧连接失效**：如果网关上的 sing-box 重启，内存里的 FakeIP 映射表瞬间清空，但局域网里手机和电脑的系统 DNS 缓存还记着重启前分配的 `198.18.x.x`，此时新发起的连接就会因为内核查不到对应域名而全部报错。解决这个问题的唯一标配，就是在 `experimental.cache_file` 中务必开启 `store_fakeip: true`，把映射表持久化落盘到 `cache.db`，重启后无缝恢复。

---

## 六、三大开源内核横评：sing-box vs Mihomo vs Xray-core

面对市面上琳琅满目的客户端，很多人的困惑其实是：“既然已经有了成熟的 [Clash Meta（Mihomo）](/clients/clash-meta/) 和 [v2rayNG（Xray-core）](/clients/v2rayng/)，我到底有没有必要切到 sing-box？”

与其凭感觉站队，不如把三大主流开源内核放到同一张工程维度表里做一次客观横评：

| 对比维度 | sing-box | Mihomo（原 Clash Meta） | Xray-core |
| :--- | :--- | :--- | :--- |
| **核心定位** | 全平台通用代理平台（客户端 + 服务端） | 桌面与移动端规则分流客户端内核 | 模块化协议引擎（强服务端 + 轻量客户端） |
| **配置文件格式** | 严格 JSON（强校验、结构统一） | YAML（人类可读性好、支持锚点复用） | JSON（历史字段多、模块化嵌套深） |
| **规则引擎与内存占用** | **极佳**（二进制 `.srs` Rule-Set 按需加载） | 良好（已跟进支持 `.mrs` 规则集，大配置略高） | 中等（传统 `geosite/geoip.dat` 较占内存） |
| **商业梯子订阅原生度** | 逐步普及（部分服务商需经客户端或自建转换） | **极高**（目前商业梯子最主流的订阅标准） | **极高**（通用 Base64 订阅几乎全行业标配） |
| **协议覆盖与跟进速度** | 全面（含 Hysteria2/TUIC/WG/REALITY 等） | 全面（主流客户端协议几乎全覆盖） | 专注自身系协议（XTLS-Vision/REALITY/XHTTP 首发） |
| **版本兼容性与维护成本** | 演进激进，大版本偶有破坏性语法变更 | 向下兼容性较好，配置长期稳定 | 向下兼容性极佳，老配置多年可跑 |
| **最擅长的核心主场** | iOS 严格内存环境、Linux 宿主机/软路由、全平台极客 | Windows/macOS 桌面主力、复杂流媒体策略分流 | 安卓轻量客户端（v2rayNG）、自建前沿协议服务端 |

这张表背后的选型结论其实非常直观：

- **选 sing-box**：如果你重度使用 Linux、玩软路由透明网关、在 iOS/Apple TV 上追求极致低内存防杀后台，或者你是喜欢全平台用同一套现代化 JSON + `.srs` 规则集掌控全局的进阶玩家。
- **选 Mihomo（Clash Verge Rev / FlClash 等）**：如果你购买的梯子服务商直接提供精心编排好的 Clash YAML 订阅，你只想复制链接一键导入、享受现成的地区自动测速和几十条流媒体分流策略，不想折腾任何配置语法。
- **选 Xray-core（v2rayNG / v2rayN）**：如果你是安卓手机轻度实用派，或者需要第一时间尝鲜 Xray 生态独家的最新抗探测传输协议。

关于商业订阅转换，这里必须补一句安全忠告：如果你手头的梯子只提供通用订阅或 Clash YAML，想转成 sing-box JSON 给官方客户端使用，**优先询问服务商后台是否已内置 sing-box 订阅链接**；如果确实需要转换，请使用 Hiddify/GUI.for.SingBox 等**本地客户端自带的离线解析能力**，或者在自己的私有服务器上部署开源转换脚本（如 `sub-store`），**绝对不要把包含个人账号密码的真实订阅链接随意粘贴到搜索引擎里来路不明的免费在线转换网站**，避免订阅凭证被后台记录盗刷。

### 6.2 实战排错速查：四类高频日志线索与根因定位

配置好 sing-box 后，如果遇到服务起不来、连不上或者间歇性断流，打开日志往往就能直接看到答案。下面这四类报错覆盖了日常排障的绝大多数现场：

1. **首次启动卡死在远程规则集拉取（`initialize rule-set ... timeout`）**：原因通常在于你把 `rule_set` 的 `download_detour` 设成了代理出站，或者直连 GitHub 原始地址在本地网络被阻断；而第一次启动时本地 `cache.db` 里还没有任何缓存，内核死等规则集下载超时。解法是首次冷启动前，先把基础 `.srs` 文件手动下载到本机改用 `local` 路径，或者给远程链接配上可直连的稳定镜像源，等首次成功写入 `cache.db` 后，后续热更新就能顺畅走代理完成。
2. **Linux 启动 TUN 报权限不足（`operation not permitted`）**：普通非 root 用户运行 sing-box 时默认无权创建虚拟网卡或修改系统路由表。如果在桌面终端手动启动，需要提权运行；如果走 `systemd` 托管且不想直接以完整 `root` 身份运行，可以在服务单元文件的 `[Service]` 段落中精确授予 `AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW`，既满足透明代理权限又符合最小权限安全原则。
3. **DNS 循环解析报错或彻底无网**：日志里高频刷出节点域名解析超时，十有八九是 `dns.rules` 中漏掉了针对出站节点域名自身的直连解析规则，或者 `dns_local` 本身错误地配置成了域名形式的 DoH 地址（例如填了 `https://dns.alidns.com/dns-query` 却没有给它配一个纯 IP 的 `address_resolver`）。给本地直连 DNS 直接填纯 IP（如 `223.5.5.5`）或明确绑定纯 IP 解析器，即可立刻打破死锁。
4. **节点握手频繁 `EOF` 或 `context deadline exceeded`**：先核对宿主机系统时间是否与 UTC 标准时间同步（VMess 等协议严格校验 90 秒时间窗口，Linux 双系统或虚拟机挂起恢复后极易出现时钟漂移）；确认时间无误后，再检查当前代理节点是否已经过期、或者本地运营商是否对特定 UDP 协议（如 Hysteria2、TUIC）存在严格限速丢包，此时在 `selector` 面板切回基于 TCP+TLS/REALITY 的节点通常能快速验证。

---

## 七、全平台流量预算拆解与六家梯子品牌适配参考

部署 sing-box 的用户，往往不是单靠一部手机刷网页，而是电脑、手机、甚至客厅软路由或 Linux 服务器多端协同。设备一多，流量消耗结构就会和单手机用户截然不同，选错套餐很容易在月中捉襟见肘，或者为用不完的大包白白多花冤枉钱。

### 7.1 全平台与开发者场景的月度流量拆解

- **轻度跨端同步与查阅（每月 40GB—80GB）**：主力用于 Linux 终端查阅文档、GitHub 代码拉取（中小型仓库）、AI 编程助手补全（Copilot/Cursor/Claude API 对话）以及手机端日常图文社媒。这类文本与代码交互流量其实非常克制，**每月 50GB—100GB 或高性价比年付小包即可轻松覆盖**。
- **开发主力 + 日常高清影音（每月 120GB—300GB）**：除了日常办公与查资料，经常需要通过代理拉取 Docker 镜像（单个大型机器学习基础镜像动辄数 GB）、更新 `npm`/`pip`/`cargo` 依赖包，外加每天在桌面显示器或电视上看 1—2 小时 1080P/4K 流媒体。这个区间建议直接锚定 **150GB—300GB 档位**。
- **全屋透明网关 / 多人共享 / 重度 4K 与大文件同步（每月 450GB—1TB+）**：一旦在家庭软路由上跑起 sing-box TPROXY 透明网关，客厅 Apple TV 的 4K HDR 流媒体（每小时消耗可达 10GB—15GB）加上全家多台手机平板的系统更新、云相册备份，流量水位会迅速攀升。建议直接锁定 **450GB—1.2TB 大流量月付档位**，同时务必在 `route` 规则里做好 `geosite-cn` 与 `geoip-cn` 分流，防止国内大文件下载和影音偷跑海外流量。

### 7.2 六家主推品牌套餐经济账与多端适配参考

以下六家品牌严格按梯子助手编辑部推荐顺序排列，**并非统一测速性能排名**；各品牌当前的节点数量、覆盖国家、是否原生提供 sing-box JSON 订阅及实时协议清单均未在统一测试环境中固化，**一切以官网用户面板实时信息为准**。

#### 1. 光年梯（编辑部首位推荐）
- **官方入口**：[前往光年梯官网](https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu)（优惠码：`GNT80`）
- **在售套餐与单 GB 成本**：
  - 限时年付小包：**¥89/年，每月 50GB**（折合 ¥7.42/月，单 GB 约 ¥0.148）——**重点推荐**，适合轻度 Linux 终端/代码查阅，或作为 sing-box 配置里的低成本容灾备用出站。
  - 基础套餐：¥18/月，120GB（单 GB 约 ¥0.150）
  - 晋级版：¥34/月，220GB（单 GB 约 ¥0.155）
  - 专业版：¥68/月，450GB（单 GB 约 ¥0.151）
  - 至尊版：¥130/月（月度流量额度未提供，以官网实时信息为准）
- **适配判断**：全系月付单 GB 成本非常整齐地控制在 ¥0.15 附近，无论你是 ¥18/月 120GB 起步的个人多端用户，还是 ¥68/月 450GB 的家庭软路由透明网关玩家，都不需要为小档位支付高额溢价。完整拆解见 [光年梯测评](/brands/guangnianti/)。

#### 2. 极连云（年付、大流量与不限时三线齐备）
- **官方入口**：[前往极连云官网](https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW)（优惠码：`JLY888`）
- **在售套餐与单 GB 成本**：
  - 限时年付套餐：**¥96/年，每月 60GB**（折合 ¥8.00/月，单 GB 约 ¥0.133）——**重点推荐**，单月 60GB 配合年付低价，对轻度全平台用户很友好。
  - 不限时套餐：**¥399/一次性，600GB**（用完为止，明确不是无限流量；单 GB 约 ¥0.665）——非常适合只用来给 Linux 开发机偶尔拉镜像、或在 sing-box `selector` 策略组里常年备用的不定时刚需场景。
  - 基础套餐：¥18/月，100GB（单 GB 约 ¥0.180）
  - 进阶套餐：¥32/月，200GB（单 GB 约 ¥0.160）
  - 旗舰套餐：¥60/月，500GB（单 GB 约 ¥0.120）
  - 尊享套餐：¥122/月，1TB（约 1024GB，单 GB 约 ¥0.119）
- **适配判断**：对于在软路由上跑 sing-box 透明网关的重度用户，旗舰 500GB（¥60/月）和尊享 1TB（¥122/月）将单 GB 成本压到了 ¥0.12 左右，规模效应显著。更多细节参考 [极连云解析](/brands/jilianyun/)。

#### 3. 快狸（甜点中包突出）
- **官方入口**：[前往快狸官网](https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY)（优惠码：`kl888`）
- **在售套餐与单 GB 成本**：基础套餐 ¥15/月 50GB（单 GB 约 ¥0.300）；小狸 ¥22/月 100GB（单 GB 约 ¥0.220）；灵狸 ¥35/月 250GB（单 GB 约 ¥0.140）；夜狸 ¥95/月 500GB（单 GB 约 ¥0.190）；天狸 ¥180/月 1TB（单 GB 约 ¥0.176）。
- **适配判断**：**灵狸 ¥35/月 250GB** 是全系性价比拐点，单 GB 成本仅 ¥0.14，正好踩在开发者加日常高清影音的黄金流量区间。详见 [快狸测评](/brands/kuaili/)。

#### 4. 速界（线性梯度按月灵活升降）
- **官方入口**：[前往速界官网](https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w)（优惠码：`sujie888`）
- **在售套餐与单 GB 成本**：基础套餐 ¥15/月 50GB（单 GB 约 ¥0.300）；极速版 ¥25/月 130GB（单 GB 约 ¥0.192）；超速版 ¥50/月 260GB（单 GB 约 ¥0.192）；光速版 ¥99/月 550GB（单 GB 约 ¥0.180）；跃迁版 ¥200/月 1TB（单 GB 约 ¥0.195）。
- **适配判断**：130GB、260GB、550GB 几个中间档位切分细腻，适合多端用量随项目周期波动、习惯按月调整档位的用户。详见 [速界评测](/brands/sujie/)。

#### 5. 边缘节点（极简单一档位）
- **官方入口**：[前往边缘节点官网](https://wep.edgenovaaff.com/#/?code=4wmwcLDL)（优惠码：`xk808`）
- **在售套餐与单 GB 成本**：基础套餐 ¥25/月 100GB（打折前价格 ¥25/月，单 GB 约 ¥0.250；当前公开资料仅此一档，其余信息以官网实时页面为准）。
- **适配判断**：无复杂套餐层级，100GB 刚好满足个人双端日常办公与查资料需求，配合优惠码适合轻量月付试用。详见 [边缘节点解析](/brands/bianyuanjiedian/)。

#### 6. 可信云（宽裕入门与大流量平滑单价）
- **官方入口**：[前往可信云官网](https://everett7623.kosingaff.com//#/?code=4PQnpXx6)（优惠码：`kxy80`）
- **在售套餐与单 GB 成本**：月付小包 ¥15/月 60GB（单 GB 约 ¥0.250）；基础版 ¥25/月 150GB（单 GB 约 ¥0.167）；标准版 ¥50/月 300GB（单 GB 约 ¥0.167）；专业版 ¥100/月 600GB（单 GB 约 ¥0.167）；旗舰版 ¥200/月 1.2TB（约 1228GB，单 GB 约 ¥0.163）。
- **适配判断**：从基础版 150GB 一直延伸到旗舰版 1.2TB，单 GB 成本高度稳定在 ¥0.163—¥0.167，非常适合多设备与软路由用户按实际月耗精准对号入座。详见 [可信云测评](/brands/kexinyun/)。

如果你想进一步横向比较不同线路形态与预算策略，可以延伸阅读 [2026 梯子推荐总榜](/tizi-tuijian-2026/)。

---

## 八、写在最后：把代理当成基础设施来维护

很多人折腾了一圈代理软件后，都会得出一个相似的体会：真正消耗精力的，从来不是某个协议快了百分之几，而是不同操作系统之间永无止境的配置同步、后台断流和莫名其妙的 DNS 污染。

sing-box 之所以能在短短几年内从极客圈的小众项目成长为代理生态的核心底座，靠的正是用现代软件工程的克制与规范，去终结过去十年的碎片化混沌。它对配置语法的严苛校验、对二进制 Rule-Set 的坚决推进、以及对 Linux 与全平台原生栈的深度打磨，都在把代理从“靠运气调通的玄学工具”，拉回到“可验证、可复用、低消耗的基础设施”。

如果你正在寻找一套能同时管好桌面开发机、移动设备与家庭网关的长期方案，不妨花一个周末的时间，把 `sing-box check` 跑通，亲手理顺一份属于自己的 JSON 与 `.srs` 规则集。一旦这套底座搭稳，未来无论协议如何演进、设备如何更替，你手里握着的都是一张永远不过时的底牌。
