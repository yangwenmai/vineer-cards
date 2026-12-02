# 【译文】五页讲系统设计（第二部分） -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2126861105561800727
原帖正文「system design in 5 pages, part 2」，5 张图，每张 1854×2400（?name=orig 原尺寸下载）。发布于 2026-11-29 10:09（UTC+8）。
第一部分：Mai 已发 https://x.com/MaiYangAI/status/2126975189783359575 ，文稿在 /workspace/articles/translations/2026-11-29-vineer-system-design-in-five-pages/。

逐页忠实翻译，保留原结构、示意图和页码。中文卡用 Pillow 按原图测得的坐标重绘（render_cards.py；测量脚本 work/scan.py、measure.py、bands.py），Noto Sans CJK SC，2 倍绘制后 LANCZOS 缩回原尺寸。没有参考 @double_burger_2 的中文版。

## 标题与页脚

- 橙底标题沿用第一部分：「系统设计」+「谈 API / 谈实时通信 / 谈微服务 / 谈安全 / 谈监控」。
- 页脚「五页讲系统设计（第二部分） · By Vineer」+「n / 5」（第一部分页脚当时保留英文，这次按 Docker / 系统设计模式的做法译出）。

## 与第一部分统一的用语

负载均衡器、缓存、限流、幂等键、令牌、会话、健康检查、活动部件（同系统设计模式）、信息流（feeds，同系统设计模式）、API 密钥、「50 美元」（第一部分写「转移 50 美元」）。

## 需要 Mai 看的取舍

1. 系列中文名：用「五页讲系统设计（第二部分）」跟 Docker / 系统设计模式的「五页讲 X」对齐。第一部分的 translation.md 叫「系统设计五页纸」，但 Mai 发出的第一部分帖子没有标题行。想对齐第一部分就改成「系统设计五页纸（第二部分）」。
2. 第 2 页标题「on real-time」译「谈实时通信」，比「谈实时」好读。
3. Polling / Long polling 译「轮询 / 长轮询」；WebSockets、Server-sent events、Pub/sub、Redis Pub/Sub、Kafka 保留英文（协议、产品名）。Pub/sub 首次出现时注「发布/订阅」。
4. 「pay $50」译「支付 50 美元」，跟第一部分一致；系统设计模式那组写的是「$20」。
5. 「Users DB」等译「用户数据库 / 订单数据库 / 支付数据库」。
6. 「API gateway / routes every request」译「API 网关 / 转发每一个请求」；正文首次出现注 API gateway。
7. 「JWTs need no lookup」译「JWT 不用查存储」。
8. 「the provider」译「身份提供方」。
9. 「sagas」保留 Saga（同系统设计模式）。
10. 「Never send everything at once」意译为「别一次把所有数据都发出去」。
11. 「blameless review」译「不追责的复盘」。

## 对照（示意图）

| 原文 | 译文 |
|---|---|
| REST / JSON over plain HTTP / public APIs, web apps | REST / JSON，走普通 HTTP / 公开 API、Web 应用 |
| gRPC / binary over HTTP/2 / service to service | gRPC / 二进制，走 HTTP/2 / 服务之间 |
| GraphQL / one endpoint, pick fields / complex screens, mobile | GraphQL / 一个端点，自选字段 / 复杂页面、移动端 |
| Polling / asks every few seconds: simple, wasteful | 轮询 / 每隔几秒问一次：简单，但浪费 |
| Long polling / server waits until there's news | 长轮询 / 服务器一直等到有新消息 |
| WebSockets / two-way open line: chat, games | WebSockets / 双向常开线路：聊天、游戏 |
| Server-sent events / one-way stream: feeds, AI replies | Server-sent events / 单向流：信息流、AI 回复 |
| Client → API gateway → Users/Orders/Payments service → DB | 客户端 → API 网关 → 用户/订单/支付服务 → 数据库 |
| 1. "Log in with Google" / 2. sends the user to Google / 3. returns a token | 1.「用 Google 登录」/ 2. 把用户转到 Google / 3. 返回一个令牌 |
| 4. The app uses the token. It never sees the password. | 4. 应用使用这个令牌。它永远看不到密码。 |
| auth / orders / database query / payment service | 认证服务 / 订单服务 / 数据库查询 / 支付服务（GET /checkout、0/60/120 ms 保留） |

## 目视 QC

五页整页和每张示意图都与原图逐一对照（work/diag_pair1-5.png、chrome_pair1/3.png、pair1-5.png、comparison-sheet.png）。没有折行、切字或越界；每页最后一条正文的位置和原图相差不超过 1px；示意图框、箭头、条形图坐标都按原图测量值画。橙色抽样 (243, 101, 35)。
已知差异：中文标题用 Bold，原版标题是常规字重（沿用前几组做法）；框的右/下边略粗，按原图仿出。
