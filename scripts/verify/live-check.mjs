// 上線／本機預覽驗證（headless Chromium + playwright-core）。
// 準備：npm i --no-save playwright-core   （需要本機有 Chrome／Chromium，路徑用環境變數 CHROME_PATH，預設 /usr/bin/google-chrome）
// 用法：node scripts/verify/live-check.mjs <網址> [輸出資料夾] [--mp3 ja/w_room_parking.mp3,id/p_ladder_1.mp3]
//   本機：npx vite preview --port 4317 --strictPort  →  node scripts/verify/live-check.mjs http://localhost:4317/lang-scene-3d/ /tmp/shots
//   上線：node scripts/verify/live-check.mjs https://thwang40.github.io/lang-scene-3d/ /tmp/shots --mp3 <新增的 MP3 清單>
// 檢查：0 console error / 0 page error、桌面 1440x900 + 手機 375/390/428 寬（頂列不重疊、無橫向捲動）、停車場空間卡、🙈 收合、MP3 HTTP 200，並存截圖。
import { chromium } from "playwright-core";
import fs from "node:fs";
const [url, out = "/tmp/lang-shots"] = process.argv.slice(2).filter((a) => !a.startsWith("--mp3")); const mi = process.argv.indexOf("--mp3"); const mp3s = mi > 0 ? process.argv[mi + 1].split(",") : [];
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
let fail = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fail++; };
for (const [name, w, h] of [["desktop", 1440, 900], ["m375", 375, 667], ["m390", 390, 844], ["m428", 428, 926]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); const errs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(url, { waitUntil: "networkidle" }); await p.waitForFunction(() => window.__lang);
  await p.$eval('.floor-btn[data-floor="G"]', (e) => e.click()); await p.waitForTimeout(500); await p.$eval('.view-btn[data-room="parking"]', (e) => e.click()); await p.waitForTimeout(1000); // DOM click：手機版樓層導覽預設收合成小膠囊
  const first = await p.evaluate(() => document.querySelector(".obj-chip")?.dataset.obj); ok(first === "room_parking", name + ": 駐車場 space card is first in 停車場 (" + first + ")");
  await p.$eval('.obj-chip[data-obj="room_parking"]', (e) => e.click()); await p.waitForTimeout(1800); // DOM click：手機版面板的黏性分頁列會擋住 Playwright 的座標點擊
  ok(await p.evaluate(() => !!document.querySelector(".badge.space")), name + ": 空間 pill shown");
  await p.$eval("#ph-toggle", (e) => e.click()); await p.waitForTimeout(300);
  ok(await p.evaluate(() => /收合/.test(document.querySelector(".ph-eye")?.innerText || "")), name + ": revealed phrase has 🙈 收合");
  const geo = await p.evaluate(() => { const kids = [...document.querySelectorAll(".topbar > *")].filter((e) => e.offsetParent && e.getBoundingClientRect().width > 0).map((e) => e.getBoundingClientRect()); let ov = 0; for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i], c = kids[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) ov++; } return { ov, sw: document.documentElement.scrollWidth, iw: innerWidth }; });
  ok(geo.ov === 0, name + ": no overlapping topbar items"); ok(geo.sw <= geo.iw + 1, name + ": no horizontal overflow (" + geo.sw + "/" + geo.iw + ")");
  if (mp3s.length && name === "desktop") { const base = url.replace(/\/?$/, "/") + "audio/"; const res = await Promise.all(mp3s.map(async (f) => [f, (await fetch(base + f, { method: "HEAD" })).status])); const bad = res.filter(([, c]) => c !== 200); ok(!bad.length, "MP3 HTTP 200: " + (res.length - bad.length) + "/" + res.length + (bad.length ? " bad: " + bad.map((x) => x.join("=")).join(" ") : "")); }
  // v11：大分類切換 🏠 家裡 → 🍜 餐廳 → 🏠 家裡
  const visPins = () => p.evaluate(() => [...document.querySelectorAll("#labels .pin")].filter((e) => getComputedStyle(e).display !== "none").map((e) => e.dataset.id));
  await p.selectOption("#cat", "restaurant"); await p.waitForTimeout(2200);
  const rest = await p.evaluate(() => ({ cat: window.__lang.state.cat, learned: document.querySelector("#learned-count")?.textContent || "", floors: document.querySelector("#floors")?.innerText || "", rooms: document.querySelectorAll("#rooms .view-btn").length, roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])) }));
  const restPins = await visPins();
  ok(rest.cat === "restaurant" && rest.roots.restaurant === true && rest.roots.home === false, name + ": switch to 🍜 餐廳 swaps the 3D scene");
  ok(/\/ 34$/.test(rest.learned.trim()), name + ": 餐廳 learned counter is out of 34 (" + rest.learned + ")");
  ok(rest.rooms === 5 && !/B1|1F|2F|3F|只看單層/.test(rest.floors), name + ": 餐廳 nav shows 5 zones without floor buttons (" + rest.floors.replace(/\n/g, " ") + ")");
  ok(restPins.length > 0 && await p.evaluate((ids) => ids.every((id) => window.__lang.OBJECTS.find((o) => o.id === id)?.room.startsWith("rest_")), restPins), name + ": 餐廳 labels only (" + restPins.length + ")");
  await p.screenshot({ path: out + "/" + name + "-restaurant.png" });

  // v12：餐廳店型 🍜 拉麵食堂 → 🍣 藏壽司 → 🍛 すき家 → 🏠 家裡
  await p.selectOption("#cat", "restaurant"); await p.waitForTimeout(1800);
  const typeBtns = await p.evaluate(() => [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype));
  ok(typeBtns.join(",") === "restaurant,kurasushi,sukiya,ichiran,izakaya,yakiniku,famires,marugame,komeda", name + ": restaurant type switcher lists 拉麵食堂 / 藏壽司 / すき家 / 一蘭 / 居酒屋 / 燒肉店 / 家庭餐廳 / 丸龜製麵 / 客美多咖啡 (" + typeBtns.join(",") + ")");
  for (const [tid, prefix, total] of [["kurasushi", "kura_", 17], ["sukiya", "sukiya_", 17], ["ichiran", "ichiran_", 14], ["izakaya", "izakaya_", 13], ["yakiniku", "yakiniku_", 13], ["famires", "famires_", 14], ["marugame", "marugame_", 14], ["komeda", "komeda_", 13]]) {
    await p.$eval('[data-rtype="' + tid + '"]', (e) => e.click()); await p.waitForTimeout(2200);
    const st = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, learned: document.querySelector("#learned-count")?.textContent || "", roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])), pill: document.querySelector("#nav-toggle")?.innerText || "" }));
    const pins = await visPins();
    ok(st.cat === tid && st.sel === "restaurant" && st.roots[tid] === true && !st.roots.home && !st.roots.restaurant, name + ": switch to " + tid + " swaps scene and keeps 大分類 = 餐廳");
    ok(new RegExp("/ " + total + "$") .test(st.learned.trim()), name + ": " + tid + " learned counter is out of " + total + " (" + st.learned + ")");
    ok(pins.length > 0 && await p.evaluate(([ids, pre]) => ids.every((id) => (window.__lang.OBJECTS.find((o) => o.id === id)?.room || "").startsWith(pre)), [pins, prefix]), name + ": " + tid + " labels only (" + pins.length + ")");
    if (w <= 860) ok(/藏壽司|すき家|一蘭|居酒屋|燒肉店|家庭餐廳|丸龜製麵|客美多咖啡/.test(st.pill), name + ": mobile pill shows restaurant type (" + st.pill + ")");
  }
  // v16/v17：大分類 🏪 超商・超市 → 🏪 LAWSON（convenience）→ 🏪 7-Eleven（seven）→ 🏪 Indomaret（indomaret）
  const topOpts = await p.evaluate(() => [...document.querySelectorAll("#cat option")].map((o) => o.value + ":" + o.textContent.trim()));
  ok(topOpts.some((o) => o.startsWith("convenience:")) && topOpts.some((o) => o.includes("超商・超市")) && !topOpts.some((o) => o.includes("超市（即將推出）")), name + ": 大分類 lists 🏪 超商・超市 (" + topOpts.join(" | ") + ")");
  await p.selectOption("#cat", "convenience"); await p.waitForTimeout(2200);
  const convTypes = await p.evaluate(() => [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype));
  const convHidden = await p.evaluate(() => document.querySelector("#rtypes")?.hidden);
  ok(convTypes.join(",") === "convenience,seven,indomaret" && convHidden === false, name + ": 超商・超市 sub-type switcher lists convenience,seven,indomaret (" + convTypes.join(",") + ")");
  for (const [tid, prefixes, total] of [["convenience", ["lawson_"], 16], ["seven", ["seven_"], 15], ["indomaret", ["indo_"], 15]]) {
    if (tid !== "convenience") { await p.$eval('[data-rtype="' + tid + '"]', (e) => e.click()); await p.waitForTimeout(2200); }
    const st = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, learned: document.querySelector("#learned-count")?.textContent || "", roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])), pill: document.querySelector("#nav-toggle")?.innerText || "", rooms: document.querySelectorAll("#rooms .view-btn").length }));
    const pins = await visPins();
    ok(st.cat === tid && st.sel === "convenience" && st.roots[tid] === true && !st.roots.home && !st.roots.restaurant, name + ": switch to " + tid + " swaps scene and keeps 大分類 = 超商・超市");
    ok(new RegExp("/ " + total + "$").test(st.learned.trim()), name + ": " + tid + " learned counter is out of " + total + " (" + st.learned + ")");
    ok(st.rooms === 3, name + ": " + tid + " nav shows 3 zones (" + st.rooms + ")");
    ok(pins.length > 0 && await p.evaluate(([ids, pre]) => ids.every((id) => pre.some((x) => (window.__lang.OBJECTS.find((o) => o.id === id)?.room || "").startsWith(x))), [pins, prefixes]), name + ": " + tid + " labels only (" + pins.length + ")");
    if (w <= 860) ok(/LAWSON|7-Eleven|Indomaret|超商・超市/.test(st.pill), name + ": mobile pill shows convenience store type (" + st.pill + ")");
    await p.screenshot({ path: out + "/" + name + "-" + tid + ".png" });
  }
  // 再選一次 🏪 超商・超市 會留在目前店型；🏷️ 註記／⭐ 複習跳轉會自動切到正確的大分類與店型
  await p.selectOption("#cat", "convenience"); await p.waitForTimeout(800);
  ok(await p.evaluate(() => window.__lang.state.cat === "indomaret"), name + ": re-selecting 超商・超市 keeps the current store (indomaret)");
  await p.evaluate(() => window.__lang.setRoom("lawson_shelves")); await p.waitForTimeout(1500);
  const jump = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, room: window.__lang.state.room, types: [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype).join(",") }));
  ok(jump.cat === "convenience" && jump.sel === "convenience" && jump.room === "lawson_shelves" && jump.types === "convenience,seven,indomaret", name + ": jumping to a LAWSON zone from Indomaret switches store, 大分類 and switcher (" + JSON.stringify(jump) + ")");
  await p.evaluate(() => window.__lang.setRoom("kura_belt")); await p.waitForTimeout(1500);
  const jump2 = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, types: [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype).join(",") }));
  ok(jump2.cat === "kurasushi" && jump2.sel === "restaurant" && jump2.types.startsWith("restaurant,kurasushi"), name + ": jumping to a 藏壽司 zone switches to 餐廳 and its switcher (" + JSON.stringify(jump2) + ")");

  // v17：#learned-count 永遠在 .topbar 下緣之下（頂列換行時也不重疊）
  for (const ww of [1024, 1440]) {
    await p.setViewportSize({ width: ww, height: 800 }); await p.selectOption("#cat", "convenience"); await p.waitForTimeout(1500);
    const lc = await p.evaluate(() => { const tb = document.querySelector(".topbar").getBoundingClientRect(), c = document.querySelector("#learned-count").getBoundingClientRect(); return { tb: Math.round(tb.bottom), top: Math.round(c.top) }; });
    ok(lc.top >= lc.tb, name + ": #learned-count sits below .topbar at " + ww + "px (" + JSON.stringify(lc) + ")");
  }
  // v18：大分類 🛍️ 藥妝・購物 → 💊 松本清藥妝（shopping）→ 👕 UNIQLO 服飾（apparel）
  const topOpts2 = await p.evaluate(() => [...document.querySelectorAll("#cat option")].map((o) => o.value + ":" + o.textContent.trim()));
  ok(topOpts2.some((o) => o.startsWith("shopping:") && o.includes("藥妝・購物")), name + ": 大分類 lists 🛍️ 藥妝・購物 (" + topOpts2.join(" | ") + ")");
  await p.selectOption("#cat", "shopping"); await p.waitForTimeout(2200);
  const shopTypes = await p.evaluate(() => [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype));
  const shopHidden = await p.evaluate(() => document.querySelector("#rtypes")?.hidden);
  ok(shopTypes.join(",") === "shopping,apparel" && shopHidden === false, name + ": 藥妝・購物 sub-type switcher lists shopping,apparel (" + shopTypes.join(",") + ")");
  for (const [tid, prefixes, total] of [["shopping", ["mk_"], 15], ["apparel", ["ap_"], 15]]) {
    if (tid !== "shopping") { await p.$eval('[data-rtype="' + tid + '"]', (e) => e.click()); await p.waitForTimeout(2200); }
    const st = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, learned: document.querySelector("#learned-count")?.textContent || "", roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])), pill: document.querySelector("#nav-toggle")?.innerText || "", rooms: document.querySelectorAll("#rooms .view-btn").length }));
    const pins = await visPins();
    ok(st.cat === tid && st.sel === "shopping" && st.roots[tid] === true && !st.roots.home && !st.roots.restaurant && !st.roots.convenience && !st.roots[tid === "shopping" ? "apparel" : "shopping"], name + ": switch to " + tid + " swaps scene and keeps 大分類 = 藥妝・購物");
    ok(new RegExp("/ " + total + "$").test(st.learned.trim()), name + ": " + tid + " learned counter is out of " + total + " (" + st.learned + ")");
    ok(st.rooms === 3, name + ": " + tid + " nav shows 3 zones (" + st.rooms + ")");
    ok(pins.length > 0 && await p.evaluate(([ids, pre]) => ids.every((id) => pre.some((x) => (window.__lang.OBJECTS.find((o) => o.id === id)?.room || "").startsWith(x))), [pins, prefixes]), name + ": " + tid + " labels only (" + pins.length + ")");
    if (w <= 860) ok(/松本清|UNIQLO|藥妝・購物/.test(st.pill), name + ": mobile pill shows shopping store type (" + st.pill + ")");
    await p.screenshot({ path: out + "/" + name + "-" + tid + ".png" });
  }
  await p.selectOption("#cat", "shopping"); await p.waitForTimeout(800);
  ok(await p.evaluate(() => window.__lang.state.cat === "apparel"), name + ": re-selecting 藥妝・購物 keeps the current store (apparel)");
  await p.evaluate(() => window.__lang.setRoom("mk_taxfree")); await p.waitForTimeout(1500);
  const jump3 = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, room: window.__lang.state.room, types: [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype).join(",") }));
  ok(jump3.cat === "shopping" && jump3.sel === "shopping" && jump3.room === "mk_taxfree" && jump3.types === "shopping,apparel", name + ": jumping to a 松本清 zone from UNIQLO switches store, 大分類 and switcher (" + JSON.stringify(jump3) + ")");

  // v19/v20/v21：大分類 🚆 交通 → 🚆 JR／地鐵車站（transit）→ ✈️ 機場報到登機（airport）→ 🚕 計程車・叫車（taxi）→ 🚌 公車・巴士站（bus）→ 🚅 新幹線・車廂（shinkansen）→ 🚗 租車・加油站（carrental）
  const topOpts3 = await p.evaluate(() => [...document.querySelectorAll("#cat option")].map((o) => o.value + ":" + o.textContent.trim()));
  ok(topOpts3.some((o) => o.startsWith("transit:") && o.includes("交通")) && !topOpts3.some((o) => o.includes("車站（即將推出）")), name + ": 大分類 lists 🚆 交通 and no 車站（即將推出） (" + topOpts3.join(" | ") + ")");
  await p.selectOption("#cat", "transit"); await p.waitForTimeout(2200);
  const trTypes = await p.evaluate(() => [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype));
  const trHidden = await p.evaluate(() => document.querySelector("#rtypes")?.hidden);
  ok(trTypes.join(",") === "transit,airport,taxi,bus,shinkansen,carrental" && trHidden === false, name + ": 交通 sub-type switcher lists transit,airport,taxi,bus,shinkansen,carrental (" + trTypes.join(",") + ")");
  for (const [tid, prefixes, total] of [["transit", ["tr_"], 15], ["airport", ["ar_"], 15], ["taxi", ["tx_"], 15], ["bus", ["bs_"], 15], ["shinkansen", ["sk_"], 15], ["carrental", ["cr_"], 15]]) {
    if (tid !== "transit") { await p.$eval('[data-rtype="' + tid + '"]', (e) => e.click()); await p.waitForTimeout(2200); }
    const st = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, learned: document.querySelector("#learned-count")?.textContent || "", roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])), pill: document.querySelector("#nav-toggle")?.innerText || "", rooms: document.querySelectorAll("#rooms .view-btn").length }));
    const pins = await visPins();
    ok(st.cat === tid && st.sel === "transit" && st.roots[tid] === true && !st.roots.home && !st.roots.restaurant && !st.roots.convenience && !st.roots.shopping && !st.roots.apparel && ["transit", "airport", "taxi", "bus", "shinkansen", "carrental"].every((k) => k === tid || !st.roots[k]), name + ": switch to " + tid + " swaps scene and keeps 大分類 = 交通");
    ok(new RegExp("/ " + total + "$").test(st.learned.trim()), name + ": " + tid + " learned counter is out of " + total + " (" + st.learned + ")");
    ok(st.rooms === 3, name + ": " + tid + " nav shows 3 zones (" + st.rooms + ")");
    ok(pins.length > 0 && await p.evaluate(([ids, pre]) => ids.every((id) => pre.some((x) => (window.__lang.OBJECTS.find((o) => o.id === id)?.room || "").startsWith(x))), [pins, prefixes]), name + ": " + tid + " labels only (" + pins.length + ")");
    if (w <= 860) ok(/JR|地鐵車站|機場|計程車|公車|巴士|新幹線|租車|加油站|交通/.test(st.pill), name + ": mobile pill shows transit type (" + st.pill + ")");
    await p.screenshot({ path: out + "/" + name + "-" + tid + ".png" });
  }
  await p.selectOption("#cat", "transit"); await p.waitForTimeout(800);
  ok(await p.evaluate(() => window.__lang.state.cat === "carrental"), name + ": re-selecting 交通 keeps the current scene (carrental)");
  await p.evaluate(() => window.__lang.setRoom("tr_platform")); await p.waitForTimeout(1500);
  const jump4 = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, room: window.__lang.state.room, types: [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype).join(",") }));
  ok(jump4.cat === "transit" && jump4.sel === "transit" && jump4.room === "tr_platform" && jump4.types === "transit,airport,taxi,bus,shinkansen,carrental", name + ": jumping to a JR station zone from carrental switches scene, 大分類 and switcher (" + JSON.stringify(jump4) + ")");
  await p.evaluate(() => window.__lang.setRoom("mk_taxfree")); await p.waitForTimeout(1500);
  const jump5 = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, types: [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype).join(",") }));
  ok(jump5.cat === "shopping" && jump5.sel === "shopping" && jump5.types === "shopping,apparel", name + ": jumping to a 松本清 zone from 交通 switches to 藥妝・購物 (" + JSON.stringify(jump5) + ")");


  // v22：大分類 🏨 飯店・住宿 → 🏨 商務飯店（hotel）→ ♨️ 溫泉旅館（ryokan）
  const topOpts4 = await p.evaluate(() => [...document.querySelectorAll("#cat option")].map((o) => o.value + ":" + o.textContent.trim()));
  ok(topOpts4.some((o) => o.startsWith("hotel:") && o.includes("飯店・住宿")) && !topOpts4.some((o) => o.includes("飯店（即將推出）")), name + ": 大分類 lists 🏨 飯店・住宿 and no 飯店（即將推出） (" + topOpts4.join(" | ") + ")");
  await p.selectOption("#cat", "hotel"); await p.waitForTimeout(2200);
  const htTypes = await p.evaluate(() => [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype));
  const htHidden = await p.evaluate(() => document.querySelector("#rtypes")?.hidden);
  ok(htTypes.join(",") === "hotel,ryokan" && htHidden === false, name + ": 飯店・住宿 sub-type switcher lists hotel,ryokan (" + htTypes.join(",") + ")");
  for (const [tid, prefixes, total] of [["hotel", ["ht_"], 15], ["ryokan", ["rk_"], 15]]) {
    if (tid !== "hotel") { await p.$eval('[data-rtype="' + tid + '"]', (e) => e.click()); await p.waitForTimeout(2200); }
    const st = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, learned: document.querySelector("#learned-count")?.textContent || "", roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])), pill: document.querySelector("#nav-toggle")?.innerText || "", rooms: document.querySelectorAll("#rooms .view-btn").length }));
    const pins = await visPins();
    ok(st.cat === tid && st.sel === "hotel" && st.roots[tid] === true && !st.roots.home && !st.roots.restaurant && !st.roots.convenience && !st.roots.shopping && !st.roots.apparel && !st.roots.transit && ["hotel", "ryokan"].every((k) => k === tid || !st.roots[k]) && ["airport", "taxi", "bus", "shinkansen", "carrental"].every((k) => !st.roots[k]), name + ": switch to " + tid + " swaps scene and keeps 大分類 = 飯店・住宿");
    ok(new RegExp("/ " + total + "$") .test(st.learned.trim()), name + ": " + tid + " learned counter is out of " + total + " (" + st.learned + ")");
    ok(st.rooms === 3, name + ": " + tid + " nav shows 3 zones (" + st.rooms + ")");
    ok(pins.length > 0 && await p.evaluate(([ids, pre]) => ids.every((id) => pre.some((x) => (window.__lang.OBJECTS.find((o) => o.id === id)?.room || "").startsWith(x))), [pins, prefixes]), name + ": " + tid + " labels only (" + pins.length + ")");
    if (w <= 860) ok(/商務飯店|溫泉旅館|飯店|住宿/.test(st.pill), name + ": mobile pill shows hotel type (" + st.pill + ")");
    await p.screenshot({ path: out + "/" + name + "-" + tid + ".png" });
  }
  await p.selectOption("#cat", "hotel"); await p.waitForTimeout(800);
  ok(await p.evaluate(() => window.__lang.state.cat === "ryokan"), name + ": re-selecting 飯店・住宿 keeps the current scene (ryokan)");
  await p.evaluate(() => window.__lang.setRoom("ht_room")); await p.waitForTimeout(1500);
  const jump6 = await p.evaluate(() => ({ cat: window.__lang.state.cat, sel: document.querySelector("#cat")?.value, room: window.__lang.state.room, types: [...document.querySelectorAll("#rtypes [data-rtype]")].map((b) => b.dataset.rtype).join(",") }));
  ok(jump6.cat === "hotel" && jump6.sel === "hotel" && jump6.room === "ht_room" && jump6.types === "hotel,ryokan", name + ": jumping to a business hotel zone from ryokan switches scene, 大分類 and switcher (" + JSON.stringify(jump6) + ")");
  await p.$eval('[data-rtype="ryokan"]', (e) => e.click()); await p.waitForTimeout(1500);

  await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(500);
  await p.selectOption("#cat", "home"); await p.waitForTimeout(2000);
  const home = await p.evaluate(() => ({ rtypesHidden: document.querySelector("#rtypes")?.hidden, cat: window.__lang.state.cat, learned: document.querySelector("#learned-count")?.textContent || "", floors: document.querySelector("#floors")?.innerText || "", roots: Object.fromEntries(Object.entries(window.__lang.sc.roots).map(([k, v]) => [k, v.visible])) }));
  const homePins = await visPins();
  ok(home.cat === "home" && home.roots.home === true && home.roots.restaurant === false && !home.roots.convenience && !home.roots.seven && !home.roots.indomaret && !home.roots.shopping && !home.roots.apparel && !home.roots.transit && !home.roots.airport && !home.roots.taxi && !home.roots.bus && !home.roots.shinkansen && !home.roots.carrental && !home.roots.hotel && !home.roots.ryokan && home.rtypesHidden, name + ": switch back to 🏠 家裡 (no store switcher)");
  ok(/\/ 178$/.test(home.learned.trim()) && /B1/.test(home.floors) && /3F/.test(home.floors), name + ": 家裡 counter /178 and floor bar restored (" + home.learned + ")");
  ok(homePins.length > 0 && !homePins.some((id) => restPins.includes(id)), name + ": no leftover 餐廳 labels in 家裡 (" + homePins.length + ")");
  await p.screenshot({ path: out + "/" + name + ".png" }); ok(errs.length === 0, name + ": 0 console/page errors" + (errs.length ? " -> " + errs.slice(0, 3).join(" | ") : ""));
  await p.close();
}
await b.close(); console.log(fail ? "FAILED " + fail : "ALL PASS", "- screenshots in", out); process.exit(fail ? 1 : 0);
