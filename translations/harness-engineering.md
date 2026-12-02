# 【译文】五页讲 Harness Engineering -- By Vineer

作者 Vineer（@vineerpasam）。原帖：https://x.com/vineerpasam/status/2127110215455985751
原帖正文「Harness Engineering in 5 pages」，5 张图，每张 1854×2400（第 1 张原图是 PNG，其余 JPG）。发布于 2026-11-30 02:39（UTC+8）。

逐页忠实翻译，保留原结构、示意图和页码。中文卡用 Pillow 按原图测得的坐标重绘（render_cards.py），不用 AI 绘图。没有参照 williamdotai 的中文版，措辞独立。

## 标题与页脚

- 橙底标题 chip 保留英文「Harness Engineering」，后半句用全角冒号：「：harness 是什么 / ：上下文 / ：工具 / ：反馈 / ：长时间运行的 agent」。
- 页脚「五页讲 Harness Engineering · By Vineer」+「n / 5」。署名是按 Mai 的规定加的，原图没有。

## 需要 Mai 看的取舍

1. 第 1 页标题「on the harness」译「：harness 是什么」（直译「谈 harness」读着别扭）。
2. 三层工程：正文写「提示词工程（prompt engineering）」「上下文工程（context engineering）」「Harness engineering」；示意图标签对应「Harness engineering / 上下文工程 / 提示词工程」，harness 这一层没有好中文，留英文。
3. harness、agent、subagent、token、shell、MCP、hooks、linter、lint、review/reviewer、spec、setup 脚本、pull request、git worktree、app、bug 保留英文；agent 在句首也用小写，和 Docker 一组「image」的处理一致。
4. 第 2 页 context rot 写「context rot（上下文腐烂）」，compaction 写「compaction（压缩）」。
5. 第 2 页示意图里的四个文件路径和 AGENTS.md 原样保留，等宽字体用 DejaVu Sans Mono。右侧「Opened only when the task needs it」原图三行，中文两行「任务需要时 / 才会打开」，垂直居中。
6. 第 3 页「Run it in a sandbox」译「放进沙箱（sandbox）里跑」；「blast radius」直译「爆炸半径」（工程圈常用说法），标题「权限划定爆炸半径」。
7. 第 4 页 Guides / Sensors 译「引导 / 检测」，标题「事前有引导，事后有检测」；示意图 before / after 译「之前 / 之后」，Done 译「完成」，「Agent acts」译「Agent 行动」，回路说明「失败结果退回给 agent」。
8. 第 4 页「Make error messages teach」意译「让报错信息能教会 agent」；「Prefer checks that are code」译「检查能用代码就用代码」。
9. 第 5 页 features.json 代码块原样保留（键名和 "sign up" 等取值都是英文），只译右侧说明。
10. 第 5 页 planner / builder / evaluator 译「规划者 / 构建者 / 评估者」并附英文；「Agents grade their own work too kindly」译「agent 给自己打分太手软了」。
11. 「Leave notes for the next shift」译「给下一班留交接笔记」；「declare victory too early」译「过早宣布完成」。

## 对照（标题与示意图）

| 原文 | 译文 |
|---|---|
| Harness Engineering on the harness | Harness Engineering：harness 是什么 |
| Agent = model + harness | Agent = 模型 + harness |
| Three layers of engineering | 工程的三个层次 |
| the whole environment: tools, loop, permissions, checks | 整个环境：工具、循环、权限、检查 |
| everything the model sees at each step / one good instruction / the model | 模型每一步看到的全部内容 / 一条好指令 / 模型 |
| Every mistake becomes a permanent fix | 每个错误都变成永久修复 |
| The engineer's job moves up a level | 工程师的工作往上提了一层 |
| A good harness doesn't remove people | 好的 harness 不会把人拿掉 |
| Harness Engineering on context | Harness Engineering：上下文 |
| Context is everything the model sees | 上下文就是模型看到的一切 |
| AGENTS.md is a map, not a manual | AGENTS.md 是地图，不是手册 |
| ~100 lines / how to build and test / where the docs live / rules learned from mistakes | 约 100 行 / 怎么构建和测试 / 文档放在哪里 / 从错误里学到的规则 |
| If it's not in the repo, it doesn't exist | 不在仓库里，就等于不存在 |
| Load details only when needed | 细节等用到时再加载 |
| Keep the window clean | 保持窗口干净 |
| Harness Engineering on tools | Harness Engineering：工具 |
| Tools are the agent's hands | 工具是 agent 的手 |
| Fewer, sharper tools | 工具少一点，锋利一点 |
| Always allowed / Ask a human first / Never | 始终允许 / 先问人 / 绝不 |
| Permissions set the blast radius | 权限划定爆炸半径 |
| Give the agent eyes | 给 agent 一双眼睛 |
| Hooks always run | Hooks 一定会运行 |
| Harness Engineering on feedback | Harness Engineering：反馈 |
| Agents must know when they're wrong | Agent 必须知道自己错了 |
| Turn repeated reviews into rules | 把重复的 review 意见变成规则 |
| Test like a user | 像用户一样测试 |
| Harness Engineering on long-running agents | Harness Engineering：长时间运行的 agent |
| Every session starts with amnesia | 每个会话都从失忆开始 |
| Turn the goal into a checklist | 把目标变成清单 |
| One feature at a time | 一次只做一个功能 |
| Split the roles | 把角色分开 |
| Fight decay on a schedule | 定期对抗质量衰退 |
| Harness Engineering in five pages | 五页讲 Harness Engineering · By Vineer |
