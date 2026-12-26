const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const C = window.NahaCatalog,
  items = C.collection,
  cart = window.NahaCart,
  store = window.NahaStore;
const byId = (id) => items.find((p) => p.id === id),
  link = (p) => `chapter_${p.chapter}.html#${p.id}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const price = (n) => "NT$ " + n.toLocaleString("en-US");
const storeList = (key) => {
  try {
    return [...new Set(JSON.parse(store.getItem(key)).filter(byId))];
  } catch {
    return [];
  }
};
let saved = storeList("naha-fav"),
  compare = storeList("naha-compare").slice(0, 3),
  timer;
const mode = $("#modeToggle");
function theme() {
  const dark = document.body.classList.contains("dark");
  mode.textContent = dark ? "☼" : "☾";
  mode.setAttribute("aria-label", dark ? "切換至日間模式" : "切換至夜間模式");
}
theme();
mode.onclick = () => {
  const dark = document.body.classList.toggle("dark");
  store.setItem("naha-mode", dark ? "dark" : "light");
  theme();
};
function notify(msg) {
  $("#toast").textContent = msg + (store.temporary ? " · 僅本頁有效" : "");
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").textContent = ""), 3000);
}
function actions(p) {
  return `<div class="tools"><button data-fav="${p.id}">♡ 收藏</button><button data-compare="${p.id}">＋ 比較</button></div>`;
}
function sync() {
  for (const [k, list] of [
    ["fav", saved],
    ["compare", compare],
  ])
    for (const btn of $$("[data-" + k + "]")) {
      const on = list.includes(btn.dataset[k]);
      btn.setAttribute("aria-pressed", on);
      btn.textContent = k === "fav" ? (on ? "♥ 已收藏" : "♡ 收藏") : on ? "✓ 已比較" : "＋ 比較";
    }
  $("#cartBadge").textContent = cart.getTotalCount();
  $("#favCount").textContent = saved.length;
  $("#compCount").textContent = compare.length;
}
function profile(p) {
  return `<div class="profile">${["清新", "花香", "果甜", "木質", "辛香"].map((t, i) => `<div>${t}<span role="img" aria-label="${p.profile[i]} / 3">${[1, 2, 3].map((n) => `<i class="${n <= p.profile[i] ? "ink" : ""}"></i>`).join("")}</span></div>`).join("")}</div><small>依香調描述繪製，僅供風格參考。</small>`;
}
function sizes(p) {
  return `<div class="buy" data-id="${p.id}"><div class="sizes" role="group" aria-label="容量">${p.variants.map((v) => `<button data-ml="${v.volumeMl}" aria-pressed="${v.volumeMl === 30}">${v.volumeMl} ml</button>`).join("")}</div><div class="line"><strong class="amount" aria-live="polite">${price(p.variants[1].price)}</strong><button class="solid" data-add="${p.id}">加入購物車</button></div></div>`;
}
function product(p) {
  return `<article class="fragrance" id="${p.id}">
 <div class="frame"><video muted playsinline loop preload="none" poster="assets/media/images/${p.video}.jpg" data-src="assets/media/videos/${p.video}.mp4" aria-label="${p.title} 香水影片"></video></div>
 <div class="copy"><span class="eyebrow">${p.chapter}　/　${p.zh}</span><h2>${p.title}</h2>
 <p>${p.desc}</p><div class="notes">${p.notes.map(([name, body], i) => `<details><summary><small>${["TOP 前調", "HEART 中調", "BASE 後調"][i]}</small>${name} ＋</summary><p>${body}</p></details>`).join("")}</div>
 ${sizes(p)}${actions(p)}
 <details class="style"><summary>香氣輪廓　＋</summary>${profile(p)}</details>
 </div></article>`;
}
const chapter = $("[data-chapter]");
if (chapter) {
  const group = items.filter((p) => p.chapter === chapter.dataset.chapter);
  chapter.innerHTML = group.map(product).join("");
  if (location.hash)
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
function tile(p, buy = false) {
  return `<article class="tile"><a href="${link(p)}"><img src="assets/media/images/${p.video}.jpg" alt="${p.title}" loading="lazy"><h3>${p.title}</h3><p>${p.zh} · ${p.notes.map((n) => n[0]).join(" / ")}</p></a>${buy ? sizes(p) : ""}${actions(p)}</article>`;
}
function drawLists() {
  const list = $("#collection");
  if (!list) return;
  list.innerHTML = items.map((p) => tile(p)).join("");
  $("#favorites").innerHTML = saved.length
    ? saved.map((id) => tile(byId(id), true)).join("")
    : "點選「♡ 收藏」，把喜歡的香氣放在這裡。";
  const box = $("#comparison");
  box.innerHTML = compare.length
    ? `<div class="matrix" tabindex="0" aria-label="香水比較，可左右捲動" style="--cols:${compare.length}">${compare
        .map((id) => {
          const p = byId(id);
          return `<article><a href="${link(p)}"><h3>${p.title}</h3></a><p>${p.chapter}</p>${p.notes.map(([n], i) => `<div><small>${["前調", "中調", "後調"][i]}</small> ${n}</div>`).join("")}${profile(p)}${p.variants.map((v) => `<p>${v.volumeMl} ml　${price(v.price)}</p>`).join("")}<button data-compare="${id}">移除</button></article>`;
        })
        .join("")}</div>`
    : "在上方選擇 2 至 3 款香水，並排查看香調與價格。";
  sync();
}
function drawCart() {
  const box = $("#bag");
  if (!box) return;
  const entries = Object.entries(cart.getCart().items);
  let total = 0;
  box.innerHTML =
    entries
      .map(([key, r]) => {
        const p = byId(r.productId),
          v = p?.variants.find((x) => x.volumeMl === r.volumeMl);
        const cost = r.quantity * (v?.price ?? r.unitPriceSnapshot);
        total += cost;
        return `<article class="cartrow" data-key="${esc(key)}">${p ? `<a href="${link(p)}"><img src="assets/media/images/${p.video}.jpg" alt="${p.title}"></a>` : ""}<div><h3>${esc(p?.title || r.titleSnapshot)}</h3><p>${r.volumeMl} ml　${price(v?.price ?? r.unitPriceSnapshot)} ${v ? "" : " · 舊版商品"}</p>
 <div class="tools"><button data-adjust="-1" aria-label="減少一件">−</button>${r.quantity}<button data-adjust="1" aria-label="增加一件">＋</button><button data-remove>移除</button></div></div><strong>${price(cost)}</strong></article>`;
      })
      .join("") +
    (entries.length
      ? `<div class="line total"><span>商品小計</span><strong>${price(total)}</strong></div>`
      : "<p>購物車裡還沒有香水。</p>") +
    `<p>品牌籌備中，僅供試選，尚未開放下單及付款。</p><a class="solid" href="explore.html#collection">繼續探索</a>`;
}
const quiz = $("#quiz");
const steps = [
  ["哪一幅風景讓你想停留？", ["清晨的果園", "微暗的玫瑰園", "風中的海岸", "灑滿陽光的午後"]],
  ["想讓哪種氣味最先靠近？", ["清脆果香", "帶刺的辛香", "柔和麝香", "濃郁果甜"]],
  ["希望留下怎樣的餘韻？", ["乾淨的廣藿香", "深色木質", "草本與海風", "溫暖的蜜桃"]],
];
let answers = [];
function question() {
  if (!quiz) return;
  const k = answers.length;
  if (k < steps.length) {
    quiz.innerHTML = `<small>0${k + 1}　/　03</small><h3>${steps[k][0]}</h3><div class="choices">${steps[k][1].map((s, i) => `<button data-choice="${i}">${s}</button>`).join("")}</div>${k ? "<button data-back>← 上一題</button>" : ""}`;
  } else {
    const winner = answers.find((a) => answers.filter((x) => a === x).length > 1) ?? answers[2],
      p = items[winner];
    quiz.innerHTML = `<small>YOUR SCENT　／　${p.scene}</small><h3>${p.title}</h3><p>你選了${answers.map((a, i) => steps[i][1][a]).join("、")}。推薦從${p.notes[0][0]}、${p.notes[1][0]}與${p.notes[2][0]}的組合開始試香。</p><a class="solid" href="${link(p)}">探索這款香水 →</a> <button data-reset>重新測驗</button>`;
  }
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button"),
    menu = $("#menu");
  if (!menu.contains(e.target) || e.target.closest("a")) menu.open = false;
  if (!btn) return;
  const d = btn.dataset;
  if (d.ml) {
    const box = btn.closest(".buy"),
      p = byId(box.dataset.id);
    box.querySelectorAll("[data-ml]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    box.querySelector(".amount").textContent = price(C.getVariant(p.id, +d.ml).price);
  }
  if (d.add) {
    const ml = +btn.closest(".buy").querySelector("[data-ml][aria-pressed=true]").dataset.ml;
    cart.addItem(d.add, ml);
    notify("已加入購物車 · " + ml + " ml");
    sync();
  }
  if (d.fav || d.compare) {
    const id = d.fav || d.compare,
      list = d.fav ? saved : compare;
    if (list.includes(id)) list.splice(list.indexOf(id), 1);
    else if (!d.fav && list.length >= 3) return notify("最多比較三款，請先移除一款");
    else list.push(id);
    store.setItem(d.fav ? "naha-fav" : "naha-compare", JSON.stringify(list));
    notify(list.includes(id) ? (d.fav ? "已收藏" : "已加入比較，從選單查看") : "已移除");
    drawLists();
    sync();
  }
  if (d.adjust || "remove" in d) {
    const key = btn.closest("[data-key]").dataset.key;
    if (d.adjust) cart.updateItemQty(key, (cart.getCart().items[key]?.quantity || 0) + Number(d.adjust));
    else cart.removeItem(key);
    drawCart();
    sync();
  }
  if ("choice" in d) answers.push(+d.choice);
  else if ("back" in d) answers.pop();
  else if ("reset" in d) answers = [];
  else return;
  question();
  quiz.querySelector("button,a")?.focus({ preventScroll: true });
});
function refresh() {
  saved = storeList("naha-fav");
  compare = storeList("naha-compare").slice(0, 3);
  drawLists();
  drawCart();
  sync();
}
question();
refresh();
window.addEventListener("storage", refresh);
window.addEventListener("pageshow", (e) => {
  if (e.persisted) refresh();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("#menu").open = false;
});
if (store.temporary) {
  const dialog = document.createElement("dialog");
  if (!$("#bag")) {
    dialog.innerHTML = '<form method="dialog"><button>關閉</button></form><div id="bag"></div>';
    document.body.append(dialog);
    $("#cartLink").onclick = (e) => {
      e.preventDefault();
      drawCart();
      dialog.showModal();
    };
  }
  notify("瀏覽器已限制儲存");
}
const motion = matchMedia("(prefers-reduced-motion: reduce)"),
  videos = $$("video[data-src]"),
  visible = new Set();
function play() {
  for (const v of videos) {
    if (!visible.has(v) || document.hidden || motion.matches || navigator.connection?.saveData) {
      v.pause();
      continue;
    }
    if (!v.hasAttribute("src")) v.src = v.dataset.src;
    v.playbackRate = Number(v.dataset.speed || 1);
    v.play().catch(() => {});
  }
}
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      play();
    },
    { threshold: 0 },
  );
  videos.forEach((v) => io.observe(v));
  document.addEventListener("visibilitychange", play);
  motion.addEventListener?.("change", play);
}
