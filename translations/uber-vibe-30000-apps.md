# 【译文】Uber 员工用 AI agent 搭了 3 万个应用 -- By Vineer

作者 Vineer（[@vineerpasam](https://x.com/vineerpasam)）

译文说明：本文根据原帖五页手绘图卡逐页忠实翻译，保留原作者观点、结构和示意图。每页英文标题译成中文大字标题，右侧加灰色英文原标题；原标题下的手绘横线、方框、箭头、斜线填充、浏览器窗控件和页脚 @vineerpasam 都保留原图像素不变。原文用红、绿、蓝标出的文字，译文用同样的颜色。「use it:」译作「怎么用：」，蓝色加粗。原卡没有页码，译文也不加。专名 Uber、Vibe、AI agent、MCP、Slack、Google Docs、git、DM、evals、MCP Gateway 等按语境保留英文。内容是中文译文卡文稿，不是原作者的中文原文。

[原文链接](https://x.com/vineerpasam/status/2131243864174604449)

---

## 第 1 页　Uber 做了什么：Vibe（What Uber built: Vibe）

对应卡片：`p1-zh.png`

- 一个内部平台：任何员工描述想要的应用，AI agent 就把它搭出来。
- 流程：提示词 + 截图 → AI agent（规划、搭建、测试、上线）→ 上线的应用
- Vibe 包办了那些无聊的事：登录、权限、测试，以及分享给同事。
- **3 万个应用**在 Uber 内部这样搭出来的；超过一半是工程团队**以外**的人搭的。
- 有个团队现在能提前 180 天预测设备短缺。另一个团队每月少做大约 100 小时人工核对。
- **怎么用：**找出你们组每周都在跟它对掐的那张表格。那就是你的第一个应用。

## 第 2 页　一个 MCP 服务器统管全部（One MCP server runs it all）

对应卡片：`p2-zh.png`

- Vibe 是一个 MCP 服务器，外加一套 agent skills。任何能调用工具的 agent 都能搭应用。
- 示意图：agent / 另一个 agent / 任意 agent → **Vibe MCP** → 数据查询、Slack、Google Docs、其他 MCP 服务器
- 下方蓝字：Web 服务器 · 路由 · skills · 测试 · 访问控制
- 他们曾担心 66 个工具会把 agent 搞晕。现在 agent 自己能判断该用哪个。skills 随着模型变强也变小了。
- **怎么用：**给你的 agent 开一扇连到你工具的 MCP 门，再配上指向真实例子的 skills。

## 第 3 页　上线前先测一遍（It tests before it ships）

对应卡片：`p3-zh.png`

- 应用上线前，agent 会把它推到一份预发布副本上，像真人一样去用。
- 流程：新版本 → 预发布副本 → 无头浏览器（点遍每个按钮，检查加载了什么）→ 发布；发现问题？修好，再测一遍。
- 每个应用有 11 个预发布槽位，各自有链接和测试数据。改坏了？恢复旧版本。应用一旦重要起来，就迁到 git。
- **怎么用：**让你的 agent 用无头浏览器打开应用，点一遍再上线。

## 第 4 页　应用自己不握钥匙（The app never holds a key）

对应卡片：`p4-zh.png`

- Vibe 应用不存公司数据的密码。它用的是当前使用者的身份。
- 流程：你 → 应用 → **MCP Gateway**（带着你的身份）→ 服务（核对你能看什么）
- 两个人打开同一个应用。各自只看到自己有权限的内容。
- 那危险操作呢？agent：删除应用 → 私信：确认 / 取消 → 只有你在 30 分钟内点同意才会执行。
- agent 的权限和它代行的人一样，不多一分。
- **怎么用：**别给 AI 应用单独一把万能钥匙。把用户身份一路传过去。

## 第 5 页　平台本身也是 agent 在跑（Agents run the platform too）

对应卡片：`p5-zh.png`

- Vibe 的每一次改动，都由 agent 分拣、实现、评审和测试。大改动也不例外。
- **1.5 万个应用**一天之内迁完；**2500 万行**两周迁到新库，有些应用快了约 6 倍。
- agent 对每个应用做了端到端测试，所以迁移代码用完就可以扔掉。
- Slack 提问 → 支持机器人 → 回答怎么搭；第二个 agent 核对过往回答，用 evals 改进机器人。
- **怎么用：**大改之前，先让 agent 对每个应用做端到端测试。然后就能放手快跑。

---

## 术语对照

- Vibe：Uber 内部 AI 应用平台（见 Uber Engineering 原文 From Prompt to Solution）。
- MCP / MCP Gateway：Model Context Protocol，模型上下文协议及其网关。
- staging copy / 预发布副本：上线前的隔离副本与槽位。
- headless browser / 无头浏览器：无界面浏览器，用于自动点测。
- evals：评测集，用来改进支持机器人回答质量。
