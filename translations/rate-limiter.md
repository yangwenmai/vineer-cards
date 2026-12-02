# 【译文】设计限流器 -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2127417844833108401
原帖正文「Designing a rate limiter」，5 张图，每张 1582×2048（?name=orig 原尺寸下载）。发布于 2026-11-30 23:01（UTC+8）。
页脚原文「Rate limiting in 5 pages」+「n / 5」，标题橙底词「Rate limiting」。

做法：Pillow + Noto Sans CJK SC，正文 2 倍绘制后 LANCZOS 缩回原尺寸；每行位置取原图测得的墨迹行顶（work/bands.py、work/m.py）。
示意图和两个代码块直接从原图逐像素复制，只把英文标注用周围底色盖掉，再在原标注中心写中文（标注用 work/labels.py 连通域自动定位，渲染时断言位置与测量值相差 ≤6px）。
第 5 页的 HTTP 429 响应示例是协议原文，保留英文不动。第 2 页的计算示例译成中文，用 Noto Sans Mono CJK SC。

中文圈查重（2026-12-01 20:30 UTC+8）：原帖的 Quote 只有 @ChatGptB0T 一条英文帖；按「限流器 / 限流 / 令牌桶 + Vineer」搜中文带图帖，没找到完整中文图卡版。

## 标题与页脚

- 橙底标题「限流」+「是什么，为什么需要它 / 窗口计数器 / 令牌桶与漏桶 / 跨多台服务器 / 响应与策略」。
- 页脚「五页讲限流  ·  By Vineer」+「n / 5」（原页脚是 Rate limiting in 5 pages，不是 Designing a rate limiter，所以按系列惯例译「五页讲限流」）。
- Quote 文案标题按原帖正文用「设计限流器」。

## 与前几组统一的用语

限流、令牌、负载均衡器、API 网关、API 密钥、套餐；产品与协议名保留英文：Redis、Lua、INCR、EXPIRE、TIME、HTTP 429、503、Retry-After、RateLimit-Policy、X-RateLimit-*、RFC 6585 / 9110、IETF、DDoS、NAT、GCRA、TAT。

## 需要 Mai 看的取舍

1. Quote 标题「设计限流器」与卡片页脚「五页讲限流」不同。前几组 Quote 标题都跟页脚走（如「五页讲 Docker」）；想统一就把 Quote 标题改成「【译文】五页讲限流 -- By Vineer」。
2. 术语首次出现带英文：限流（rate limiting）、键（key）、配额（quota）、窗口（window）、动作（action）、令牌桶（token bucket）、漏桶（leaky bucket）、粘性路由（sticky routing）、时钟偏差（clock skew）、失败时放行（fail open）/ 失败时拒绝（fail closed）、随机抖动（jitter）。
3. load shedding 译「负载丢弃」，traffic shaping 译「流量整形」。
4. GCRA 注「generic cell rate algorithm，通用信元速率算法」；TAT 注「理论到达时间」。
5. Fixed window counter / Sliding window log / Sliding window counter 译「固定窗口计数器 / 滑动窗口日志 / 滑动窗口计数器」；Choosing among them 译「怎么选」。
6. 「Tiers and layers」译「档位与分层」；「Client behaviour」译「客户端该怎么做」；「When the store fails」译「存储挂了怎么办」。
7. 「With r = 10 per second and B = 20」译「若 r 为每秒 10 个、B = 20」。
8. 示意图「Bucket of up to B」译「最多装 B 个令牌的桶」；「429 if empty」译「桶空则返回 429」；「Allowed」译「放行」；「2N requests in about 1 s」译「约 1 秒内 2N 个请求」。
9. 「exponential backoff」译「指数退避」；「expensive endpoints」译「开销大的端点」。

## 对照（示意图与代码块）

| 原文 | 译文 |
|---|---|
| Client → API gateway → Service → Database | 客户端 → API 网关 → 服务 → 数据库 |
| 2N requests in about 1 s / window 1: up to N / window 2: up to N | 约 1 秒内 2N 个请求 / 窗口 1：最多 N 个 / 窗口 2：最多 N 个（0:00、1:00、2:00 保留） |
| Limit 100 per minute, 30 s into the current minute, so f = 0.5 | 限额每分钟 100，当前这一分钟已过 30 秒，所以 f = 0.5 |
| previous = 80, current = 40: 40 + 80 × 0.5 = 80, below 100, allowed | 上一个 = 80，当前 = 40：40 + 80 × 0.5 = 80，低于 100，放行 |
| Refill r tokens/s → Bucket of up to B → Request takes 1 → Allowed / 429 if empty | 每秒补充 r 个令牌 → 最多装 B 个令牌的桶 → 请求取走 1 个 → 放行 / 桶空则返回 429 |
| Server A/B/C → Redis: shared counters | 服务器 A/B/C → Redis：共享计数器 |
| HTTP/1.1 429 Too Many Requests …（第 5 页代码块） | 保留原文 |

## 目视 QC

五页整页与原图逐一对照（work/pair1-5.png、comparison-sheet.png、qc1-4.png、qc2b.png）。没有折行、切字、越界或重叠；中文墨迹范围 x 138–1439，与原图 138–1440 一致；页脚、页码位置与原图对齐。
已知差异：中文标题用 Bold（沿用前几组），原版标题是常规字重；导语中文比英文短，第 1、3、4 页导语少一行，下面各节仍按原图位置排。
