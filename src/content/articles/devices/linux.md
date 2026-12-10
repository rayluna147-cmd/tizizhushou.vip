---
title: "Linux 梯子完全配置指南：桌面端客户端、sing-box/Mihomo 无桌面服务、Docker/Git 代理与 TUN 透明架构"
seoTitle: "Linux梯子配置教程与客户端推荐：Clash Verge、sing-box、systemd 服务与 Docker/APT 代理实战（2026）"
description: "面向 Ubuntu、Fedora、Arch 桌面用户与无桌面服务器运维的 Linux 梯子深度指南：涵盖图形客户端横评、sing-box 与 Mihomo 二进制 systemd 托管、环境变量与 APT/Docker/Git/SSH 代理配置、TUN 与 nftables 透明代理原理及六家主推品牌预算核算。"
url: "/devices/linux/"
category: "device"
categoryLabel: "设备使用指南"
primaryKeyword: "Linux梯子"
secondaryKeywords:
  - "liunx梯子"
  - "Linux梯子客户端"
  - "Linux梯子配置教程"
  - "sing-box梯子"
targetWordCount: 10000
updatedAt: "2026-12-10"
publishedAt: "2026-12-10"
author: "梯子助手编辑部"
readingNote: "本文面向 Linux 桌面开发者与命令行/服务器环境，重点拆解多工具链代理机制与内核网络架构；文中六家品牌排序为编辑推荐顺序，并非统一测速排名。"
faqs:
  - question: "为什么我在 Ubuntu 桌面开启了系统代理，浏览器能访问海外网站，但终端里的 git、curl、apt 和 docker 依然超时？"
    answer: "Linux 桌面环境（如 GNOME 或 KDE）的系统代理只是一套桌面级配置项，仅对遵循桌面规范的浏览器或图形应用生效。命令行工具彼此独立：curl 和 git 读取 Shell 环境变量，sudo apt 默认会清空用户环境变量，而 docker pull 则由后台的 dockerd 守护进程发起。要彻底打通，要么针对各工具分别配置代理，要么直接启用 TUN 虚拟网卡在网络层接管全部进程。"
  - question: "网上搜“liunx梯子”经常看到十几年前的 Shadowsocks-Python 老教程，现在还能用吗？"
    answer: "不建议照搬。不少新手因键盘拼写习惯搜“liunx梯子”误入早期博客，那些基于旧版 Python 加密库或明文协议的方案早已停止维护，不仅在现代 Linux 发行版上频繁报依赖错误，而且抗干扰与分流能力远不如现代内核。当前 Linux 桌面端首选 Clash Verge Rev 或 v2rayN Linux 版，无桌面环境首选 sing-box 或 Mihomo 二进制文件配合 systemd 托管。"
  - question: "无桌面 Linux 服务器或 WSL2 环境下，sing-box 和 Mihomo（Clash Meta）应该怎么选？"
    answer: "如果你手头的梯子服务商直接提供 Clash YAML 订阅，且你希望少写手写配置、方便用网页端面板远程切节点，选 Mihomo 最省心；如果你熟悉 JSON 语法、追求极致的内存控制、或者需要深度定制现代传输协议（如 VLESS Reality、Hysteria2、TUIC）与复杂的 Linux 透明代理规则，sing-box 是更现代化的底座。"
  - question: "为什么配置了环境变量 http_proxy 后，docker pull 拉取海外镜像还是失败？"
    answer: "因为 docker 客户端只是向本地套接字发送指令，真正去网络上拉取镜像的是以 root 权限在后台运行的 dockerd 守护进程，它根本看不到你在当前终端里 export 的 Shell 变量。正确做法是在 /etc/systemd/system/docker.service.d/ 目录下创建 http-proxy.conf，为 dockerd 注入代理环境变量后执行 systemctl daemon-reload 并重启 Docker 服务。"
  - question: "proxychains 为什么对某些 Go 语言编写的命令行工具不起作用？"
    answer: "proxychains 的底层原理是利用 Linux 的 LD_PRELOAD 机制劫持程序对动态链接库 libc 中网络函数的调用。而大量 Go 语言工具默认采用静态编译，直接发起内核系统调用而不经过 libc，因此会完全绕过 proxychains。遇到这类工具，要么使用其自带的代理参数，要么直接开启客户端的 TUN 模式在三层路由接管。"
  - question: "在 Linux 上开启 TUN 模式后出现无法解析域名或所有流量死循环怎么排查？"
    answer: "先用 resolvectl status 检查 systemd-resolved 是否占用了本地 53 端口，必要时避免端口冲突或将客户端内置 DNS 监听在非冲突端口；其次确认 TUN 配置中已开启自动路由（auto_route）并配置了路由标记或出口绑定，确保代理核心自身发往海外服务器的流量直接走物理网卡，避免被重新吸回虚拟网卡形成路由环路。"
howtoSteps:
  - name: "按使用形态选择桌面图形端或无桌面二进制内核"
    text: "Ubuntu、Fedora、Arch 桌面用户优先安装 Clash Verge Rev 或 v2rayN Linux 版；纯命令行服务器、编译机或旁路由直接部署 sing-box 或 Mihomo 官方预编译二进制文件。"
  - name: "配置服务商订阅或标准 JSON/YAML 配置文件"
    text: "将已购梯子服务商提供的订阅地址导入图形客户端，或在无桌面环境下通过 curl 拉取配置至 /etc/sing-box/ 或 /etc/mihomo/ 目录，并使用内核自带的 check 命令校验语法。"
  - name: "通过 systemd 实现后台守护与最小权限提权"
    text: "为 sing-box 或 Mihomo 编写 systemd 服务单元文件，利用 CapabilityBoundingSet 授予 CAP_NET_ADMIN 权限，执行 systemctl enable --now 实现开机自启与异常自动拉起。"
  - name: "按需打通 Shell 环境变量、APT、Docker 与 Git 代理"
    text: "在 Shell 配置文件中封装代理开关并设置完整的 no_proxy 内网白名单，按需为 apt.conf.d、dockerd 的 systemd 扩展配置及 Git/SSH 客户端配置独立代理出口。"
  - name: "进阶启用 TUN 虚拟网卡并验证连通性与 DNS 状态"
    text: "对于不识别应用层代理的静态编译程序或全局开发环境，开启 TUN 模式并用 curl、ip route get 与日志检查确认流量按规则分流且无 DNS 泄露。"
relatedUrls:
  - "/devices/windows/"
  - "/devices/ios/"
  - "/tizi-tuijian-2026/"
  - "/tizi-buying-guide/"
  - "/routes/relay/"
  - "/protocol/v2ray/"
---

几乎每一个把主力开发环境迁到 Ubuntu、Fedora 或 Arch 的人，都经历过同一个令人抓狂的瞬间：你在桌面客户端里把 **Linux梯子** 开关拨到了开启，Chrome 顺畅打开了 GitHub 和海外技术文档，可切回终端一敲 `git clone`、`sudo apt update` 或 `docker pull`，进度条纹丝不动，半分钟后齐刷刷甩出一片 `Connection timed out`。

这并不是你的节点挂了，而是 Linux 的网络栈哲学与 Windows、macOS 截然不同。在 Linux 世界里，从来不存在一个强制所有进程服从的“全局系统代理开关”：浏览器看桌面环境的 `gsettings` 或 KDE 配置，终端命令看 Shell 环境变量，`sudo` 提权时会出于安全机制顺手把环境变量清空，而 `dockerd` 作为后台守护进程压根活在另一个隔离的上下文里。

顺带一提，平时在搜索引擎里，不少新手因为打字顺手会搜 **liunx梯子**，结果翻出一堆十年前基于老旧 Python 脚本、早已停止维护的过时教程，照着折腾半天全是依赖报错。这篇文章完全基于现代 Linux 发行版与当代代理内核架构，从桌面图形客户端选型、无桌面服务器的 **sing-box梯子** / Mihomo + `systemd` 守护部署，到 APT、Docker、Git、SSH 全工具链打通，再到 TUN 虚拟网卡与 `nftables` 透明代理底层原理，以及开发者真实流量预算与六家主推品牌套餐核算，给你一套可以直接抄作业的工程级参考手册。

---

## 一、Linux 桌面端图形客户端选型（Ubuntu / Fedora / Arch）

如果你日常使用带有 GNOME、KDE Plasma、Xfce 或 Hyprland 桌面的 Linux 工作站，完全没必要一开始就手写几百行 JSON 配置。现代 **Linux梯子客户端** 的跨平台完成度已经非常高，下面三款是当前社区维护最活跃、踩坑最少的选择。

### 1. Clash Verge Rev（基于 Mihomo 内核）

对于 80% 的 Linux 桌面用户而言，Clash Verge Rev 是最省心的第一选择。它采用 Rust + Tauri 架构开发，相比早期基于 Electron 的旧版客户端，常驻内存占用大幅下降，界面响应极其轻快。

- **发行版打包齐全**：官方 Release 页面直接提供 Debian/Ubuntu 系可用的 `.deb` 包、Fedora/RHEL 系可用的 `.rpm` 包以及通用 `AppImage`；Arch Linux 及 Manjaro 用户可以直接通过 AUR 仓库一键安装，更新维护非常顺手。
- **核心能力完备**：底层内置活跃维护的 Mihomo（原 Clash Meta）内核，原生兼容 [Shadowsocks](/protocol/ss/)、[VMess / VLESS](/protocol/v2ray/)、[Trojan](/protocol/trojan/)、Hysteria2、TUIC 等现代主流协议；直接粘贴梯子服务商的 Clash 订阅链接即可拉取节点与分流策略组。
- **桌面端 TUN 一键接管**：内置服务模式（Service Mode）管理，安装后台提权服务后，在图形界面里点一下开关就能拉起虚拟网卡接管全机流量，省去手动配置 `setcap` 或 `sudo` 启动的麻烦。

### 2. v2rayN Linux 版

如果你是从 [Windows 梯子环境](/devices/windows/) 迁移过来的老用户，对 v2rayN 的列表式交互和精细参数调节情有独钟，如今无需再寻找勉强能用的替代品。新版 v2rayN 基于跨平台框架重构，已正式提供 Linux 原生版本。

- **双内核自由切换**：同时支持 Xray-core 与 sing-box 两大核心引擎。你可以把某些节点交给 Xray 处理，把需要新型传输层协议或 TUN 接管的场景交给 sing-box，自由度极高。
- **适合习惯单节点直控的开发者**：相比 Clash 体系偏向“大一统策略组 YAML”，v2rayN 对单个节点参数的手动微调、自定义路由规则优先级以及批量真连接测速（Real Delay）更加直观。

### 3. NekoRay / NekoBox（轻量工程向）

在部分老旧硬件或极简窗口管理器（如 i3wm、Sway）环境下，基于 Qt 编写的 NekoBox 依然有一批忠实拥趸。它同样支持 sing-box 内核，界面朴素直接，启动速度极快，适合只想要一个极简本地 SOCKS5/HTTP 代理入口、不需要花哨仪表盘的极客用户。

### 三款 Linux 桌面客户端核心对比

| 对比维度 | Clash Verge Rev | v2rayN（Linux 版） | NekoBox |
| :--- | :--- | :--- | :--- |
| **底层代理内核** | Mihomo（Clash Meta） | Xray-core / sing-box | sing-box |
| **主流打包格式** | `.deb` / `.rpm` / `AppImage` / AUR | `.deb` / 压缩包 / AUR | `AppImage` / 压缩包 / AUR |
| **订阅格式强项** | 原生 Clash YAML 与规则集 | 通用 Base64 / 单节点 URI / 混合 | 通用 Base64 / 混合订阅 |
| **TUN 模式体验** | 图形化安装服务后一键开关 | 内置 TUN 开关，需配合提权 | 支持 TUN，配置偏工程化 |
| **内存与桌面适配** | Tauri 架构，轻量现代 | 中等，界面逻辑与 Win 一致 | 极轻，适配极简窗口管理器 |
| **推荐人群** | 绝大多数 Ubuntu/Fedora/Arch 桌面用户 | Windows v2rayN 老用户迁移 | 极简桌面与底层调试开发者 |

### 桌面环境代理写入差异、三大发行版特质与 Wayland 避坑

在 Linux 桌面端装好客户端后，有四个高频环境细节值得提前避开：

1. **GNOME 与 KDE 的系统代理机制不同**：点击客户端里的“开启系统代理”时，GNOME 桌面下本质上是在调用 `gsettings set org.gnome.system.proxy` 修改配置；KDE Plasma 下则是修改 `~/.config/kioslaverc`。如果你用的是平铺式窗口管理器（如 Hyprland、i3wm），本身没有 GNOME/KDE 的代理守护组件，图形界面里的“系统代理”开关往往不会对终端或部分浏览器生效，此时要么直接启动浏览器时加 `--proxy-server` 参数，要么干脆开启 TUN 模式彻底绕开桌面环境差异。
2. **Ubuntu、Fedora 与 Arch 三大体系的安装差异**：在 Ubuntu 22.04/24.04 上，如果直接下载 `AppImage` 单文件运行却双击毫无反应，多半是因为新版系统默认移除了旧版 FUSE 运行库，优先建议安装 `.deb` 原生系统包；同时要注意 Ubuntu 默认通过 Snap 打包的 Firefox 与 Chromium 处于沙盒隔离环境，有时对桌面代理变更响应迟钝，需要重启浏览器或直接切 TUN 接管。Fedora 系用户安装 `.rpm` 后，如果开启 TUN 服务模式遇到权限被拒，不要急着关闭整个系统防护，先排查 SELinux 的安全上下文审计日志，确认可执行文件位于标准路径并具备正确的标签。Arch Linux 与 Manjaro 用户通过 AUR 安装二进制预编译包最省事，但在执行系统大版本滚动更新后，偶尔需要重新拉起后台提权服务以适配新版内核模块。
3. **Wayland 会话与系统托盘、提权弹窗**：现代 Linux 桌面已大面积转向 Wayland 协议。部分老旧客户端在 Wayland 下会出现窗口缩放模糊、关闭窗口后找不到系统托盘图标，或者点击“开启 TUN 模式”却弹不出管理员密码框的情况。前者在 GNOME 桌面下只需安装并启用 `AppIndicator and KStatusNotifierItem Support` 扩展即可解决；后者通常是因为极简桌面环境没有自动启动 `polkit` 图形认证代理，补装并随会话自启对应的认证守护进程，就能恢复正常的图形化提权弹窗。相比老旧框架，采用 Tauri 架构的 Clash Verge Rev 在高分屏与 Wayland 下的适配表现明显更稳。
4. **多桌面用户切换时的端口冲突**：如果一台实验室或工作室的 Linux 主机有多个登录账号共用，甲用户的客户端已经占用了本地 `7890` 端口，乙用户登录桌面后再启动客户端就会因为端口绑定失败而报错。多人共用主机时，建议统一把代理做成系统级 `systemd` 服务，而不是每个桌面账号各起一份图形进程。

---

## 二、无桌面服务器与 CLI 环境实战：sing-box 与 Mihomo + systemd 托管

在云服务器、内网编译机、树莓派、NAS 或 Windows 下的 WSL2 终端里，根本没有图形桌面。这时强行装桌面环境纯属浪费资源，最稳妥、最符合 Unix 哲学的方案是：**单二进制代理内核 + 标准配置文件 + `systemd` 守护进程托管**。

### 1. 为什么 sing-box 是现代无桌面环境的首选底座？

提到 **sing-box梯子**，很多运维工程师对它的评价是“把过去碎片化的代理工具统一成了一个干净的现代工程底座”。相比早期需要分别维护 Shadowsocks、V2Ray、Trojan 多个二进制文件的混乱局面，sing-box 具备三个显著优势：

- **单文件零依赖**：下载解压后只有一个几十分钟就能上手的单一可执行文件，不依赖 Python、Node.js 或庞杂的动态库，丢进 `/usr/local/bin/sing-box` 就能跑。
- **全协议栈原生覆盖**：从经典的 Shadowsocks、VMess、VLESS、Trojan，到基于 QUIC 的 Hysteria2、TUIC，再到 WireGuard，全部原生内置且性能开销极低。
- **结构化 JSON 与现代路由**：配置结构严格遵循 `log`、`dns`、`inbounds`（入站）、`outbounds`（出站）、`route`（分流路由）五大区块，逻辑像写代码一样清晰，且支持 `sing-box check -c /etc/sing-box/config.json` 在重启服务前静态校验语法，避免一个逗号写错把线上服务搞崩。

一个典型的无桌面本地混合代理入站（同时提供 HTTP 与 SOCKS5 监听在 `127.0.0.1:7890`）骨架思路如下：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "inbounds": [
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890
    }
  ],
  "outbounds": [
    {
      "type": "direct",
      "tag": "direct"
    }
  ]
}
```

在实际部署时，只需将你的节点参数（或转换好的 sing-box 订阅配置）填入 `outbounds` 并在 `route` 中挂上国内外分流规则即可。**安全提醒**：无桌面服务器如果只给本机终端使用，`listen` 务必绑定 `127.0.0.1`，**切忌绑定 `0.0.0.0` 暴露在公网 IP 上**，否则几分钟内就会被全网扫描器发现并当成免费开放代理刷爆流量甚至引发合规风险。

### 2. 无桌面使用 Mihomo（Clash Meta）复用现成 YAML 订阅

如果你不想手动维护 sing-box 的 JSON 字段，而你购买的梯子服务商已经提供了完善的 Clash YAML 订阅链接，那么在无桌面 Linux 上直接跑 `mihomo` 二进制文件会省事得多：

1. 将下载好的 `mihomo` 可执行文件放入 `/usr/local/bin/mihomo` 并赋予执行权限（`chmod +x`）。
2. 创建配置目录 `/etc/mihomo`，用 `curl -L -o /etc/mihomo/config.yaml "你的订阅链接"` 拉取配置文件。
3. 在 `config.yaml` 中保留 `external-controller: 127.0.0.1:9090` 与 `secret: "你的高强度密钥"`。
4. 需要切换节点或查看实时流量时，在自己本地电脑通过 SSH 端口转发（`ssh -L 9090:127.0.0.1:9090 user@server`）将服务器的控制端口映射回本地，再用浏览器打开本地托管的面板前端（如 Metacubexd）就能像操作桌面软件一样可视化管理远程服务器上的节点。
5. 配合一个极简的 `systemd timer` 或 `crontab` 定时任务，每周自动拉取一次最新订阅并先测试配置合法性再平滑重载服务。

### 3. 编写规范的 systemd 服务单元（最小权限原则）

在生产环境或长期运行的 Linux 主机上，千万不要用 `nohup sing-box run &` 或开着 `tmux` 裸跑代理进程——一旦机器重启或进程意外 OOM 退出，代理就彻底失联了。标准做法是交给 `systemd` 托管。

以 `sing-box` 为例，创建 `/etc/systemd/system/sing-box.service`：

```ini
[Unit]
Description=sing-box proxy service
Documentation=https://sing-box.sagernet.org
After=network.target nss-lookup.target network-online.target

[Service]
User=sing-box
Group=sing-box
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
ExecStart=/usr/local/bin/sing-box run -c /etc/sing-box/config.json
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=infinity

[Install]
WantedBy=multi-user.target
```

这份配置里藏着两个非常实用的运维细节：
- **非 root 最小权限运行**：通过 `User=sing-box`（提前用 `useradd -r -s /usr/sbin/nologin sing-box` 创建系统无登录用户）配合 `AmbientCapabilities` 仅授予操作虚拟网卡和绑定端口所需的 `CAP_NET_ADMIN` 等权限，即便代理程序本身出现漏洞，也能最大程度隔离系统风险。
- **文件句柄放开**：`LimitNOFILE=infinity` 防止高并发下载或多人旁路由场景下撞破默认 1024 个文件描述符上限导致 `too many open files` 断流。

保存后依次执行：
- `sudo systemctl daemon-reload`（重载单元配置）
- `sudo systemctl enable --now sing-box`（设置开机自启并立即启动）
- `sudo systemctl status sing-box` 与 `journalctl -u sing-box -f`（检查运行状态与实时日志）

### 4. sing-box 规则集轻量化与低配主机内存控制

在树莓派、单板机或内存仅有 512MB 至 1GB 的轻量 Linux 服务器上跑代理，最怕的不是带宽不够，而是规则引擎把内存吃光触发系统 OOM 杀进程。早期代理工具习惯把整个庞大的 GeoIP 和 GeoSite 数据库一次性全量加载进内存，光规则数据就可能占掉上百兆空间。

新版 **sing-box梯子** 架构引入了编译后的二进制规则集（SRS 规则集），你可以只按需订阅和加载真正用得到的几份精简规则（例如常见海外开发站点、中国大陆域名直连、中国大陆 IP 段直连），内核会以极紧凑的树状结构常驻内存，整套代理服务的物理内存占用往往能稳稳压在几十兆以内。配合配置中定时拉取远程规则集缓存到本地磁盘，即便某次机器重启时网络尚未完全就绪，sing-box 也能直接读取本地缓存完成启动，不会陷入“没网拉不到规则、没规则又连不上网”的鸡生蛋死锁。

### 5. WSL2 混合开发环境的网络拓扑与代理互通

还有一大批开发者并非在物理机上裸装 Linux，而是在 Windows 11 上通过 WSL2 运行 Ubuntu 或 Arch 进行日常编码。WSL2 本质上是一台运行在轻量级虚拟机里的完整 Linux 内核，它的代理打通路径取决于你选用的网络模式：

- **传统 NAT 模式**：WSL2 拥有独立的虚拟子网，此时在 WSL2 终端里填写 `127.0.0.1:7890` 是连不上 Windows 宿主机客户端的。必须先在宿主机客户端中开启“允许局域网连接”，再在 WSL2 内读取宿主机虚拟网关地址（通过解析默认网关路由获取），并将 Windows 防火墙对 WSL 虚拟网卡入站方向放行对应代理端口，才能把 WSL2 终端流量导给宿主机代理。
- **新版镜像网络模式（Mirrored Mode）**：在 Windows 11 较新版本中，只需在用户目录的 `.wslconfig` 文件里启用镜像网络模式与自动代理同步，WSL2 就能直接与 Windows 共享同一套回环网络命名空间，既可以直接访问 `127.0.0.1` 上的宿主机代理端口，也能顺畅复用宿主机的 TUN 分流隧道，彻底告别每次重启电脑都要重新抓网关 IP 的折腾。

### 6. 二进制校验与“先验后换”的订阅自动更新防翻车机制

在无桌面 Linux 主机上运维代理服务，有两个极其容易被忽视的安全与稳定性习惯：

- **拒绝来路不明的一键脚本**：网上流传着大量不知名的“Linux 梯子一键安装脚本”，动辄要求以最高权限直接从陌生域名拉取并执行。在存有代码仓库、SSH 密钥或业务数据的开发机上，这无异于主动敞开后门。规范做法是直接从 `sing-box` 或 `mihomo` 的官方发布页下载对应处理器架构（常见的 `amd64` 或树莓派/国产芯片使用的 `arm64`）的压缩包，核对官方校验哈希无误后再手动放进系统目录。
- **订阅更新必须做到“先下载、再校验、最后原子替换”**：很多运维同学喜欢在定时任务里直接把订阅链接覆盖写入正在运行的正式配置文件，随后立刻重启服务。一旦某天梯子服务商的订阅接口临时返回了一段网页报错代码或空白文件，你的正式配置就被直接冲毁，代理服务瞬间彻底挂掉。更稳健的更新流是先拉取到临时目录，校验文件非空且调用内核自带的语法检测参数验证通过后，再原子替换正式配置并平滑重载服务；如果检测失败则直接丢弃临时文件并保留旧配置继续运行。这套小小的防御逻辑，能让一台无人值守的 Linux 服务器连续稳定运行数月不掉线。

---

## 三、终端工具链全打通：环境变量、proxychains 与 APT / Docker / Git / SSH 实战

把代理核心在本地 `127.0.0.1:7890` 跑起来之后，接下来才是 **Linux梯子配置教程** 里最见功力的部分：让你的整个研发工具链听话地走代理，同时绝不误伤内网服务。

### 1. Shell 环境变量代理与 `no_proxy` 防误伤铁律

绝大多数开源命令行工具（`curl`、`wget`、`pip`、`npm`、`go`、`cargo` 等）都会读取当前终端的代理环境变量。但 Linux 生态里有一个历史遗留坑：**不同程序对环境变量的大小写敏感度并不统一**，有些只认小写 `http_proxy`，有些只认大写 `HTTP_PROXY`。

为了彻底省心，建议在 `~/.bashrc` 或 `~/.zshrc` 里封装一对一键开关函数，同时写入大小写变量，并且**必须加上完整的 `no_proxy` 内网直连白名单**：

```bash
proxy_on() {
  local addr="http://127.0.0.1:7890"
  export http_proxy="$addr"
  export https_proxy="$addr"
  export all_proxy="socks5://127.0.0.1:7890"
  export HTTP_PROXY="$addr"
  export HTTPS_PROXY="$addr"
  export ALL_PROXY="socks5://127.0.0.1:7890"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  export NO_PROXY="$no_proxy"
  echo "Terminal proxy enabled -> $addr"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Terminal proxy disabled"
}
```

为什么要把 `no_proxy` 写得这么严密？因为如果你忘了排除 `127.0.0.1` 和 `192.168.0.0/16`，当你在本地调试微服务、调用本机运行的 Ollama/vLLM 接口或连接公司内网 GitLab 时，请求会被错误地先发给代理核心绕一圈，轻则延迟飙升，重则直接 502 报错。

### 2. `proxychains-ng`：治服不认环境变量的顽固工具

总有一些老牌或小众命令行程序压根不读取 `http_proxy`。这时可以安装 `proxychains4`（即 `proxychains-ng`），编辑 `/etc/proxychains.conf`，将末尾的代理池改为 `socks5 127.0.0.1 7890`，并确保开启 `proxy_dns` 防止本地 DNS 污染。之后只需在原命令前加上 `proxychains4` 前缀（例如 `proxychains4 curl https://ipinfo.io`）即可强行接管。

但必须清楚它的底层边界：`proxychains4` 依靠 `LD_PRELOAD` 拦截动态链接库 `libc` 的网络函数。对于 **Go 语言静态编译的二进制程序**（没有链接 `libc`）、以及带有 SUID 权限位的程序，`proxychains4` 会彻底失效。遇到这类场景，不要死磕 `proxychains`，直接切到第四节的 TUN 模式才是正解。

### 3. APT 与 DNF 包管理器：破解 `sudo` 环境变量清空坑

新手在终端里敲完 `proxy_on`，紧接着执行 `sudo apt update`，发现依然卡死。原因在于 `/etc/sudoers` 默认启用了 `env_reset`，执行 `sudo` 时系统会出于安全考虑把你当前用户的 `http_proxy` 全部抹掉。

- **临时方案**：使用 `sudo -E apt update`（`-E` 表示保留当前用户环境变量），但部分严格安全策略的主机可能会禁用 `-E`。
- **最规范的持久化方案（Debian / Ubuntu）**：新建独立配置文件 `/etc/apt/apt.conf.d/99proxy`，写入：

```text
Acquire::http::Proxy "http://127.0.0.1:7890/";
Acquire::https::Proxy "http://127.0.0.1:7890/";
```

这样以后无论怎么执行 `sudo apt update` 或 `apt install`，包管理器都会稳定走代理（如果日常只希望部分海外源走代理、国内清华/阿里镜像站走直连，也可以按域名精确写成 `Acquire::http::Proxy::download.docker.com "http://127.0.0.1:7890/";`，做到零浪费）。Fedora / RHEL 系用户则直接在 `/etc/dnf/dnf.conf` 中添加一行 `proxy=http://127.0.0.1:7890` 即可。

### 4. Docker Engine 代理：区分 `dockerd` 拉取镜像与容器内访问

这是 Linux 开发者踩坑率排第一的场景。你必须把 Docker 的网络拆成两层看：

- **第一层：`docker pull` 拉取镜像（由后台 `dockerd` 守护进程发起）**
  在终端里设置 `export http_proxy` 对 `docker pull` 毫无作用。正确做法是为 `docker.service` 创建 `systemd` 扩展目录并写入代理配置：

```bash
sudo mkdir -p /etc/systemd/system/docker.service.d
```

创建 `/etc/systemd/system/docker.service.d/http-proxy.conf`：

```ini
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
```

保存后执行 `sudo systemctl daemon-reload` 和 `sudo systemctl restart docker`，再运行 `docker info | grep -i proxy` 确认已生效。

- **第二层：`docker build` 构建阶段与容器内部网络**
  容器内部拥有独立的网络命名空间，容器里的 `127.0.0.1` 指的是容器自己，而不是宿主机！因此如果想在构建镜像或容器运行时复用宿主机代理，可以在宿主机客户端允许局域网/Docker 网桥（如 `172.17.0.1`）访问，然后在构建时通过 `--build-arg HTTP_PROXY=http://172.17.0.1:7890` 传入，或在运行容器时使用 `--network host`（仅限信任的本地开发容器）。

### 5. Git 与 SSH：按域名精准分流，不拖慢内网代码库

很多研发同事不敢给 Git 配全局代理，因为一旦配了全局 `http.proxy`，拉取公司内网 GitLab 或国内 Gitee 仓库就会报错。Git 原生支持**按域名匹配代理**，只让 GitHub 走梯子：

```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7890
```

如果你习惯用 SSH 方式（`git@github.com:user/repo.git`）推拉代码，环境变量 `http_proxy` 对 SSH 完全无效。此时需要编辑 `~/.ssh/config`，借助 `nc`（OpenBSD netcat）的 `ProxyCommand` 让 SSH 隧道穿过本地 SOCKS5 代理；如果遇到某些严苛公司防火墙拦截了 22 端口，还可以顺手切换到 GitHub 官方提供的 443 端口 SSH 入口：

```text
Host github.com
  HostName ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p
```

这样配置之后，无论是 `git push`、`git pull` 还是连接海外跳板机，都能丝滑穿透，同时你内网的其他 `Host` 条目完全不受干扰。

### 6. 主流语言包管理器与 VS Code 远程开发协同策略

把终端代理配通之后，很多开发者会顺手把所有依赖下载全部扔给梯子，结果月底一看账单吓一跳——单单跑了几个深度学习环境重建或者重装了几次前端项目依赖，上百 GB 流量瞬间蒸发。在 Linux 研发环境里，真正聪明的做法是**“公共开源库走国内高校/大厂镜像直连，海外独占资源走代理”**：

- **Python（pip / uv / conda）与 Node.js（npm / pnpm）**：绝大多数通用三方库在国内镜像站都有毫秒级同步。平时应保持默认镜像源直连，不消耗一丁点梯子流量；只有在拉取国内镜像尚未同步的最新测试版包、下载 GitHub Release 上的预编译二进制文件，或者拉取特定海外私有制品库时，再在当前终端临时执行 `proxy_on` 或通过命令行参数指定代理。
- **Go 模块与 Rust 工具链**：Go 语言虽然可以配国内代理镜像站，但一旦项目里引用了海外私有仓库，就必须把私有域名写进豁免清单并走 SSH 或 HTTPS 代理拉取；Rust 的 `rustup` 与 `cargo` 在更新工具链和拉取底层加密组件源码时对网络稳定性要求极高，遇到国内镜像同步滞后，临时开启代理配合稳定的 [中转线路](/routes/relay/) 往往能一次性跑通编译。
- **根治 VS Code / Cursor 远程 SSH 连接卡死**：如果你经常用本地电脑通过 Remote-SSH 插件连接一台国内无桌面 Linux 编译机，大概率遇到过进度条永远卡在“正在远程主机上下载服务端组件”的窘境。原因在于远程 Linux 主机默认会直接去微软海外分发节点拉取上百兆的服务端压缩包，而你的本地电脑开了梯子并不会自动帮远端服务器下载文件。解决思路很清晰：要么先在远端 Linux 服务器上用本文第二节的方法跑起 `sing-box` 或 `mihomo`，并在远端用户的环境变量或配置文件中为下载命令放行代理；要么在本地代理环境下提前把对应版本提交哈希的服务端包拉下来，通过内网拷贝进远端用户目录完成离线部署。只要打通这一步，后续在远端安装各类海外插件也会一并顺畅。

---

## 四、TUN 虚拟网卡与 nftables 透明代理架构深度剖析

当你嫌逐个配置 APT、Docker、Git、Python、Java、Rust 工具链太繁琐，或者你需要让本机的 KVM 虚拟机、Go 静态程序以及整个局域网设备都无感分流时，就需要从应用层代理升级到网络层的 **TUN 模式** 或 **Linux 透明代理（Transparent Proxy）**。

### 1. TUN 虚拟网卡底层工作流与三大防坑要点

TUN 模式的本质，是代理内核（sing-box 或 Mihomo）向 Linux 内核的 `/dev/net/tun` 字符设备申请注册一块虚拟的三层网卡（通常叫 `tun0` 或 `singbox_tun`），并自动向系统路由表插入高优先级策略路由，把本机所有发往外部的 IP 数据包统统引流进这块虚拟网卡。随后，代理核心在用户态用内置 TCP/IP 协议栈（常见有 `system`、`gvisor` 或 `mixed` 栈）还原连接，按分流规则决定是加密发往海外节点，还是直接送出物理网卡。

在 Linux 上开 TUN，有三个决定成败的底层细节：

1. **避免路由环路（Routing Loop）**：代理核心自己发往海外代理服务器的加密数据包，如果也被默认路由吸回 `tun0`，整个网络会在毫秒间陷入死循环卡死。现代 sing-box 与 Mihomo 通过 `auto_route: true` 和内核 `fwmark`（防火墙数据包标记）或 `default_interface` 绑定物理出口网卡来自动避开环路。切记不要在开启 `auto_route` 后又手动乱删 `ip rule` 策略表。
2. **`systemd-resolved` 的 53 端口冲突**：Ubuntu、Fedora 与多数现代发行版默认由 `systemd-resolved` 监听在 `127.0.0.53:53` 处理本机 DNS。当 TUN 模式尝试劫持 DNS 请求或启用 Fake-IP 防止本地 DNS 泄露时，如果配置不当把内置 DNS 直接强绑到 `0.0.0.0:53`，就会因为端口已被占用而启动失败。稳妥做法是利用 TUN 模式的 `hijack-dns`（直接劫持发往 53 端口的包交给内置 DNS 引擎，无需抢占系统端口），或者在 `/etc/systemd/resolved.conf` 中明确协调好上游解析链。
3. **协议栈选择（`system` vs `gvisor`）**：在纯 Linux 环境下，如果你对吞吐性能和低 CPU 占用有较高要求，`system` 或 `mixed`（TCP 走内核系统栈、UDP 走 gVisor 栈）通常比纯 `gvisor` 栈吞吐表现更好；但如果系统内核版本极老或遇到复杂的容器网桥转发冲突，`gvisor` 栈的隔离性与兼容性反而更省心。

### 2. 旁路由与透明网关进阶：TPROXY + nftables

如果你把一台闲置的迷你主机、树莓派或软路由刷成 Debian/Ubuntu/Arch Linux 当作家庭或工作室的透明代理网关，让局域网里的手机、电视、游戏机无需安装任何客户端就能直接按规则分流，那么 **TPROXY + `nftables`** 是当下最标准的现代架构。

- **为什么抛弃老旧的 `REDIRECT` 而选择 `TPROXY`？** 早年很多教程教人用 `iptables -j REDIRECT`，但 `REDIRECT` 本质上是 NAT 改写，只支持 TCP 流量，无法优雅转发 UDP（导致 DNS、游戏语音与 QUIC 协议受限）。而 Linux 内核原生的 `TPROXY` 模块无需改写数据包头即可同时把 TCP 和 UDP 流量透明交给本地监听的 sing-box / Mihomo `tproxy` 入站端口，性能损耗更低、协议完整性最好。
- **为什么优先拥抱 `nftables`？** Debian 12+、Ubuntu 22.04+、Fedora 与 Arch 已全面将底层防火墙框架切换为 `nftables`。相比 `iptables` 需要维护繁琐的多张链条且在大规模 IP 段集合（如国内大陆 IP 段白名单）匹配时性能线性下降，`nftables` 原生内置高效的 `set` 集合数据结构，规则文件结构化、原子化加载，不会在重载规则瞬间出现断网空窗期。配合开启内核转发参数 `net.ipv4.ip_forward = 1` 与策略路由表，一台百元级 Linux 小主机就能稳稳撑起整个工作室的透明分流。

### 3. 双栈 IPv6 泄露防线与旁路由防锁死加固

在家庭宽带与高校校园网普遍下发原生公网 IPv6 地址的今天，Linux 透明代理与 TUN 模式最隐蔽的翻车点就是 **IPv6 旁路泄露**。

现代浏览器与命令行工具普遍内置了“快速回退（Happy Eyeballs）”算法：当一个海外域名同时返回 IPv4 和 IPv6 记录时，系统会优先尝试建立 IPv6 连接。如果你的 TUN 虚拟网卡或 `nftables` 规则只接管了 IPv4 流量，而你选用的海外节点又不支持 IPv6 出口，那么本机发起的 IPv6 请求就会直接绕过代理隧道从本地物理网卡裸奔出去——轻则导致网页反复转圈超时，重则直接把本地真实的宽带 IPv6 地址暴露给对端站点。

工程上有两种干净的应对策略：
- **策略一：在客户端 DNS 分流层按需拦截 AAAA 记录**。如果你购买的梯子服务商节点以 IPv4 为主，直接把代理出站的域名解析策略设为仅请求 IPv4（优先 IPv4 / 屏蔽海外域名的 AAAA 返回），同时保留国内直连域名的双栈解析。这样既不影响访问国内网站的 IPv6 速度，又彻底杜绝了海外流量的双栈超时与泄露。
- **策略二：TUN 与 `nftables` 全双栈接管**。在确认海外节点支持稳定 IPv6 出口的前提下，为虚拟网卡同时分配 IPv4 与 IPv6 私有隧道地址，并在防火墙策略表中同步接管 `inet` 族（同时覆盖 IPv4 与 IPv6）流量。

最后给准备把 Linux 主机改造成全屋透明网关的运维玩家一条血泪教训：**永远先留好退路再加载防火墙规则**。在远程 SSH 调试 `nftables` 透明代理脚本时，务必在脚本最前方显式放行局域网网段的管理端口（例如 SSH 端口与代理控制面板端口），防止一条错误的转发规则瞬间把你踢出 SSH 连接。更稳妥的习惯是在测试新规则前，用定时命令设一个三分钟后的自动清空规则保险任务，确认网络完全畅通后再取消定时任务，把改配置写进开机持久化文件。

---

## 五、Linux 开发者流量模型与六家主推品牌套餐经济核算

Linux 用户的流量曲线和纯手机用户完全不同：看网页文字消耗极小，但一旦开始拉取 Docker 镜像、同步海外源码仓库、更新大型系统发行版包或下载开源模型权重，单日几十 GB 的瞬时吞吐司空见惯。

### 1. 开发者与运维三类典型流量预算

- **纯代码与文档检索型（月均 30GB — 60GB）**：平时主要 `git clone` 常规项目、查 StackOverflow / 官方文档、终端调用海外 AI API 或使用编程助手。年付小包或 50GB—60GB 入门月付档完全够用。
- **全栈开发与常规容器构建型（月均 120GB — 260GB）**：频繁 `docker pull` 基础镜像、`npm/pip/cargo` 拉取海外依赖、偶尔同步大仓库或远程拉取测试环境数据。建议从 100GB—250GB 档位起步，给突发构建留出余量。
- **AI 研发、大镜像与多机旁路由型（月均 450GB — 1TB+）**：频繁从 HuggingFace 拉取模型文件、多台编译机或家庭局域网共用一台 Linux 透明网关。这类场景必须关注大流量档位的单 GB 边际成本，直接上 500GB—1.2TB 档位最划算。

### 2. 六家主推品牌套餐经济参考（按编辑推荐顺序）

下面严格按照梯子助手编辑部当前推荐顺序，汇总六家主推品牌的官方公开套餐、折前单 GB 数学核算与对应优惠码。**特别声明：以下排序为编辑推荐顺序，并非统一测速性能排名；各品牌节点数量、服务器国家分布、协议支持清单、流媒体解锁与在线设备数等未提供项，均以官网实时公布为准。**

#### 第 1 位：光年梯（优惠码：`GNT80`）

- **官方入口**：[https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu](https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu)（详情可参阅 [光年梯深度测评](/brands/guangnianti/)）
- **公开套餐与折前单价拆解**：
  - **限时年付小包（重点推荐）**：¥89/年，每月 50GB（全年 600GB），折合月均约 **¥7.42/月**，单 GB 成本约 **¥0.148**。对于只用 Linux 查技术文档、同步轻量代码和调用 AI 接口的程序员，长期挂在终端里几乎没有成本感知。
  - **基础套餐**：¥18/月 120GB（¥0.150/GB），常规全栈开发甜点档。
  - **晋级版**：¥34/月 220GB（约 ¥0.155/GB），适合频繁拉取 Docker 镜像与多端共用。
  - **专业版**：¥68/月 450GB（约 ¥0.151/GB），面向重度研发与局域网透明代理。
  - **至尊版**：¥130/月（该档位具体流量额度未提供，购买前请以官网实时信息为准）。
- **Linux 适配建议**：结账时填入优惠码 `GNT80`。从单价曲线看，光年梯从年付小包到专业版单 GB 价格高度稳定在 0.15 元附近，按需选档即可。

#### 第 2 位：极连云（优惠码：`JLY888`）

- **官方入口**：[https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW](https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW)（详情可参阅 [极连云深度测评](/brands/jilianyun/)）
- **公开套餐与折前单价拆解**：
  - **限时年付套餐（重点推荐）**：¥96/年，每月 60GB（全年 720GB），折合月均 **¥8.00/月**，单 GB 成本约 **¥0.133**。
  - **不限时套餐**：¥399 一次性买断 600GB（约 ¥0.665/GB），**用完为止，明确不是无限流量**。对于只在偶尔需要拉取海外构建依赖、或者作为公司内网构建服务器长期应急备用的 Linux 环境，不按月清零的特性非常实用。
  - **基础套餐**：¥18/月 100GB（¥0.180/GB）。
  - **进阶套餐**：¥32/月 200GB（¥0.160/GB）。
  - **旗舰套餐**：¥60/月 500GB（¥0.120/GB），中大流量段单价极有竞争力。
  - **尊享套餐**：¥122/月 1TB（约 ¥0.119/GB，按 1024GB 计），适合重度 AI 数据集拉取与多设备旁路由。
- **Linux 适配建议**：下单前核验优惠码 `JLY888`。高流量研发用户重点看旗舰 500GB 与尊享 1TB 两档，低频服务器备用则优先评估不限时 600GB 方案。

#### 第 3 位：快狸（优惠码：`kl888`）

- **官方入口**：[https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY](https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY)（详情可参阅 [快狸深度测评](/brands/kuaili/)）
- **公开套餐与折前单价拆解**：
  - **基础套餐**：¥15/月 50GB（¥0.300/GB），低门槛月付试水档，方便先在本地 Linux 跑通订阅与分流脚本。
  - **小狸**：¥22/月 100GB（¥0.220/GB）。
  - **灵狸**：¥35/月 250GB（¥0.140/GB），该档单 GB 价格显著优于其他档位，是快狸系列里最契合全栈开发者的核心性价比档。
  - **夜狸**：¥95/月 500GB（¥0.190/GB）。
  - **天狸**：¥180/月 1TB（约 ¥0.176/GB）。
- **Linux 适配建议**：使用优惠码 `kl888`。如果日常月耗超过 120GB，直接跳到 ¥35/月 250GB 的灵狸档最划算。

#### 第 4 位：速界（优惠码：`sujie888`）

- **官方入口**：[https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w](https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w)（详情可参阅 [速界深度测评](/brands/sujie/)）
- **公开套餐与折前单价拆解**：
  - **基础套餐**：¥15/月 50GB（¥0.300/GB）。
  - **极速版**：¥25/月 130GB（约 ¥0.192/GB）。
  - **超速版**：¥50/月 260GB（约 ¥0.192/GB）。
  - **光速版**：¥99/月 550GB（¥0.180/GB）。
  - **跃迁版**：¥200/月 1TB（约 ¥0.195/GB）。
- **Linux 适配建议**：结账输入优惠码 `sujie888`。速界的 130GB、260GB 与 550GB 档位阶梯清晰，适合流量波动可预测的研发工作站按需选配。

#### 第 5 位：边缘节点（优惠码：`xk808`）

- **官方入口**：[https://wep.edgenovaaff.com/#/?code=4wmwcLDL](https://wep.edgenovaaff.com/#/?code=4wmwcLDL)（详情可参阅 [边缘节点深度测评](/brands/bianyuanjiedian/)）
- **公开套餐与折前单价拆解**：
  - **基础套餐**：¥25/月 100GB（打折前价格 25 元/月，折合 ¥0.250/GB）。
- **重要说明**：当前仅公开基础套餐这一档资料，不存在其他未披露的套餐档位；最新可用方案与使用优惠码 `xk808` 后的折后实付价格请以官网实时页面为准。100GB 额度适合单台 Linux 笔记本日常编码与文档查阅。

#### 第 6 位：可信云（优惠码：`kxy80`）

- **官方入口**：[https://everett7623.kosingaff.com//#/?code=4PQnpXx6](https://everett7623.kosingaff.com//#/?code=4PQnpXx6)（详情可参阅 [可信云深度测评](/brands/kexinyun/)）
- **公开套餐与折前单价拆解**：
  - **月付小包**：¥15/月 60GB（¥0.250/GB）。
  - **基础版**：¥25/月 150GB（约 ¥0.167/GB）。
  - **标准版**：¥50/月 300GB（约 ¥0.167/GB）。
  - **专业版**：¥100/月 600GB（约 ¥0.167/GB）。
  - **旗舰版**：¥200/月 1.2TB（约 ¥0.163/GB，按 1228.8GB 计）。
- **Linux 适配建议**：结账核验优惠码 `kxy80`。可信云的 150GB、300GB、600GB 到 1.2TB 全线维持线性单价，对于需要超 1TB 大流量拉取镜像与数据集的开发者，旗舰版 1.2TB 提供了较大的单月吞吐空间。

如果想结合多平台（例如同时有 Linux 工作站与 [iOS 移动端](/devices/ios/)）做全局对比，或者进一步了解中转线路与直连线路的底层差异，可延伸阅读 [2026 梯子推荐总榜](/tizi-tuijian-2026/)、[梯子选购避坑指南](/tizi-buying-guide/) 与 [中转梯子线路原理解析](/routes/relay/)。

### 3. Linux 主力机与备用构建机的组合选型思路

把套餐账算清楚之后，实际落地时可以按你的机器数量与使用节奏做更精细的组合，而不是无脑买最贵的一档：

- **单人日常开发（笔记本 Linux + 手机）**：优先按月均真实消耗选一档主力月付（如 100GB—250GB 档），把公共开源镜像源配成国内直连，只让真正受限的海外源走代理，一个月往往花不到一杯咖啡的钱；如果平时仅查文档与调接口，光年梯的 ¥89/年 限时年付小包或极连云的 ¥96/年 限时年付套餐已经绰绰有余。
- **主备分离，防止关键发版日掉链子**：靠跨境网络吃饭的独立开发者或运维工程师，切忌把所有鸡蛋放在单一订阅里。可以在主力月付套餐之外，额外在客户端里备一条极连云 ¥399/600GB 不限时套餐（用完为止）或低价年付小包作为冷备——平时完全不扣流量，一旦遇上主力线路临时维护，一键切到备用策略组就能保住手头的发布与排查进度。
- **遵守单人多端边界，避免跨地域共享**：在家里或同一办公室里，你的 Linux 台式机、笔记本和手机挂在同一个出口网络下属于正常个人多端使用；但切勿把个人订阅链接直接发给异地同事或多台分布在不同云厂商机房的公网服务器并发刷流量，否则极易触发服务商的并发防滥用风控。各品牌具体的同时在线设备数与公平使用条款文中未提供统一细则，务必以各家官网最新说明为准。

---

## 六、Linux 代理排错实用命令清单：四条命令锁定一切故障

在 Linux 下排查代理不通，最忌讳凭感觉反复重启电脑。把下面这四条标准诊断命令刻在肌肉记忆里，一分钟内就能把问题精准切分到“本地监听”“DNS 污染”“路由表”还是“远端节点”：

1. **确认代理内核是否真的在监听目标端口**
   执行 `ss -tulpn | grep 7890`。如果输出为空，说明客户端或 `systemd` 服务根本没起来，立刻执行 `journalctl -u sing-box -n 50 --no-pager` 看配置语法或权限报错；如果只看到 `127.0.0.1:7890` 而你正试图从 Docker 容器或局域网连过来，说明监听地址需要放宽到对应网桥或内网网卡。
2. **绕过环境变量，用 `curl` 直接测试代理隧道连通性**
   执行 `curl -v --proxy socks5h://127.0.0.1:7890 https://www.google.com -I`。注意这里用的是 **`socks5h://`** 而不是 `socks5://`——多出的那个 `h` 代表把域名解析也交给代理远端执行。如果 `socks5h` 能秒通而裸 `curl` 或 `socks5` 失败，说明代理隧道完全健康，问题出在本地 DNS 污染或你的工具链没有正确读取代理配置。
3. **验证 TUN 虚拟网卡是否真正接管了目标路由**
   开启 TUN 后执行 `ip route get 8.8.8.8` 或 `ip route get 1.1.1.1`。正常情况下输出中的 `dev` 字段应该指向 `tun0`（或你的虚拟网卡名）；如果依然指向 `eth0` / `wlan0`，说明 `auto_route` 未生效、服务缺少 `CAP_NET_ADMIN` 权限，或者被 NetworkManager 刷新路由表时覆盖了。
4. **排查本机 DNS 链路与系统时钟**
   执行 `resolvectl status` 确认当前活跃网卡的 DNS 指向没有出现回环死锁；同时用 `timedatectl status` 检查 `System clock synchronized` 是否为 `yes`——虚拟机快照恢复或无电池单板机开机时极易出现系统时间偏差，一旦与标准时间相差超过一分钟，现代加密代理协议的握手校验就会直接拒绝连接。
5. **进阶性能调优：排查虚拟网卡 MTU 分片与 TCP BBR 拥塞控制**
   如果你发现普通小网页秒开，但一拉取大型 Git 仓库、上传大文件或打开图片密集页面就莫名卡死，很可能是虚拟网卡 MTU（最大传输单元）设置过大引发的路径分片黑洞。常规以太网与 PPPOE 宽带的实际有效 MTU 通常在 1480 至 1500 之间，而部分代理协议封装后会额外增加加密包头开销。把 TUN 配置里的 MTU 适当下调（例如从默认超大值调至 1400 或 1280 测试），往往能立刻治好“小包畅通、大包僵死”的怪病。此外，在 Linux 客户端本机通过内核参数确认已启用 BBR 拥塞控制算法，也能在高延迟、轻微丢包的跨境长肥管道下，让终端上传代码与同步大文件的吞吐曲线更加平稳。

理顺了 Linux“多工具链独立配置”与“三层 TUN 统一接管”两条脉络，你会发现 Linux 反而比其他桌面系统更透明、更可控：没有黑盒弹窗，每一条流量从哪块网卡进、走哪条规则出，全部尽在掌握。
