# 【译文】五页讲网络 -- By Vineer

作者 Vineer（[@vineerpasam](https://x.com/vineerpasam)）

译文说明：按原帖五页笔记逐项忠实翻译，保留原作者观点、数字、结构、示意图与页码。协议名、地址和端口示例保留英文。这是中文译文卡，不是原作者的中文原文。

[原文链接](https://x.com/vineerpasam/status/2127268960601346115)

发布于 2026-11-30 13:10 亚洲/上海。

## 标题与页脚

- 橙底白字短词统一为「网络」，不用英文 Networking。
- 后半句五页一致，用全角冒号：「：互联网 / ：DNS / ：TCP 和 UDP / ：HTTP / ：TLS」。任务里举例把第 1 页写成「与互联网」、其余写成冒号，这里统一成冒号，避免五页用词不一致。「网络：DNS」比「网络与 DNS」更像在讲这一层。
- 页脚系列名译为「五页讲网络」，不用 @williamdotai 那版的「五页读懂计算机网络」。页码写作「1 / 5」。
- 署名按 Mai 的要求加在页脚，原图本身没有署名。格式：左侧「五页讲网络 · By Vineer」，右侧页码。不另加外框，不改正文结构。

## 用词取舍

专名和协议名保留英文。首次出现的 TCP、UDP、DNS、HTTP、TLS、IP，在括号里补中文全称（如 TCP（传输控制协议）），不把英文全称 Transmission Control Protocol 再写一遍，以免中文行过长。地址、端口、状态码、HTTP 方法、记录类型、HttpOnly、Secure、Cache-Control、ETag、HSTS、mTLS、Let’s Encrypt、Wi-Fi、Ethernet 均按原文保留。

| 原文 | 译法 | 说明 |
|---|---|---|
| Networking on the internet 等 | 网络：互联网 / ：DNS / ：TCP 和 UDP / ：HTTP / ：TLS | 见上 |
| Networking in five pages | 五页讲网络 | 短、可作系列名；不写成「五页读懂…」 |
| network of networks | 网络的网络 | 直译，保留原句的回环 |
| packets | 数据包 | 通用译法 |
| hop by hop | 一跳一跳地 | 对应原文节奏 |
| Ports pick the program | 端口用来找到程序 | 对应 pick，不写成「选择」 |
| Four layers, each with one job | 四层，各司其职 | |
| Link / Internet / Transport / Application | 正文条目保留英文层名，图中右标译为 链路 / 网络 / 传输 / 应用 | 正文与原文结构对齐，图上给中文对照 |
| header / HTTP data | 头 / HTTP 数据 | |
| Latency is not bandwidth | 延迟不是带宽 | |
| chatty apps | 爱来回对话的应用 | 不译成含糊的「交互式应用」 |
| ~28 ms | 大约需要 28 ms | 保留单位 |
| phone book | 电话簿 | |
| resolver | 解析器 | 图中「例如 1.1.1.1」对应 e.g. 1.1.1.1 |
| walks down a tree | 沿着树往下走 | |
| authoritative nameservers | 权威域名服务器 | 图中盒子写「权威服务器」，与原文 Authoritative server 对应 |
| steer traffic | 调度流量 | |
| three-way handshake | 三次握手 | |
| now data can flow | 现在可以开始传数据了 | |
| One full round trip / before any data. | 一个完整往返 / 之后才能传数据。 | 两行结构保留 |
| slows down to avoid jams | 会主动减速，免得堵上 | |
| flow control / congestion control | 流量控制 / 拥塞控制 | 正文未再夹注英文，避免行过长 |
| head-of-line blocking | 队头阻塞（head-of-line blocking） | 中文通行说法，保留英文 |
| fast, with no promises | 快，但不作保证 | |
| takes the best of both | 取了两边的长处 | 不用「拿走了」，避免读成贬义 |
| Ask and answer | 一问一答 | |
| Cookies add memory | Cookie 补上了记忆 | |
| one at a time | 一次一个 | |
| many at once, one TCP line | 同时多个，一条 TCP 线 | |
| many at once over QUIC | 在 QUIC 上同时多个 | |
| Requests share one connection | 请求共用 / 一条连接 | 两行，与原图对应 |
| A lost packet stalls only its own stream | 一个丢包只卡住 / 它自己那条流 | |
| the padlock in your browser | 浏览器里的那把小锁 | |
| mixed content | 混合内容 | |
| “just for testing” | 「只是测试」 | |
| Guard the private key | 看好私钥 | |
| Use it everywhere | 到处都要用 | |
| 2^128 | 2¹²⁸ | 手绘上标，Noto Sans CJK 缺 U+2078 字形 |
| Let's Encrypt | Let's Encrypt | 用 ASCII 撇号；弯引号在 Noto CJK 里会错位 |

## 与已有中文图卡的关系

中文圈已有 @williamdotai 的五页中文图卡（主帖 https://x.com/williamdotai/status/2127320973951311979 ，自回复注明转译自原帖）。那版页脚是「五页读懂计算机网络」，第一页没有 Vineer 署名，主帖正文没有 Quote 原帖。本版标题、页脚和用词都另写，不照搬；每页页脚有 By Vineer，Quote 文案链回原帖。

## 各页结构（与原图一致）

### 第 1 页　网络：互联网

- 互联网是网络的网络（4 条）
- 数据靠数据包来传（4 条）
- 端口用来找到程序（3 条）
- 四层，各司其职（4 条）
- 图：嵌套框 Ethernet / Wi-Fi 头（链路）⊃ IP 头（网络）⊃ TCP 头（传输）⊃ 橙色 HTTP 数据（应用）
- 延迟不是带宽（3 条）

### 第 2 页　网络：DNS

- DNS 是互联网的电话簿（3 条）
- 一次查询会沿着树往下走（4 条）
- 图：你的设备 —example.com?→ 解析器（例如 1.1.1.1）→ 根服务器 / TLD 服务器（.com）/ 权威服务器，右侧 1、2、3（3 为橙色）。图注：解析器把这棵树走一遍，然后按 TTL 把答案缓存起来。
- 缓存让它变快（4 条）
- 要认得这些记录类型（3 条）
- DNS 可以调度流量（3 条）

### 第 3 页　网络：TCP 和 UDP

- TCP：可靠，而且按顺序到达（3 条）
- 三次握手（3 条）
- 图：客户端 / 服务器时序，SYN、SYN-ACK、ACK，橙色「现在可以开始传数据了」（橙线、黑箭头）。旁注：一个完整往返 / 之后才能传数据。
- TCP 会主动减速，免得堵上（3 条）
- UDP：快，但不作保证（3 条）
- QUIC 取了两边的长处（4 条）

### 第 4 页　网络：HTTP

- 一问一答（4 条）
- 方法、状态码和头部（3 条）
- Cookie 补上了记忆（3 条）
- HTTP/1.1、2 和 3（3 条）
- 图：三行条，几何尺寸按原图实测（HTTP/1.1 三段黑条各 276 px；HTTP/2 黑条、HTTP/3 橙条长度 519 / 449 / 380）
- 复用连接（2 条）
- 缓存和 CDN（3 条）

### 第 5 页　网络：TLS

- TLS 是什么，为什么需要它（3 条）
- 它保护什么（4 条）
- 握手用来商定一把密钥（2 条）
- 证书用来证明你是谁（3 条）
- 图：橙色根 CA（已经在你的浏览器里）—签名→ 中间 CA（签发证书）—签名→ example.com（名称 + 公钥）。图注：浏览器沿这条链逐级检查签名，直到碰到它信任的根。
- 常见错误（3 条）
- 看好私钥（2 条）
- 到处都要用（2 条）
