/* 首页和单套页面都由 data.json 驱动。新增一套：放入 images/<slug>/，再在 data.json 加一条。 */
"use strict";

const WEEK = 7 * 24 * 60 * 60 * 1000;
const CATEGORY_ORDER = ["后端与系统设计", "网络与基础设施", "AI 工程", "其他"];
const HOME_TITLE = "Vineer 图解中文";

const homeEl = document.getElementById("home");
const setEl = document.getElementById("set");
const catalogEl = document.getElementById("catalog");
const statsEl = document.getElementById("stats");
const filtersEl = document.getElementById("filters");
const resultEl = document.getElementById("result");
const searchEl = document.getElementById("q");
const lightbox = document.getElementById("lightbox");
const lbDialog = document.getElementById("lb-dialog");
const lbStage = document.getElementById("lb-stage");
const lbImg = document.getElementById("lb-img");
const lbCount = document.getElementById("lb-count");
const lbTopic = document.getElementById("lb-topic");
const lbPrev = document.getElementById("lb-prev");
const lbNext = document.getElementById("lb-next");
const lbZoomIn = document.getElementById("lb-zoom-in");
const lbZoomOut = document.getElementById("lb-zoom-out");
const lbClose = document.getElementById("lb-close");

const state = {
  items: [],
  cat: "全部",
  q: "",
  homeScroll: 0,
  booted: false,
  currentSlug: "",
  lbItem: null,
  lbIndex: 0,
  lbReturn: null,
  scale: 1,
  tx: 0,
  ty: 0
};

let onPageScroll = null;
let composing = false;
const pointers = new Map();
let gesture = null;

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToY(y, smooth) {
  const behavior = smooth && !prefersReducedMotion() ? "smooth" : "instant";
  window.scrollTo({ top: y, left: 0, behavior });
}

function safeAsset(path) {
  if (typeof path !== "string" || !path) return "";
  if (path.startsWith("/") || path.startsWith("\\") || path.includes("..") || path.includes("://") || path.includes("\\")) return "";
  return path;
}

function safeUrl(url) {
  if (typeof url !== "string" || !url) return "";
  try {
    const u = new URL(url);
    if (u.protocol === "https:" || u.protocol === "http:") return u.href;
  } catch (e) { /* 忽略非法链接 */ }
  return "";
}

function textOf(value) {
  return typeof value === "string" ? value.trim() : "";
}

function timeOf(item) {
  const t = Date.parse(item.original_date || "");
  return Number.isNaN(t) ? 0 : t;
}

function dateLabel(iso) {
  if (typeof iso !== "string") return "";
  const m = iso.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "";
}

function isNew(iso) {
  const t = Date.parse(iso || "");
  if (Number.isNaN(t)) return false;
  const now = Date.now();
  return t <= now + 36 * 60 * 60 * 1000 && now - t <= WEEK;
}

function categoryOf(item) {
  return textOf(item.category);
}

function seriesName(item) {
  return textOf(item.series);
}

function pageCount(item) {
  if (Number.isFinite(item.pages) && item.pages >= 0) return item.pages;
  return pagesOf(item).length;
}

function pagesOf(item) {
  const list = item.images && Array.isArray(item.images.pages) ? item.images.pages : [];
  return list.map(safeAsset).filter(Boolean);
}

function coverOf(item) {
  return item.images ? safeAsset(item.images.cover) : "";
}

function topicAt(item, index) {
  if (!Array.isArray(item.topics)) return "";
  return textOf(item.topics[index]);
}

function topicsOf(item) {
  if (!Array.isArray(item.topics)) return [];
  return item.topics.map(textOf).filter(Boolean);
}

function haystack(item) {
  return [item.title_zh, item.title_en, item.summary_zh, ...topicsOf(item)]
    .map(textOf)
    .filter(Boolean)
    .join("\n")
    .toLowerCase();
}

function altText(item, index) {
  const topic = topicAt(item, index);
  const title = textOf(item.title_zh) || item.slug;
  return topic ? `${title}：${topic}` : `${title} 第 ${index + 1} 页`;
}

function pageDomId(slug, n) {
  return `page-${slug}-${n}`;
}

function parseRoute() {
  let raw = "";
  try {
    raw = decodeURIComponent((location.hash || "").replace(/^#/, ""));
  } catch (e) {
    raw = "";
  }
  const parts = raw.split("/").filter(Boolean);
  const slug = parts[0] || "";
  const page = parts[1] && /^[1-9]\d*$/.test(parts[1]) ? Number(parts[1]) : 0;
  return { slug, page };
}

function extLink(href, text) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

function linkRow(item) {
  const row = document.createElement("div");
  row.className = "links";
  const original = safeUrl(item.original_url);
  const mai = safeUrl(item.mai_url);
  if (original) row.append(extLink(original, "原帖"));
  if (mai) row.append(extLink(mai, "Mai 的帖子"));
  const replies = Array.isArray(item.mai_reply_urls) ? item.mai_reply_urls.map(safeUrl).filter(Boolean) : [];
  replies.forEach((href, i) => {
    row.append(extLink(href, replies.length > 1 ? `回复 ${i + 1}` : "回复"));
  });
  return row.childNodes.length ? row : null;
}

function metaLine(item) {
  const bits = [];
  const n = pageCount(item);
  if (n) bits.push(document.createTextNode(`${n} 页`));
  const label = dateLabel(item.original_date);
  if (label) {
    const time = document.createElement("time");
    time.dateTime = item.original_date;
    time.title = "原帖日期";
    time.textContent = label;
    bits.push(time);
  }
  if (!bits.length) return null;
  const p = document.createElement("p");
  p.className = "meta";
  bits.forEach((bit, i) => {
    if (i) p.append(document.createTextNode(" · "));
    p.append(bit);
  });
  return p;
}

function chipList(item) {
  const topics = topicsOf(item);
  if (!topics.length) return null;
  const ul = document.createElement("ul");
  ul.className = "chips";
  topics.forEach((topic) => {
    const li = document.createElement("li");
    li.textContent = topic;
    ul.append(li);
  });
  return ul;
}

function optionalText(tag, className, text) {
  const value = textOf(text);
  if (!value) return null;
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = value;
  return el;
}

function card(item) {
  const article = document.createElement("article");
  article.className = "card";
  const cover = coverOf(item);
  if (cover) {
    const thumb = document.createElement("div");
    thumb.className = "thumb";
    const img = document.createElement("img");
    img.src = cover;
    img.alt = "";
    img.width = 600;
    img.height = 777;
    img.loading = "lazy";
    img.decoding = "async";
    thumb.append(img);
    if (isNew(item.original_date)) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "新";
      badge.title = "近 7 天";
      thumb.append(badge);
    }
    article.append(thumb);
  } else {
    article.classList.add("no-cover");
  }

  const body = document.createElement("div");
  body.className = "body";
  if (Number.isInteger(item.part) && item.part > 0) {
    const part = document.createElement("p");
    part.className = "part";
    part.textContent = `第 ${item.part} 部分`;
    body.append(part);
  }
  const h3 = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.className = "stretch";
  titleLink.href = `#/${encodeURIComponent(item.slug)}`;
  const titleText = textOf(item.title_zh) || item.slug;
  titleLink.textContent = titleText;
  if (isNew(item.original_date)) titleLink.setAttribute("aria-label", `${titleText}，新`);
  h3.append(titleLink);
  body.append(h3);
  const en = optionalText("p", "en", item.title_en);
  const summary = optionalText("p", "summary", item.summary_zh);
  const meta = metaLine(item);
  const chips = chipList(item);
  if (en) body.append(en);
  if (summary) body.append(summary);
  if (meta) body.append(meta);
  if (chips) body.append(chips);
  const links = linkRow(item);
  if (links) body.append(links);
  article.append(body);
  return article;
}

function unitsFor(list) {
  const seriesMap = new Map();
  const units = [];
  list.forEach((item) => {
    const name = seriesName(item);
    if (name) {
      let unit = seriesMap.get(name);
      if (!unit) {
        unit = { kind: "series", name, items: [], date: 0 };
        seriesMap.set(name, unit);
        units.push(unit);
      }
      unit.items.push(item);
      unit.date = Math.max(unit.date, timeOf(item));
    } else {
      units.push({ kind: "single", name: "", items: [item], date: timeOf(item) });
    }
  });
  units.forEach((unit) => {
    if (unit.kind !== "series") return;
    unit.items.sort((a, b) => {
      const pa = Number.isInteger(a.part) ? a.part : 9999;
      const pb = Number.isInteger(b.part) ? b.part : 9999;
      if (pa !== pb) return pa - pb;
      return timeOf(b) - timeOf(a);
    });
  });
  units.sort((a, b) => b.date - a.date || a.name.localeCompare(b.name, "zh"));
  const blocks = [];
  let singles = null;
  const flush = () => {
    if (singles) {
      blocks.push(singles);
      singles = null;
    }
  };
  units.forEach((unit) => {
    if (unit.kind === "single") {
      if (!singles) singles = { kind: "singles", items: [] };
      singles.items.push(unit.items[0]);
    } else {
      flush();
      blocks.push(unit);
    }
  });
  flush();
  return blocks;
}

function visibleItems() {
  const q = state.q.trim().toLowerCase();
  return state.items.filter((item) => {
    if (state.cat !== "全部" && categoryOf(item) !== state.cat) return false;
    if (q && !haystack(item).includes(q)) return false;
    return true;
  });
}

function categorySequence(list) {
  const present = [];
  list.forEach((item) => {
    const cat = categoryOf(item);
    if (cat && !present.includes(cat)) present.push(cat);
  });
  const ordered = CATEGORY_ORDER.filter((cat) => present.includes(cat));
  present.forEach((cat) => {
    if (!ordered.includes(cat)) ordered.push(cat);
  });
  const uncategorized = list.some((item) => !categoryOf(item));
  return { ordered, uncategorized };
}

function renderStats() {
  const totalSets = state.items.length;
  const totalPages = state.items.reduce((sum, item) => sum + pageCount(item), 0);
  let latest = "";
  let latestT = -Infinity;
  state.items.forEach((item) => {
    const t = timeOf(item);
    if (t > latestT && dateLabel(item.original_date)) {
      latestT = t;
      latest = item.original_date;
    }
  });
  statsEl.replaceChildren();
  const tiles = [
    [String(totalSets), "套"],
    [String(totalPages), "页"]
  ];
  const updated = dateLabel(latest);
  if (updated) tiles.push([updated, "最近更新"]);
  tiles.forEach(([value, label]) => {
    const tile = document.createElement("div");
    tile.className = "stat";
    const strong = document.createElement("b");
    strong.textContent = value;
    const span = document.createElement("span");
    span.textContent = label;
    tile.append(strong, span);
    statsEl.append(tile);
  });
}

function renderFilters() {
  const present = new Set(state.items.map(categoryOf).filter(Boolean));
  const cats = ["全部", ...CATEGORY_ORDER.filter((cat) => present.has(cat) || CATEGORY_ORDER.includes(cat))];
  state.items.forEach((item) => {
    const cat = categoryOf(item);
    if (cat && !cats.includes(cat)) cats.push(cat);
  });
  filtersEl.replaceChildren();
  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter";
    btn.dataset.cat = cat;
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", cat === state.cat ? "true" : "false");
    btn.addEventListener("click", () => {
      state.cat = cat;
      syncFilters();
      renderCatalog();
    });
    filtersEl.append(btn);
  });
}

function syncFilters() {
  filtersEl.querySelectorAll(".filter").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.cat === state.cat ? "true" : "false");
  });
}

function renderCatalog() {
  const list = visibleItems();
  catalogEl.replaceChildren();
  if (!list.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "没有匹配的图解";
    catalogEl.append(p);
  } else {
    const { ordered, uncategorized } = categorySequence(list);
    ordered.forEach((cat) => {
      const items = list.filter((item) => categoryOf(item) === cat);
      if (items.length) catalogEl.append(categorySection(cat, items));
    });
    if (uncategorized) {
      const items = list.filter((item) => !categoryOf(item));
      if (items.length) catalogEl.append(categorySection("", items));
    }
  }
  const filtering = state.cat !== "全部" || state.q.trim();
  resultEl.textContent = state.booted && filtering ? `${list.length} 套` : "";
}

function categorySection(name, items) {
  const section = document.createElement("section");
  section.className = "category";
  if (name) {
    const head = document.createElement("div");
    head.className = "cat-head";
    const h2 = document.createElement("h2");
    h2.textContent = name;
    const count = document.createElement("span");
    count.textContent = `${items.length} 套`;
    head.append(h2, count);
    section.append(head);
  }
  unitsFor(items).forEach((block) => {
    if (block.kind === "series") {
      const box = document.createElement("section");
      box.className = "series";
      box.setAttribute("aria-label", block.name);
      const label = document.createElement("p");
      label.className = "series-name";
      label.textContent = block.name;
      const grid = document.createElement("div");
      grid.className = "cards";
      block.items.forEach((item) => grid.append(card(item)));
      box.append(label, grid);
      section.append(box);
    } else {
      const grid = document.createElement("div");
      grid.className = "cards";
      block.items.forEach((item) => grid.append(card(item)));
      section.append(grid);
    }
  });
  return section;
}

function copyButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "复制链接";
  button.addEventListener("click", async () => {
    const url = location.href;
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = "已复制";
    } catch (e) {
      button.textContent = "请从地址栏复制";
    }
    window.setTimeout(() => {
      button.textContent = "复制链接";
    }, 1600);
  });
  return button;
}

function buildSet(item) {
  const frag = document.createDocumentFragment();
  const back = document.createElement("a");
  back.className = "back";
  back.href = "#/";
  back.textContent = "全部图解";
  frag.append(back);

  const kickerBits = [];
  if (seriesName(item)) kickerBits.push(seriesName(item));
  if (Number.isInteger(item.part) && item.part > 0) kickerBits.push(`第 ${item.part} 部分`);
  if (kickerBits.length) {
    const kicker = document.createElement("p");
    kicker.className = "kicker";
    kicker.textContent = kickerBits.join(" · ");
    frag.append(kicker);
  }

  const title = document.createElement("h2");
  title.className = "set-title";
  title.id = "set-title";
  title.tabIndex = -1;
  title.textContent = textOf(item.title_zh) || item.slug;
  frag.append(title);

  const en = optionalText("p", "set-en", item.title_en);
  const summary = optionalText("p", "set-summary", item.summary_zh);
  const meta = metaLine(item);
  if (en) frag.append(en);
  if (summary) frag.append(summary);
  if (meta) frag.append(meta);

  const links = linkRow(item) || document.createElement("div");
  if (!links.classList.contains("links")) links.className = "links";
  links.append(copyButton());
  frag.append(links);

  const pages = pagesOf(item);
  if (pages.length && topicsOf(item).length) {
    const nav = document.createElement("nav");
    nav.className = "toc";
    nav.setAttribute("aria-label", "页主题");
    pages.forEach((_, index) => {
      const n = index + 1;
      const topic = topicAt(item, index);
      if (!topic) return;
      const a = document.createElement("a");
      a.href = `#/${encodeURIComponent(item.slug)}/${n}`;
      a.dataset.page = String(n);
      a.textContent = `${n} ${topic}`;
      nav.append(a);
    });
    if (nav.childNodes.length) frag.append(nav);
  }

  if (pages.length) {
    const list = document.createElement("div");
    list.className = "pages";
    pages.forEach((src, index) => {
      const n = index + 1;
      const fig = document.createElement("figure");
      fig.className = "page";
      fig.id = pageDomId(item.slug, n);
      fig.dataset.n = String(n);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "page-open";
      button.setAttribute("aria-label", `${altText(item, index)}，放大查看`);
      button.addEventListener("click", () => openLightbox(item, index, button));
      const img = document.createElement("img");
      img.src = src;
      img.alt = altText(item, index);
      img.width = 1400;
      img.height = 1812;
      img.decoding = "async";
      img.loading = index === 0 ? "eager" : "lazy";
      if (index === 0) img.fetchPriority = "high";
      button.append(img);
      const cap = document.createElement("figcaption");
      const topic = topicAt(item, index);
      cap.textContent = topic ? `${n} / ${pages.length} · ${topic}` : `${n} / ${pages.length}`;
      fig.append(button, cap);
      list.append(fig);
    });
    frag.append(list);
  }
  return frag;
}

function markCurrentPage() {
  const figs = [...setEl.querySelectorAll(".page")];
  if (!figs.length) return;
  const line = 96;
  let current = figs[0];
  figs.forEach((fig) => {
    if (fig.getBoundingClientRect().top <= line) current = fig;
  });
  const n = current.dataset.n;
  setEl.querySelectorAll(".toc a").forEach((a) => {
    if (a.dataset.page === n) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

function disconnectObserver() {
  if (onPageScroll) window.removeEventListener("scroll", onPageScroll);
  onPageScroll = null;
}

function setupObserver() {
  disconnectObserver();
  let ticking = false;
  onPageScroll = () => {
    if (ticking || setEl.hidden) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      if (!setEl.hidden) markCurrentPage();
    });
  };
  window.addEventListener("scroll", onPageScroll, { passive: true });
  markCurrentPage();
}

function showMissing() {
  state.currentSlug = "";
  disconnectObserver();
  closeLightbox(true);
  homeEl.hidden = true;
  setEl.hidden = false;
  setEl.replaceChildren();
  const back = document.createElement("a");
  back.className = "back";
  back.href = "#/";
  back.textContent = "全部图解";
  const p = document.createElement("p");
  p.className = "empty";
  p.textContent = "没有这一套";
  setEl.append(back, p);
  document.title = `没有这一套 · ${HOME_TITLE}`;
}

function renderRoute() {
  const { slug, page } = parseRoute();
  if (!slug) {
    state.currentSlug = "";
    disconnectObserver();
    closeLightbox(true);
    setEl.hidden = true;
    setEl.replaceChildren();
    homeEl.hidden = false;
    document.title = HOME_TITLE;
    scrollToY(state.homeScroll || 0, false);
    return;
  }
  const item = state.items.find((entry) => entry.slug === slug);
  if (!item) {
    showMissing();
    scrollToY(0, false);
    return;
  }
  if (state.currentSlug !== slug) {
    closeLightbox(true);
    state.currentSlug = slug;
    homeEl.hidden = true;
    setEl.hidden = false;
    setEl.replaceChildren(buildSet(item));
    document.title = `${textOf(item.title_zh) || slug} · ${HOME_TITLE}`;
    scrollToY(0, false);
    setupObserver();
    const heading = document.getElementById("set-title");
    if (heading) heading.focus({ preventScroll: true });
  }
  if (page) {
    const target = document.getElementById(pageDomId(slug, page));
    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        markCurrentPage();
      });
    }
  } else if (state.currentSlug === slug) {
    window.requestAnimationFrame(() => {
      if (state.currentSlug === slug && !parseRoute().page) scrollToY(0, false);
    });
  }
}

function resetZoom() {
  state.scale = 1;
  state.tx = 0;
  state.ty = 0;
}

function applyTransform() {
  if (state.scale <= 1) {
    state.scale = 1;
    state.tx = 0;
    state.ty = 0;
  } else {
    const sw = lbStage.clientWidth;
    const sh = lbStage.clientHeight;
    const bw = lbImg.clientWidth;
    const bh = lbImg.clientHeight;
    const maxX = Math.max(0, (bw * state.scale - sw) / 2);
    const maxY = Math.max(0, (bh * state.scale - sh) / 2);
    state.tx = clamp(state.tx, -maxX, maxX);
    state.ty = clamp(state.ty, -maxY, maxY);
  }
  lbImg.style.transform = `translate(${state.tx}px, ${state.ty}px) scale(${state.scale})`;
  lbStage.classList.toggle("is-zoomed", state.scale > 1);
  lbZoomOut.disabled = state.scale <= 1;
  lbZoomIn.disabled = state.scale >= 4 - 0.01;
}

function setScale(next) {
  state.scale = clamp(next, 1, 4);
  applyTransform();
}

function paintLightbox() {
  const item = state.lbItem;
  const pages = item ? pagesOf(item) : [];
  const index = clamp(state.lbIndex, 0, Math.max(0, pages.length - 1));
  state.lbIndex = index;
  const topic = item ? topicAt(item, index) : "";
  if (pages[index]) {
    lbImg.src = pages[index];
    lbImg.alt = item ? altText(item, index) : "";
  } else {
    lbImg.removeAttribute("src");
    lbImg.alt = "";
  }
  lbCount.textContent = pages.length ? `${index + 1} / ${pages.length}` : "";
  lbTopic.textContent = topic;
  lbPrev.disabled = index <= 0;
  lbNext.disabled = index >= pages.length - 1;
  const label = topic
    ? `第 ${index + 1} 页，共 ${pages.length} 页，${topic}`
    : `第 ${index + 1} 页，共 ${pages.length} 页`;
  lbDialog.setAttribute("aria-label", label);
  applyTransform();
  const prevSrc = pages[index - 1];
  const nextSrc = pages[index + 1];
  if (prevSrc) { const im = new Image(); im.src = prevSrc; }
  if (nextSrc) { const im = new Image(); im.src = nextSrc; }
}

function openLightbox(item, index, trigger) {
  state.lbItem = item;
  state.lbIndex = index;
  state.lbReturn = trigger || null;
  resetZoom();
  lightbox.hidden = false;
  document.documentElement.classList.add("lb-open");
  paintLightbox();
  lbClose.focus();
}

function closeLightbox(silent) {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  document.documentElement.classList.remove("lb-open");
  lbStage.classList.remove("is-zoomed", "is-panning");
  resetZoom();
  lbImg.style.transform = "";
  const back = state.lbReturn;
  state.lbReturn = null;
  if (!silent && back && typeof back.focus === "function") back.focus();
}

function stepLightbox(delta) {
  if (!state.lbItem || lightbox.hidden) return;
  const pages = pagesOf(state.lbItem);
  const next = state.lbIndex + delta;
  if (next < 0 || next >= pages.length) return;
  state.lbIndex = next;
  resetZoom();
  paintLightbox();
}

function bindLightbox() {
  lbClose.addEventListener("click", () => closeLightbox(false));
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
  lbZoomIn.addEventListener("click", () => setScale(state.scale * 1.25));
  lbZoomOut.addEventListener("click", () => setScale(state.scale / 1.25));
  lbImg.addEventListener("dblclick", (event) => {
    event.preventDefault();
    if (state.scale > 1) setScale(1);
    else setScale(2);
  });
  lbStage.addEventListener("click", (event) => {
    if (event.target === lbStage) closeLightbox(false);
  });
  lbStage.addEventListener("wheel", (event) => {
    if (lightbox.hidden) return;
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * 0.0012);
    setScale(state.scale * factor);
  }, { passive: false });

  lbStage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    lbStage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 1) {
      gesture = {
        mode: state.scale > 1 ? "pan" : "swipe",
        x: event.clientX,
        y: event.clientY,
        tx: state.tx,
        ty: state.ty,
        moved: false
      };
    } else if (pointers.size === 2) {
      const pts = [...pointers.values()];
      gesture = {
        mode: "pinch",
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
        scale: state.scale
      };
    }
  });

  lbStage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId) || !gesture) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (gesture.mode === "pan" && pointers.size === 1) {
      state.tx = gesture.tx + (event.clientX - gesture.x);
      state.ty = gesture.ty + (event.clientY - gesture.y);
      if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 3) {
        gesture.moved = true;
        lbStage.classList.add("is-panning");
      }
      applyTransform();
    } else if (gesture.mode === "pinch" && pointers.size >= 2) {
      const pts = [...pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      setScale(gesture.scale * (dist / gesture.dist));
    } else if (gesture.mode === "swipe") {
      if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 8) gesture.moved = true;
    }
  });

  const endPointer = (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);
    if (gesture && gesture.mode === "swipe" && pointers.size === 0) {
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) stepLightbox(dx < 0 ? 1 : -1);
    }
    if (pointers.size === 0) {
      gesture = null;
      lbStage.classList.remove("is-panning");
    } else if (pointers.size === 1 && gesture && gesture.mode === "pinch") {
      const remaining = [...pointers.values()][0];
      gesture = {
        mode: state.scale > 1 ? "pan" : "swipe",
        x: remaining.x,
        y: remaining.y,
        tx: state.tx,
        ty: state.ty,
        moved: true
      };
    }
  };
  lbStage.addEventListener("pointerup", endPointer);
  lbStage.addEventListener("pointercancel", endPointer);

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox(false);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLightbox(1);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      setScale(state.scale * 1.25);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      setScale(state.scale / 1.25);
    } else if (event.key === "0") {
      event.preventDefault();
      setScale(1);
    } else if (event.key === "Tab") {
      const focusable = [...lightbox.querySelectorAll("button")].filter((button) => !button.disabled);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function syncThemeButton() {
  const button = document.getElementById("theme");
  const dark = currentTheme() === "dark";
  button.setAttribute("aria-label", dark ? "切换到浅色" : "切换到深色");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#13110f" : "#f4f1ec");
}

function bindTheme() {
  syncThemeButton();
  document.getElementById("theme").addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* 忽略 */ }
    syncThemeButton();
  });
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", (event) => {
    let stored = null;
    try { stored = localStorage.getItem("theme"); } catch (e) { stored = null; }
    if (stored === "light" || stored === "dark") return;
    document.documentElement.setAttribute("data-theme", event.matches ? "dark" : "light");
    syncThemeButton();
  });
}

function bindSearch() {
  searchEl.addEventListener("compositionstart", () => { composing = true; });
  searchEl.addEventListener("compositionend", () => {
    composing = false;
    state.q = searchEl.value;
    renderCatalog();
  });
  searchEl.addEventListener("input", () => {
    state.q = searchEl.value;
    if (!composing) renderCatalog();
  });
}

function bindScrollMemory() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (!href.startsWith("#/")) return;
    let raw = href.slice(1);
    try { raw = decodeURIComponent(raw); } catch (e) { /* 保持原样 */ }
    const dest = raw.split("/").filter(Boolean)[0] || "";
    if (!dest) return;
    if (!parseRoute().slug) state.homeScroll = window.scrollY;
  });
  window.addEventListener("hashchange", () => {
    if (state.items.length) renderRoute();
  });
}

function showLoadError() {
  const p = document.createElement("p");
  p.className = "error";
  p.textContent = "没有载入 data.json。";
  catalogEl.replaceChildren(p);
}

async function init() {
  bindTheme();
  bindLightbox();
  bindSearch();
  bindScrollMemory();
  try {
    const response = await fetch("data.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(String(response.status));
    const data = await response.json();
    const list = Array.isArray(data.series) ? data.series : [];
    state.items = list.filter((item) => item && typeof item.slug === "string" && item.slug);
  } catch (e) {
    showLoadError();
    return;
  }
  renderStats();
  renderFilters();
  renderCatalog();
  state.booted = true;
  renderRoute();
}

init();
