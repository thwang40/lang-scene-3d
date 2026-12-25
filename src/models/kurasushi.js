// 「餐廳 › 🍣 藏壽司」場景：迴轉壽司店，約 14×10m。暖木色＋海軍藍／白色，中央迴轉輸送帶（會動的壽司盤＋透明鮮度蓋）、兩側卡座、桌邊熱水龍頭與調味料、入口報到機與自助結帳。
// 3 個分區：kura_belt 迴轉軌道・座位區、kura_table 桌邊自助・調味料區、kura_checkout 入口・自助結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, NAVY = "#1f2f55";
const CER = (c = "#f7f4ee") => mat(c, { r: 0.25 });

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
// 壽司盤＋壽司＋透明蓋
function sushiSet(g, x, y, z, topping = "#f28c6a", scale = 1) {
  const s = new THREE.Group(); s.position.set(x, y, z); s.scale.setScalar(scale); g.add(s);
  cyl(s, 0.11, 0.1, 0.018, CER("#f4efe4"), 0, 0.009, 0, 24);
  tor(s, 0.1, 0.006, mat("#c8a24a", { m: 0.4 }), 0, 0.018, 0).rotation.x = PI / 2;
  rbox(s, 0.11, 0.035, 0.055, 0.015, mat("#fbf7ec", { r: 0.8 }), 0, 0.036, 0);
  rbox(s, 0.12, 0.018, 0.062, 0.008, mat(topping, { r: 0.45 }), 0, 0.06, 0);
  const dome = sph(s, 0.1, mat("#dff3fb", { t: 0.28, r: 0.05 }), 0, 0.018, 0, 1, 0.85, 1);
  dome.material.depthWrite = false;
  return s;
}

const B = {
  conveyor_belt(g) { // 一段迴轉輸送帶（含軌道邊框）
    rbox(g, 2.2, 0.08, 0.46, 0.02, mat("#d9dde3", { m: 0.5, r: 0.35 }), 0, 0.0, 0);
    box(g, 2.2, 0.03, 0.34, mat("#2b3140", { r: 0.5 }), 0, 0.05, 0);
    for (const s of [-1, 1]) box(g, 2.2, 0.05, 0.04, mat(NAVY, { r: 0.5 }), 0, 0.05, s * 0.21);
    hit(g, 2.2, 0.2, 0.5, 0, 0.05, 0);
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
    const scr = textTex(["タッチパネル", "🍣 まぐろ", "🍵 お茶"], "#fff7e6", "#1f2f55", 256, 176, "bold 34px sans-serif");
    const p = rbox(g, 0.34, 0.24, 0.025, 0.01, mat("#1b1f27", { r: 0.4 }), 0, 0.34, 0); p.rotation.x = -0.15;
    const f = box(g, 0.31, 0.21, 0.004, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.35 }), 0, 0.34, 0.014); f.rotation.x = -0.15;
    hit(g, 0.4, 0.5, 0.16, 0, 0.24, 0);
  },
  booth_seat(g) { // 卡座沙發
    rbox(g, 1.3, 0.42, 0.62, 0.05, mat(NAVY, { r: 0.8 }), 0, 0.21, 0);
    rbox(g, 1.3, 0.62, 0.14, 0.05, mat("#2b3f6e", { r: 0.8 }), 0, 0.62, -0.25);
    rbox(g, 1.2, 0.06, 0.52, 0.02, mat("#31497d", { r: 0.85 }), 0, 0.44, 0.03);
  },
  hot_water_tap(g) { // 桌邊熱水龍頭
    cyl(g, 0.035, 0.04, 0.22, mat("#c9ced6", { m: 0.85, r: 0.25 }), 0, 0.11, -0.04, 16);
    box(g, 0.035, 0.035, 0.16, mat("#c9ced6", { m: 0.85, r: 0.25 }), 0, 0.21, 0.03);
    cyl(g, 0.014, 0.014, 0.04, mat("#b0b6bf", { m: 0.8 }), 0, 0.18, 0.1, 12);
    box(g, 0.1, 0.015, 0.02, mat("#d6453d"), 0, 0.235, -0.04);
    cyl(g, 0.05, 0.045, 0.07, CER("#f6f1e6"), 0, 0.035, 0.1, 20, true);
    hit(g, 0.2, 0.3, 0.28, 0, 0.13, 0.02);
  },
  matcha_powder(g) { // 抹茶粉罐
    cyl(g, 0.045, 0.045, 0.11, mat("#3f7d3a", { r: 0.5 }), 0, 0.055, 0, 20);
    cyl(g, 0.047, 0.047, 0.02, mat("#d8dde3", { m: 0.7 }), 0, 0.12, 0, 20);
    const lab = textTex(["抹茶"], "#f6f1e0", "#2d5a28", 128, 64, "bold 36px sans-serif");
    box(g, 0.06, 0.045, 0.002, mat("#fff", { map: lab }), 0, 0.055, 0.046);
    hit(g, 0.14, 0.16, 0.14, 0, 0.07, 0);
  },
  soy_sauce(g) { // 醬油瓶
    rbox(g, 0.07, 0.13, 0.07, 0.012, mat("#3a1f12", { t: 0.9, r: 0.2 }), 0, 0.065, 0);
    cyl(g, 0.018, 0.022, 0.035, mat("#c0392b"), 0, 0.147, 0, 12);
    const lab = textTex(["醤油"], "#f7efd8", "#3a1f12", 96, 64, "bold 34px sans-serif");
    box(g, 0.05, 0.05, 0.002, mat("#fff", { map: lab }), 0, 0.065, 0.036);
    hit(g, 0.12, 0.2, 0.12, 0, 0.09, 0);
  },
  wasabi_ginger(g) { // 山葵與薑片小碟
    cyl(g, 0.1, 0.085, 0.016, CER("#f4f1ea"), 0, 0.008, 0, 24);
    box(g, 0.085, 0.012, 0.004, CER("#d8dde3"), 0, 0.022, 0);
    sph(g, 0.028, mat("#8fbf4a", { r: 0.6 }), -0.04, 0.035, 0, 1, 0.7, 1);
    for (let i = 0; i < 3; i++) { const sl = cyl(g, 0.03, 0.03, 0.004, mat("#f6d7dc", { r: 0.6 }), 0.035 + i * 0.008, 0.02 + i * 0.004, -0.01 + i * 0.012, 18); sl.rotation.x = 0.1 * i; }
    hit(g, 0.24, 0.08, 0.24, 0, 0.03, 0);
  },
  plate_slot(g) { // 餐盤回收投入口
    rbox(g, 0.34, 0.3, 0.12, 0.02, mat(NAVY, { r: 0.5 }), 0, 0.15, 0);
    box(g, 0.24, 0.05, 0.02, mat("#0b0f18"), 0, 0.2, 0.062);
    const lab = textTex(["皿投入口"], "#f4c542", "#1f2f55", 192, 48, "bold 30px sans-serif");
    box(g, 0.22, 0.05, 0.004, mat("#fff", { map: lab }), 0, 0.08, 0.062);
    cyl(g, 0.1, 0.09, 0.016, CER("#e94b3c"), 0, 0.2, 0.075, 20).rotation.x = PI / 2;
    hit(g, 0.4, 0.36, 0.2, 0, 0.16, 0.02);
  },
  gachapon(g) { // 扭蛋機 ビッくらポン
    rbox(g, 0.36, 0.42, 0.3, 0.03, mat("#e94b3c", { r: 0.5 }), 0, 0.21, 0);
    sph(g, 0.16, mat("#e6f6fd", { t: 0.35, r: 0.05 }), 0, 0.56, 0);
    for (const [x, y, c] of [[-0.06, 0.5, "#f4c542"], [0.05, 0.52, "#4aa3df"], [0, 0.6, "#7cc46a"], [0.07, 0.6, "#f28c6a"]]) sph(g, 0.04, mat(c), x, y, 0.02);
    cyl(g, 0.035, 0.035, 0.03, mat("#f4c542", { m: 0.4 }), 0, 0.3, 0.16, 16).rotation.x = PI / 2;
    box(g, 0.14, 0.08, 0.02, mat("#1b1f27"), 0, 0.1, 0.15);
    const lab = textTex(["ビッくらポン!"], "#fff4c2", "#c0392b", 256, 56, "bold 34px sans-serif");
    box(g, 0.32, 0.07, 0.004, mat("#fff", { map: lab }), 0, 0.4, 0.152);
    hit(g, 0.42, 0.78, 0.36, 0, 0.38, 0);
  },
  checkin_kiosk(g) { // 報到取號機
    rbox(g, 0.5, 1.1, 0.4, 0.03, mat("#f2f2f0", { r: 0.5 }), 0, 0.55, 0);
    const scr = textTex(["受付", "人数を選択", "－ 2名 ＋"], "#ffffff", "#1f2f55", 256, 200, "bold 40px sans-serif");
    const s = box(g, 0.4, 0.32, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.12, 0.1); s.rotation.x = -0.5;
    box(g, 0.16, 0.01, 0.08, mat("#1b1f27"), 0, 0.78, 0.2);
    const tk = box(g, 0.1, 0.002, 0.12, mat("#fffdf6"), 0, 0.79, 0.26);
    box(g, 0.5, 0.12, 0.41, mat(NAVY), 0, 0.06, 0);
  },
  self_checkout(g) { // 自助結帳機
    rbox(g, 0.56, 1.0, 0.46, 0.03, mat("#f2f2f0", { r: 0.5 }), 0, 0.5, 0);
    const scr = textTex(["セルフレジ", "合計 ¥1,650", "カード / QR"], "#eaf4ff", "#1f2f55", 256, 200, "bold 36px sans-serif");
    const s = box(g, 0.44, 0.34, 0.01, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 1.06, 0.1); s.rotation.x = -0.45;
    rbox(g, 0.14, 0.04, 0.1, 0.01, mat("#2b3038"), 0.16, 0.86, 0.2);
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
  const slab = box(root, 15.2, 0.4, 11.2, mat("#2a2f3a", { r: 0.8 }), 0, -0.22, 0.2); slab.receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  const fl = box(F, 14, 0.08, 10, mat("#fff", { map: woodTex("#c89a66", [6, 4]), r: 0.7 }), 0, 0, 0); fl.receiveShadow = true;
  const walk = box(F, 15.2, 0.06, 1.2, mat("#fff", { map: tileTex("#c9c3b8", "#bbb5aa", "#9a958b", 8, [8, 1]) }), 0, 0, 5.6); walk.receiveShadow = true;
  const cream = mat("#f6f1e6", { r: 0.9 }), navy = mat(NAVY, { r: 0.6 }), wood = mat("#8a5a34", WOOD);
  const wall = (w, h, d, m, x, y, z, p = F) => { const b = box(p, w, h, d, m, x, y, z); b.castShadow = true; return b; };
  wall(14.2, 3.0, 0.16, cream, 0, 1.5, -5.08); wall(14.2, 0.9, 0.18, navy, 0, 0.45, -5.07);
  wall(0.16, 3.0, 10.2, cream, -7.08, 1.5, 0); wall(0.18, 0.9, 10.2, navy, -7.07, 0.45, 0);
  wall(0.16, 0.95, 10.0, wood, 7.0, 0.47, 0);
  const glass = mat("#cfe6f5", { t: 0.22, r: 0.05 });
  for (const [x0, x1] of [[-7, -1.3], [1.3, 7]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.95, 0.16, wood, cx, 0.47, 5.0); wall(w, 1.95, 0.04, glass, cx, 1.95, 5.0); }
  for (const x of [-1.3, 1.3]) wall(0.1, 2.6, 0.18, navy, x, 1.3, 5.0);
  wall(2.7, 0.12, 0.18, navy, 0, 2.6, 5.0);
  for (const s of [-1, 1]) box(F, 1.2, 2.45, 0.04, glass, s * 0.62, 1.25, 5.0);
  const sign = textTex(["くら寿司"], "#ffffff", "#d62828", 512, 128, "bold 80px sans-serif");
  box(F, 2.4, 0.5, 0.08, mat("#fff", { map: sign, emap: sign, e: "#ffffff", ei: 0.2 }), 0, 2.55, -4.96);
  // 牆面菜單燈箱
  for (const [x, t] of [[-4.5, "まぐろ ¥115"], [-2.0, "サーモン ¥115"], [2.0, "えび ¥115"], [4.5, "たまご ¥115"]]) { const tx = textTex([t], "#fff8e8", "#1f2f55", 256, 96, "bold 40px sans-serif"); box(F, 1.6, 0.6, 0.04, mat("#fff", { map: tx, emap: tx, e: "#ffffff", ei: 0.25 }), x, 2.2, -4.98); }
  // 吊燈
  for (const [x, z] of [[-3.5, 2.8], [3.5, 2.8], [-3.5, -2.8], [3.5, -2.8]]) { cyl(F, 0.008, 0.008, 0.6, mat("#222"), x, 2.8, z, 6); cyl(F, 0.22, 0.16, 0.18, mat("#f4efe4", { e: "#ffe2a8", ei: 0.5 }), x, 2.42, z, 20); }
  const pl = new THREE.PointLight("#ffe2b8", 16, 14, 1.6); pl.position.set(0, 2.6, 0.5); F.add(pl);

  // ---------- 迴轉輸送帶（橢圓跑道）＋中央廚房島 ----------
  const BL = rooms.kura_belt;
  const RX = 4.2, RZ = 1.55, CZ = -0.3;
  const shape = (rx, rz) => { const s = new THREE.Shape(); s.absellipse(0, 0, rx, rz, 0, PI * 2, false, 0); return s; };
  const ring = (outer, inner, h, m, y) => { const s = shape(outer[0], outer[1]); const hole = new THREE.Path(); hole.absellipse(0, 0, inner[0], inner[1], 0, PI * 2, true, 0); s.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 64 }); const mesh = new THREE.Mesh(geo, m); mesh.rotation.x = -PI / 2; mesh.position.set(0, y, CZ); mesh.receiveShadow = true; BL.add(mesh); return mesh; };
  ring([RX + 0.42, RZ + 0.42], [RX - 0.42, RZ - 0.42], 0.86, mat("#b98552", WOOD), 0.04); // 吧台座
  ring([RX + 0.46, RZ + 0.46], [RX - 0.46, RZ - 0.46], 0.05, mat("#e2c08c", WOOD), 0.9); // 吧台面
  ring([RX + 0.2, RZ + 0.2], [RX - 0.2, RZ - 0.2], 0.03, mat("#232936", { r: 0.45 }), 0.95); // 輸送帶
  ring([RX + 0.24, RZ + 0.24], [RX + 0.2, RZ + 0.2], 0.05, navy, 0.95);
  ring([RX - 0.2, RZ - 0.2], [RX - 0.24, RZ - 0.24], 0.05, navy, 0.95);
  // 中央廚房島
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.95, 64), cream); isl.scale.set(RX - 0.46, 1, RZ - 0.46); isl.position.set(0, 0.475, CZ); BL.add(isl);
  box(BL, 2.2, 0.7, 0.5, mat("#c9ced6", { m: 0.5 }), -0.6, 1.3, CZ - 0.2);
  const chef = textTex(["調理場"], NAVY, "#ffffff", 192, 64, "bold 40px sans-serif");
  box(BL, 0.8, 0.24, 0.02, mat("#fff", { map: chef }), 1.6, 1.35, CZ + 0.2);
  // 會動的壽司盤
  const movers = [];
  const tops = ["#f28c6a", "#e0554a", "#f2a65a", "#f6f1e0", "#e88aa0", "#f4d27a"];
  const N = 16;
  for (let i = 0; i < N; i++) { const s = sushiSet(BL, 0, 0.965, 0, tops[i % tops.length], 1.45); s.userData.a0 = (i / N) * PI * 2; movers.push(s); }
  root.userData.belt = { movers, rx: RX, rz: RZ, cz: CZ, speed: 0.12 };
  const place = (t) => { for (const s of movers) { const a = s.userData.a0 + t; s.position.set(Math.cos(a) * RX, 0.965, CZ + Math.sin(a) * RZ); s.rotation.y = -a; } };
  place(0);
  root.userData.belt.place = place;

  // 卡座（前後兩側）
  const booth = (x, z, ry) => { const b = new THREE.Group(); B.booth_seat(b); b.position.set(x, 0.04, z); b.rotation.y = ry; rooms.kura_belt.add(b); };
  booth(-5.6, 3.3, PI); booth(5.6, 3.3, PI);

  // ---------- 物品 ----------
  const objects = {};
  const TOP = 0.95; // 吧台面高度
  const PLACE = [
    ["conveyor_belt", "kura_belt", -2.2, TOP, CZ + RZ, 0],
    ["sushi_cover", "kura_belt", -0.6, 0.965, CZ + RZ, 0],
    ["sushi_plate", "kura_belt", 0.9, 0.965, CZ + RZ, 0],
    ["touch_screen", "kura_belt", 2.4, TOP, CZ + RZ + 0.3, 0],
    ["booth_seat", "kura_belt", -2.6, 0.04, 3.3, PI],
    ["hot_water_tap", "kura_table", -3.4, TOP, CZ + RZ + 0.28, 0],
    ["matcha_powder", "kura_table", -3.0, TOP, CZ + RZ + 0.3, 0],
    ["soy_sauce", "kura_table", 3.3, TOP, CZ + RZ + 0.3, 0],
    ["wasabi_ginger", "kura_table", 3.75, TOP, CZ + RZ + 0.3, 0],
    ["plate_slot", "kura_table", 4.25, TOP, CZ + RZ + 0.2, 0],
    ["gachapon", "kura_table", 5.9, 0.04, -3.9, -0.4],
    ["checkin_kiosk", "kura_checkout", -2.6, 0.04, 4.2, 0],
    ["self_checkout", "kura_checkout", 2.8, 0.04, 4.2, 0],
    ["takeout_sushi", "kura_checkout", 3.7, 0.04, 4.2, 0],
  ];
  // 外帶壽司放在小檯上
  rbox(rooms.kura_checkout, 0.8, 0.9, 0.5, 0.02, wood, 3.7, 0.45, 4.2);
  PLACE.find((p) => p[0] === "takeout_sushi")[3] = 0.94;
  for (const [id, rid, x, y, z, ry] of PLACE) { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); objects[id] = g; }
  return { rooms, objects, floors, H };
}
