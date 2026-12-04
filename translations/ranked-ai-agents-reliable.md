# 【译文】让 AI agent 可靠的各种方法排行 -- By Vineer

作者 Vineer（[@vineerpasam](https://x.com/vineerpasam)）

译文说明：本文根据原帖那一张 tier list 图卡忠实翻译，保留原作者的结构：S 到 D 五档，每档一个彩色字母、一个小标签和三条编号条目；配色、字母、编号、分隔线和深色底都不变，只把标签和条目文字译成中文。AGENTS.md、evals、trace、few-shot、agent 保留英文。原图没有标题、页脚和页码，译文也没有另加。内容是中文译文卡文稿，不是原作者的中文原文。

[原文链接](https://x.com/vineerpasam/status/2128710673060561081)

---

## 第 1 页　AI agent 可靠性排行（Tier list）

对应卡片：`p1-zh.png`

| 档 | 标签（原文） | 条目（原文） |
| --- | --- | --- |
| S | 神级（GOD TIER） | 1 自己运行测试（runs the tests itself）<br>2 小而明确的任务（small, scoped tasks）<br>3 用真实样例做评测（evals on real examples） |
| A | 改变游戏规则（GAME CHANGERS） | 1 先规划，后写代码（plan first, code second）<br>2 结构化输出（structured outputs）<br>3 沙箱 + 最小权限（sandbox + least privilege） |
| B | 基本门槛（TABLE STAKES） | 1 追踪每一步（trace every step）<br>2 高风险操作需人工批准（human approval for risky actions）<br>3 带退避的重试（retries with backoff） |
| C | 被高估（OVERRATED） | 1 规则文件（AGENTS.md）（rules files (AGENTS.md)）<br>2 few-shot 示例（few-shot examples）<br>3 更长的上下文窗口（longer context window） |
| D | 纯属自我安慰（PURE COPE） | 1 “你是一名资深工程师”（“you are a senior engineer”）<br>2 只是换更大的模型（just a bigger model）<br>3 再加更多 agent（adding more agents） |
