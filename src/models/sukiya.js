// 「餐廳 › 🍛 すき家」場景 v12.1：真實すき家格局。連續 U 型吧台＋內側不鏽鋼備餐走道（牛丼鍋、炊飯ジャー、湯機、抽油煙罩）、
// 一整圈紅色吧台椅與每席配料架／平板、靠窗隔板卡座與吊燈、燈箱菜單、入口外帶點餐機／取餐櫃檯／精算機／返却口、紅黃招牌。
// 3 個分區：sukiya_counter U 型吧台・點餐區、sukiya_condiments 桌邊配料・飲水區、sukiya_takeout 外帶・自助收銀區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, RED = "#c8281e", YEL = "#f6c431";
const CER = (c = "#f7f4ee") => mat(c, { r: 0.25 });
function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function brickTex(rep = [6, 1]) {
  return canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = "#d9c3a5"; c.fillRect(0, 0, w, h);
    const bh = 16, bw = 42;
    for (let r = 0; r < h / bh; r++) for (let x = -bw; x < w; x += bw) { const ox = (r % 2) * bw / 2; const shade = 0.9 + ((r * 7 + x) % 5) * 0.04; c.fillStyle = "rgb(" + Math.round(168 * shade) + "," + Math.round(78 * shade) + "," + Math.round(52 * shade) + ")"; c.fillRect(x + ox + 2, r * bh + 2, bw - 4, bh - 4); }
  }, rep);
}
function sukiyaMenuTex(name, price, kind = "gyudon") {
  return canvasTex(256, 300, (c, w, h) => {
    c.fillStyle = "#fff8e8"; c.fillRect(0, 0, w, h);
    c.fillStyle = RED; c.fillRect(0, 0, w, 16); c.fillStyle = YEL; c.fillRect(0, 16, w, 8);
    // 碗
    c.fillStyle = "#f7f2e8"; c.beginPath(); c.moveTo(w / 2 - 78, 120); c.quadraticCurveTo(w / 2, 215, w / 2 + 78, 120); c.closePath(); c.fill();
    c.fillStyle = RED; c.fillRect(w / 2 - 80, 112, 160, 8);
    c.fillStyle = "#fbf6ea"; c.beginPath(); c.ellipse(w / 2, 116, 76, 26, 0, 0, PI * 2); c.fill();
    if (kind === "curry") { c.fillStyle = "#b5762a"; c.beginPath(); c.ellipse(w / 2, 116, 66, 20, 0, 0, PI * 2); c.fill(); c.fillStyle = "#f4efe0"; c.beginPath(); c.ellipse(w / 2 + 22, 116, 26, 12, 0, 0, PI * 2); c.fill(); }
    else if (kind === "unagi") { c.fillStyle = "#5a3218"; for (let i = 0; i < 3; i++) c.fillRect(w / 2 - 50 + i * 34, 100, 26, 32); }
    else {
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#8a5230" : "#a4673c"; c.beginPath(); c.ellipse(w / 2 - 48 + i * 13, 112 + (i % 3) * 5, 12, 6, 0.3, 0, PI * 2); c.fill(); }
      if (kind === "cheese") { c.fillStyle = "#f6d36b"; c.beginPath(); c.ellipse(w / 2, 118, 40, 12, 0, 0, PI * 2); c.fill(); }
      if (kind === "negi") { c.fillStyle = "#6fae4a"; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(w / 2 - 36 + i * 12, 104, 5, 0, PI * 2); c.fill(); } c.fillStyle = "#f7c948"; c.beginPath(); c.arc(w / 2 + 30, 118, 10, 0, PI * 2); c.fill(); }
    }
    c.fillStyle = "#2a1a12"; c.font = "bold 38px sans-serif"; c.textAlign = "center"; c.fillText(name, w / 2, 236);
    c.fillStyle = RED; c.font = "bold 36px sans-serif"; c.fillText(price, w / 2, 280);
  });
}
function gyudon(g, x, y, z, s = 1) {
  const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b);
  cyl(b, 0.13, 0.06, 0.08, CER("#f4efe6"), 0, 0.04, 0, 28);
  tor(b, 0.128, 0.006, mat(RED), 0, 0.08, 0).rotation.x = PI / 2;
  cyl(b, 0.115, 0.11, 0.01, mat("#fbf8f0"), 0, 0.07, 0, 28);
  for (let i = 0; i < 7; i++) { const a = i * 0.9; sph(b, 0.035, mat(i % 2 ? "#8a5230" : "#a4673c", { r: 0.6 }), Math.cos(a) * 0.06, 0.085, Math.sin(a) * 0.06, 1.3, 0.35, 0.9); }
  for (let i = 0; i < 3; i++) sph(b, 0.025, mat("#f1e2c0"), -0.03 + i * 0.03, 0.09, 0.02, 1.4, 0.3, 0.6);
  return b;
}

const B = {
  u_counter(g) { hit(g, 2.4, 1.1, 0.9, 0, 0.52, 0); }, // 幾何由連續 U 型吧台本體提供，這裡只放點擊區
  sukiya_tablet(g) {
    rbox(g, 0.05, 0.2, 0.05, 0.01, mat("#2a2d33"), 0, 0.1, -0.04);
    rbox(g, 0.16, 0.015, 0.14, 0.005, mat("#2a2d33"), 0, 0.008, -0.02);
    const scr = canvasTex(256, 190, (c, w, h) => {
      c.fillStyle = "#fff6dc"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, 40);
      c.fillStyle = YEL; c.font = "bold 28px sans-serif"; c.textAlign = "center"; c.fillText("ご注文 すき家", w / 2, 29);
      ["並盛 ¥430", "大盛 ¥580", "特盛 ¥730"].forEach((t, i) => { c.fillStyle = i === 1 ? "#f6c431" : "#ffffff"; c.fillRect(14 + i * 78, 60, 70, 100); c.strokeStyle = RED; c.lineWidth = 3; c.strokeRect(14 + i * 78, 60, 70, 100); c.fillStyle = "#7a3b1e"; c.beginPath(); c.ellipse(49 + i * 78, 100, 20 + i * 5, 12 + i * 3, 0, 0, PI * 2); c.fill(); c.fillStyle = RED; c.font = "bold 17px sans-serif"; c.fillText(t, 49 + i * 78, 150); });
    });
    const p = rbox(g, 0.32, 0.24, 0.02, 0.008, mat("#1b1f27"), 0, 0.31, 0); p.rotation.x = -0.25;
    const f = box(g, 0.29, 0.21, 0.004, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.35 }), 0, 0.31, 0.012); f.rotation.x = -0.25;
    hit(g, 0.38, 0.48, 0.18, 0, 0.22, 0);
  },
  gyudon_bowl(g) { gyudon(g, 0, 0, 0); hit(g, 0.32, 0.14, 0.32, 0, 0.06, 0); },
  miso_soup(g) {
    cyl(g, 0.075, 0.055, 0.07, mat("#2a2420", { r: 0.4 }), 0, 0.035, 0, 24);
    tor(g, 0.074, 0.005, mat(RED), 0, 0.07, 0).rotation.x = PI / 2;
    cyl(g, 0.068, 0.066, 0.006, mat("#c9a15a", { r: 0.3 }), 0, 0.062, 0, 24);
    for (const [x, z] of [[-0.02, 0.01], [0.02, -0.015], [0.01, 0.025]]) box(g, 0.02, 0.004, 0.016, mat("#f4ecd2"), x, 0.066, z);
    sph(g, 0.008, mat("#4f8f45"), 0.0, 0.067, -0.02);
    hit(g, 0.2, 0.1, 0.2, 0, 0.04, 0);
  },
  onsen_egg(g) {
    cyl(g, 0.065, 0.04, 0.045, CER("#e9f0f4"), 0, 0.022, 0, 24);
    sph(g, 0.04, mat("#fbf6ea", { r: 0.35 }), 0, 0.05, 0, 1, 0.8, 1);
    sph(g, 0.02, mat("#f6c453", { r: 0.3 }), 0.005, 0.072, 0, 1, 0.5, 1);
    cyl(g, 0.02, 0.018, 0.025, mat("#3a2a6a"), 0.085, 0.012, 0.02, 12);
    hit(g, 0.22, 0.1, 0.18, 0.02, 0.04, 0);
  },
  red_ginger(g) { // 紅しょうが：透明方盒＋紅薑＋夾子
    rbox(g, 0.16, 0.07, 0.11, 0.01, mat("#f7f3ea", { t: 0.55, r: 0.2 }), 0, 0.035, 0);
    for (let i = 0; i < 10; i++) box(g, 0.035, 0.004, 0.008, mat("#e0354a"), -0.055 + (i % 5) * 0.027, 0.05 + (i % 2) * 0.008, -0.025 + Math.floor(i / 5) * 0.045);
    rbox(g, 0.17, 0.015, 0.12, 0.005, mat("#2a2420"), 0, 0.078, 0);
    box(g, 0.08, 0.006, 0.01, mat("#d9dee4", { m: 0.8 }), 0.03, 0.09, 0.02);
    hit(g, 0.2, 0.12, 0.15, 0, 0.05, 0);
  },
  shichimi(g) {
    cyl(g, 0.028, 0.03, 0.1, mat("#b3261e", { r: 0.45 }), 0, 0.05, 0, 18);
    cyl(g, 0.03, 0.03, 0.018, mat("#f6c431", { m: 0.3 }), 0, 0.108, 0, 18);
    const lab = textTex(["七味"], "#fff4d0", "#8a1a14", 96, 64, "bold 34px sans-serif");
    box(g, 0.04, 0.04, 0.002, mat("#fff", { map: lab }), 0, 0.05, 0.03);
    hit(g, 0.1, 0.15, 0.1, 0, 0.06, 0);
  },
  dressing_bottle(g) { // 3 種沙拉醬
    [["#f3e3b0", -0.07], ["#e8c58a", 0], ["#f6efe0", 0.07]].forEach(([c, x], i) => {
      cyl(g, 0.028, 0.03, 0.14, mat(c, { t: 0.92, r: 0.25 }), x, 0.07, 0, 16);
      cyl(g, 0.014, 0.016, 0.03, mat(["#e07a3a", "#6b4a2a", "#f6f1e6"][i]), x, 0.155, 0, 12);
    });
    hit(g, 0.22, 0.2, 0.1, 0, 0.09, 0);
  },
  cold_tea_pitcher(g) {
    cyl(g, 0.07, 0.062, 0.22, mat("#e8eef0", { t: 0.45, r: 0.1 }), 0, 0.11, 0, 24, true);
    cyl(g, 0.062, 0.056, 0.15, mat("#9a6230", { t: 0.8 }), 0, 0.08, 0, 24);
    const h = tor(g, 0.045, 0.008, mat("#dfe6e8", { t: 0.6 }), -0.08, 0.12, 0, PI * 1.2); h.rotation.z = PI * 0.4;
    cyl(g, 0.072, 0.072, 0.018, mat("#3a3f47"), 0, 0.228, 0, 24);
    hit(g, 0.24, 0.28, 0.2, 0, 0.12, 0);
  },
  spoon_chopsticks(g) {
    rbox(g, 0.2, 0.07, 0.12, 0.01, mat("#2e2622", { r: 0.6 }), 0, 0.035, 0);
    box(g, 0.006, 0.06, 0.1, mat("#2e2622"), 0, 0.04, 0);
    for (let i = 0; i < 3; i++) { const c = cyl(g, 0.004, 0.004, 0.18, mat("#d8b27a", WOOD), -0.05, 0.08, -0.03 + i * 0.025, 8); c.rotation.x = PI / 2 - 0.2; }
    for (let i = 0; i < 2; i++) { const s = cyl(g, 0.005, 0.005, 0.12, mat("#d9dee4", { m: 0.8 }), 0.05, 0.08, -0.02 + i * 0.035, 8); s.rotation.x = PI / 2 - 0.3; sph(g, 0.016, mat("#d9dee4", { m: 0.8 }), 0.05, 0.1, 0.04 + i * 0.035, 1, 0.4, 1.3); }
    hit(g, 0.24, 0.14, 0.16, 0, 0.06, 0);
  },
  takeout_kiosk(g) {
    rbox(g, 0.56, 1.15, 0.42, 0.03, mat("#f4f1ea", { r: 0.5 }), 0, 0.57, 0);
    const scr = textTex(["テイクアウト", "牛丼 並盛", "注文する"], "#fff6dc", "#c8281e", 256, 200, "bold 38px sans-serif");
    const s = box(g, 0.44, 0.36, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.18, 0.1); s.rotation.x = -0.45;
    box(g, 0.56, 0.14, 0.43, mat(RED), 0, 0.07, 0);
    const lab = textTex(["お持ち帰り"], YEL, "#c8281e", 256, 56, "bold 36px sans-serif");
    box(g, 0.4, 0.09, 0.004, mat("#fff", { map: lab }), 0, 0.86, 0.212);
  },
  takeout_bag(g) {
    rbox(g, 0.3, 0.34, 0.18, 0.015, mat("#f3e2b8", { r: 0.85 }), 0, 0.17, 0);
    const lab = textTex(["すき家"], YEL, "#c8281e", 192, 96, "bold 52px sans-serif");
    box(g, 0.2, 0.1, 0.003, mat("#fff", { map: lab }), 0, 0.17, 0.091);
    for (const s of [-1, 1]) tor(g, 0.06, 0.006, mat("#c8a36a"), 0, 0.34, s * 0.05, PI);
    hit(g, 0.36, 0.46, 0.24, 0, 0.2, 0);
  },
  sukiya_pay_machine(g) {
    rbox(g, 0.6, 1.05, 0.5, 0.03, mat("#f4f1ea", { r: 0.5 }), 0, 0.52, 0);
    const scr = textTex(["精算機", "¥780", "現金 / カード / QR"], "#eaf4ff", "#1f2f55", 256, 200, "bold 34px sans-serif");
    const s = box(g, 0.46, 0.34, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.1, 0.1); s.rotation.x = -0.45;
    box(g, 0.2, 0.03, 0.1, mat("#1b1f27"), -0.12, 0.82, 0.22);
    rbox(g, 0.12, 0.05, 0.1, 0.01, mat("#2b3038"), 0.16, 0.84, 0.22);
    box(g, 0.6, 0.12, 0.51, mat(RED), 0, 0.06, 0);
  },
  tray_return(g) {
    rbox(g, 0.9, 0.9, 0.6, 0.02, mat("#8a5a34", WOOD), 0, 0.45, 0);
    box(g, 0.7, 0.04, 0.42, mat("#2b2f36"), 0, 0.91, 0);
    for (let i = 0; i < 3; i++) rbox(g, 0.42, 0.02, 0.3, 0.008, mat("#d9b27a"), -0.1, 0.94 + i * 0.022, 0);
    gyudon(g, 0.22, 0.93, 0.02, 0.7);
    const lab = textTex(["返却口"], YEL, "#c8281e", 192, 56, "bold 36px sans-serif");
    box(g, 0.4, 0.1, 0.004, mat("#fff", { map: lab }), 0, 0.62, 0.302);
  },
};

export function buildSukiya(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-S"; root.add(F); floors.S = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const C = rooms.sukiya_counter, CD = rooms.sukiya_condiments, TK = rooms.sukiya_takeout;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const steel = mat("#c4cad1", { m: 0.75, r: 0.3 }), steelD = mat("#8d959e", { m: 0.7, r: 0.35 });
  const body = mat("#8a5a34", WOOD), top = mat("#e0bd86", WOOD), red = mat(RED, { r: 0.6 }), yel = mat(YEL, { r: 0.6 });

  // ---------- 外殼 ----------
  box(root, 13.6, 0.4, 10.4, mat("#2a2f3a", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 12.6, 0.08, 9.6, mat("#fff", { map: tileTex("#e6dcc8", "#ddd2bc", "#c9bda6", 10, [6, 5]), r: 0.55 }), 0, 0, 0).receiveShadow = true;
  box(F, 13.6, 0.06, 1.1, mat("#fff", { map: tileTex("#cfc8bb", "#c0b9ac", "#9e988c", 8, [8, 1]) }), 0, 0, 5.35).receiveShadow = true;
  const cream = mat("#fbf3df", { r: 0.9 }), brick = mat("#fff", { map: brickTex([7, 1]), r: 0.8 });
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  wall(12.8, 3.1, 0.16, cream, 0, 1.55, -4.88);
  wall(12.8, 0.95, 0.06, brick, 0, 0.48, -4.77);
  wall(12.8, 0.16, 0.1, red, 0, 1.04, -4.75);
  wall(12.8, 0.1, 0.1, yel, 0, 1.18, -4.75);
  wall(0.16, 3.1, 9.8, cream, -6.38, 1.55, 0);
  wall(0.06, 0.95, 9.8, brick, -6.27, 0.48, 0);
  wall(0.1, 0.16, 9.8, red, -6.25, 1.04, 0);
  wall(0.16, 0.95, 9.6, brick, 6.3, 0.48, 0);
  wall(0.18, 0.16, 9.6, red, 6.3, 1.04, 0);
  const glass = mat("#cfe6f5", { t: 0.2, r: 0.05 });
  for (const [x0, x1] of [[-6.3, -1.3], [1.3, 6.3]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.5, 0.16, red, cx, 0.25, 4.8); wall(w, 0.4, 0.04, glass, cx, 0.72, 4.8); }
  for (const x of [-1.3, 1.3]) wall(0.1, 2.6, 0.18, red, x, 1.3, 4.8);
  for (const s of [-1, 1]) box(F, 1.15, 2.35, 0.04, glass, s * 0.62, 1.18, 4.8);
  // 外觀招牌＋紅黃遮陽篷
  box(F, 12.8, 0.46, 0.18, red, 0, 1.22, 4.84);
  box(F, 12.8, 0.08, 0.2, yel, 0, 0.96, 4.85);
  const sign = textTex(["すき家　牛丼・カレー"], YEL, RED, 768, 140, "bold 84px sans-serif");
  box(F, 4.2, 0.4, 0.05, mat("#fff", { map: sign, emap: sign, e: "#ffffff", ei: 0.25 }), 0, 1.22, 4.96);
  for (let i = 0; i < 16; i++) { const aw = box(F, 0.8, 0.04, 0.7, i % 2 ? yel : red, -6 + i * 0.8, 2.3, 5.2); aw.rotation.x = 0.25; aw.visible = false; }

  // ---------- 後牆菜單燈箱＋logo ----------
  const menus = [sukiyaMenuTex("牛丼 並盛", "¥430"), sukiyaMenuTex("チーズ牛丼", "¥530", "cheese"), sukiyaMenuTex("ねぎ玉牛丼", "¥560", "negi"), sukiyaMenuTex("カレー", "¥490", "curry"), sukiyaMenuTex("うな丼", "¥790", "unagi")];
  menus.forEach((t, i) => { const x = -4.6 + i * 1.25; if (i === 2) return; box(C, 1.14, 1.3, 0.06, mat("#5a2a1a", WOOD), x, 2.15, -4.72); box(C, 1.04, 1.2, 0.01, mat("#fff", { map: t, emap: t, e: "#ffffff", ei: 0.45 }), x, 2.15, -4.68); });
  const logo = textTex(["すき家"], YEL, RED, 256, 160, "bold 100px sans-serif");
  box(C, 1.2, 0.8, 0.06, red, -2.1, 2.2, -4.72);
  box(C, 1.1, 0.7, 0.01, mat("#fff", { map: logo, emap: logo, e: "#ffffff", ei: 0.35 }), -2.1, 2.2, -4.68);
  // 後方廚房：不鏽鋼牆、抽油煙罩、鍋
  box(C, 4.6, 1.9, 0.06, steel, 3.6, 1.0, -4.74);
  box(C, 2.2, 0.5, 0.9, steelD, 3.6, 2.45, -4.3);
  box(C, 2.4, 0.08, 1.0, steel, 3.6, 2.18, -4.28);
  box(C, 3.8, 0.9, 0.8, steel, 3.6, 0.45, -4.25);
  box(C, 3.9, 0.06, 0.9, steelD, 3.6, 0.93, -4.25);
  // 牛丼鍋
  cyl(C, 0.34, 0.3, 0.26, mat("#3a3a3e", { m: 0.6 }), 2.8, 1.09, -4.25, 24);
  cyl(C, 0.31, 0.31, 0.03, mat("#7a4a28"), 2.8, 1.22, -4.25, 24);
  // 炊飯ジャー
  for (const x of [3.7, 4.4]) { cyl(C, 0.26, 0.26, 0.34, mat("#e8e4dc", { r: 0.4 }), x, 1.13, -4.25, 24); cyl(C, 0.27, 0.27, 0.05, mat("#2b2f36"), x, 1.32, -4.25, 24); }
  // 湯機／麦茶機
  rbox(C, 0.36, 0.5, 0.34, 0.02, steelD, 5.1, 1.21, -4.25);
  rbox(C, 0.3, 0.46, 0.32, 0.02, mat("#d8c08a"), 5.5, 1.19, -4.25);

  // ---------- 連續 U 型吧台 ----------
  const UX0 = -2.9, UX1 = 2.1, UZ = -3.55, UZF = 0.55; // 左右臂中心 x，後段中心 z，臂前端 z
  const DEP = 0.62, TOPY = 1.02;
  const seg = (w, d, x, z) => {
    rbox(C, w, 0.96, d, 0.02, body, x, 0.48, z);
    rbox(C, w + 0.08, 0.06, d + 0.08, 0.02, top, x, TOPY - 0.03, z);
    box(C, w + 0.02, 0.08, 0.02, red, x, 0.84, z + d / 2 + 0.005);
  };
  const armLen = UZF - (UZ - DEP / 2);
  seg(UX1 - UX0 + DEP, DEP, (UX0 + UX1) / 2, UZ); // 後段
  seg(DEP, armLen, UX0, (UZ - DEP / 2 + UZF) / 2); // 左臂
  seg(DEP, armLen, UX1, (UZ - DEP / 2 + UZF) / 2); // 右臂
  // 吧台外側木踢腳與紅色飾條已含；內側備餐走道（降低的不鏽鋼工作台）
  const inX0 = UX0 + DEP / 2, inX1 = UX1 - DEP / 2;
  // 備餐走道地板（磁磚）
  box(C, inX1 - inX0, 0.02, UZF - (UZ - DEP / 2) + 0.6, mat("#fff", { map: tileTex("#b9bec4", "#aeb4ba", "#9aa0a6", 6, [3, 3]) }), (inX0 + inX1) / 2, 0.05, (UZ - DEP / 2 + UZF) / 2 + 0.3);
  // 走道內的不鏽鋼工作台（靠後段內側）
  box(C, inX1 - inX0 - 0.3, 0.8, 0.7, steel, (inX0 + inX1) / 2, 0.4, UZ + DEP / 2 + 0.4);
  box(C, inX1 - inX0 - 0.3, 0.04, 0.74, steelD, (inX0 + inX1) / 2, 0.82, UZ + DEP / 2 + 0.4);
  // 走道上的碗堆、鍋
  for (const x of [-1.8, 1.0]) for (let i = 0; i < 5; i++) cyl(C, 0.12, 0.07, 0.035, CER("#f4efe6"), x, 0.86 + i * 0.03, UZ + DEP / 2 + 0.4, 20);
  cyl(C, 0.28, 0.25, 0.22, mat("#3a3a3e", { m: 0.6 }), -0.4, 0.95, UZ + DEP / 2 + 0.4, 24);
  cyl(C, 0.25, 0.25, 0.02, mat("#7a4a28"), -0.4, 1.06, UZ + DEP / 2 + 0.4, 24);
  rbox(C, 0.5, 0.3, 0.4, 0.02, steelD, 0.5, 0.99, UZ + DEP / 2 + 0.4);

  // 吧台椅：外側一圈
  const stool = (x, z, ry = 0) => {
    cyl(C, 0.19, 0.19, 0.08, red, x, 0.64, z, 24);
    tor(C, 0.19, 0.012, mat("#8e1a14"), x, 0.68, z).rotation.x = PI / 2;
    cyl(C, 0.03, 0.03, 0.6, steelD, x, 0.31, z, 12);
    cyl(C, 0.22, 0.24, 0.025, steelD, x, 0.012, z, 24);
    void ry;
  };
  for (const x of [-2.0, -1.2, -0.4, 0.4, 1.2]) stool(x, UZ - DEP / 2 - 0.42);
  for (const z of [-2.6, -1.75, -0.9, -0.05]) { stool(UX0 - DEP / 2 - 0.42, z); stool(UX1 + DEP / 2 + 0.42, z); }

  // 每席小配件（裝飾）
  const caddy = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, TOPY, z); g.rotation.y = ry; CD.add(g); rbox(g, 0.34, 0.03, 0.2, 0.008, mat("#3a2a20"), 0, 0.015, 0); B.red_ginger(g, 0, 0, 0); const s = new THREE.Group(); B.shichimi(s); s.position.set(0.12, 0, 0); g.add(s); };
  caddy(-1.2, UZ, 0); caddy(0.4, UZ, 0); caddy(UX0, -1.75, PI / 2); caddy(UX1, -0.9, -PI / 2);
  for (const [x, z, ry] of [[-2.0, UZ + 0.05, 0], [1.2, UZ + 0.05, 0], [UX0 + 0.05, -0.9, PI / 2], [UX1 - 0.05, -1.75, -PI / 2]]) { const t = new THREE.Group(); B.sukiya_tablet(t); t.position.set(x, TOPY, z - 0.12); t.rotation.y = ry; C.add(t); }

  // ---------- 靠窗卡座 ----------
  const booth = (x, z) => {
    const seat = mat("#b8322a", { r: 0.85 });
    for (const s of [-1, 1]) { rbox(F, 0.55, 0.44, 1.3, 0.04, seat, x + s * 0.85, 0.22, z); rbox(F, 0.12, 0.55, 1.3, 0.04, mat("#9a2822", { r: 0.85 }), x + s * 1.08, 0.66, z); }
    rbox(F, 1.0, 0.05, 0.75, 0.015, top, x, 0.72, z);
    box(F, 0.08, 0.68, 0.08, body, x, 0.36, z);
    rbox(F, 0.3, 0.03, 0.18, 0.008, mat("#3a2a20"), x, 0.76, z - 0.2);
    cyl(F, 0.03, 0.03, 0.09, mat("#b3261e"), x - 0.08, 0.81, z - 0.2, 12);
    cyl(F, 0.06, 0.055, 0.18, mat("#e8eef0", { t: 0.5 }), x + 0.08, 0.85, z - 0.2, 16);
    cyl(F, 0.008, 0.008, 0.8, mat("#222"), x, 2.7, z, 6);
    cyl(F, 0.22, 0.15, 0.2, mat("#f6e2b8", { e: "#ffdca0", ei: 0.5 }), x, 2.22, z, 20);
  };
  booth(-5.0, -2.6); booth(-5.0, -0.6); booth(-5.0, 1.4);
  const frosted = mat("#e8eef0", { t: 0.55, r: 0.3 });
  for (const z of [-3.6, -1.6, 0.4, 2.4]) { box(F, 2.3, 0.7, 0.06, body, -5.0, 0.35, z); box(F, 2.3, 0.45, 0.03, frosted, -5.0, 0.92, z); }

  // ---------- 入口外帶區 ----------
  rbox(TK, 1.6, 0.42, 0.5, 0.04, red, -4.6, 0.21, 3.9); // 候位長椅
  rbox(TK, 2.0, 0.95, 0.7, 0.02, body, 1.2, 0.47, 2.9); // 取餐櫃檯
  rbox(TK, 2.1, 0.05, 0.8, 0.015, top, 1.2, 0.97, 2.9);
  for (let i = 0; i < 3; i++) rbox(TK, 0.26, 0.08, 0.2, 0.01, mat("#f4efe6"), 1.7 + i * 0.0, 1.03 + i * 0.08, 3.0);
  const pu = textTex(["お持ち帰り 受取口"], YEL, RED, 320, 64, "bold 36px sans-serif");
  box(TK, 1.2, 0.22, 0.01, red, 1.2, 0.7, 3.26);
  box(TK, 1.1, 0.18, 0.004, mat("#fff", { map: pu }), 1.2, 0.7, 3.27);

  // 備餐走道：不鏽鋼工作台、碗架、湯桶
  for (const z of [-1.2, 0.1]) { box(C, 1.3, 0.78, 0.7, steel, -0.4, 0.39, z); box(C, 1.36, 0.04, 0.76, steelD, -0.4, 0.8, z); }
  for (let i = 0; i < 4; i++) cyl(C, 0.12, 0.07, 0.035, CER("#f4efe6"), -0.7, 0.84 + i * 0.03, -1.2, 20);
  cyl(C, 0.22, 0.2, 0.28, steelD, 0.0, 0.96, 0.1, 20);
  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  add("u_counter", "sukiya_counter", -0.4, 0.04, UZ, 0);
  add("sukiya_tablet", "sukiya_counter", -1.55, TOPY, UZ - 0.05, 0);
  add("gyudon_bowl", "sukiya_counter", -0.75, TOPY, UZ + 0.02, 0);
  add("miso_soup", "sukiya_counter", -0.38, TOPY, UZ + 0.05, 0);
  add("onsen_egg", "sukiya_counter", -0.08, TOPY, UZ + 0.05, 0);
  add("red_ginger", "sukiya_condiments", UX0, TOPY, -2.55, PI / 2);
  add("shichimi", "sukiya_condiments", UX0, TOPY, -2.25, PI / 2);
  add("dressing_bottle", "sukiya_condiments", UX0, TOPY, -1.9, PI / 2);
  add("cold_tea_pitcher", "sukiya_condiments", UX1, TOPY, -2.3, -PI / 2);
  add("spoon_chopsticks", "sukiya_condiments", UX1, TOPY, -1.85, -PI / 2);
  add("takeout_kiosk", "sukiya_takeout", -2.6, 0.04, 3.1, 0);
  add("takeout_bag", "sukiya_takeout", 1.1, 0.995, 2.95, 0);
  add("sukiya_pay_machine", "sukiya_takeout", 3.3, 0.04, 3.0, -0.15);
  add("tray_return", "sukiya_takeout", 5.2, 0.04, 2.6, -PI / 2);
  return { rooms, objects, floors, H };
}
