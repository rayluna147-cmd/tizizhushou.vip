---
title: "Clash Verge（Rev）桌面端深度配置教程：Tauri 架构解析、Service Mode、规则覆写与局域网共享实战"
seoTitle: "Clash Verge梯子配置全教程：Clash Verge Rev 安装、TUN服务模式、Merge/Script覆写与DNS防泄露（2026）"
description: "全面解析 Clash Verge 与社区延续版 Clash Verge Rev 的 Tauri 轻量化架构与 Mihomo 内核特性，覆盖 Windows/macOS/Linux 安装要点、订阅导入、System Proxy 与 Service Mode（TUN）逻辑、Merge/Script 规则覆写、DNS 防泄露及局域网共享实战。"
url: "/clients/clash-verge/"
category: "client"
categoryLabel: "客户端专题"
primaryKeyword: "Clash Verge梯子"
secondaryKeywords:
  - "Clash Verge Rev"
  - "Clash Verge配置教程"
  - "桌面端梯子客户端"
targetWordCount: 10000
updatedAt: "2026-12-10"
publishedAt: "2026-12-10"
author: "梯子助手编辑部"
faqs:
  - question: "Clash Verge 和 Clash Verge Rev 是同一个软件吗？现在应该下载哪一个？"
    answer: "Clash Verge Rev 是原版 Clash Verge 停止活跃更新后，由开源社区接手延续并持续迭代的主流版本。两者同宗同源，都采用 Rust + Tauri 框架并内置 Mihomo（原 Clash Meta）内核，但 Clash Verge Rev 修复了大量历史问题、持续跟进最新 Mihomo 特性、优化了服务模式与 UI 交互。2026 年新装桌面端客户端，直接选择官方开源的 Clash Verge Rev 即可。"
  - question: "Clash Verge Rev 的系统代理（System Proxy）和虚拟网卡（TUN Mode）需要同时打开吗？"
    answer: "不需要同时开启，通常二选一即可。如果你只是用 Chrome、Edge、Safari 等浏览器查资料和看视频，单独开启 System Proxy 最省心，资源占用最低，也不容易和公司内网 VPN 冲突；如果你需要命令行终端、Git、Python、桌面 AI 客户端、游戏客户端或 WSL2 全部走代理，建议先安装 Service Mode，再关闭 System Proxy 并单独开启 TUN Mode 实现网络层全量接管。"
  - question: "为什么在 Clash Verge Rev 里点不开 TUN 模式，或者提示需要安装 Service Mode？"
    answer: "因为 TUN 模式需要在操作系统底层创建虚拟网卡并接管系统路由表，普通用户权限无法完成这项操作。Service Mode 会在系统后台安装一个轻量级的提权守护服务，专门负责以系统权限启动 Mihomo 内核。安装并启用 Service Mode 后，你以后每天开关 TUN 模式都不再需要手动以管理员身份重启软件，也不用忍受烦人的权限弹窗。"
  - question: "更新梯子订阅后，我手动改过的分流规则全被覆盖了怎么办？"
    answer: "永远不要直接去修改从梯子官网拉取下来的远程订阅文件本身，因为每次点击“更新订阅”都会用服务器下发的新文件覆盖本地副本。正确做法是使用 Clash Verge Rev 内置的全局扩展配置（Merge）或全局扩展脚本（Script）功能，把你的自定义直连域名、进程排除或 DNS 参数写在覆写层里。这样无论远程订阅怎么更新节点，你的个人规则都会自动叠加在最顶层永久生效。"
  - question: "如何让家里的手机、iPad 或 Switch 共享电脑上 Clash Verge Rev 的梯子线路？"
    answer: "只需三步：第一，确保电脑与移动设备或游戏机连在同一个局域网路由器下；第二，在 Clash Verge Rev 设置里开启“允许局域网连接（Allow LAN）”，记下电脑的局域网内网 IP（例如 192.168.1.100）和混合代理端口（默认 7897），并在 Windows/macOS 防火墙中放行 Clash Verge Rev 与 Mihomo 内核；第三，在手机或 Switch 的 Wi-Fi 代理设置里填入该内网 IP 和端口号即可共享节点。"
  - question: "Clash Verge Rev 里的“系统代理守卫（Proxy Guard）”是做什么用的？建议开启吗？"
    answer: "系统代理守卫会每隔设定时间自动检查一次操作系统的代理设置，防止某些国内软件、企业安全助手或流氓客户端悄悄篡改或关闭你的系统代理。对于长期只开系统代理的桌面用户，开启代理守卫能有效避免网页突然打不开的莫名断流；但如果你经常在多个代理工具之间手动切换，建议关闭它以免互相抢占控制权。"
howtoSteps:
  - name: "按操作系统与芯片架构下载安装 Clash Verge Rev"
    text: "前往官方开源发布页选择对应安装包（Windows 常规电脑选 x64、Apple Silicon Mac 选 aarch64、Linux 选 deb/rpm/AppImage），安装完成后进入设置确认内核指向 Mihomo。"
  - name: "从梯子官网获取原生 Clash/Mihomo 订阅并导入"
    text: "登录梯子服务后台复制专属 Clash 或 Mihomo 订阅链接，粘贴到 Clash Verge Rev 的“订阅”页完成拉取，并按需设置自动更新间隔与选中目标配置卡片。"
  - name: "按使用场景选择开启系统代理或 Service Mode + TUN"
    text: "轻度网页浏览直接开启 System Proxy 并将代理模式设为 Rule；涉及终端、开发工具或游戏联机时，先安装 Service Mode 服务，再关闭系统代理并开启 TUN 模式。"
  - name: "通过 Merge 或 Script 配置持久化自定义分流与 DNS 防泄露"
    text: "在“订阅”页编辑全局扩展配置（Merge）或全局扩展脚本（Script），置顶个人直连域名与大流量进程排除规则，并开启 Fake-IP 与可信加密 DNS 上游。"
  - name: "按需配置 Allow LAN 局域网共享与防火墙放行"
    text: "需要让同局域网的手机、平板或游戏主机共享代理时，开启 Allow LAN 开关、在系统防火墙放行对应端口，并在目标设备的 Wi-Fi 代理项中填入电脑内网 IP 与混合端口。"
relatedUrls:
  - "/clients/clash/"
  - "/clients/clash-for-windows/"
  - "/protocol/v2ray/"
  - "/protocol/trojan/"
  - "/routes/relay/"
  - "/tizi-tuijian-2026/"
---

在老牌桌面客户端 [Clash for Windows](/clients/clash-for-windows/) 正式退出历史舞台之后，桌面端梯子工具经历过短暂的群雄混战。有的工具界面简陋、配置项散落各处；有的依然背着沉重的 Electron 浏览器壳子，刚打开什么都没干就吃掉四五百兆内存；还有的只支持 Windows，换到 MacBook 或 Ubuntu 开发机上又要重新学一套软件。

经过两年多的社区实战筛选，**Clash Verge Rev** 凭借极其克制的资源占用、Windows/macOS/Linux 三端高度统一的现代界面，以及对 Mihomo（原 Clash Meta）内核的深度原生适配，成了目前桌面端 Clash 梯子生态里装机量最高、综合口碑最稳的主力客户端。

不过，装上软件、贴进订阅、打开开关只是用了它不到三成的功力。如果你只把它当成一个“点选节点的开关”，很容易错过它最值钱的几项工程设计：比如不用每次弹窗提权的 **Service Mode**、更新订阅绝不被冲掉的 **Merge / Script 覆写体系**、彻底杜绝本地 DNS 泄露的 **Fake-IP 精细调优**，以及把电脑瞬间变成局域网代理网关的 **Allow LAN 共享方案**。

这篇指南会从底层架构讲起，把 Clash Verge Rev 在三大桌面系统上的安装要点、核心开关逻辑、进阶规则覆写和排障技巧一次性讲透。

## 一、Clash Verge 与 Clash Verge Rev：为什么 Tauri + Mihomo 成了桌面端标配

新手在搜索下载时，经常会同时看到“Clash Verge”和“Clash Verge Rev”两个名字，甚至怀疑其中一个是不是山寨版。先把血缘关系理清楚：

原版 Clash Verge 最初是由开发者 zzzgydi 创建的开源项目，当年就以“轻量化、跨平台、原生支持 Clash Meta”在极客圈迅速走红。在原版仓库维护放缓并逐步淡出后，社区核心贡献者们在其 MIT/GPL 开源代码基础上创建了延续分支——**Clash Verge Rev**。如今全网持续高频迭代、紧跟最新 Mihomo 内核特性、修复 Windows 11 与最新 macOS 兼容性问题的，正是 Clash Verge Rev。

### 1.1 Tauri vs Electron：同样是图形壳，为什么它轻了一大截？

想要理解 Clash Verge Rev 为什么在老旧笔记本和轻薄本上同样丝滑，得看它底层的桌面应用框架：**Tauri（后端 Rust + 前端系统原生 WebView）**。

过去以 Clash for Windows 为代表的传统跨平台桌面软件，普遍基于 Electron 构建。Electron 的工作原理是把一整套完整的 Chromium 浏览器内核和 Node.js 运行时直接打包进软件安装包里。结果就是：哪怕只是画一个几页的节点列表界面，安装包动辄上百 MB，后台静默挂着也常常占用 200MB—500MB 内存。

Clash Verge Rev 选择的 Tauri 框架换了一套思路：
- **底层逻辑由 Rust 编写**：负责进程调度、系统代理注册表修改、Service Mode 通信、配置文件读写和热重载，内存安全且执行效率极高。
- **界面渲染直接复用操作系统自带的 WebView**（Windows 上复用系统内置的 Edge WebView2，macOS 上复用 WKWebView，Linux 上复用 WebKitGTK），不再重复塞进一个臃肿的 Chromium 浏览器。

落在日常体感上，就是三个直观的改善：安装包体积大幅瘦身、常驻后台内存占用通常控制在几十兆级别、并且界面响应与托盘切换极其干脆。

### 1.2 内置 Mihomo 内核：把现代协议一次配齐

正如我们在[Clash 梯子生态全解](/clients/clash/)中反复强调的，图形界面只是壳，真正决定你能连上哪些梯子线路、分流准不准的，是底层的代理内核。

Clash Verge Rev 原生内置了社区持续维护的 **Mihomo（原 Clash Meta）** 内核（并且支持在设置里随时切换正式版与 Alpha 测试版内核，或一键检查更新内核）。这意味着你不需要再像早年折腾旧版软件那样四处找二进制文件手工替换，装好 Clash Verge Rev 就能开箱即用地完整支持：
- 基于 [V2Ray / Xray](/protocol/v2ray/) 生态演进的 **VLESS + XTLS-Vision + Reality**；
- 面向弱网与高丢包跨海链路优化的 **Hysteria2** 与 **TUIC v5**；
- 经久耐用的 **[Trojan](/protocol/trojan/)**、Shadowsocks（含 2022 现代加密套件）、VMess 与 WireGuard。

同时，Mihomo 内置的 TLS/HTTP 流量嗅探（Sniffer）、二进制规则集（MRS）和精细化 DNS 策略，在 Clash Verge Rev 里都有现成的图形化或覆写入口可以直接调用。

## 二、Windows / macOS / Linux 三端安装要点与避坑细节

下载开源代理工具的铁律只有一条：**只认准项目官方开源仓库的 Releases 发布页**，绝对不要从百度搜索广告、第三方下载站或陌生网盘下载所谓的“绿色整合版”“免费内置节点版”。三大桌面系统的安装细节各有门道，提前避开下面这些小坑，能省掉一大半首次启动报错。

### 2.1 Windows 平台安装要点

1. **选对安装包架构**：
   - 99% 的常规 Intel / AMD 64 位 Windows 10/11 电脑，选择后缀为 `x64-setup.exe` 的标准安装程序（或者 `x64_portable.zip` 便携版）。
   - 如果你用的是搭载高通骁龙芯片的 Windows on ARM 笔记本，务必选择 `arm64-setup.exe`。
2. **关于 WebView2 运行时**：Windows 11 默认自带 Microsoft Edge WebView2，直接安装即可启动；少数极度精简的 LTSC 版 Windows 10 如果打开软件白屏，只需去微软官网补装一个 WebView2 Evergreen 运行时即可解决。
3. **安装路径与便携模式提醒**：建议直接装在纯英文路径下（例如默认的 `C:\Program Files\Clash Verge`）。如果你打算使用便携版放在 U 盘或非系统盘里，务必在程序根目录检查是否存在 `.config/PORTABLE` 标记文件（官方便携包已预置），这样配置数据会保存在程序同级目录，不会写进系统盘用户文件夹。
4. **Windows Defender 误报处理**：由于代理内核涉及底层虚拟网卡驱动与网络流量接管，个别杀毒软件偶尔会对新发布的内核文件产生启发式误报。只要确认是从官方开源仓库下载并核对过校验值，将其安装目录加入杀软白名单即可。

### 2.2 macOS 平台安装要点

1. **精准匹配 Apple Silicon 与 Intel 芯片**：
   - M1 / M2 / M3 / M4 系列芯片的 MacBook、Mac mini、iMac 务必下载 **`aarch64.dmg`** 版本，原生运行功耗最低；
   - 早期 Intel 芯片的老款 Mac 下载 **`x64.dmg`** 版本。
2. **解决“应用已损坏，无法打开”或“无法验证开发者”提示**：
   macOS 的 Gatekeeper 机制对未购买苹果商业开发者年费签名的开源软件一律严格拦截，看到“已损坏，建议移到废纸篓”千万别以为文件下坏了。将应用拖入 `Applications`（应用程序）文件夹后，打开 macOS 的“终端（Terminal）”，输入以下命令清除下载隔离属性并按回车（输入开机密码时屏幕不显示星号属正常现象）：
   ```bash
   sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
   ```
   执行完毕后再双击图标即可正常启动。
3. **顶部菜单栏图标与开机自启**：macOS 用户习惯把代理状态常驻在顶部状态栏，进入 Clash Verge Rev 设置即可开启状态栏显示与开机静默启动，配合系统原生的“代理”权限授权，体验非常接近原生苹果工具。

### 2.3 Linux 平台安装要点

Linux 桌面用户（Ubuntu、Debian、Fedora、Arch 等）同样拥有一等公民待遇：
- **Debian / Ubuntu 系**：直接下载 `.deb` 安装包，用 `sudo apt install ./clash-verge_*.deb` 安装，会自动补齐所需依赖库（如 `libwebkit2gtk` 和 `libayatana-appindicator`）。
- **Fedora / RHEL 系**：下载 `.rpm` 安装包，用 `sudo dnf install` 部署。
- **Arch Linux 系**：可直接通过 AUR 社区仓库安装对应维护包，或使用官方通用的 `.AppImage`。
- **Linux 开启 TUN 的权限差异**：Linux 下同样支持通过 systemd 注册 Clash Verge Service（服务模式），也可以在无需完整服务的情况下，通过 `setcap` 给 Mihomo 内核二进制赋予 `cap_net_admin` 与 `cap_net_bind_service` 能力，从而在不以 root 身份运行图形界面的前提下安全创建 `tun` 虚拟网卡。

## 三、订阅导入与基础工作流：三分钟跑通第一次连接

安装完成后第一次打开 Clash Verge Rev，界面非常清爽，左侧核心导航依次为：代理（Proxies）、订阅（Profiles）、连接（Connections）、规则（Rules）、日志（Logs）、测试（Test）和设置（Settings）。

### 3.1 导入梯子订阅的正确姿势
1. 登录你购买的梯子服务官网后台，在“订阅管理”或“一键导入”面板里找到明确标注为 **Clash** 或 **Clash Meta / Mihomo** 的订阅链接并复制。
2. 切到 Clash Verge Rev 左侧的 **订阅（Profiles）** 页面，把复制好的链接粘贴进顶部的“配置链接”输入框，点击右侧的 **导入（Import）**。
3. **订阅拉取失败时的急救开关**：如果你当前所在网络环境对梯子官网的订阅下发域名有干扰，导致直接导入超时，不要急着换软件——可以先检查服务商官网是否提供了备用订阅地址；如果手里有另一份临时能通的订阅，可以先开启代理，在订阅卡片的设置里勾选“使用代理更新（With Proxy）”再拉取。
4. **设置合理的自动更新周期**：鼠标右键点击刚导入成功的订阅卡片 → 选择 **编辑信息（Edit Info）**，可以看到 `Update Interval`（自动更新间隔，单位为分钟）。建议设为 `1440`（每 24 小时自动更新一次）或 `720`（每 12 小时一次）。既能及时同步服务商新加的节点和端口变更，又不会因为高频拉取触发服务商的防刷限流。

### 3.2 代理模式与节点选择逻辑
导入并单击选中配置卡片（卡片边框高亮代表已激活）后，切到左侧的 **代理（Proxies）** 页面：
- 顶部确认当前模式停在 **规则（Rule）**。除非你需要排查规则漏判或强制整机走单一出口，否则不要长期停留在全局（Global）模式。
- 展开你的主力策略组（常见命名为“节点选择”“Proxy”或梯子品牌名），点击右上角的闪电图标做一次延迟探测，然后**手动点选**一个响应稳定、地区符合你当前需求的节点。
- **编辑部小贴士**：延迟测试数字只代表本地到节点再到测试网址的 HTTP 握手响应时间，并非真实下载带宽，更不代表解锁能力。如果某个策略组默认停在 `自动选择（url-test）`，而你正在登录对 IP 变动极度敏感的海外银行、跨境电商后台或 AI 账号，务必手动切到一个固定地区的具体节点，避免后台每隔几分钟自动切 IP 触发风控锁号。

### 3.3 内核升级、Geo 数据库维护与 WebDAV 多机配置同步

很多用户把 Clash Verge Rev 装好之后，一年到头都不会再点开设置里的底层维护项，直到某天发现某些新出现的国内网站被误判走了代理，或者换了新电脑又要重新折腾一遍 Merge 规则。其实 Clash Verge Rev 已经把这三项运维能力做成了开箱即用的图形化按钮：

1. **Mihomo 内核版本切换与在线更新**：进入 **设置 → Clash 内核**，你会看到官方内置了 `Mihomo`（稳定发行版）和 `Mihomo Alpha`（前沿测试版）两个轨道。日常主力使用强烈建议固定在 **Mihomo 稳定版**，每隔一两个月点击一次检查更新即可获得最新的安全补丁、内存优化与协议特性；只有当你的梯子服务商上线了极其前沿的实验性传输特性、而稳定版尚未合入时，才需要临时切到 Alpha 轨道。
2. **定期更新 GeoIP 与 GeoSite 规则数据库**：分流之所以能准确识别哪些网站属于中国大陆、哪些 IP 属于海外，靠的就是本地缓存的 `geoip.dat`、`geosite.dat` 与 `country.mmdb` 数据库。互联网 IP 段和域名归属每月都在动态变动，每隔一两个月在设置里点一次“更新 GeoData”，就能大幅减少国内新建 CDN 节点或云服务被误判走代理的概率，既提速又省流量。
3. **利用内置 WebDAV 实现多台电脑无损同步**：如果你同时拥有一台公司台式机和一台家用笔记本，千万别每次改完规则都拿 U 盘或微信文件传输助手来回拷贝配置。Clash Verge Rev 在设置里原生集成了 **WebDAV 备份与恢复** 功能（支持坚果云、群晖 NAS、自建 Alist/Nextcloud 等标准 WebDAV 服务）。配置好服务器地址、账号和应用专用密码后，点击“备份”，软件会把你的所有订阅列表、全局 Merge 配置、全局 Script 脚本和核心软件设置打包加密上传；到了另一台电脑上装好 Clash Verge Rev，填入同一个 WebDAV 账号点一下“恢复”，几秒钟就能把整套工作流原样克隆过去。需要特别注意的是，备份包里包含你的梯子订阅链接与鉴权 Token，因此务必使用个人私密且开启了两步验证的网盘账号，切勿使用公开共享的 WebDAV 空间。

## 四、System Proxy 与 Service Mode（TUN）深度拆解：什么时候该开哪一个？

这是桌面端用户最容易犯迷糊的开关组合区。打开 Clash Verge Rev 左侧的 **设置（Settings）**，你会看到最核心的四个系统控制项：**系统代理（System Proxy）**、**虚拟网卡模式（TUN Mode）**、**服务模式（Service Mode）** 和 **系统代理守卫（Proxy Guard）**。

### 4.1 场景一：轻度办公与纯浏览器上网 —— 只开 System Proxy
如果你平时 90% 的海外访问都发生在 Chrome、Edge、Firefox 或 Safari 浏览器里，不需要在命令行里拉代码、也不玩海外端游，那么**单独开启 System Proxy** 就是最省心、最稳健的方案。

- **开启系统代理守卫（Proxy Guard）**：点击 System Proxy 旁边的齿轮设置图标，开启“系统代理守卫”，间隔保持默认的 10 秒即可。这样就算系统里某些国产办公软件或安全工具试图重置代理设置，Clash Verge Rev 也会在 10 秒内自动拉回来。
- **配置系统代理绕过列表（Bypass）**：同样在 System Proxy 设置弹窗里，检查绕过列表是否包含 `localhost;127.*;10.*;172.16.*;192.168.*;<local>`。如果你在公司上班，还可以把公司的内部域名（如 `*.oa.company.com`）追加进去，让浏览器访问内网系统时连本地代理端口都不经过，直接零延迟直连。

### 4.2 场景二：开发者终端、桌面 AI 客户端与跨区游戏 —— Service Mode + TUN
一旦你遇到下面任意一种情况，系统代理就力不从心了：
- 在 PowerShell、Terminal、Git Bash 里运行 `git clone`、`pip install`、`npm install`、`go get` 或 `curl` 超时；
- 电脑上安装的独立桌面应用（例如部分 AI 桌面端、Discord、Telegram、Steam 联机、Docker Desktop）不遵循系统代理；
- 需要转发 UDP 流量（如语音通话、部分游戏联机或 QUIC 流量）。

这时就需要请出 Clash Verge Rev 的王牌组合：**Service Mode + TUN Mode**。

1. **第一步：安装并启用 Service Mode**
   在设置页找到 **服务模式（Service Mode）**，点击右侧的小盾牌或“安装”按钮。Windows 会弹出 UAC 管理员授权窗口，macOS/Linux 会要求输入管理员密码。授权完成后，服务模式右侧的指示灯会变成绿色激活状态。
   *为什么要多这一步？* 如果不装服务模式，你每次想开 TUN 都必须右键软件选择“以管理员身份运行”，而且开机自启时常常因为系统安全策略被拦截。装了 Service Mode 后，Clash Verge Rev 的界面依然以安全的普通用户权限运行，只有底层极轻量的守护服务负责替 Mihomo 内核申请虚拟网卡驱动权限，从此开机无感接管。
2. **第二步：关闭 System Proxy，单独开启 TUN Mode**
   服务亮绿后，把上面的 **系统代理（System Proxy）** 关掉，然后打开 **虚拟网卡模式（TUN Mode）**。点击 TUN 旁边的齿轮图标，确认两个关键参数：
   - **堆栈模式（Stack）**：日常桌面使用推荐 **`mixed`**（TCP 走系统栈、UDP 走 gVisor 栈，兼顾高性能与兼容性）或 **`system`**；如果遇到特殊驱动兼容性问题再回退到 `gvisor`。
   - **自动设置路由（Auto Route）** 与 **自动检测出口网卡（Auto Detect Interface）**：保持开启状态，让 Mihomo 自动接管默认路由并识别你当前的物理 Wi-Fi 或有线网卡，防止流量打转形成死循环。
   - **严格路由（Strict Route）**：普通桌面端按默认即可；如果你需要同时把本机当成局域网共享网关（Allow LAN），注意根据实际连通表现决定是否关闭 Strict Route 以免拦住局域网设备进来的包。

### 4.3 混合端口机制、Windows UWP 回环豁免与快捷键效率流

除了系统代理和 TUN 两个主开关，Clash Verge Rev 设置里还有三个极具桌面端工程巧思的细节功能，用熟了能解决大量隐蔽痛点：

1. **混合端口（Mixed Port）的一口多用逻辑**：早年使用老式代理客户端时，用户必须死记硬背两个端口号——比如 `10808` 给 SOCKS5 用、`10809` 给 HTTP 用，填错一个协议就彻底连不上。Clash Verge Rev 默认开放的 `7897` 属于 **Mixed Port（混合监听端口）**，Mihomo 内核会在收到本地连接的首个数据包时自动识别它是 HTTP 代理握手还是 SOCKS5 协议握手，然后自动按对应协议解析转发。无论你在命令行里写 `http://127.0.0.1:7897` 还是在支持 SOCKS5 的软件里填 `socks5://127.0.0.1:7897`，同一个端口统统通吃。此外，如果你是从旧版 [Clash for Windows](/clients/clash-for-windows/) 迁移过来的老用户，习惯了所有脚本里的 `7890`，直接点击端口数字把它改成 `7890` 即可无缝兼容。
2. **Windows UWP 应用回环豁免工具**：Windows 10/11 上的 Microsoft Store（微软商店）、Xbox 应用、微软待办以及部分从商店安装的桌面 App 属于 UWP 沙箱应用。出于系统安全隔离策略，微软默认禁止 UWP 应用访问本机的 `127.0.0.1` 回环地址——这就导致很多只开了 System Proxy 的用户发现浏览器飞快，微软商店却死活刷不出页面。在 Clash Verge Rev 的设置页里内置了 **UWP 工具（Enable Loopback）** 一键入口，点开后勾选需要联网的商店应用并保存，即可解除它们的本地回环限制（当然，如果你直接开启了 TUN 虚拟网卡模式，流量走的是网络层网卡而非 `127.0.0.1`，也就天然不存在 UWP 回环拦截问题）。
3. **全局热键（Hotkey）与托盘快捷切换**：频繁在开发、办公、国内网银和海外查资料之间切换的用户，强烈建议进入设置里的 **热键设置**，为“切换规则模式”“切换全局模式”“切换直连模式”以及“开关系统代理”绑定顺手的组合键（例如 `Ctrl + Alt + R/G/D`）。遇到需要临时直连下载大文件或者测试某条海外网站规则时，手不用离开键盘就能瞬间完成状态切换，效率远胜每次去右下角托盘里一层层点菜单。

## 五、Merge 与 Script 覆写实战：彻底掌握“订阅自动更新，个人规则永不丢失”

很多人用 Clash 系客户端用了两三年，依然停留在“每次服务商更新订阅，自己又要重新手改一遍 YAML 文件”的原始阶段。在 Clash Verge Rev 里，**全局扩展配置（Merge）** 和 **全局扩展脚本（Script）** 是真正让你实现配置自由的核心利器。

先弄懂两者的定位区别：
- **Merge（YAML 合并覆写）**：写法最简单，适合 90% 的日常需求——比如在所有规则最前面插几条直连/代理域名、排除某个大流量下载进程、或者统一替换 DNS 配置。
- **Script（JavaScript 动态脚本覆写）**：自由度无上限，适合进阶玩家——比如用正则自动把订阅里的节点按地区（香港/日本/新加坡/美国）重新分组、自动剔除包含“倍率”“过期”“官网”字样的无效节点、或者给特定服务自动拼接自定义策略组。

这两项功能既可以作用于**全局（对所有导入的梯子订阅统一生效）**，也可以右键某一张单独的订阅卡片只对**单个订阅**生效。下面给出四份拿来就能用的实战模板：

### 5.1 Merge 实战一：置顶个人直连规则与大流量进程排除

切到 **订阅（Profiles）** 页面，点击“全局扩展配置（Merge）”卡片进入编辑器，写入如下内容并保存：

```yaml
prepend-rules:
  # 1. 排除大流量本地下载与同步软件，防止跑干梯子月流量
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,Transmission.exe,DIRECT
  - PROCESS-NAME,BaiduNetdisk.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT

  # 2. 强制公司内网或个人特定国内站点直连
  - DOMAIN-SUFFIX,internal.corp.com,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve

  # 3. 把容易被误判直连的海外工作域名强制塞进主力策略组
  # 注意：把下面的“节点选择”替换为你订阅里实际存在的策略组名称
  - DOMAIN-SUFFIX,cursor.sh,节点选择
  - DOMAIN-SUFFIX,claude.ai,节点选择
```

注意一个高频踩坑点：上面规则末尾的策略组名字（例如 `节点选择`），**必须与你当前梯子订阅里 `proxy-groups` 实际存在的组名一字不差**。如果你的梯子订阅把主力组叫 `Proxy` 或 `🚀 节点选择`，那就必须写成完全相同的名字，否则保存后会提示策略组不存在报错。

### 5.2 Merge 实战二：强制开启流量嗅探（Sniffer）提升分流精准度

有些桌面客户端或移动端共享过来的流量直接拿 IP 建立 TLS 连接，容易绕过域名分流规则。在全局 Merge 里加上一段 `sniffer` 配置，就能让 Mihomo 自动嗅探 TLS SNI 域名并重新匹配规则：

```yaml
sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"
```

### 5.3 Script 实战：用 20 行 JS 自动剔除无效信息节点并注入通用规则

如果你觉得不同梯子订阅的主力策略组名字五花八门，不想在 Merge 里写死组名，可以直接打开 **全局扩展脚本（Script）**，用 JavaScript 动态读取当前订阅的第一个策略组名称并自动插入规则，顺便过滤掉那些用来显示剩余流量的伪节点（比如名字里带“剩余流量”“套餐到期”的条目）：

```javascript
function main(config) {
  if (!config || !Array.isArray(config.proxies)) return config;

  // 1. 过滤掉仅用于展示公告或剩余流量的非真实节点
  const invalidPattern = /剩余流量|套餐到期|官网|重置|距离下次/;
  config.proxies = config.proxies.filter((p) => !invalidPattern.test(p.name));

  // 同步清理策略组里对上述无效节点的引用
  if (Array.isArray(config["proxy-groups"])) {
    const validNames = new Set(config.proxies.map((p) => p.name));
    for (const group of config["proxy-groups"]) {
      if (Array.isArray(group.proxies)) {
        group.proxies = group.proxies.filter(
          (name) =>
            !invalidPattern.test(name) ||
            validNames.has(name) ||
            name === "DIRECT" ||
            name === "REJECT"
        );
      }
    }
  }

  // 2. 自动获取首个策略组名称并置顶自定义规则
  const mainGroup =
    (config["proxy-groups"] && config["proxy-groups"][0] && config["proxy-groups"][0].name) ||
    "PROXY";

  if (!Array.isArray(config.rules)) config.rules = [];
  config.rules.unshift(
    "PROCESS-NAME,qbittorrent.exe,DIRECT",
    `DOMAIN-SUFFIX,openai.com,${mainGroup}`
  );

  return config;
}
```

保存后，这套脚本会在每次刷新或切换任意梯子订阅时自动运行，既干净又彻底解耦。

### 5.4 Merge 与 Script 的生效顺序及“运行时配置”核验技巧

当你同时在全局和单个订阅里写了多个覆写规则时，如果不清楚它们的叠加顺序，很容易出现“明明在 Merge 里改了 DNS，为什么实际没生效”的困惑。记住 Clash Verge Rev 的配置渲染管线逻辑，排错就会事半功倍：

1. **先读底稿，再叠 Merge，最后跑 Script**：Clash Verge Rev 每次激活一份订阅时，第一步是读取梯子服务商下发的原始 YAML 作为底稿；第二步按顺序合并单订阅扩展配置（Merge）与全局扩展配置（Merge），同名字段会以后者覆写前者，`prepend-rules` 则插入到规则顶部；第三步执行扩展脚本（Script），由于 JavaScript 拥有对整个配置对象的完全读写权限，Script 里的修改通常具有最高的最终裁决权。
2. **善用“查看运行时配置（Runtime Config）”一锤定音**：很多新手写完 Merge 或 Script 后，只能盲猜到底生效没生效。其实在 **订阅（Profiles）** 页面右上角或配置菜单里，直接提供了 **查看运行时配置（Runtime Config）** 的只读预览窗口——它展示的不是原始订阅，而是经过所有 Merge 合并与 Script 运算后、真正喂给 Mihomo 内核执行的最终完整 YAML。每次改完覆写规则，顺手点开 Runtime Config 搜索一下你刚加的域名或 DNS 字段，确认它确实出现在了规则列表顶部且没有任何重复冲突，就能百分之百避免“以为配好了其实没生效”的乌龙。
3. **避免在两个地方重复维护同一套规则**：最清爽的实践习惯是“**全局 Merge 管通用底盘，单订阅 Script 管特例清洗**”——把 DNS 防泄露配置、Sniffer 嗅探开关、大流量下载软件的 `PROCESS-NAME` 排除和公司内网直连统一放在全局 Merge 里；只在某家梯子订阅节点命名特别混乱或需要按地区拆策略组时，才针对该订阅单独写一个轻量 Script。这样维护起来逻辑清晰，绝不会自己把自己的配置覆盖乱套。

## 六、DNS 防泄露与 Fake-IP 进阶调优

哪怕你选了最稳的中转线路、配好了最精准的分流规则，只要 DNS 没理顺，上网依然会出现两个恼人的问题：一是打开某些海外网站前要干等两秒才出画面；二是在隐私检测页一测，海外域名解析竟然偷偷走了你本地宽带运营商的明文 DNS，造成严重的 **DNS 泄露**。

在 Clash Verge Rev 里，推荐通过全局 Merge 给 Mihomo 注入一套清晰、防污染、防泄露的分层 DNS 策略：

```yaml
dns:
  enable: true
  ipv6: false
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    "geosite:geolocation-!cn":
      - "https://1.1.1.1/dns-query"
      - "https://dns.google/dns-query"
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "localhost.ptlogin2.qq.com"
```

这段配置里藏着四个决定成败的关键细节，务必看懂它们的作用：

1. **`proxy-server-nameserver`**：专门用来解析你梯子节点本身入口域名的 DNS。把它固定指向国内加密 DoH（阿里 DNS / 腾讯 DNSPod），能确保你连接[国内中转入口](/routes/relay/)时解析到离你本地宽带最近的入口 IP，而不是绕到海外去解析国内入口。
2. **`respect-rules: true` + `nameserver-policy`**：强制让 DNS 查询也遵循你的分流规则——中国大陆域名（`geosite:cn`）走国内加密 DoH 快速解析出最近的国内 CDN 节点，看国内视频绝不卡顿；非中国大陆域名（`geosite:geolocation-!cn`）则走加密海外 DoH 并通过代理节点转发查询，彻底切断本地运营商的 DNS 窥探与污染。
3. **`fake-ip-filter`（Fake-IP 跳过列表）**：这是解决“开了 Fake-IP 导致 Windows 右下角小地球显示无网络连接”“QQ 快捷登录失效”“系统时间同步失败”的万能钥匙。把 `msftconnecttest.com`、`ntp.*.com`、`*.lan` 以及公司内网域名放进 `fake-ip-filter`，内核就会给它们返回真实 IP，既享受 Fake-IP 的零延迟防泄露，又不影响系统联网检测和内网软件。
4. **`ipv6: false`**：如果你的梯子落地节点或本地宽带对 IPv6 支持不完善，在 DNS 层关闭 IPv6 解析可以避免大量因为 IPv6 超时再回落 IPv4 引起的网页白屏卡顿。

### 6.1 实战核验：如何确认自己的配置真正做到了“零泄露、准分流”

配完 DNS 和分流规则后，千万不要凭感觉盲信“能打开网页就是配好了”。编辑部建议用下面这套三步自查法，花两分钟把真实流量路径看个明明白白：

1. **利用“连接（Connections）”面板做实时流量审计**：打开 Clash Verge Rev 左侧的 **连接** 页面，同时在浏览器里分别访问一个国内站点（比如淘宝或知乎）和一个海外站点（比如 GitHub 或维基百科）。回到连接面板，仔细看每一条记录里的 **Rule（命中规则）** 和 **Chains（代理链）** 两列：
   - 国内站点对应的代理链应当清晰显示为 `DIRECT`，且命中规则通常是 `GEOIP,CN`、`GEOSITE,cn` 或 `DOMAIN-SUFFIX`；
   - 海外站点对应的代理链应当显示为你选中的策略组及具体海外节点名称；
   - 如果你在连接面板里发现某个本该走直连的国内网盘或视频客户端出现在了海外节点链路上，立刻右键查看它的进程名（Process），回到全局 Merge 的 `prepend-rules` 里补上一条 `PROCESS-NAME` 直连规则即可止血。
2. **排查 DNS 泄露与海外解析路径**：在浏览器打开专业的 DNS 泄露检测页面执行扩展测试。理想状态下，当你的浏览器请求海外检测域名时，检测页面返回的解析服务器应当是你配置的海外 DoH 上游（如 Cloudflare、Google DNS）或海外落地节点所在机房的出口 DNS，而绝不应该出现中国大陆本地电信、联通或移动的运营商 DNS 地址。如果依然检测到本地运营商 DNS，重点检查两点：一是浏览器自身是否开启了“使用安全 DNS”并指向了国内某家 DoH 导致绕过了系统代理；二是你的全局 Merge 配置里 `dns.enable` 是否真正生效且没有因为缩进错误被内核忽略。
3. **区分 WebRTC 泄露与代理客户端边界**：不少用户在做隐私检测时，发现页面里的 WebRTC 检测项露出了自己的局域网内网 IP（如 `192.168.1.x`）甚至本地公网 IP，于是误以为是 Clash Verge Rev 漏了流量。实际上，WebRTC 是浏览器为了音视频点对点通话设计的底层协议，在仅开启 System Proxy（应用层代理）时，浏览器绕过 HTTP 代理直接走 UDP STUN 探测本地网卡是非常普遍的行为。要堵住这一环，要么在 Clash Verge Rev 里改用支持 UDP 转发的 TUN 模式，要么在 Chrome / Edge / Firefox 的隐私设置或扩展中将 WebRTC IP 处理策略限制为“禁用非代理 UDP（Disable non-proxied UDP）”。

## 七、局域网共享（Allow LAN）实战：把电脑变成全屋设备的代理入口

家里有 Nintendo Switch、PS5、Xbox、Apple TV，或者有一台不想折腾外区 Apple ID 的旧 iPad / 备用安卓机？只要它们和装了 Clash Verge Rev 的电脑连在同一个路由器 Wi-Fi 下，不需要刷软路由，3 分钟就能直接共享电脑上的梯子线路。

### 7.1 电脑端三步放行
1. **开启 Allow LAN**：打开 Clash Verge Rev 的 **设置（Settings）** → 将 **允许局域网连接（Allow LAN）** 开关打开。
2. **查清电脑的局域网 IP 与监听端口**：
   - 在设置页确认当前的混合端口（Mixed Port），Clash Verge Rev 默认为 **`7897`**。
   - 在 Windows 终端运行 `ipconfig`（macOS/Linux 运行 `ifconfig`），找到当前连着路由器的内网 IPv4 地址（常见如 `192.168.1.105` 或 `192.168.31.88`）。
   - *进阶建议*：去你家路由器的后台管理页，给这台电脑的 MAC 地址绑定一个**静态局域网 IP**，这样以后路由器重启后电脑内网 IP 不会变，手机和游戏机不用反复重填代理地址。
3. **放行系统防火墙（90% 失败都卡在这里）**：
   - **Windows 端**：打开 Windows Defender 防火墙 → 允许应用通过防火墙 → 找到 `Clash Verge` 和 `mihomo`（或 `verge-mihomo`），确保“专用网络”这一列处于勾选放行状态。或者直接新建一条入站规则，放行 TCP/UDP 的 `7897` 端口。
   - **macOS 端**：前往“系统设置 → 网络 → 防火墙 → 选项”，确认没有阻止 Clash Verge 接收传入连接。

### 7.2 移动端与游戏主机端填写方式
- **iPhone / iPad / Android**：进入当前连接的 Wi-Fi 详情页 → 滑到底部找到“配置代理 / HTTP 代理” → 改为“手动” → 服务器填入电脑的内网 IP（如 `192.168.1.105`），端口填入 `7897` → 保存即可。
- **Nintendo Switch / PS5**：进入主机“互联网设置” → 选中当前 Wi-Fi → 更改设置 → 开启“代理服务器” → 输入电脑内网 IP 与端口 `7897` → 保存并测试连接。注意通过 HTTP 代理共享时，游戏商店浏览与下载补丁加速效果极佳，但部分依赖 P2P/UDP 直连的联机对战大厅受限于 HTTP 代理本身协议特征，若需完整 UDP 联机加速，则需在路由器层部署透明代理方案。

### 7.3 局域网共享的安全红线：公共 Wi-Fi 风险与身份鉴权配置

开启 Allow LAN 虽然方便，但很多新手忽略了它背后的网络安全边界：**一旦打开 Allow LAN，你的电脑就等于向当前整个局域网广播了一扇敞开的代理大门。**

在自己家里的私有路由器下，局域网里全都是家人和自己的设备，问题不大；但如果你带着笔记本去了**咖啡馆、酒店、机场候机厅、大学校园网或大型公司共享内网**，并且忘了关掉 Allow LAN，同一网段下的任何陌生人只要用简单的端口扫描工具扫到你的内网 IP 开放了 `7897` 端口，就能直接把你的电脑当成免费跳板，肆无忌惮地白嫖你的梯子流量，甚至用你的出口 IP 进行高风险违规操作。

为了兼顾便利与安全，请务必遵守两条硬守则：
1. **离开家庭可信网络前，随手关闭 Allow LAN**：养成习惯，只在家里需要给手机或游戏主机共享时打开它，出门办公连公共 Wi-Fi 务必保持关闭（监听仅限于本机 `127.0.0.1`）。
2. **长期开启局域网共享时，给代理端口加上账号密码鉴权**：如果你在宿舍或合租屋这种半开放局域网里必须长期开启 Allow LAN，可以在全局 Merge 配置文件里加入 `authentication` 字段，为本地代理端口设置一道身份验证门禁：
   ```yaml
   authentication:
     - "myuser:StrongPass2026"
   ```
   设置完成后，只有知道这组用户名和密码的设备才能通过你的 `7897` 端口转发流量，局域网里其他陌生设备即便扫到了端口，也会立刻收到 `407 Proxy Authentication Required` 拒绝响应。同时检查设置里的“外部控制（External Controller）”是否设置了高强度随机密钥（`secret`），防止局域网他人直接访问你的内核控制端口篡改节点配置。

## 八、为 Clash Verge Rev 搭配靠谱的梯子：六家主推品牌套餐结构对比

Clash Verge Rev 免费开源、没有内置任何节点，你需要搭配一份支持 Clash/Mihomo 订阅的梯子服务。桌面端用户通常同时开着浏览器、开发终端、甚至局域网共享给手机和平板，因此在挑套餐时，重点要算清两笔账：**单 GB 流量成本**与**档位升级弹性**。

下面按梯子助手编辑部当前的主推顺序，汇总六家品牌的公开套餐资料与专属优惠码（说明：以下排序为编辑部推荐顺序，并非统一测速性能排名；各品牌的节点总数、具体国家地区列表、实测延迟、流媒体解锁详情及退款政策均未在公开基础资料中统一提供，下单前请务必以官网实时信息为准）：

| 推荐序 | 品牌名称 | 专属优惠码 | 核心公开套餐与价格梯队 | 亮点与 Clash Verge 适配定位 | 官方入口 |
| --- | --- | --- | --- | --- | --- |
| 第 1 | **光年梯** | `GNT80` | 限时年付小包 ¥89/年（月50GB，重点推荐）；基础 ¥18/月 120GB；晋级 ¥34/月 220GB；专业 ¥68/月 450GB；至尊 ¥130/月（流量未提供，以官网实时信息为准） | 年付小包折合月均约 ¥7.42，轻度办公与规则分流性价比极高；月付 120GB 起步门槛友好 | [光年梯官网](https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu) |
| 第 2 | **极连云** | `JLY888` | 限时年付 ¥96/年（月60GB，重点推荐）；基础 ¥18/月 100GB；进阶 ¥32/月 200GB；旗舰 ¥60/月 500GB；尊享 ¥122/月 1TB；不限时 ¥399/一次性 600GB（用完为止，非无限流量） | 同时兼顾年付小包、大流量低单价月付（500GB 档单 GB ¥0.12）与不限时按量备用包 | [极连云官网](https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW) |
| 第 3 | **快狸** | `kl888` | 基础 ¥15/月 50GB；小狸 ¥22/月 100GB；灵狸 ¥35/月 250GB；夜狸 ¥95/月 500GB；天狸 ¥180/月 1TB | ¥15/月低门槛试水；中间档“灵狸”（¥35/月 250GB，单 GB ¥0.14）性价比突出 | [快狸官网](https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY) |
| 第 4 | **速界** | `sujie888` | 基础 ¥15/月 50GB；极速版 ¥25/月 130GB；超速版 ¥50/月 260GB；光速版 ¥99/月 550GB；跃迁版 ¥200/月 1TB | 起步门槛低，130GB—550GB 中大流量档位过渡平缓，便于随桌面端用量灵活升降档 | [速界官网](https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w) |
| 第 5 | **边缘节点** | `xk808` | 基础套餐 ¥25/月 100GB（打折前价格 25 元/月；当前仅此一档公开套餐资料，其他以官网实时信息为准） | 套餐结构纯粹无复杂套路，记得核对优惠码 `xk808` 折后实付价 | [边缘节点官网](https://wep.edgenovaaff.com/#/?code=4wmwcLDL) |
| 第 6 | **可信云** | `kxy80` | 月付小包 ¥15/月 60GB；基础版 ¥25/月 150GB；标准版 ¥50/月 300GB；专业版 ¥100/月 600GB；旗舰版 ¥200/月 1.2TB | ¥15 小包给到 60GB 余量较宽裕；150GB 至 1.2TB 线性单价稳定在约 ¥0.163—¥0.167/GB | [可信云官网](https://everett7623.kosingaff.com//#/?code=4PQnpXx6) |

**桌面端双订阅组合思路**：对于把电脑当成核心生产力的开发者或重度办公用户，完全可以利用 Clash Verge Rev 支持多配置文件秒切的特性，采用“主力 + 备用”组合——例如以 [光年梯](/brands/guangnianti/) 或 [极连云](/brands/jilianyun/) 的限时年付小包做低成本常驻底座，或者在日常主力月付之外叠加一个极连云 600GB 不限时按量包作为应急备胎。这样即便遇到某家服务商临时调整线路，点一下订阅卡片就能 3 秒无缝切线，绝不耽误手头会议或代码提交。你也可以参考[快狸](/brands/kuaili/)、[速界](/brands/sujie/)、[边缘节点](/brands/bianyuanjiedian/)、[可信云](/brands/kexinyun/)的独立测评，以及我们的[2026 梯子推荐总榜](/tizi-tuijian-2026/)做综合权衡。

## 九、Clash Verge Rev 高频疑难排障清单

最后整理六条我们在读者反馈里出现频率最高的实战排障经验，遇到异常时按图索骥即可快速定位：

### 9.1 写入 Merge 或 Script 后，切换配置弹出红字语法报错
- **90% 是缩进或策略组名不匹配**：YAML 对缩进极其严苛，只认空格不认 Tab 键；冒号后面必须紧跟一个半角空格。另外检查 `prepend-rules` 里写的策略组名字是否和当前订阅里真实存在的策略组名称完全一致。
- **快速定位法**：点击左侧 **日志（Logs）**，把日志级别调成 `info` 或 `warning`，重新保存一次 Merge 配置，日志里会精确打印出第几行、哪个字段解析失败。

### 9.2 开启 Service Mode 失败，或点安装后指示灯依然是灰色
- 确认电脑上没有残留旧版 [Clash for Windows](/clients/clash-for-windows/) 的同名服务或第三方杀毒软件拦截了服务注册。
- 在 Windows 上可以尝试临时退出杀软防护，右键以管理员身份运行一次 Clash Verge Rev，点击“卸载服务”再重新点击“安装服务”。

### 9.3 开启 TUN 后本地局域网打印机、NAS 或路由器后台打不开
- 这是因为内网网段没有被正确排除在代理与 Fake-IP 之外。检查你的 Merge 配置里是否已经把 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 设为 `DIRECT`，并且把 `*.lan`、`*.local` 加入了 `fake-ip-filter`。

### 9.4 电脑突然无法访问国内任何网站，但软件界面显示一切正常
- 第一时间切到左侧的 **连接（Connections）** 页面，在搜索框里输入打不开的国内域名，看看它的匹配规则（Rule）和出口链（Chain）是什么：
  - 如果显示走了海外代理组，说明分流规则漏判或当前误切到了 Global 模式；
  - 如果显示 `DIRECT` 却一直超时，检查是不是本地 DNS 里的 DoH 服务器暂时抽风，或者关闭 TUN 切回直连排查本地宽带本身是否断网。

### 9.5 开启局域网共享后，手机连上代理却加载不出网页
- 依次核对三件事：电脑和手机是否连在同一个主路由子网下（访客 Wi-Fi 通常开启了 AP 隔离，互相 Ping 不通）；Windows 防火墙的“专用网络”和“公用网络”配置中是否真正放行了 `7897` 端口（很多家庭 Wi-Fi 在 Windows 里默认被识别为“公用网络”，只放行专用网络会被防火墙静默丢包）；Clash Verge Rev 的 Allow LAN 开关是否处于打开状态。

### 9.6 每次开机都要手动去点一次软件才能上网
- 进入 **设置（Settings）** → 开启 **开机自启（Auto Launch）** 和 **静默启动（Silent Start）**。如果你习惯使用 TUN 模式，务必同时启用 **Service Mode**，否则开机自启后普通用户权限无法自动拉起虚拟网卡。

## 十、结语：一套配顺的桌面客户端，值得你花半小时打磨

相比动辄上百兆的旧时代桌面代理软件，Clash Verge Rev 用 Rust + Tauri 架构和原生的 Mihomo 内核，重新定义了桌面端梯子工具应有的克制与体面。它不会在后台偷偷吃光你的内存，也不会在梯子服务商升级 VLESS Reality 或 Hysteria2 协议时掉链子。

更重要的是，当你把 Service Mode、Merge/Script 覆写模板和分层防泄露 DNS 一次性配顺之后，这套配置就成了可以伴随你跨越多台电脑、跨越不同梯子服务商的长期数字资产。以后无论换新电脑还是切换新的梯子订阅，只需导入配置文件、贴上你自己的 Merge 模板，两分钟就能恢复如初——这才是现代桌面端网络工具该有的样子。
