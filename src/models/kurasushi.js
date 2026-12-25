// 「餐廳 › 🍣 藏壽司」場景 v12.1：真實藏壽司格局。長條雙層迴轉軌道（下層回転レーン＋上層高速レーン，後端 U 型迴轉沒入廚房出餐口）、
// 右側整排木格柵高背卡座（每桌上方ビッくらポン＋タッチパネル、桌邊皿投入口、熱水龍頭、調味料）、左側カウンター席、
// 後方不鏽鋼廚房、前方入口報到機／自助結帳／外帶冷藏櫃、木格柵牆裙與燈箱菜單。
// 3 個分區：kura_belt 迴轉軌道・座位區、kura_table 桌邊自助・調味料區、kura_checkout 入口・自助結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, NAVY = "#1f2f55";
const CER = (c = "#f7f4ee") => mat(c, { r: 0.25 });

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
// 木格柵（木格子）牆裙貼圖
function slatTex(base = "#d8b27f", rep = [4, 1]) {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#8a6238"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { c.fillStyle = base; c.fillRect(x + 3, 0, 11, h); c.fillStyle = "rgba(255,240,210,.25)"; c.fillRect(x + 4, 0, 2, h); }
  }, rep);
}
function norenTex(text) {
  return canvasTex(512, 160, (c, w, h) => {
    c.fillStyle = "#1f2f55"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f7f1e3"; c.font = "bold 78px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, w / 2, h / 2 + 6);
    c.fillStyle = "#1f2f55"; for (let i = 1; i < 4; i++) c.fillRect(i * w / 4 - 3, h * 0.55, 6, h);
  });
}
// 燈箱菜單：壽司插圖＋品名＋價格
function menuTex(name, price, topping, kind = "nigiri") {
  return canvasTex(256, 320, (c, w, h) => {
    c.fillStyle = "#fffaf0"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#1f2f55"; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
    // 盤
    c.fillStyle = "#f1ece2"; c.beginPath(); c.ellipse(w / 2, 150, 92, 50, 0, 0, PI * 2); c.fill();
    c.strokeStyle = "#c8a24a"; c.lineWidth = 4; c.stroke();
    if (kind === "bowl") {
      c.fillStyle = "#b3261e"; c.beginPath(); c.ellipse(w / 2, 140, 62, 34, 0, 0, PI); c.fill();
      c.fillStyle = "#fbf7ee"; c.beginPath(); c.ellipse(w / 2, 136, 58, 22, 0, PI, PI * 2); c.fill();
      c.fillStyle = topping; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(w / 2 - 40 + i * 10, 130 - (i % 2) * 6, 6, 0, PI * 2); c.fill(); }
    } else if (kind === "udon") {
      c.fillStyle = "#2b3f6e"; c.beginPath(); c.ellipse(w / 2, 140, 70, 40, 0, 0, PI); c.fill();
      c.strokeStyle = "#f6ecd0"; c.lineWidth = 5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(w / 2 - 50 + i * 6, 140); c.quadraticCurveTo(w / 2, 100 + i * 5, w / 2 + 50 - i * 6, 138); c.stroke(); }
    } else {
      for (let k = 0; k < 2; k++) {
        const x = w / 2 - 36 + k * 72, y = 146;
        c.fillStyle = "#fbf7ec"; c.beginPath(); c.ellipse(x, y + 8, 32, 16, 0, 0, PI * 2); c.fill();
        c.fillStyle = topping; c.beginPath(); c.ellipse(x, y - 4, 36, 15, -0.1, 0, PI * 2); c.fill();
        if (kind === "shrimp") { c.strokeStyle = "#e8744f"; c.lineWidth = 3; for (let s = -2; s <= 2; s++) { c.beginPath(); c.moveTo(x + s * 10, y - 14); c.lineTo(x + s * 10, y + 4); c.stroke(); } }
      }
    }
    c.fillStyle = "#1d1d1d"; c.font = "bold 44px sans-serif"; c.textAlign = "center"; c.fillText(name, w / 2, 240);
    c.fillStyle = "#c8281e"; c.font = "bold 40px sans-serif"; c.fillText(price, w / 2, 290);
  });
}
const TOPPINGS = ["#f28c6a", "#c8323a", "#f2d36b", "#f4a07a", "#e8742f", "#f6efe0"];
// 壽司盤＋壽司＋透明蓋。kind: nigiri / gunkan / shrimp
function sushiSet(g, x, y, z, topping = "#f28c6a", scale = 1, kind = "nigiri", plateColor = "#f4efe4") {
  const s = new THREE.Group(); s.position.set(x, y, z); s.scale.setScalar(scale); g.add(s);
  cyl(s, 0.11, 0.1, 0.018, CER(plateColor), 0, 0.009, 0, 24);
  tor(s, 0.1, 0.006, mat("#c8a24a", { m: 0.4 }), 0, 0.018, 0).rotation.x = PI / 2;
  if (kind === "gunkan") {
    rbox(s, 0.1, 0.03, 0.055, 0.012, mat("#fbf7ec", { r: 0.8 }), 0, 0.034, 0);
    box(s, 0.105, 0.035, 0.06, mat("#1f2a22", { r: 0.6 }), 0, 0.05, 0);
    for (let i = 0; i < 6; i++) sph(s, 0.011, mat(topping, { r: 0.25 }), -0.035 + (i % 3) * 0.035, 0.07, -0.014 + Math.floor(i / 3) * 0.028);
  } else {
    rbox(s, 0.11, 0.035, 0.055, 0.015, mat("#fbf7ec", { r: 0.8 }), 0, 0.036, 0);
    rbox(s, 0.12, 0.018, 0.062, 0.008, mat(topping, { r: 0.45 }), 0, 0.06, 0);
    if (kind === "shrimp") for (let i = -1; i <= 1; i++) box(s, 0.006, 0.004, 0.064, mat("#e0603f"), i * 0.03, 0.07, 0);
    if (kind === "tamago") box(s, 0.02, 0.03, 0.064, mat("#1f2a22"), 0, 0.055, 0);
  }
  const dome = sph(s, 0.1, mat("#dff3fb", { t: 0.26, r: 0.05 }), 0, 0.018, 0, 1, 0.85, 1);
  dome.material.depthWrite = false;
  return s;
}

const B = {
  conveyor_belt(g) { // 一段迴轉輸送帶（含軌道邊框與上層高速レーン）
    rbox(g, 2.0, 0.06, 0.5, 0.02, mat("#c9ced6", { m: 0.6, r: 0.3 }), 0, 0.0, 0);
    box(g, 2.0, 0.03, 0.36, mat("#2b3140", { r: 0.5 }), 0, 0.04, 0);
    for (const s of [-1, 1]) box(g, 2.0, 0.05, 0.04, mat(NAVY, { r: 0.5 }), 0, 0.045, s * 0.22);
    hit(g, 2.0, 0.2, 0.55, 0, 0.05, 0);
  },
  sushi_cover(g) { // 透明鮮度蓋（單獨展示，放在盤上）
    cyl(g, 0.13, 0.12, 0.02, CER("#f4efe4"), 0, 0.01, 0, 24);
    const dome = sph(g, 0.12, mat("#cfeefa", { t: 0.32, r: 0.05 }), 0, 0.02, 0, 1, 0.9, 1); dome.material.depthWrite = false;
    sph(g, 0.018, mat("#e8f7fd", { t: 0.6 }), 0, 0.125, 0);
    rbox(g, 0.1, 0.03, 0.05, 0.012, mat("#fbf7ec"), 0, 0.035, 0); rbox(g, 0.11, 0.016, 0.056, 0.007, mat("#f28c6a"), 0, 0.056, 0);
    hit(g, 0.3, 0.18, 0.3, 0, 0.08, 0);
  },
  sushi_plate(g) { // 壽司盤（疊盤）
    for (let i = 0; i < 3; i++) { cyl(g, 0.12, 0.11, 0.018, CER(i % 2 ? "#e94b3c" : "#f4efe4"), 0, 0.009 + i * 0.02, 0, 24); }
    rbox(g, 0.11, 0.035, 0.055, 0.015, mat("#fbf7ec"), 0, 0.075, 0); rbox(g, 0.12, 0.018, 0.062, 0.007, mat("#f2a65a"), 0, 0.098, 0);
    hit(g, 0.3, 0.14, 0.3, 0, 0.06, 0);
  },
  touch_screen(g) { // 點餐觸控螢幕
    box(g, 0.04, 0.26, 0.04, mat("#3a3f47", { m: 0.6 }), 0, 0.13, -0.02);
    const scr = textTex(["タッチパネル", "まぐろ ・ サーモン", "お茶"], "#fff7e6", "#1f2f55", 256, 176, "bold 32px sans-serif");
    const p = rbox(g, 0.34, 0.24, 0.025, 0.01, mat("#1b1f27", { r: 0.4 }), 0, 0.34, 0); p.rotation.x = -0.15;
    const f = box(g, 0.31, 0.21, 0.004, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.35 }), 0, 0.34, 0.014); f.rotation.x = -0.15;
    hit(g, 0.4, 0.5, 0.16, 0, 0.24, 0);
  },
  booth_seat(g) { // 卡座：兩張相對的海軍藍長椅＋木桌（顧客側 +z 為外側長椅）
    const cush = mat(NAVY, { r: 0.85 }), cush2 = mat("#2b3f6e", { r: 0.85 }), oak = mat("#c89a62", WOOD);
    for (const s of [-1, 1]) {
      rbox(g, 1.25, 0.42, 0.46, 0.04, cush, 0, 0.21, s * 0.62);
      rbox(g, 1.25, 0.5, 0.1, 0.04, cush2, 0, 0.62, s * 0.82);
      rbox(g, 1.15, 0.05, 0.4, 0.02, mat("#31497d", { r: 0.85 }), 0, 0.44, s * 0.6);
    }
    rbox(g, 1.2, 0.05, 0.7, 0.015, oak, 0, 0.72, 0);
    box(g, 0.08, 0.68, 0.5, mat("#8a5a34", WOOD), 0, 0.36, 0);
    hit(g, 1.35, 0.95, 1.8, 0, 0.45, 0);
  },
  hot_water_tap(g) { // 桌邊熱水龍頭（綠／紅壓桿＋滴水盤）
    const steel = mat("#c9ced6", { m: 0.85, r: 0.25 });
    cyl(g, 0.035, 0.04, 0.24, steel, 0, 0.12, -0.04, 16);
    box(g, 0.035, 0.035, 0.18, steel, 0, 0.23, 0.04);
    cyl(g, 0.014, 0.014, 0.04, mat("#b0b6bf", { m: 0.8 }), 0, 0.19, 0.12, 12);
    box(g, 0.05, 0.015, 0.07, mat("#d6453d"), -0.03, 0.255, -0.04);
    box(g, 0.05, 0.015, 0.07, mat("#3f9a4a"), 0.03, 0.255, -0.04);
    rbox(g, 0.2, 0.015, 0.16, 0.005, mat("#9aa2ad", { m: 0.7 }), 0, 0.008, 0.1);
    cyl(g, 0.045, 0.04, 0.07, CER("#f6f1e6"), 0, 0.05, 0.1, 20, true);
    hit(g, 0.24, 0.32, 0.3, 0, 0.14, 0.02);
  },
  matcha_powder(g) { // 抹茶粉罐＋小湯匙
    cyl(g, 0.045, 0.045, 0.11, mat("#3f7d3a", { r: 0.5 }), 0, 0.055, 0, 20);
    cyl(g, 0.047, 0.047, 0.02, mat("#d8dde3", { m: 0.7 }), 0, 0.12, 0, 20);
    const lab = textTex(["粉末緑茶"], "#f6f1e0", "#2d5a28", 128, 64, "bold 30px sans-serif");
    box(g, 0.06, 0.045, 0.002, mat("#fff", { map: lab }), 0, 0.055, 0.046);
    box(g, 0.07, 0.006, 0.018, mat("#e8dcc0"), 0.08, 0.004, 0.02);
    hit(g, 0.2, 0.16, 0.14, 0.02, 0.07, 0);
  },
  soy_sauce(g) { // 醬油瓶
    rbox(g, 0.07, 0.13, 0.07, 0.012, mat("#3a1f12", { t: 0.9, r: 0.2 }), 0, 0.065, 0);
    cyl(g, 0.018, 0.022, 0.035, mat("#c0392b"), 0, 0.147, 0, 12);
    const lab = textTex(["醤油"], "#f7efd8", "#3a1f12", 96, 64, "bold 34px sans-serif");
    box(g, 0.05, 0.05, 0.002, mat("#fff", { map: lab }), 0, 0.065, 0.036);
    hit(g, 0.12, 0.2, 0.12, 0, 0.09, 0);
  },
  wasabi_ginger(g) { // 山葵軟管與薑片盒
    cyl(g, 0.1, 0.085, 0.016, CER("#f4f1ea"), 0, 0.008, 0, 24);
    const tube = cyl(g, 0.018, 0.02, 0.11, mat("#7fbf4a", { r: 0.5 }), -0.04, 0.03, 0.0, 14); tube.rotation.z = PI / 2;
    rbox(g, 0.09, 0.035, 0.07, 0.008, mat("#f3e6c8", { r: 0.7 }), 0.05, 0.03, 0);
    for (let i = 0; i < 3; i++) { const sl = cyl(g, 0.026, 0.026, 0.004, mat("#f6d7dc", { r: 0.6 }), 0.04 + i * 0.008, 0.05 + i * 0.003, -0.005 + i * 0.008, 18); sl.rotation.x = 0.1 * i; }
    hit(g, 0.24, 0.08, 0.24, 0, 0.03, 0);
  },
  plate_slot(g) { // 餐盤回收投入口（嵌在桌邊）＋旁邊疊盤
    rbox(g, 0.36, 0.1, 0.3, 0.02, mat(NAVY, { r: 0.5 }), 0, -0.02, 0);
    box(g, 0.24, 0.012, 0.18, mat("#070a10"), 0, 0.112, 0);
    const lab = textTex(["皿投入口"], "#f4c542", "#1f2f55", 192, 48, "bold 30px sans-serif");
    box(g, 0.22, 0.045, 0.004, mat("#fff", { map: lab }), 0, 0.02, 0.152);
    for (let i = 0; i < 4; i++) cyl(g, 0.09, 0.085, 0.014, CER(i % 2 ? "#e94b3c" : "#f4efe4"), 0.26, 0.1 + i * 0.016, 0.02, 20);
    hit(g, 0.62, 0.3, 0.34, 0.08, 0.02, 0);
  },
  gachapon(g) { // 扭蛋機 ビッくらポン（吊掛在軌道上方）
    rbox(g, 0.36, 0.34, 0.3, 0.03, mat("#e94b3c", { r: 0.5 }), 0, 0.17, 0);
    box(g, 0.36, 0.08, 0.302, mat("#f7f4ee"), 0, 0.2, 0);
    sph(g, 0.2, mat("#eaf8ff", { t: 0.42, r: 0.05 }), 0, 0.52, 0);
    for (const [x, y, c] of [[-0.06, 0.42, "#f4c542"], [0.05, 0.44, "#4aa3df"], [0, 0.52, "#7cc46a"], [0.07, 0.52, "#f28c6a"], [-0.04, 0.5, "#e26aa0"]]) sph(g, 0.038, mat(c), x, y, 0.02);
    cyl(g, 0.035, 0.035, 0.03, mat("#f4c542", { m: 0.4 }), 0, 0.24, 0.16, 16).rotation.x = PI / 2;
    box(g, 0.14, 0.07, 0.02, mat("#1b1f27"), 0, 0.07, 0.15);
    const lab = textTex(["ビッくらポン!"], "#fff4c2", "#c0392b", 256, 56, "bold 34px sans-serif");
    box(g, 0.32, 0.06, 0.004, mat("#fff", { map: lab }), 0, 0.2, 0.153);
    cyl(g, 0.012, 0.012, 0.5, mat("#3a3f47", { m: 0.6 }), 0, 0.9, 0, 8);
    hit(g, 0.42, 0.7, 0.36, 0, 0.34, 0);
  },
  checkin_kiosk(g) { // 報到取號機
    rbox(g, 0.5, 1.1, 0.4, 0.03, mat("#f2f2f0", { r: 0.5 }), 0, 0.55, 0);
    const scr = textTex(["受付", "人数を選択", "－ 2名 ＋"], "#ffffff", "#1f2f55", 256, 200, "bold 40px sans-serif");
    const s = box(g, 0.4, 0.32, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.12, 0.1); s.rotation.x = -0.5;
    box(g, 0.16, 0.01, 0.08, mat("#1b1f27"), 0, 0.78, 0.2);
    box(g, 0.1, 0.002, 0.12, mat("#fffdf6"), 0, 0.79, 0.26);
    box(g, 0.5, 0.12, 0.41, mat(NAVY), 0, 0.06, 0);
  },
  self_checkout(g) { // 自助結帳機
    rbox(g, 0.56, 1.0, 0.46, 0.03, mat("#f2f2f0", { r: 0.5 }), 0, 0.5, 0);
    const scr = textTex(["セルフレジ", "合計 ¥1,650", "カード / QR"], "#eaf4ff", "#1f2f55", 256, 200, "bold 36px sans-serif");
    const s = box(g, 0.44, 0.34, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.06, 0.1); s.rotation.x = -0.45;
    rbox(g, 0.14, 0.04, 0.1, 0.01, mat("#2b3038"), 0.16, 0.86, 0.2);
    box(g, 0.16, 0.02, 0.08, mat("#11151c"), -0.14, 0.86, 0.2);
    box(g, 0.56, 0.1, 0.47, mat("#e94b3c"), 0, 0.05, 0);
  },
  takeout_sushi(g) { // 外帶壽司盒
    rbox(g, 0.34, 0.05, 0.22, 0.01, mat("#1b1f27", { r: 0.5 }), 0, 0.025, 0);
    for (let i = 0; i < 3; i++) { rbox(g, 0.08, 0.03, 0.05, 0.012, mat("#fbf7ec"), -0.1 + i * 0.1, 0.065, -0.04); rbox(g, 0.085, 0.014, 0.055, 0.006, mat(["#f28c6a", "#e0554a", "#f2a65a"][i]), -0.1 + i * 0.1, 0.085, -0.04); }
    for (let i = 0; i < 3; i++) { cyl(g, 0.03, 0.03, 0.05, mat("#2b3a2a"), -0.1 + i * 0.1, 0.075, 0.05, 16); }
    const lid = box(g, 0.35, 0.1, 0.012, mat("#dff3fb", { t: 0.3, r: 0.05 }), 0, 0.1, -0.11); lid.rotation.x = -0.25;
    hit(g, 0.4, 0.18, 0.28, 0, 0.08, 0);
  },
};

export function buildKurasushi(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-K"; root.add(F); floors.K = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const BL = rooms.kura_belt, TB = rooms.kura_table, CK = rooms.kura_checkout;
  const shadow = (o) => { o.traverse?.((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

  // ---------- 外殼：地板、牆 ----------
  box(root, 15.0, 0.4, 11.4, mat("#2a2f3a", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 14, 0.08, 10.4, mat("#fff", { map: woodTex("#d9b27e", [7, 5]), r: 0.65 }), 0, 0, 0).receiveShadow = true;
  box(F, 14, 0.012, 1.5, mat("#2a3142", { r: 0.95 }), 0, 0.046, 4.35).receiveShadow = true; // 入口深色地毯
  box(F, 15.0, 0.06, 1.2, mat("#fff", { map: tileTex("#c9c3b8", "#bbb5aa", "#9a958b", 8, [8, 1]) }), 0, 0, 5.8).receiveShadow = true;

  const cream = mat("#f4ecdc", { r: 0.9 }), navy = mat(NAVY, { r: 0.6 }), oak = mat("#c89a62", WOOD), slat = mat("#fff", { map: slatTex("#dcb985", [6, 1]), r: 0.6 });
  const wall = (w, h, d, m, x, y, z, p = F) => { const b = box(p, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  // 後牆：木格柵裙＋奶油牆＋紺色橫樑
  wall(14.2, 3.1, 0.16, cream, 0, 1.55, -5.28);
  wall(14.2, 1.15, 0.06, slat, 0, 0.58, -5.17);
  wall(14.2, 0.1, 0.1, navy, 0, 1.2, -5.15);
  wall(14.2, 0.14, 0.12, navy, 0, 3.0, -5.16);
  // 左牆
  wall(0.16, 3.1, 10.6, cream, -7.08, 1.55, 0);
  wall(0.06, 1.15, 10.6, slat, -6.97, 0.58, 0);
  wall(0.1, 0.1, 10.6, navy, -6.95, 1.2, 0);
  // 右牆（剖面矮牆）
  wall(0.16, 1.0, 10.4, slat, 7.0, 0.5, 0);
  wall(0.18, 0.08, 10.4, navy, 7.0, 1.02, 0);
  // 前方玻璃店面＋自動門
  const glass = mat("#cfe6f5", { t: 0.2, r: 0.05 });
  for (const [x0, x1] of [[-7, -1.4], [1.4, 7]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.55, 0.16, navy, cx, 0.27, 5.2); wall(w, 0.45, 0.04, glass, cx, 0.78, 5.2); box(F, w, 0.08, 0.08, mat("#c9ced6", { m: 0.7 }), cx, 0.58, 5.2); }
  for (const x of [-1.4, 1.4]) wall(0.1, 2.7, 0.18, navy, x, 1.35, 5.2);
  for (const s of [-1, 1]) box(F, 1.25, 2.4, 0.04, glass, s * 0.66, 1.2, 5.2);
  // 外觀招牌：木格柵招牌帶＋無添 くら寿司
  box(F, 14.2, 0.42, 0.16, mat("#fff", { map: slatTex("#c99a5e", [8, 1]) }), 0, 1.28, 5.24);
  const sign = textTex(["無添 くら寿司"], "#ffffff", "#d62828", 640, 140, "bold 92px serif");
  box(F, 3.6, 0.4, 0.06, mat("#fff", { map: sign, emap: sign, e: "#ffffff", ei: 0.25 }), 0, 1.28, 5.36);
  const noren = norenTex("くら寿司");
  

  // ---------- 後方廚房出餐口 ----------
  const steel = mat("#c4cad1", { m: 0.75, r: 0.3 }), steelD = mat("#8d959e", { m: 0.7, r: 0.35 });
  box(BL, 6.2, 2.2, 0.08, steel, -0.2, 1.25, -5.12);
  for (const x of [-2.2, -0.2, 1.8]) { // 出餐口拱門＋暖簾
    box(BL, 1.3, 1.0, 0.04, mat("#1a1f28"), x, 1.55, -5.06);
    const cur = canvasTex(128, 96, (c, w, h) => { c.fillStyle = "#1f2f55"; c.fillRect(0, 0, w, h); c.fillStyle = "#f7f1e3"; c.font = "bold 40px serif"; c.textAlign = "center"; c.fillText("厨房", w / 2, 40); });
    box(BL, 1.26, 0.42, 0.02, mat("#fff", { map: cur }), x, 1.84, -5.03);
  }
  box(BL, 6.2, 0.08, 0.7, steel, -0.2, 0.95, -4.75); // 出餐檯
  box(BL, 6.2, 0.9, 0.6, steelD, -0.2, 0.47, -4.8);
  for (const x of [-2.9, -1.2, 0.6]) { cyl(BL, 0.2, 0.2, 0.26, mat("#e8e2d4"), x, 1.12, -4.75, 20); cyl(BL, 0.21, 0.21, 0.03, steel, x, 1.26, -4.75, 20); } // 飯鍋
  box(BL, 5.6, 0.04, 0.3, steel, -0.2, 2.35, -4.95); // 層架
  for (let i = 0; i < 8; i++) cyl(BL, 0.1, 0.09, 0.05, CER(i % 2 ? "#e94b3c" : "#f4efe4"), -2.8 + i * 0.7, 2.4, -4.95, 16);
  // 燈箱菜單
  const menus = [menuTex("まぐろ", "¥115", "#c8323a"), menuTex("サーモン", "¥115", "#f28c6a"), menuTex("えび天", "¥115", "#f4a07a", "shrimp"), menuTex("いくら", "¥150", "#e8742f", "bowl"), menuTex("うどん", "¥250", "#f6ecd0", "udon")];
  menus.forEach((t, i) => { const x = -5.9 + i * 0.0; void x; });
  [[-6.0, menus[0]], [-4.6, menus[1]], [3.9, menus[2]], [5.1, menus[3]], [6.2, menus[4]]].forEach(([x, t]) => {
    box(BL, 1.02, 1.26, 0.06, mat("#3a2a1c", WOOD), x, 2.15, -5.12);
    box(BL, 0.92, 1.16, 0.01, mat("#fff", { map: t, emap: t, e: "#ffffff", ei: 0.45 }), x, 2.15, -5.08);
  });

  // ---------- 雙層迴轉軌道：長條跑道（沿 z），後端 U 型轉彎沒入廚房 ----------
  const CX = -0.2, R = 1.0, ZB = -4.15, ZF = 2.35; // 兩條直線在 x = CX ± R
  const L = ZF - ZB, PER = 2 * L + 2 * PI * R;
  const path = (s, r = R) => { // s: 0..PER 弧長
    s = ((s % PER) + PER) % PER;
    if (s < L) return [CX + r, ZB + s, 0];
    s -= L; if (s < PI * r) { const a = s / r; return [CX + r * Math.cos(a), ZF + r * Math.sin(a), 0]; }
    s -= PI * r; if (s < L) return [CX - r, ZF - s, 0];
    s -= L; const a = PI + s / r; return [CX + r * Math.cos(a), ZB + r * Math.sin(a), 0];
  };
  const stadiumShape = (r, z0 = ZB, z1 = ZF) => { const s = new THREE.Shape(); s.moveTo(CX + r, z0); s.lineTo(CX + r, z1); s.absarc(CX, z1, r, 0, PI, false); s.lineTo(CX - r, z0); s.absarc(CX, z0, r, PI, PI * 2, false); return s; };
  const ringMesh = (outer, inner, h, m, y, parent = BL) => {
    const s = stadiumShape(outer); const hole = stadiumShape(inner); s.holes.push(new THREE.Path(hole.getPoints(80)));
    const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 48 });
    const mesh = new THREE.Mesh(geo, m); mesh.rotation.x = PI / 2; mesh.position.y = y; mesh.receiveShadow = true; mesh.castShadow = true; parent.add(mesh); return mesh;
  };
  ringMesh(R + 0.42, R - 0.36, 0.84, mat("#b98552", WOOD), 0.88); // 吧台座
  ringMesh(R + 0.46, R - 0.4, 0.05, oak, 0.93); // 吧台面
  ringMesh(R + 0.2, R - 0.2, 0.03, mat("#2a2f3a", { r: 0.45 }), 0.96); // 下層輸送帶
  ringMesh(R + 0.23, R + 0.2, 0.05, navy, 0.96);
  ringMesh(R - 0.2, R - 0.23, 0.05, navy, 0.96);
  // 中央島
  const islShape = stadiumShape(R - 0.4); const isl = new THREE.Mesh(new THREE.ExtrudeGeometry(islShape, { depth: 0.9, bevelEnabled: false, curveSegments: 48 }), cream);
  isl.rotation.x = PI / 2; isl.position.y = 0.94; BL.add(isl);
  box(BL, 1.1, 0.55, 3.2, steel, CX, 1.22, -1.0);
  const chef = textTex(["調理場"], NAVY, "#ffffff", 192, 64, "bold 40px sans-serif");
  box(BL, 0.8, 0.24, 0.02, mat("#fff", { map: chef }), CX, 1.3, 1.2);
  // 上層高速レーン：中央上方的紅色軌道＋白色快速托盤
  box(BL, 0.34, 0.06, L + 0.6, mat("#b3261e", { r: 0.45 }), CX, 1.62, (ZB + ZF) / 2 - 0.2);
  for (const s of [-1, 1]) box(BL, 0.03, 0.08, L + 0.6, mat("#f4efe4"), CX + s * 0.18, 1.66, (ZB + ZF) / 2 - 0.2);
  for (const z of [-3.6, -1.6, 0.4, 1.9]) box(BL, 0.06, 0.68, 0.06, steelD, CX, 1.28, z);
  const shuttles = [];
  for (let i = 0; i < 3; i++) { const sh = new THREE.Group(); BL.add(sh); rbox(sh, 0.26, 0.04, 0.34, 0.01, mat("#f7f4ee"), 0, 0.02, 0); sushiSet(sh, 0, 0.04, 0, TOPPINGS[i], 0.9, "nigiri", "#e94b3c"); sh.userData.z0 = ZB + 0.4 + i * 2.0; shuttles.push(sh); }

  // 會動的壽司盤（下層）
  const movers = [];
  const kinds = ["nigiri", "nigiri", "tamago", "shrimp", "gunkan", "nigiri"];
  const N = 26;
  for (let i = 0; i < N; i++) { const s = sushiSet(BL, 0, 0, 0, TOPPINGS[i % TOPPINGS.length], 1.0, kinds[i % kinds.length], i % 3 === 0 ? "#e94b3c" : "#f4efe4"); s.userData.s0 = (i / N) * PER; movers.push(s); }
  const place = (t) => {
    for (const s of movers) { const d = s.userData.s0 + t * 0.9; const [x, z] = path(d); const [x2, z2] = path(d + 0.05); s.position.set(x, 0.965, z); s.rotation.y = Math.atan2(x2 - x, z2 - z); }
    shuttles.forEach((sh, i) => { let z = sh.userData.z0 + ((t * 2.2) % (L + 0.2)); sh.position.set(CX, 1.65, z); });
  };
  place(0);
  root.userData.belt = { movers, speed: 0.12, place };

  // ---------- 右側：整排木格柵高背卡座 ----------
  const divider = mat("#fff", { map: slatTex("#d2a874", [1, 2]), r: 0.6 });
  const boothZ = [-3.35, -1.7, -0.05, 1.6];
  const BX = 3.05; // 卡座中心 x
  const boothDecor = (z, hero) => {
    // 桌面靠軌道側的層架
    box(BL, 0.42, 0.04, 1.5, oak, 1.62, 0.9, z);
  };
  boothZ.forEach((z, i) => {
    if (i !== 2) { const b = new THREE.Group(); B.booth_seat(b); b.position.set(BX, 0.04, z); b.rotation.y = 0; BL.add(b); shadow(b); }
    boothDecor(z);
    // 上方木質吊燈
    cyl(BL, 0.008, 0.008, 0.7, mat("#222"), BX + 0.2, 2.75, z, 6);
    cyl(BL, 0.2, 0.14, 0.2, mat("#e9c99a", { e: "#ffdca0", ei: 0.45 }), BX + 0.2, 2.32, z, 20);
  });
  for (let i = 0; i <= boothZ.length; i++) { const z = boothZ[0] - 0.83 + i * 1.65; box(BL, 2.6, 1.36, 0.07, divider, BX + 0.25, 0.72, z).castShadow = true; box(BL, 2.6, 0.05, 0.09, navy, BX + 0.25, 1.42, z); }
  // 每桌軌道上方：ビッくらポン＋タッチパネル（非主角桌為裝飾）
  boothZ.forEach((z, i) => {
    if (i === 2) return;
    const gp = new THREE.Group(); B.gachapon(gp); gp.position.set(1.55, 1.72, z - 0.42); gp.rotation.y = PI / 2; BL.add(gp);
    const ts = new THREE.Group(); B.touch_screen(ts); ts.position.set(1.62, 0.93, z + 0.4); ts.rotation.y = PI / 2; BL.add(ts);
    box(BL, 0.1, 0.75, 0.1, steelD, 1.5, 1.3, z - 0.42);
  });
  // 主角桌（boothZ[2]）
  const HZ = boothZ[2];
  { const b = new THREE.Group(); B.booth_seat(b); b.position.set(BX, 0.04, HZ); b.rotation.y = 0; b.userData.objId = "booth_seat"; b.userData.room = "kura_belt"; BL.add(b); shadow(b); }

  // ---------- 左側：カウンター席 ----------
  box(BL, 0.5, 0.04, 6.4, oak, -1.66, 0.9, -0.9);
  for (let i = 0; i < 7; i++) {
    const z = -3.7 + i * 0.92;
    cyl(BL, 0.19, 0.19, 0.07, mat(NAVY, { r: 0.8 }), -2.55, 0.62, z, 22);
    cyl(BL, 0.03, 0.03, 0.58, steelD, -2.55, 0.3, z, 12);
    cyl(BL, 0.2, 0.22, 0.025, steelD, -2.55, 0.012, z, 22);
    box(BL, 0.04, 0.42, 0.04, oak, -2.55, 0.84, z - 0.17);
    rbox(BL, 0.06, 0.36, 0.4, 0.02, mat(NAVY, { r: 0.8 }), -2.72, 0.86, z);
    // 每個座位的小調味組
    cyl(BL, 0.035, 0.035, 0.09, mat("#3a1f12"), -1.66, 0.965, z + 0.2, 12);
    cyl(BL, 0.045, 0.04, 0.06, CER("#f6f1e6"), -1.66, 0.95, z - 0.15, 16, true);
  }
  for (const z of [-2.3, -0.4, 1.4]) { cyl(BL, 0.008, 0.008, 0.7, mat("#222"), -2.4, 2.75, z, 6); cyl(BL, 0.2, 0.14, 0.2, mat("#e9c99a", { e: "#ffdca0", ei: 0.45 }), -2.4, 2.32, z, 20); }
  // 左側靠牆候位長椅區前的植栽
  for (const z of [-4.4, 3.0]) { cyl(BL, 0.22, 0.18, 0.36, mat("#8a5a34"), -6.3, 0.18, z, 16); sph(BL, 0.42, mat("#4f7f3a", { r: 0.9 }), -6.3, 0.72, z, 1, 1.2, 1); }

  // ---------- 入口・結帳 ----------
  // 候位長椅＋叫號螢幕
  rbox(CK, 1.8, 0.42, 0.55, 0.04, mat(NAVY, { r: 0.85 }), -5.4, 0.21, 3.6);
  rbox(CK, 1.8, 0.5, 0.1, 0.04, mat("#2b3f6e", { r: 0.85 }), -5.4, 0.62, 3.85);
  const call = textTex(["お待ち番号", "12 ・ 13 ・ 15"], "#0d1424", "#f4c542", 320, 160, "bold 44px sans-serif");
  box(CK, 1.1, 0.6, 0.05, mat("#111", { r: 0.4 }), -5.4, 2.1, -5.1 + 0.0);
  box(CK, 1.02, 0.52, 0.01, mat("#fff", { map: call, emap: call, e: "#ffffff", ei: 0.5 }), -5.4, 2.1, -5.06);
  // 自助結帳 3 台（中間為互動）
  for (const x of [1.6, 3.6]) { const m = new THREE.Group(); B.self_checkout(m); m.position.set(x, 0.04, 3.55); m.rotation.y = PI; CK.add(m); shadow(m); }
  // 外帶冷藏展示櫃
  rbox(CK, 1.7, 0.9, 0.7, 0.02, mat("#e8e2d4", { r: 0.5 }), 5.4, 0.45, 3.5);
  box(CK, 1.6, 0.55, 0.62, mat("#dff3fb", { t: 0.28, r: 0.05 }), 5.4, 1.18, 3.5);
  box(CK, 1.7, 0.05, 0.7, navy, 5.4, 1.48, 3.5);
  for (let i = 0; i < 3; i++) { const t = new THREE.Group(); B.takeout_sushi(t); t.position.set(4.9 + i * 0.5, 0.9, 3.5); if (i !== 1) CK.add(t); }
  const tk = textTex(["テイクアウト"], "#ffffff", "#1f2f55", 256, 64, "bold 40px sans-serif");
  box(CK, 1.0, 0.22, 0.01, mat("#fff", { map: tk, emap: tk, e: "#ffffff", ei: 0.3 }), 5.4, 1.62, 3.5);

  // ---------- 互動物品 ----------
  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  // 主角桌座位
  objects.booth_seat = BL.children.find((c) => c.userData.objId === "booth_seat");
  // 軌道上的互動壽司（靜止，擺在右側直線段靠近主角桌）
  add("conveyor_belt", "kura_belt", CX + R, 0.93, -2.5, 0);
  add("sushi_cover", "kura_belt", CX + R, 0.965, HZ - 0.25, 0);
  add("sushi_plate", "kura_belt", CX + R, 0.965, HZ + 0.35, 0);
  add("touch_screen", "kura_belt", 1.62, 0.93, HZ + 0.42, PI / 2);
  // 桌邊：層架沿軌道
  add("hot_water_tap", "kura_table", 1.66, 0.93, HZ - 0.55, PI / 2);
  add("matcha_powder", "kura_table", 1.66, 0.93, HZ - 0.28, PI / 2);
  add("soy_sauce", "kura_table", 2.55, 0.75, HZ + 0.12, PI / 2);
  add("wasabi_ginger", "kura_table", 2.95, 0.75, HZ - 0.1, PI / 2);
  add("plate_slot", "kura_table", 1.7, 0.8, HZ + 0.02, PI / 2);
  add("gachapon", "kura_table", 1.55, 1.72, HZ - 0.42, PI / 2);
  box(TB, 0.1, 0.75, 0.1, steelD, 1.5, 1.3, HZ - 0.42);
  // 入口
  add("checkin_kiosk", "kura_checkout", -3.3, 0.04, 3.55, 0);
  add("self_checkout", "kura_checkout", 2.6, 0.04, 3.55, PI);
  add("takeout_sushi", "kura_checkout", 5.4, 0.9, 3.5, 0);
  return { rooms, objects, floors, H };
}
