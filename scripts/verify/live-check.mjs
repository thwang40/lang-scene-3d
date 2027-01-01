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
  // v23/v24：📅 學習紀錄頁籤（月曆＋每週學習清單）
  {
    const before = await p.evaluate(() => ({ cat: window.__lang.state.cat, obj: window.__lang.state.obj, room: window.__lang.state.room }));
    await p.$eval('[data-view="log"]', (e) => e.click()); await p.waitForTimeout(500);
    const v1 = await p.evaluate(() => ({ open: !document.querySelector("#studylog").hidden, cells: document.querySelectorAll(".sl-cells .sl-day:not(.blank)").length, wd: document.querySelector(".sl-wd")?.textContent, days: document.querySelectorAll("#sl-days .sl-daycard").length, tabOn: document.querySelector('[data-view="log"]').classList.contains("on"), lc: getComputedStyle(document.querySelector("#learned-count")).visibility, sw: document.documentElement.scrollWidth, iw: innerWidth }));
    ok(v1.open && v1.tabOn && v1.cells >= 28 && v1.cells <= 31 && v1.wd === "日一二三四五六" && v1.days === 7, name + ": 📅 學習紀錄 tab opens monthly calendar + 7 day sections (one week) (" + JSON.stringify(v1) + ")");
    ok(v1.lc === "hidden", name + ": #learned-count hidden behind 學習紀錄 view");
    ok(v1.sw <= v1.iw + 1, name + ": 學習紀錄 no horizontal overflow (" + v1.sw + "/" + v1.iw + ")");
    await p.$eval('[data-view="3d"]', (e) => e.click()); await p.waitForTimeout(400);
    const back = await p.evaluate(() => ({ open: !document.querySelector("#studylog").hidden, cat: window.__lang.state.cat, obj: window.__lang.state.obj, room: window.__lang.state.room, lc: getComputedStyle(document.querySelector("#learned-count")).visibility }));
    ok(!back.open && back.cat === before.cat && back.obj === before.obj && back.room === before.room && back.lc !== "hidden", name + ": 🗺️ 3D 學習 returns with 3D state preserved (" + JSON.stringify(back) + ")");
    // 加上 🏷 時間註記（單語）→ 立刻出現在月曆與每週清單
    await p.$eval(".obj-chip", (e) => e.click()); await p.waitForTimeout(1200);
    const bmKey = await p.evaluate(() => [...document.querySelectorAll("#tab-vocab .card [data-bm]")].map((b) => b.dataset.bm).find((k) => k.split(":")[1] === "obj"));
    await p.$eval('#tab-vocab .card [data-bm="' + bmKey + '"]', (e) => e.click()); await p.waitForTimeout(300);
    await p.$eval('[data-view="log"]', (e) => e.click()); await p.waitForTimeout(500);
    const tp = await p.evaluate(() => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()));
    const v2 = await p.evaluate(([k, d]) => ({ item: !!document.querySelector('#sl-days .sl-item[data-key="' + k + '"]'), inToday: !!document.querySelector('#sl-days .sl-daycard[data-day="' + d + '"] .sl-item[data-key="' + k + '"]'), badge: document.querySelector('.sl-cells .sl-day[data-d="' + d + '"] .sl-cnt')?.textContent.trim() || "", kind: document.querySelector('#sl-days .sl-item[data-key="' + k + '"] .sl-kind')?.textContent, time: document.querySelector('#sl-days .sl-item[data-key="' + k + '"] .sl-time')?.textContent }), [bmKey, tp]);
    ok(v2.item && v2.inToday && /\d/.test(v2.badge) && v2.kind === "單語" && /^\d\d:\d\d$/.test(v2.time || ""), name + ": new 🏷 note (" + bmKey + ") appears in calendar badge + today's list (" + JSON.stringify(v2) + ")");
    // 點月曆日期 → 顯示該日所在的整週（週日～週六）
    const other = await p.evaluate((d) => [...document.querySelectorAll(".sl-cells .sl-day:not(.blank)")].map((e) => e.dataset.d).filter((x) => x !== d)[0], tp);
    await p.$eval('.sl-cells .sl-day[data-d="' + other + '"]', (e) => e.click()); await p.waitForTimeout(300);
    const v3 = await p.evaluate(() => ({ days: [...document.querySelectorAll("#sl-days .sl-daycard")].map((d) => d.dataset.day), sel: document.querySelector(".sl-day.sel")?.dataset.d, win: document.querySelectorAll(".sl-cells .sl-day.win").length }));
    const wkOk = v3.days.length === 7 && v3.days.includes(other) && new Date(v3.days[0] + "T12:00:00Z").getUTCDay() === 0 && new Date(v3.days[6] + "T12:00:00Z").getUTCDay() === 6 && v3.days.every((d, i) => i === 0 || Date.parse(d) - Date.parse(v3.days[i - 1]) === 86400000);
    ok(v3.sel === other && wkOk && v3.win >= 1 && v3.win <= 7, name + ": clicking calendar date " + other + " shows the Sunday–Saturday week containing it (" + JSON.stringify(v3) + ")");
    await p.$eval('[data-sl="back-today"]', (e) => e.click()); await p.waitForTimeout(300);
    await p.$eval('[data-sl="type"][data-k="ph"]', (e) => e.click()); await p.waitForTimeout(200);
    const f1 = await p.evaluate((k) => !!document.querySelector('#sl-days .sl-item[data-key="' + k + '"]'), bmKey);
    await p.$eval('[data-sl="type"][data-k="all"]', (e) => e.click()); await p.waitForTimeout(200);
    ok(!f1, name + ": type filter 例句 hides 單語 note");
    const oid = bmKey.split(":")[2];
    await p.$eval('#sl-days .sl-item[data-key="' + bmKey + '"] [data-sl="go"]', (e) => e.click()); await p.waitForTimeout(1500);
    const v4 = await p.evaluate(() => ({ open: !document.querySelector("#studylog").hidden, obj: window.__lang.state.obj, tab3d: document.querySelector('[data-view="3d"]').classList.contains("on") }));
    ok(!v4.open && v4.tab3d && v4.obj === oid, name + ": 🎯 前往 3D returns to 3D and selects " + oid + " (" + JSON.stringify(v4) + ")");
    await p.$eval('[data-view="log"]', (e) => e.click()); await p.waitForTimeout(400);
    await p.$eval('#sl-days .sl-item[data-key="' + bmKey + '"] [data-sl="del"]', (e) => e.click()); await p.waitForTimeout(300);
    const v5 = await p.evaluate((k) => ({ gone: !document.querySelector('#sl-days .sl-item[data-key="' + k + '"]'), stored: !!JSON.parse(localStorage.getItem("langscene.marks") || "{}").items?.[k] }), bmKey);
    ok(v5.gone && !v5.stored, name + ": ✕ removes the time note from list and storage (" + JSON.stringify(v5) + ")");
    // v24：例句註記秀出所屬單語＋圖示、每筆語言切換、延伸練習、先聽後看、🔊 同時在本畫面預覽 3D 動畫
    {
      const at = (d, hm) => Date.parse(d + "T" + hm + ":00+08:00");
      const seed = { "ja:ph:fridge:0": { kind: "ph", lang: "ja", id: "fridge", i: 0, t: at(tp, "08:15"), u: at(tp, "08:15") }, "id:obj:umbrella": { kind: "obj", lang: "id", id: "umbrella", t: at(tp, "09:00"), u: at(tp, "09:00") } };
      await p.evaluate((m) => localStorage.setItem("langscene.marks", JSON.stringify({ items: m, tomb: {} })), seed);
      await p.reload({ waitUntil: "networkidle" }); await p.waitForFunction(() => window.__lang);
      await p.$eval('[data-view="log"]', (e) => e.click()); await p.waitForTimeout(500);
      const K = '#sl-days .sl-item[data-key="ja:ph:fridge:0"]';
      const w1 = await p.evaluate((K) => { const a = document.querySelector(K); const w = a?.querySelector(".sl-word"); return { word: !!w, icon: w?.querySelector(".sl-wicon")?.textContent.trim() || "", ja: w?.querySelector(".sl-wja b")?.textContent || "", reading: w?.querySelector(".sl-wja small")?.textContent || "", vl: a?.dataset.vl, sw: [...(a?.querySelectorAll(".sl-vl") || [])].map((b) => b.dataset.l).join(","), hid: a?.querySelector(".sl-saved")?.classList.contains("hid"), anim: document.querySelectorAll('[data-sl="anim"], .sl-btn.anim').length, play: !!a?.querySelector('.sl-saved [data-sl="pplay"]'), ext: a?.querySelector('[data-sl="ext"]')?.textContent || "", days: document.querySelectorAll("#sl-days .sl-daycard").length }; }, K);
      ok(w1.word && w1.icon.length > 0 && w1.ja === "冷蔵庫" && w1.reading.length > 0 && w1.vl === "ja" && w1.sw === "ja,id,en" && w1.anim === 0 && w1.play && /延伸練習/.test(w1.ext) && w1.days === 7, name + ": 例句 note shows its 單語 with icon + reading, language switch, no separate ▶ 動畫 button, 延伸練習 (" + JSON.stringify(w1) + ")");
      ok(w1.hid === true, name + ": saved 例句 text is blurred by default (listening first)");
      await p.$eval(K + ' .sl-saved [data-sl="eye"]', (e) => e.click()); await p.waitForTimeout(200);
      const w2 = await p.evaluate((K) => { const s = document.querySelector(K + " .sl-saved"); return { hid: s.classList.contains("hid"), eye: s.querySelector('[data-sl="eye"]').textContent, masu: /ます形/.test(s.textContent), dict: /辞書形/.test(s.textContent), txt: s.querySelector(".t1").textContent }; }, K);
      ok(!w2.hid && /收合/.test(w2.eye) && w2.masu && w2.dict, name + ": 👁 reveals Japanese 例句 with ます形 + 辞書形 and 🙈 收合 (" + JSON.stringify(w2) + ")");
      await p.$eval(K + ' .sl-saved [data-sl="eye"]', (e) => e.click()); await p.waitForTimeout(200);
      ok(await p.evaluate((K) => document.querySelector(K + " .sl-saved").classList.contains("hid"), K), name + ": 🙈 收合 blurs the 例句 again");
      await p.$eval(K + ' .sl-vl[data-l="id"]', (e) => e.click()); await p.waitForTimeout(200);
      await p.$eval(K + ' [data-sl="ext"]', (e) => e.click()); await p.waitForTimeout(200);
      const w3 = await p.evaluate((K) => { const a = document.querySelector(K); return { vl: a.dataset.vl, word: a.querySelector(".sl-wvl")?.textContent.trim() || "", saved: a.querySelector(".sl-saved .t1")?.textContent || "", prac: [...a.querySelectorAll(".sl-prac")].map((x) => x.querySelector(".t1").textContent), pracAnim: a.querySelectorAll('[data-sl="anim"], .sl-btn.anim').length, pracPlay: a.querySelectorAll('.sl-prac [data-sl="pplay"]').length, pracHid: [...a.querySelectorAll(".sl-prac")].every((x) => x.classList.contains("hid")), filterAll: document.querySelector('[data-sl="lang"][data-k="all"]')?.classList.contains("on"), umb: !!document.querySelector('#sl-days .sl-item[data-key="id:obj:umbrella"]') }; }, K);
      ok(w3.vl === "id" && /kulkas/.test(w3.word) && /kulkas/i.test(w3.saved) && w3.prac.length === 3 && w3.prac.every((t) => !/[\u4e00-\u9fff]/.test(t)) && w3.pracAnim === 0 && w3.pracPlay === 3 && w3.pracHid, name + ": switching entry to 🇮🇩 shows Indonesian word + sentence, 延伸練習 lists the other 3 sentences (blurred, each with 🔊, no ▶ 動畫 button) (" + JSON.stringify(w3) + ")");
      ok(w3.filterAll && w3.umb, name + ": entry language switch does not change the language filter chips");
      const before3d = await p.evaluate(() => ({ cat: window.__lang.state.cat, obj: window.__lang.state.obj, cam: window.__lang.sc.camera.position.toArray().map((x) => +x.toFixed(2)) }));
      await p.$eval(K + ' .sl-prac [data-sl="pplay"]', (e) => e.click()); await p.waitForTimeout(2400);
      const pvState = () => p.evaluate(() => { const pv = document.querySelector("#sl-preview"), c = document.querySelector("#scene"), pr = pv.getBoundingClientRect(), cr = c.getBoundingClientRect(); return { logOpen: !document.querySelector("#studylog").hidden, pvOpen: !pv.hidden, title: document.querySelector("#sl-pv-title")?.textContent || "", inside: cr.left >= pr.left - 1 && cr.top >= pr.top - 1 && cr.right <= pr.right + 1 && cr.bottom <= pr.bottom + 2 && cr.width > 200 && cr.height > 150, obj: window.__lang.state.obj, canvas: [cr.left, cr.top, cr.width, cr.height].map(Math.round), vw: [innerWidth, innerHeight] }; });
      const w4 = await pvState();
      ok(w4.logOpen && w4.pvOpen && w4.inside && w4.obj === "fridge" && /冷蔵庫|kulkas/.test(w4.title), name + ": 延伸練習 🔊 plays and opens the in-log 3D preview on the 學習紀錄 screen (" + JSON.stringify(w4) + ")");
      await p.$eval(K + ' .sl-saved [data-sl="pdict"]', (e) => e.click()).catch(() => {});
      await p.$eval("#sl-pv-close", (e) => e.click()); await p.waitForTimeout(500);
      const w5 = await p.evaluate(() => { const c = document.querySelector("#scene"), cr = c.getBoundingClientRect(); return { logOpen: !document.querySelector("#studylog").hidden, pvOpen: !document.querySelector("#sl-preview").hidden, full: cr.left === 0 && cr.top === 0 && Math.round(cr.width) === innerWidth && Math.round(cr.height) === innerHeight, cls: document.body.classList.contains("sl-preview-open") }; });
      ok(w5.logOpen && !w5.pvOpen && w5.full && !w5.cls, name + ": ✕ closes the preview, canvas restored, still on 學習紀錄 (" + JSON.stringify(w5) + ")");
      await p.$eval(K + ' .sl-saved [data-sl="pplay"]', (e) => e.click()); await p.waitForTimeout(1800);
      const w6 = await pvState();
      await p.$eval('[data-view="3d"]', (e) => e.click()); await p.waitForTimeout(900);
      const w7 = await p.evaluate(() => { const c = document.querySelector("#scene"), cr = c.getBoundingClientRect(); return { logOpen: !document.querySelector("#studylog").hidden, pvOpen: !document.querySelector("#sl-preview").hidden, cat: window.__lang.state.cat, obj: window.__lang.state.obj, cam: window.__lang.sc.camera.position.toArray().map((x) => +x.toFixed(2)), full: Math.round(cr.width) === innerWidth && Math.round(cr.height) === innerHeight }; });
      ok(w6.pvOpen && w6.logOpen && !w7.logOpen && !w7.pvOpen && w7.full && w7.cat === before3d.cat && w7.obj === before3d.obj && w7.cam.join() === before3d.cam.join(), name + ": leaving 學習紀錄 closes the preview and restores the previous 3D view (" + JSON.stringify({ w6, w7, before3d }) + ")");
      await p.$eval('[data-view="log"]', (e) => e.click()); await p.waitForTimeout(400);
      await p.evaluate(() => localStorage.setItem("langscene.marks", JSON.stringify({ items: {}, tomb: {} })));
    }
    await p.$eval('[data-view="3d"]', (e) => e.click()); await p.waitForTimeout(400);
    const geo2 = await p.evaluate(() => { const kids = [...document.querySelectorAll(".topbar > *")].filter((e) => e.offsetParent && e.getBoundingClientRect().width > 0).map((e) => e.getBoundingClientRect()); let ov = 0; for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i], c = kids[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) ov++; } const tb = document.querySelector(".topbar").getBoundingClientRect(), lc = document.querySelector("#learned-count").getBoundingClientRect(); return { ov, sw: document.documentElement.scrollWidth, iw: innerWidth, lcBelow: lc.top >= tb.bottom - 1, tabs: !!document.querySelector("#view-tabs") }; });
    ok(geo2.tabs && geo2.ov === 0 && geo2.lcBelow && geo2.sw <= geo2.iw + 1, name + ": topbar with view tabs no overlap, #learned-count below topbar (" + JSON.stringify(geo2) + ")");
  }
  // v26：🧩 三字一組
  {
    await p.evaluate(() => { localStorage.removeItem("langscene.study"); });
    await p.reload({ waitUntil: "load" }); await p.waitForFunction(() => window.__lang); await p.waitForTimeout(800);
    await p.$eval('[data-view="trio"]', (e) => e.click()); await p.waitForTimeout(500);
    const t1 = await p.evaluate(() => ({ open: !document.querySelector("#trios").hidden, cards: document.querySelectorAll("#trios .tr-card").length, tabOn: document.querySelector('[data-view="trio"]').classList.contains("on"), chains: [...document.querySelectorAll("#trios .tr-card .tr-chain")].every((c) => c.querySelectorAll(".tr-node").length === 3 && c.querySelectorAll(".tr-arrow").length === 2), sw: document.documentElement.scrollWidth, iw: innerWidth }));
    ok(t1.open && t1.tabOn && t1.cards >= 190 && t1.chains && t1.sw <= t1.iw + 1, name + ": 🧩 三字一組 tab opens group list, every card shows 3 words with arrows (" + JSON.stringify(t1) + ")");
    await p.$eval('.tr-card[data-g="transit_tr_ticket_1"]', (e) => e.click()); await p.waitForTimeout(1500);
    const t2 = await p.evaluate(() => ({ list: !document.querySelector("#trios").hidden, panel: !document.querySelector("#trio-panel").hidden, phase: window.__lang.trios.state.phase, cat: window.__lang.state.cat, chain: document.querySelector("#trio-panel .tp-chain")?.innerText.replace(/s+/g, " ") || "" }));
    ok(!t2.list && t2.panel && t2.phase === "intro" && t2.cat === "transit" && /券売機/.test(t2.chain) && /ICカード/.test(t2.chain) && /改札機/.test(t2.chain), name + ": picking a group switches to its scene and shows 1 → 2 → 3 (" + JSON.stringify(t2) + ")");
    await p.$eval('#trio-panel [data-tr="begin"]', (e) => e.click()); await p.waitForTimeout(1500);
    const t3 = await p.evaluate(() => { const s = document.querySelector("#trio-panel .tp-sent"); return { step: window.__lang.trios.state.step, obj: window.__lang.state.obj, hid: s?.classList.contains("hid"), bm: !!document.querySelector('#trio-panel .tp-sent [data-bm]'), copy: !!document.querySelector('#trio-panel .tp-sent [data-tr="copy"]'), eye: s?.querySelector('[data-tr="eye"]')?.textContent }; });
    ok(t3.step === 0 && t3.obj === "tr_ticket_machine" && t3.hid === true && t3.bm && t3.copy, name + ": step 1 focuses the first object, linked sentence blurred (listening first), with 📋 and 🏷 (" + JSON.stringify(t3) + ")");
    await p.$eval('#trio-panel .tp-sent [data-tr="eye"]', (e) => e.click()); await p.waitForTimeout(200);
    const t4 = await p.evaluate(() => { const s = document.querySelector("#trio-panel .tp-sent"); return { hid: s.classList.contains("hid"), eye: s.querySelector('[data-tr="eye"]').textContent, dict: /辞書形/.test(s.textContent) }; });
    ok(!t4.hid && /收合/.test(t4.eye) && t4.dict, name + ": 👁 reveals the linked sentence (JA with 辞書形) and shows 🙈 收合 (" + JSON.stringify(t4) + ")");
    await p.$eval('#trio-panel [data-tr="next"]', (e) => e.click()); await p.waitForTimeout(1500);
    await p.$eval('#trio-panel [data-tr="next"]', (e) => e.click()); await p.waitForTimeout(1500);
    await p.$eval('#trio-panel [data-tr="to-quiz"]', (e) => e.click()); await p.waitForTimeout(600);
    const ids = ["tr_ticket_machine", "tr_ic_card", "tr_gate"];
    const t5 = await p.evaluate(() => ({ phase: window.__lang.trios.state.phase, kind: window.__lang.trios.state.quiz?.kind, opts: document.querySelectorAll("#trio-panel .tp-opt").length }));
    ok(t5.phase === "quiz" && t5.kind === "listen" && t5.opts === 3, name + ": after 3 steps the listen-and-pick check starts (" + JSON.stringify(t5) + ")");
    for (let k = 0; k < 3; k++) { const tg = await p.evaluate(() => window.__lang.trios.state.quiz.target); await p.$eval('#trio-panel .tp-opt[data-id="' + ids[tg] + '"]', (e) => e.click()); await p.waitForTimeout(900); }
    await p.waitForTimeout(400);
    const t6 = await p.evaluate(() => ({ kind: window.__lang.trios.state.quiz?.kind, slots: document.querySelectorAll("#trio-panel .tp-slot").length }));
    ok(t6.kind === "order" && t6.slots === 3, name + ": listen check leads to the put-in-order check (" + JSON.stringify(t6) + ")");
    await p.$eval('#trio-panel .tp-opt[data-id="tr_gate"]', (e) => e.click()); await p.waitForTimeout(200);
    const t7 = await p.evaluate(() => ({ picked: window.__lang.trios.state.order.picked.length, msg: window.__lang.trios.state.order.msg }));
    ok(t7.picked === 0 && !!t7.msg, name + ": wrong order is rejected (" + JSON.stringify(t7) + ")");
    for (const id of ids) { await p.$eval('#trio-panel .tp-opt[data-id="' + id + '"]', (e) => e.click()); await p.waitForTimeout(250); }
    await p.waitForTimeout(800);
    const t8 = await p.evaluate(() => { const st = JSON.parse(localStorage.getItem("langscene.study") || "{}"); return { phase: window.__lang.trios.state.phase, trio: !!st.trios?.items?.["ja:transit_tr_ticket_1"], learned: ["tr_ticket_machine", "tr_ic_card", "tr_gate"].every((id) => !!st.learned?.items?.["ja:" + id]), doneBadge: !!document.querySelector("#trio-panel .tr-done"), next: document.querySelector('#trio-panel [data-tr="next-group"]')?.dataset.g || "" }; });
    ok(t8.phase === "done" && t8.trio && t8.learned && t8.doneBadge && !!t8.next, name + ": finishing marks the group done, marks its 3 words ✅ 已學習, suggests 下一組 (" + JSON.stringify({ ...t8, learned: t8.learned }) + ")");
    await p.$eval('#trio-panel [data-tr="back-list"]', (e) => e.click()); await p.waitForTimeout(500);
    const t9 = await p.evaluate(() => ({ done: document.querySelector('#trios .tr-card[data-g="transit_tr_ticket_1"]')?.classList.contains("done"), panel: !document.querySelector("#trio-panel").hidden }));
    ok(t9.done && !t9.panel, name + ": group list shows ✅ 已完成 on the finished group (" + JSON.stringify(t9) + ")");
    await p.$eval('[data-view="log"]', (e) => e.click()); await p.waitForTimeout(500);
    await p.$eval('#sl-learned', (e) => { if (!e.checked) e.click(); }); await p.waitForTimeout(400);
    const t10 = await p.evaluate((ids) => ids.filter((id) => document.querySelector('#sl-days .sl-item[data-src="ln"][data-key="ja:' + id + '"]')).length, ids);
    ok(t10 === 3, name + ": the 3 ✅ 已學習 words appear in 📅 學習紀錄 (" + t10 + "/3)");
    await p.evaluate(() => { localStorage.removeItem("langscene.study"); localStorage.removeItem("langscene.marks"); });
    await p.$eval('[data-view="3d"]', (e) => e.click()); await p.waitForTimeout(400);
  }
  await p.screenshot({ path: out + "/" + name + ".png" }); ok(errs.length === 0, name + ": 0 console/page errors" + (errs.length ? " -> " + errs.slice(0, 3).join(" | ") : ""));
  await p.close();
}
await b.close(); console.log(fail ? "FAILED " + fail : "ALL PASS", "- screenshots in", out); process.exit(fail ? 1 : 0);
