# 【译文】十页讲后端工程（第 2 部分） -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2127831671429124193
原帖正文「Backend Engineering, part 2」，10 张图，Quote 了 part 1（https://x.com/vineerpasam/status/2127685564145283559，我们已做并发过第 1 部分）。
发布于 2026-12-01 18:26 UTC（亚洲/上海 2026-12-02 02:26）。10 张原图都是 1854×2400；第 1–9 张 JPEG，第 10 张 PNG。译图尺寸与原图逐张一致。

逐页忠实翻译，保留原结构、示意图和页码。中文卡用 Pillow 按原图测得的坐标重绘（render_cards.py，字体 Noto Sans CJK SC），不用 AI 绘图。测量脚本和对照图在 work/（scan.py、diag.py、probe.py、pairN.png、comparison-sheet.png、contact-sheet-zh.png）。

## 中文圈查询

发布前查了 X（含 conversation_id:2127831671429124193，以及「十页讲后端工程 / Backend Engineering part 2 + 译文 / 中文」）、小红书和公开博客。没有发现这组第 2 部分的完整中文图卡版。X 上能找到的中文图卡只有 @MaiYangAI 已发出的第 1 部分（https://x.com/MaiYangAI/status/2127729060885545441）及其转帖。原帖下只有两条英文回复，没有中文译文 Quote。本地 /workspace/articles/vineer-pages/ 和 /tmp 下也还没有这组成品。

## 标题与页脚

- 橙底标题 chip 统一为「后端工程」，后半句用全角冒号：「：向外扩展 / ：复制 / ：分片 / ：限流 / ：安全重试 / ：一致性 / ：实时更新 / ：可观测性 / ：安全发布 / ：安全基础」。
- 页脚「十页讲后端工程（第 2 部分）  ·  By Vineer」+「n / 10」，对齐第 1 部分的「十页讲后端工程（第 1 部分）」。

## 取舍

1. scaling out 译「向外扩展」，和第一节「向上还是向外」对应；常见说法还有「水平扩展 / 横向扩展」。
2. 「X, deeper」和「Deeper: Y」沿用第 1 部分：「X，再深一层」「再深一层：Y」。
3. 「one huge chain」按点餐/餐厅隐喻译「超大连锁店」（分片键是 restaurant id）。
4. 「up: roll back」译「升高：回滚」（指错误变多就回滚）。
5. cache stampede 这组没有出现。jitter 译「抖动（jitter，随机散开）」；hot standby 译「热备（hot standby）」；shard 在正文第一次出现附「分片（shard）」。
6. 「the dinner rush」沿用第 1 部分的餐厅场景，译「晚餐高峰」。
7. 保留原样不译：代码（两条 SQL，含注入片段）、状态码和头（429、Retry-After、Too Many Requests、503、400、404、101 Switching Protocols）、协议和专名（TLS、HTTPS、HTTP、TCP、WAL、PostgreSQL、Redis、S3、UUID、Citus、API key、IP、Idempotency-Key、Stripe、SSE、WebSockets、RFC 6455、pub/sub、socket、OpenTelemetry、W3C、traceparent、trace id、JSON、p99、ALTER TABLE、CREATE INDEX CONCURRENTLY、CORS、CSRF、SameSite、SQL、git、shell、HTML）、函数/视图名（pg_stat_replication）、关键字（DELETE、join、saga）。
8. 第 10 页不安全示例里，`'x' OR '1'='1'` 按原图用橙色标出；SQL 本身不译。

## 对照

| 页 | 原文 | 译文 |
|---|---|---|
| 1 | Backend engineering on scaling out | 后端工程：向外扩展 |
| 1 | Up or out / Stateless servers / The load balancer / Deeper: the bottleneck moves | 向上还是向外 / 无状态服务器 / 负载均衡器 / 再深一层：瓶颈会转移 |
| 1 | users / phones, web · load balancer / picks a server · server 1 stateless · database · Redis / sessions, cache | 用户 / 手机、网页 · 负载均衡器 / 挑选一台服务器 · 服务器 1 无状态 · 数据库 · Redis / 会话、缓存 |
| 2 | Backend engineering on replication | 后端工程：复制 |
| 2 | What replication is / How the copy travels / Replication lag, deeper / Failover / Watching replicas | 复制是什么 / 副本是怎么传过去的 / 复制延迟，再深一层 / 故障切换 / 监视副本 |
| 2 | app / the backend · primary / writes its log (WAL) · replica 1 / read-only · reads (may lag slightly) | 应用 / 后端 · 主库 / 写入自己的日志（WAL） · 副本 1 / 只读 · 读取（可能略有延迟） |
| 3 | Backend engineering on sharding | 后端工程：分片 |
| 3 | Choosing the shard key / What gets harder / Resharding, deeper / Before sharding | 怎么选分片键 / 哪些事情会变难 / 重新分片，再深一层 / 分片之前 |
| 3 | router / by restaurant id · shard 2 / 1001-2000: hot · one huge chain lives here | 路由器 / 按餐厅 id · 分片 2 / 1001-2000：热点 · 这家超大连锁店住在这里 |
| 4 | Backend engineering on rate limiting | 后端工程：限流 |
| 4 | The token bucket / Saying no well / Deeper: where the counter lives / Other algorithms | 令牌桶 / 好好地说不 / 再深一层：计数存在哪里 / 其他算法 |
| 4 | refill / 10 tokens per second · bucket / holds up to 20 · token left · request allowed | 补充 / 每秒 10 枚令牌 · 桶 / 最多装 20 枚 · 还有令牌 · 请求通过 |
| 5 | Backend engineering on safe retries | 后端工程：安全重试 |
| 5 | Why retries exist / When to retry / Retry storms, deeper / Idempotency keys / Timeouts come first | 为什么要重试 / 什么时候该重试 / 重试风暴，再深一层 / 幂等键 / 先要有超时 |
| 5 | client / key: 7f3a · server / seen 7f3a before? · no: run, save result · yes: return saved | 客户端 / 键：7f3a · 服务器 / 见过 7f3a 吗？ · 否：执行，保存结果 · 是：返回保存的结果 |
| 6 | Backend engineering on consistency | 后端工程：一致性 |
| 6 | What consistency means here / Where stale reads come from / Guarantees users notice / Choosing per feature, deeper / Across services | 这里的一致性指什么 / 过期读取从哪来 / 用户会察觉的保证 / 按功能分别选择，再深一层 / 跨服务 |
| 6 | user / places order 42 · primary / has order 42 · fix: read here · order shown / read your writes · replica / lags 0.5 s · order missing / looks like a bug | 用户 / 下订单 42 · 主库 / 已有订单 42 · 办法：从这里读 · 订单已显示 / 读自己的写入 · 副本 / 落后 0.5 秒 · 订单不见了 / 看起来像 bug |
| 7 | Backend engineering on real-time updates | 后端工程：实时更新 |
| 7 | Four ways to get updates / How a WebSocket starts / Deeper: scaling open connections / Choosing one | 拿到更新的四种办法 / WebSocket 是怎么开始的 / 再深一层：扩展长连接 / 怎么选 |
| 7 | rider app / sends location · customer app / WebSocket open · server B / holds the socket · B is subscribed to order 42 | 骑手应用 / 发送位置 · 顾客应用 / WebSocket 已打开 · 服务器 B / 持有这条 socket · B 订阅了订单 42 |
| 8 | Backend engineering on observability | 后端工程：可观测性 |
| 8 | What observability is / Logs / Metrics / Traces, deeper / Alerts | 可观测性是什么 / 日志 / 指标 / 追踪，再深一层 / 告警 |
| 8 | API: place order / auth / database / cache / queue publish | API：下单 / 认证 / 数据库 / 缓存 / 发布到队列 |
| 9 | Backend engineering on deploying safely | 后端工程：安全发布 |
| 9 | What a deploy is / Rolling out gradually / Shutting down cleanly / Database changes, deeper / Rolling back | 发布是什么 / 逐步放量 / 干净地关停 / 数据库变更，再深一层 / 回滚 |
| 9 | load balancer · v1 servers / current version · v2 canary / new version · watch errors / up: roll back | 负载均衡器 · v1 服务器 / 当前版本 · v2 金丝雀 / 新版本 · 观察错误 / 升高：回滚 |
| 10 | Backend engineering on security basics | 后端工程：安全基础 |
| 10 | What backend security is / Injection / Secrets / Least privilege / Browsers, deeper | 后端安全是什么 / 注入 / 密钥 / 最小权限 / 浏览器，再深一层 |
| 10 | unsafe: input pasted into the query / safe: the query and the value travel separately | 不安全：把输入拼进查询 / 安全：查询和取值分开传输 |
| 全部 | Backend engineering, part 2 · n / 10 | 十页讲后端工程（第 2 部分） · By Vineer · n / 10 |
