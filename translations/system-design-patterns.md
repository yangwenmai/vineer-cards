# 【译文】五页讲系统设计模式 -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2127650972847718612
原帖正文「System design patterns in 5 pages」，5 张图，每张 1854×2400。发布于 2026-12-01 14:28（亚洲/上海）。

逐页忠实翻译，保留原结构、示意图和页码。中文卡用 Pillow 按原图测得的坐标重绘（render_cards.py），不用 AI 绘图。

## 标题与页脚

- 橙底标题 chip 统一为「系统设计模式」，后半句用全角冒号：「：识别信号 / ：读取 / ：写入和数据 / ：高负载 / ：故障」。
- 页脚「五页讲系统设计模式 · By Vineer」+「n / 5」。署名是按 Mai 的规定加的，原图没有。

## 需要 Mai 看的取舍

1. 第 1 页小标题原文是「Five questions that reveal the signal」，下面只列了四个问题。照译成「揭示信号的五个问题」并保留四条，没有替作者补第五条或改成「四个」。
2. feed 统一译「信息流」（第 1 页示意图、第 2 页正文）。
3. 熔断器三态译「关闭 / 打开 / 半开」（常见中文译法），对应 closed / open / half-open。另一种说法是「闭合 / 断开」。
4. 第 5 页小标题「One noisy part sinks everything」意译为「一处出问题，全盘跟着沉」。
5. 「moving parts」译「活动部件」（第 1 页陷阱第 2 条），直译，偏工程腔。
6. 「exactly-once effects」译「只生效一次（exactly-once）」。
7. 专名保留英文并在首次出现时附中文：Bloom filter（布隆过滤器）、CQRS（命令查询职责分离）、write-ahead log、event sourcing、outbox pattern、Saga、backpressure、dead-letter queue、circuit breaker、jitter、bulkhead、CDN、Redis。「key mod N」、429、7f3a、$20、"user:42" 保留原样。
8. Workers 译「工作进程」。

## 对照

| 原文 | 译文 |
|---|---|
| System design patterns on spotting the signal | 系统设计模式：识别信号 |
| Design is pattern recognition | 设计就是识别模式 |
| requirement / signal / pattern / trade-off | 需求 / 信号 / 模式 / 代价 |
| "feed loads in 200 ms" / read-heavy, fast / cache the feed / may be a bit stale | 「信息流 200 ms 内加载完」/ 读多、要快 / 缓存信息流 / 可能有点过时 |
| A cache buys speed with staleness. A queue buys calm with delay. | 缓存拿过时换速度。队列拿延迟换平稳。 |
| bit array | 位数组 |
| "user:42" is hashed 3 ways and sets bits 2, 7 and 11. | "user:42" 经 3 种哈希，把第 2、7、11 位设为 1。 |
| Servers and keys both sit on a ring. | 服务器和键都放在一个环上。 |
| a key / a server | 一个键 / 一台服务器 |
| client / server / one charge, never two | 客户端 / 服务器 / 只扣一次，绝不扣两次 |
| pay $20 (times out) / retry, same key | 支付 $20（超时）/ 重试，同一个键 |
| too many errors / after a pause | 错误太多 / 等一会儿 |
| test call works: close again (fails: back to open) | 试探调用成功：重新关闭（失败：回到打开） |
| System design patterns in five pages | 五页讲系统设计模式 · By Vineer |
