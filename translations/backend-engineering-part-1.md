# 【译文】十页讲后端工程 -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2127685564145283559
原帖正文「Backend Engineering in 10 pages」，10 张图。发布于 2026-12-01 16:45（UTC+8）。第 1–8、10 张 1854×2400，第 9 张 1839×2380（原图就是这个尺寸），译图尺寸与原图逐张一致。

逐页忠实翻译，保留原结构、示意图和页码。中文卡用 Pillow 按原图测得的坐标重绘（render_cards.py，字体 Noto Sans CJK SC），不用 AI 绘图。测量脚本和对照图在 work/（scan.py、diag2.py、probe.py、pairN.png、diagcheckN.png、comparison-sheet.png、contact-sheet-zh.png）。

## 标题与页脚

- 橙底标题 chip 统一为「后端工程」，后半句用全角冒号：「：后端做什么 / ：HTTP / ：API / ：并发 / ：数据库 / ：索引 / ：登录和权限 / ：缓存 / ：队列和任务 / ：存储文件」。
- 页脚「十页讲后端工程 · By Vineer」+「n / 10」。署名是按 Mai 的规定加的。

## 需要 Mai 看的取舍

1. 原图页脚写的是「Backend engineering, part 1」，看起来作者还会出第 2 部分。译图按交稿要求换成「十页讲后端工程 · By Vineer」，没保留「第 1 部分」。如果想保留，可以改成「十页讲后端工程（一） · By Vineer」，改一行常量就行。
2. Cache stampede 译「缓存击穿（cache stampede）」。中文圈常说的「击穿」指热点 key 过期后请求打到数据库，「雪崩」指大量 key 同时过期；原文第 1 条是击穿，第 3 条（jitter）防的是一起过期。也可以直译「缓存踩踏」。
3. 「the truth」直译「真相」：「共享同一份真相」「真相存在哪里」「副本可能比真相旧」。另一种说法是「真实数据 / 权威数据」。
4. 「Auth」（第 1 页列系列内容）译「认证」。英文 auth 通常把认证和授权都包进去，第 7 页两者都讲了。
5. 响应里的「status」译「状态码」，比原文具体一点。
6. 每页的「X, deeper」统一译「X，再深一层」；第 10 页只有「Deeper」，译「再深一层」。
7. worker 译「工作进程」，沿用系统设计那套。producer / consumer 译「生产者 / 消费者」。
8. 分页：正文写「偏移（offset）分页」「游标（cursor）分页」；示意图标签保留 offset / cursor 原词，后面跟中文说明。
9. 「What experienced engineers assume」译「有经验的工程师默认会这样想」。
10. 「Kafka, a log, is used alike」译「Kafka 是一种日志，也被这样用」。
11. 保留原样不译：代码块（POST /orders 那段）、SQL（SET stock = …、SELECT ... FOR UPDATE）、URL 路径、表名和列名（users、order_items、restaurant_id、created_at）、max_connections、EXPLAIN / EXPLAIN ANALYZE / Seq Scan、lower(email)、pizza-v2.jpg、HTTP 状态码和 201 Created、Read Committed（附「读已提交」）、Serializable、Argon2id、bcrypt、OWASP API Top 10、S3 Standard、RabbitMQ、Amazon SQS、Kafka、Redis、PostgreSQL、MySQL、Node.js、Java、Go、session id、token、cookie、access token、refresh token、ack、backoff、multipart。示意图第 2 页 A/B/C 帧格保持原样。
12. 专名首次出现附中文：HTTP（超文本传输协议）、API（应用程序编程接口）、REST（表述性状态转移）、JSON（JavaScript 对象表示法）、SQL（结构化查询语言）、JWT（JSON Web Token）、TTL（存活时间）、CDN（内容分发网络）、cache-aside（旁路缓存）、dead-letter queue（死信队列）、jitter（抖动）、salt（盐）、bucket（桶）。

## 对照

| 页 | 原文 | 译文 |
|---|---|---|
| 1 | Backend engineering on what a backend does | 后端工程：后端做什么 |
| 1 | What a backend is / Why the rules live on the server / What one request does | 后端是什么 / 为什么规则放在服务器上 / 一个请求做了什么 |
| 1 | It exists because millions of users must share one copy of the truth. | 它之所以存在，是因为几百万用户必须共享同一份真相。 |
| 1 | phone app / place an order · server / who? allowed? valid? · database / order 42 saved · queue + worker / email, receipt | 手机应用 / 下单 · 服务器 / 是谁？有权限？有效？ · 数据库 / 订单 42 已保存 · 队列 + 工作进程 / 邮件、收据 |
| 1 | request / write / later work / response: 201 Created, order 42 | 请求 / 写入 / 稍后的工作 / 响应：201 Created，订单 42 |
| 1 | The parts of a backend (this series) / What experienced engineers assume | 后端的组成部分（本系列） / 有经验的工程师默认会这样想 |
| 2 | Backend engineering on HTTP | 后端工程：HTTP |
| 2 | Idempotent (repeat = same result): the safe ones, plus PUT and DELETE. | 幂等（重复 = 同样的结果）：安全方法，再加上 PUT 和 DELETE。 |
| 2 | 2xx success, 3xx look elsewhere, 4xx client's mistake, 5xx server's. | 2xx 成功，3xx 去别处找，4xx 是客户端的错，5xx 是服务器的错。 |
| 2 | Connections, deeper | 连接，再深一层 |
| 2 | HTTP/1.1, one connection: each request waits for the one before it | HTTP/1.1，一条连接：每个请求都要等前一个完成 |
| 2 | HTTP/2, one connection: frames from many streams mixed together | HTTP/2，一条连接：多个流的帧混在一起 |
| 3 | Backend engineering on APIs | 后端工程：API |
| 3 | Name things, not actions | 给事物命名，不给动作命名 |
| 3 | Changing an API without breaking apps | 改 API，又不弄坏应用 |
| 3 | offset: skip 100,000, take 20 / 100,000 rows read, then thrown away / 20 sent | offset：跳过 100,000 行，取 20 行 / 读了 100,000 行，然后扔掉 / 发出 20 条 |
| 3 | cursor: 20 orders after id 98,431 / the index jumps straight there | cursor：id 98,431 之后的 20 个订单 / 索引直接跳到那里 |
| 4 | Backend engineering on concurrency | 后端工程：并发 |
| 4 | A server is a program waiting on a port (a numbered door, e.g. 443). | 服务器是一个守在端口上等待的程序（端口是带编号的门，比如 443）。 |
| 4 | thread pool: one request per thread / runs request / waits on database | 线程池：一个线程处理一个请求 / 执行请求 / 等数据库 |
| 4 | event loop: one thread, many requests / one thread / request 1: waiting / request 2: running | 事件循环：一个线程，很多个请求 / 一个线程 / 请求 1：等待中 / 请求 2：执行中 |
| 4 | Past a point, bigger pools don't help: the database becomes the queue. | 过了某个点，再加大连接池也没用：数据库自己成了队列。 |
| 5 | Backend engineering on databases | 后端工程：数据库 |
| 5 | ACID: atomic (all or nothing), consistent, isolated, durable. | ACID：原子性（全有或全无）、一致性、隔离性、持久性。 |
| 5 | Lost update: two requests read stock 1, both write 0, two get the dish. | 丢失更新：两个请求都读到库存 1，都写入 0，两个人都拿到了这道菜。 |
| 5 | request A / read stock: 1 / write stock: 0 / 2 orders / 1 dish / time | 请求 A / 读库存：1 / 写库存：0 / 2 个订单 / 1 道菜 / 时间 |
| 6 | Backend engineering on indexes | 后端工程：索引 |
| 6 | root: 400 \| 800 / leaf: 500-649 / row for key 512 / 3 pages read, not the whole table | 根：400 \| 800 / 叶子：500-649 / 键 512 对应的行 / 读了 3 页，而不是整张表 |
| 6 | Put the column matched exactly first, the range or sort column after. | 精确匹配的列放前面，范围列或排序列放后面。 |
| 7 | Backend engineering on login and permissions | 后端工程：登录和权限 |
| 7 | Never store a password; store a hash (a one-way fingerprint) of it. | 绝不存密码本身；存它的哈希（一种单向的指纹）。 |
| 7 | session / cookie: abc / look up / store: abc = user 7 | 会话（session） / cookie：abc / 查找 / 存储：abc = 用户 7 |
| 7 | token (JWT) / user 7 + signature / checks the signature with its key. No lookup, so no instant revoke. | token（JWT） / 用户 7 + 签名 / 用自己的密钥验证签名。不用查找，所以没法立即吊销。 |
| 8 | Backend engineering on caching | 后端工程：缓存 |
| 8 | Cache-aside, the common pattern | 旁路缓存（cache-aside），最常见的模式 |
| 8 | server / get menu 12 · cache (Redis) / hit: answer now · database / read menu 12 | 服务器 / 取菜单 12 · 缓存（Redis） / 命中：立即回答 · 数据库 / 读取菜单 12 |
| 8 | 1. look / 2. miss / 3. store it with a TTL | 1. 查看 / 2. 未命中 / 3. 存入缓存，并设一个 TTL |
| 8 | Cache stampede | 缓存击穿（cache stampede） |
| 9 | Backend engineering on queues and jobs | 后端工程：队列和任务 |
| 9 | request / answers fast · order saved · queue / messages wait | 请求 / 快速回答 · 订单已保存 · 队列 / 消息在等待 |
| 9 | email worker / receipt worker / restaurant alert | 邮件工作进程 / 收据工作进程 / 餐厅提醒 |
| 9 | Write "set order 42 to paid", not "add 10 to the balance". | 写「把订单 42 设为已支付」，而不是「给余额加 10」。 |
| 10 | Backend engineering on storing files | 后端工程：存储文件 |
| 10 | phone app / dish photo · backend / checks the user · bucket (S3) / stores the bytes | 手机应用 / 菜品照片 · 后端 / 检查用户 · 桶（S3） / 存储这些字节 |
| 10 | 1. may I upload? / 2. signed URL / 3. upload straight to storage, skipping the backend | 1. 我可以上传吗？ / 2. 签好名的 URL / 3. 直接上传到存储，绕过后端 |
| 全部 | Backend engineering, part 1 · n / 10 | 十页讲后端工程 · By Vineer · n / 10 |
