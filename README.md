# Vineer 图解中文

[Vineer](https://x.com/vineerpasam)（@vineerpasam）「X in N pages」工程图解的中文版。原卡作者是 Vineer。中文由 [@MaiYangAI](https://x.com/MaiYangAI) 翻译，并在 X 上引用原帖发布。版式与原卡一致。

线上地址：<https://yangwenmai.github.io/vineer-pages-zh/>

## 增加一套

页面从 `data.json` 读取，图片用相对路径。加一套时只需要新的图片目录和 `data.json` 里的一条记录，不用改 HTML。

1. 建目录 `images/<slug>/`。
2. 放入 `cover.webp`，以及按页序命名的 `p01.webp`、`p02.webp`……
3. 在 `data.json` 的 `series` 数组里追加一个对象。字段与现有条目相同：
   - `slug`：与目录名一致
   - `title_zh`、`title_en`
   - `category`：`后端与系统设计`、`网络与基础设施`、`AI 工程`、`其他`。写成别的名字也会单独成组
   - `summary_zh`
   - `topics`：每一页一个中文标题，顺序与图片一致
   - `pages`：页数
   - `original_url`、`original_date`（ISO 8601）。日期用来排序、显示，以及近 7 天的「新」标记
   - `mai_url`
   - `images.cover`、`images.pages`：相对路径，例如 `images/<slug>/p01.webp`
4. 同一系列再写 `series`（系列名）和 `part`（从 1 起）。页面会把它们放在一起，并标成「第 1 部分」「第 2 部分」。系列内部按部分序号排，系列与单套之间按最新日期，新的在前。
5. 有续帖再写 `mai_reply_urls`。没有内容的字段不要写，页面不会留空位。
6. 提交并推到 `main`。GitHub Actions 会发布。

`translations/<slug>.md` 是译文笔记，页面不展示，可以不放。

首页的套数、页数和最近更新日期都从 `data.json` 计算。

分享一套的地址形如 `https://yangwenmai.github.io/vineer-pages-zh/#/<slug>`，例如 `#/docker`。`#/<slug>/<页码>` 会打开这一套并滚到那一页。

`index.html` 里的 `og:image` 目前用的是「十页讲后端工程（第 2 部分）」封面导出的 `og.jpg`。要换封面，替换该文件或改 meta 标签。

## 本地查看

在仓库根目录执行：

```bash
python3 -m http.server 8000
```

打开 <http://127.0.0.1:8000/> 。部署后站点在 `/vineer-pages-zh/` 下，样式、脚本、`data.json` 和图片都是相对路径，两种地址都能对上。

## 发布

工作流是 `.github/workflows/pages.yml`，用 `actions/deploy-pages` 部署到 GitHub Pages。

仓库 **Settings → Pages → Build and deployment → Source** 需要选 **GitHub Actions**。空仓库第一次要在这里打开 Pages，工作流才会真正发布。
