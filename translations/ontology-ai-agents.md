# 【译文】刚读到 ontology，它改变了我对 AI agent 的看法 -- By Vineer

作者 Vineer（[@vineerpasam](https://x.com/vineerpasam)）

译文说明：本文根据原帖六页图卡逐页忠实翻译，保留原作者观点、结构和示意图。每页标题保留英文术语，并在旁边加灰色中文译名；正文里被原版标成橙色下划线的短语，译文也用同样颜色和下划线标出；Ontology、Customer、Sales、Billing、Support、OWL、RDF、W3C、Google、Knowledge Graph、NFL、Palantir、Foundry、HR、PM、CRM、EU、US、Tom Gruber、Fellegi and Sunter、Sarah、DataTeam、Acme、Jaguar，以及 $4.2M、$3.1M、$5.6M、1993、2012、1969、E1/E2/E3、ENTITY #1 等专名与数字保留原文。示意图里的说明文字译成中文，层次框、箭头、色块和连线不变。这组卡没有页脚系列名或页码，译文也没有另加页脚。内容是中文译文卡文稿，不是原作者的中文原文。

[原文链接](https://x.com/vineerpasam/status/2129566894541902049)

---

## 第 1 页　Ontology（本体）

对应卡片：`p1-zh.png`

- Sales、billing 和 support 各自对「customer」的定义不同。
- 向 agent 要按 customer 统计的收入，它会挑其中一个定义。**你得到一个很有把握的数字，背后却没有定义。**
- 把存在哪些事物、它们如何关联写下来，就是**本体**。Tom Gruber 1993 年的定义是：「对一套概念化的显式规定。」
- **核心想法：每个词只定义一次，而且要写在软件读得到的地方。**
- 你也遇到过：合同开头的定义条款。

图中文字：没有本体 / 有本体 / customer = 已签署的合同、已付款的发票、任何提过工单的人 / Customer 与 sales、billing、support 药丸保留英文 / = 持有有效合同的一方 / sales、billing 和 support 都用它 / $4.2M、$3.1M、$5.6M 保留 / 它在猜 / 一个定义，一个数字 / 示例数字：收入会随定义改变

## 第 2 页　Things, Not Strings（事物，不是字符串）

对应卡片：`p2-zh.png`

- 对搜索引擎来说，「jaguar」只是一个词。一种动物、一个汽车品牌和一支 NFL 球队都用它。
- 靠匹配文本来检索的 agent，也有同样的盲点。**字符串能对上。意思对不上。**
- 给每件真实事物一个自己的标识符，再把事实链到它上面，就是**事物，不是字符串**。Google 在 2012 年按这个想法上线了 Knowledge Graph。
- **核心想法：存的是事物本身，不是人们称呼它的那个词。**
- 你也遇到过：两个都叫 Sam 的朋友，是两个联系人，不是一个。

图中文字：查询：JAGUAR / 字符串 / 事物 / "jaguar" 与 E1/E2/E3、Jaguar、Jaguars、NFL 保留 / 匹配：动物页面、汽车品牌页面、NFL 球队页面 / "jaguar" → 实体 E2 / jaguar，那种动物 / Jaguar，那个汽车品牌 / Jaguars，那支 NFL 球队 / 同一个词，三件不同的事物 / 是汽车品牌，不是那种动物 / 此处 id 仅为示意

## 第 3 页　Triple（三元组）

对应卡片：`p3-zh.png`

- 一个 LLM 读完一份文档，写下「Sarah 领导 Acme 的数据团队。」
- 那只是一串字符。你没法对它做 join，也无法追溯或撤回。**句子无法查询。陈述可以。**
- 把一条事实拆成主语、谓语和宾语，就是**三元组**。W3C 的 RDF 数据模型就是由它们构成的集合。
- **核心想法：一条事实，一条陈述。然后你就可以查询它、标明出处，也可以删除它。**
- 你也遇到过：句子的语法。谁对谁做了什么。

图中文字：同一条事实，两种存储方式 / 一句话 / 一个三元组 / Sarah 领导 Acme 的数据团队。 / 要回答「谁领导数据团队？」得去搜索文本 / Sarah、leads、DataTeam、partOf、Acme 保留 / 主语 · 谓语 · 宾语 / 只是字符串：无法查询，也无法追溯 / 每条事实都可以查询和追溯

## 第 4 页　Entity Resolution（实体解析）

对应卡片：`p4-zh.png`

- Billing 写的是「Acme Corp」。CRM 写的是「ACME Corporation」。Support 写的是「Acme Corp.」。
- agent 会数出三个 customer，并发出三封续约邮件。**一家公司，三条记录。**
- 判断哪些记录描述的是同一件真实事物，就是**实体解析**。Fellegi and Sunter 在 1969 年把它表述为：关联、不关联，或可能关联。
- **核心想法：先判定什么是同一事物，再去计数或 join。拿不准的配对交给人来看。**
- 你也遇到过：手机问你要不要合并重复的联系人。

图中文字：三个系统，同一家公司 / 没有解析 / 有解析 / 公司名、billing、crm、support、= customer、ENTITY #1、Acme Inc. (Ohio) 保留 / 可能的关联：由人来审核 / 3 个 customer，3 封续约邮件 / 1 个 customer，1 封续约邮件 / Fellegi and Sunter，1969：关联、不关联或可能关联

## 第 5 页　Open World Assumption（开放世界假设）

对应卡片：`p5-zh.png`

- agent 查了一份 billing 导出。里面没有 Acme 的未结发票。
- 它只覆盖一个地区。**缺失并不等于没有。**
- 数据库通常把缺失的事实当作 false。OWL 则把它当作 unknown。这就是**开放世界假设**。
- **核心想法：只有完整的数据源才能说「没有」。**
- 你也遇到过：病历上过敏栏是空的，并不表示没有过敏。

图中文字：Agent 询问：ACME 有未结发票吗？ / billing 导出（仅 EU 账户）：没有 acme 的行 / 封闭世界 / 开放世界 / 缺少的行 = false / unknown / agent：「没有未结发票。」「这份导出里没有。」 / 说没有。一张 US 发票其实还开着 / 说未知，接着去问 US billing / W3C OWL 2 Primer：OWL 中缺失的事实可能只是缺失，但也可能为真

## 第 6 页　Action Type（动作类型）

对应卡片：`p6-zh.png`

- agent 需要更改一名员工的角色。
- 有直接写权限时，不会检查谁可以做、谁必须知情。**一次错误的猜测会被悄悄提交。**
- 在本体里定义好的、有名字、受管控的变更，就是**动作类型**。Palantir Foundry 的 Ontology 给它们配了校验，以及通知这类副作用。
- **核心想法：给 agent 的是动词，不是直接写权限。**
- 你也遇到过：银行 App 里的转账按钮。它绝不会让你直接改自己的余额。

图中文字：Agent 需要更改一名员工的角色 / 直接写入 / 动作类型 / UPDATE employee SET role='PM' 与 ACTION: Assign Employee 保留 / 不检查谁可以做这件事 / 不关联到新的经理 / 也不通知任何人 / 调用者必须已获授权（HR） / 关联到新的经理 / 通知新旧两位经理 / 一次错误的猜测被悄悄提交 / 一次受管控的变更，同一套规则 / 示例来自 Palantir Foundry 文档：Assign Employee 动作类型

---

## 翻译取舍

- **Ontology → 本体**：知识工程、语义网和知识图谱文献里的通行译法，对应 Tom Gruber 1993 年「概念化的显式规定」这层用法。中文里的「本体论」更偏哲学形而上学，这组卡讲的是工程里的共享定义，全套统一用「本体」。标题仍保留英文大字 Ontology，中文写在旁边。
- **Things, Not Strings → 事物，不是字符串**：对应 Google Knowledge Graph 那句著名口号的直译，也是这页的核心对比。
- **Triple → 三元组**：RDF / W3C 数据模型里的通行译名；主语、谓语、宾语与「谁对谁做了什么」对齐。
- **Entity Resolution → 实体解析**：记录链接 / 主数据文献里的常用译法。Fellegi and Sunter 的 link / non-link / possible link 译为「关联、不关联或可能关联」。
- **Open World Assumption → 开放世界假设**：OWL 文献里的通行译名，与封闭世界相对。false、unknown 保留英文，因为原图是在对比这两个取值。
- **Action Type → 动作类型**：Palantir Foundry Ontology 里的 named, governed change。Assign Employee、HR、PM、SQL 语句保留英文。
- 「The idea:」译「核心想法：」。「You've met it:」与《改变你构建软件的 12 个词》《AI slop 生产用词》一致，译「你也遇到过：」。
- 排版层级与统计想法、决策想法那组相同：英文标题大字保留，灰色中文译名写在旁边；不改成中文大、英文小。
