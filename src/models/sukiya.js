// 「餐廳 › 🍛 すき家」場景：牛丼連鎖店，約 14×10m。招牌紅／黃＋暖木色，U 型吧台與圓凳、牆面菜單、側邊卡座、外帶取餐櫃檯與自助精算機。
// 3 個分區：sukiya_counter U 型吧台・點餐區、sukiya_condiments 桌邊配料・飲水區、sukiya_takeout 外帶・自助收銀區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, RED = "#c8281e", YEL = "#f6c431";
const CER = (c = "#f7f4ee") => mat(c, { r: 0.25 });
function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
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
  u_counter(g) { // U 型吧台的一段
    rbox(g, 2.0, 0.98, 0.7, 0.02, mat("#8a5a34", WOOD), 0, 0.49, 0);
    rbox(g, 2.1, 0.06, 0.82, 0.02, mat("#e0bd86", WOOD), 0, 1.01, 0);
    box(g, 2.0, 0.1, 0.02, mat(RED), 0, 0.86, 0.36);
    hit(g, 2.1, 1.1, 0.85, 0, 0.52, 0);
  },
  sukiya_tablet(g) {
    rbox(g, 0.04, 0.22, 0.04, 0.01, mat("#3a3f47"), 0, 0.11, -0.03);
    const scr = textTex(["牛丼", "並盛 大盛 特盛"], "#fff6dc", "#c8281e", 256, 176, "bold 38px sans-serif");
    const p = rbox(g, 0.3, 0.22, 0.02, 0.008, mat("#1b1f27"), 0, 0.32, 0); p.rotation.x = -0.2;
    const f = box(g, 0.27, 0.19, 0.004, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.35 }), 0, 0.32, 0.012); f.rotation.x = -0.2;
    hit(g, 0.36, 0.48, 0.16, 0, 0.22, 0);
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
  onsen_egg(g) { // 溫泉蛋小碗
    cyl(g, 0.065, 0.04, 0.045, CER("#e9f0f4"), 0, 0.022, 0, 24);
    sph(g, 0.04, mat("#fbf6ea", { r: 0.35 }), 0, 0.05, 0, 1, 0.8, 1);
    sph(g, 0.02, mat("#f6c453", { r: 0.3 }), 0.005, 0.072, 0, 1, 0.5, 1);
    hit(g, 0.18, 0.1, 0.18, 0, 0.04, 0);
  },
  red_ginger(g) { // 紅薑罐
    cyl(g, 0.05, 0.05, 0.1, mat("#f7f3ea", { t: 0.85, r: 0.3 }), 0, 0.05, 0, 20);
    cyl(g, 0.052, 0.052, 0.025, mat(RED), 0, 0.112, 0, 20);
    for (let i = 0; i < 5; i++) box(g, 0.03, 0.004, 0.008, mat("#e0455a"), -0.02 + i * 0.01, 0.07 + (i % 2) * 0.012, 0.03);
    const lab = textTex(["紅しょうが"], "#ffffff", "#c8281e", 160, 48, "bold 28px sans-serif");
    box(g, 0.07, 0.03, 0.002, mat("#fff", { map: lab }), 0, 0.045, 0.051);
    hit(g, 0.14, 0.16, 0.14, 0, 0.07, 0);
  },
  shichimi(g) { // 七味粉
    cyl(g, 0.028, 0.03, 0.1, mat("#b3261e", { r: 0.45 }), 0, 0.05, 0, 18);
    cyl(g, 0.03, 0.03, 0.018, mat("#f6c431", { m: 0.3 }), 0, 0.108, 0, 18);
    const lab = textTex(["七味"], "#fff4d0", "#8a1a14", 96, 64, "bold 34px sans-serif");
    box(g, 0.04, 0.04, 0.002, mat("#fff", { map: lab }), 0, 0.05, 0.03);
    hit(g, 0.1, 0.15, 0.1, 0, 0.06, 0);
  },
  dressing_bottle(g) {
    cyl(g, 0.035, 0.038, 0.14, mat("#f3e3b0", { t: 0.9, r: 0.25 }), 0, 0.07, 0, 18);
    cyl(g, 0.016, 0.018, 0.03, mat("#f6f1e6"), 0, 0.155, 0, 12);
    const lab = textTex(["ドレッシング"], "#ffffff", "#3a7d44", 192, 48, "bold 26px sans-serif");
    box(g, 0.06, 0.05, 0.002, mat("#fff", { map: lab }), 0, 0.07, 0.038);
    hit(g, 0.12, 0.2, 0.12, 0, 0.09, 0);
  },
  cold_tea_pitcher(g) { // 冰麥茶壺
    cyl(g, 0.07, 0.062, 0.22, mat("#e8d3a0", { t: 0.55, r: 0.1 }), 0, 0.11, 0, 24, true);
    cyl(g, 0.062, 0.056, 0.15, mat("#c99a4a", { t: 0.7 }), 0, 0.08, 0, 24);
    const h = tor(g, 0.045, 0.008, mat("#e8d3a0", { t: 0.6 }), -0.08, 0.12, 0, PI * 1.2); h.rotation.z = PI * 0.4;
    cyl(g, 0.072, 0.072, 0.018, mat("#3a3f47"), 0, 0.228, 0, 24);
    hit(g, 0.24, 0.28, 0.2, 0, 0.12, 0);
  },
  spoon_chopsticks(g) { // 箸・スプーン入れ
    rbox(g, 0.2, 0.07, 0.12, 0.01, mat("#5b3d27", WOOD), 0, 0.035, 0);
    box(g, 0.006, 0.06, 0.1, mat("#5b3d27", WOOD), 0, 0.04, 0);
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
    for (const s of [-1, 1]) { const h = tor(g, 0.06, 0.006, mat("#c8a36a"), s * 0.0, 0.34, s * 0.05, PI); }
    hit(g, 0.36, 0.46, 0.24, 0, 0.2, 0);
  },
  sukiya_pay_machine(g) {
    rbox(g, 0.6, 1.05, 0.5, 0.03, mat("#f4f1ea", { r: 0.5 }), 0, 0.52, 0);
    const scr = textTex(["精算機", "¥780", "現金 / カード"], "#eaf4ff", "#1f2f55", 256, 200, "bold 38px sans-serif");
    const s = box(g, 0.46, 0.34, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.1, 0.1); s.rotation.x = -0.45;
    box(g, 0.2, 0.03, 0.1, mat("#1b1f27"), -0.12, 0.82, 0.22);
    rbox(g, 0.12, 0.05, 0.1, 0.01, mat("#2b3038"), 0.16, 0.84, 0.22);
    box(g, 0.6, 0.12, 0.51, mat(RED), 0, 0.06, 0);
  },
  tray_return(g) { // 餐盤回收口
    rbox(g, 0.9, 0.9, 0.6, 0.02, mat("#8a5a34", WOOD), 0, 0.45, 0);
    box(g, 0.7, 0.04, 0.42, mat("#2b2f36"), 0, 0.91, 0);
    rbox(g, 0.42, 0.02, 0.3, 0.008, mat("#d9b27a"), 0, 0.94, 0);
    gyudon(g, -0.08, 0.95, 0, 0.7);
    cyl(g, 0.05, 0.04, 0.05, mat("#2a2420"), 0.12, 0.975, 0.02, 18);
    const lab = textTex(["返却口"], YEL, "#c8281e", 192, 56, "bold 36px sans-serif");
    box(g, 0.4, 0.1, 0.004, mat("#fff", { map: lab }), 0, 0.62, 0.302);
  },
};

export function buildSukiya(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-S"; root.add(F); floors.S = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  box(root, 15.2, 0.4, 11.2, mat("#2a2f3a", { r: 0.8 }), 0, -0.22, 0.2).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 14, 0.08, 10, mat("#fff", { map: woodTex("#d2a56e", [6, 4]), r: 0.7 }), 0, 0, 0).receiveShadow = true;
  box(F, 15.2, 0.06, 1.2, mat("#fff", { map: tileTex("#cfc8bb", "#c0b9ac", "#9e988c", 8, [8, 1]) }), 0, 0, 5.6).receiveShadow = true;
  const cream = mat("#fbf3df", { r: 0.9 }), red = mat(RED, { r: 0.6 }), wood = mat("#8a5a34", WOOD);
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; return b; };
  wall(14.2, 3.0, 0.16, cream, 0, 1.5, -5.08); wall(14.2, 0.8, 0.18, red, 0, 0.4, -5.07); wall(14.2, 0.12, 0.2, mat(YEL), 0, 0.86, -5.06);
  wall(0.16, 3.0, 10.2, cream, -7.08, 1.5, 0); wall(0.18, 0.8, 10.2, red, -7.07, 0.4, 0);
  wall(0.16, 0.95, 10.0, wood, 7.0, 0.47, 0);
  const glass = mat("#cfe6f5", { t: 0.22, r: 0.05 });
  for (const [x0, x1] of [[-7, -1.3], [1.3, 7]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.95, 0.16, wood, cx, 0.47, 5.0); wall(w, 1.95, 0.04, glass, cx, 1.95, 5.0); }
  for (const x of [-1.3, 1.3]) wall(0.1, 2.6, 0.18, red, x, 1.3, 5.0);
  wall(2.7, 0.12, 0.18, red, 0, 2.6, 5.0);
  for (const s of [-1, 1]) box(F, 1.2, 2.45, 0.04, glass, s * 0.62, 1.25, 5.0);
  const sign = textTex(["すき家"], YEL, "#c8281e", 512, 128, "bold 84px sans-serif");
  box(F, 2.2, 0.48, 0.08, mat("#fff", { map: sign, emap: sign, e: "#ffffff", ei: 0.2 }), 4.6, 2.45, -4.96);
  // 牆面菜單
  const menu = textTex(["牛丼 並盛 ¥480", "大盛 ¥630   特盛 ¥780", "味噌汁セット  温玉"], "#fff8e1", "#c8281e", 512, 220, "bold 40px sans-serif");
  box(F, 3.6, 1.5, 0.04, mat("#fff", { map: menu, emap: menu, e: "#ffffff", ei: 0.2 }), -1.4, 2.05, -4.98);
  for (const [x, z] of [[-4, 3], [4, 3], [0, 0]]) { cyl(F, 0.008, 0.008, 0.6, mat("#222"), x, 2.8, z, 6); cyl(F, 0.24, 0.18, 0.16, mat("#fff6e0", { e: "#ffe2a8", ei: 0.5 }), x, 2.42, z, 20); }
  const pl = new THREE.PointLight("#ffe6c0", 16, 14, 1.6); pl.position.set(0, 2.6, 0.5); F.add(pl);

  // ---------- U 型吧台：後段＋左右兩臂，中間是服務走道 ----------
  const C = rooms.sukiya_counter;
  const body = mat("#8a5a34", WOOD), top = mat("#e0bd86", WOOD);
  const seg = (w, d, x, z) => { rbox(C, w, 0.98, d, 0.02, body, x, 0.49, z); rbox(C, w + 0.1, 0.06, d + 0.1, 0.02, top, x, 1.01, z); };
  seg(5.6, 0.7, -0.6, -3.9);
  seg(0.7, 3.2, -3.4, -2.0);
  seg(0.7, 3.2, 2.2, -2.0);
  // 服務走道內的工作檯
  rbox(C, 3.6, 0.85, 0.6, 0.02, mat("#c9ced6", { m: 0.5 }), -0.6, 0.42, -2.6);
  // 圓凳
  const stool = (x, z) => { cyl(C, 0.18, 0.18, 0.07, mat(RED, { r: 0.7 }), x, 0.66, z, 24); cyl(C, 0.03, 0.03, 0.62, mat("#9aa2aa", { m: 0.8 }), x, 0.32, z, 14); cyl(C, 0.2, 0.22, 0.025, mat("#7d858d", { m: 0.8 }), x, 0.012, z, 24); };
  for (const x of [-2.2, -1.2, -0.2, 0.8]) stool(x, -3.1);
  for (const z of [-2.4, -1.4, -0.4]) { stool(-4.2, z); stool(3.0, z); }
  // 側邊卡座
  const booth = (x, z) => { rbox(F, 0.6, 0.44, 1.4, 0.04, mat(RED, { r: 0.8 }), x - 0.9, 0.22, z); rbox(F, 0.6, 0.44, 1.4, 0.04, mat(RED, { r: 0.8 }), x + 0.9, 0.22, z); rbox(F, 1.1, 0.05, 0.8, 0.02, top, x, 0.72, z); box(F, 0.1, 0.68, 0.1, wood, x, 0.36, z); };
  booth(-5.6, 1.6); booth(5.6, 1.2);

  const objects = {};
  const T = 1.04;
  const PLACE = [
    ["u_counter", "sukiya_counter", -0.6, 0.04, -3.9, 0],
    ["sukiya_tablet", "sukiya_counter", -1.9, T, -3.85, 0],
    ["gyudon_bowl", "sukiya_counter", -0.7, T, -3.85, 0],
    ["miso_soup", "sukiya_counter", -0.25, T, -3.8, 0],
    ["onsen_egg", "sukiya_counter", 0.15, T, -3.8, 0],
    ["red_ginger", "sukiya_condiments", -3.4, T, -2.4, 0],
    ["shichimi", "sukiya_condiments", -3.4, T, -2.0, 0],
    ["dressing_bottle", "sukiya_condiments", -3.4, T, -1.6, 0],
    ["cold_tea_pitcher", "sukiya_condiments", 2.2, T, -2.2, 0],
    ["spoon_chopsticks", "sukiya_condiments", 2.2, T, -1.5, 0],
    ["takeout_kiosk", "sukiya_takeout", -4.6, 0.04, 4.1, 0.2],
    ["takeout_bag", "sukiya_takeout", 4.6, 0.94, 3.6, 0],
    ["sukiya_pay_machine", "sukiya_takeout", 3.2, 0.04, 4.1, -0.2],
    ["tray_return", "sukiya_takeout", 5.8, 0.04, 0.2, -PI / 2],
  ];
  // u_counter 物件本身會再畫一段，和後段重疊。改成不重複：把 u_counter 放在後段上方作為可點擊區？ 
  // 直接使用已建的後段，u_counter 模型若重疊會閃爍。把 u_counter 的幾何做成透明點擊盒。
  rbox(rooms.sukiya_takeout, 0.9, 0.9, 0.6, 0.02, wood, 4.6, 0.45, 3.6);
  for (const [id, rid, x, y, z, ry] of PLACE) {
    const g = new THREE.Group();
    if (id === "u_counter") { box(g, 2.2, 0.12, 0.03, mat("#f6c431", { r: 0.5 }), 0, 0.62, 0.37); const tx = textTex(["U字カウンター"], "#f6c431", "#c8281e", 256, 48, "bold 30px sans-serif"); box(g, 0.9, 0.1, 0.006, mat("#fff", { map: tx }), 0, 0.62, 0.39); hit(g, 2.4, 1.1, 0.9, 0, 0.52, 0); }
    else B[id](g);
    g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); objects[id] = g;
  }
  return { rooms, objects, floors, H };
}
