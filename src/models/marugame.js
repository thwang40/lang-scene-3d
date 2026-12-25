// 「餐廳 › 🍲 丸龜製麵」場景 v15：丸亀製麺風セルフ讃岐うどん。外觀：白漆喰牆＋濃紺「丸亀製麺／讃岐うどん」招牌、藍色暖簾、木格柵入口；
// 後方オープンキッチン：大釜（湯気）＋手打ち麺の作業台；中央：連続セルフのトレーレール（トレー → うどん → 天ぷら → おにぎり → レジ）；
// 右側：薬味コーナー（ねぎ・天かす・しょうが・だし）；前方：木のテーブル（箸箱・七味・給水器）＋返却口。
// 3 個分區：marugame_kitchen 廚房・大釜區、marugame_line 自助餐線・天婦羅飯糰區、marugame_seat 藥味・用餐結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function signTex() {
  return canvasTex(1024, 220, (c, w, h) => {
    c.fillStyle = "#f7f2e6"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#1d2f5c"; c.fillRect(0, 0, w, 16); c.fillRect(0, h - 16, w, 16);
    c.fillStyle = "#1d2f5c"; c.beginPath(); c.arc(120, h / 2, 76, 0, PI * 2); c.fill();
    c.fillStyle = "#f7f2e6"; c.font = "bold 44px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("讃岐", 120, h / 2 - 22); c.fillText("うどん", 120, h / 2 + 26);
    c.fillStyle = "#1d2f5c"; c.font = "bold 128px serif"; c.fillText("丸亀製麺", w / 2 + 80, h / 2 + 6);
  });
}
function norenTex() {
  return canvasTex(512, 200, (c, w, h) => {
    c.fillStyle = "#23407a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f7f2e6"; c.font = "bold 92px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("うどん", w / 2, h / 2 + 4);
    c.fillStyle = "#23407a"; for (let i = 1; i < 4; i++) c.fillRect(i * w / 4 - 3, h * 0.55, 6, h);
  });
}
function brothTex() {
  return canvasTex(128, 128, (c, w, h) => {
    c.fillStyle = "#c9a46a"; c.fillRect(0, 0, w, h);
    let s = 5; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 40; i++) { c.fillStyle = rnd() > 0.5 ? "#e6cf9e" : "#a8824a"; c.beginPath(); c.arc(rnd() * w, rnd() * h, 3 + rnd() * 6, 0, PI * 2); c.fill(); }
  });
}
function tray(g, x, y, z, col = "#8a4a2a") { rbox(g, 0.42, 0.018, 0.3, 0.008, mat(col, { r: 0.4 }), x, y, z); }
function udonBowl(g, x, y, z, s = 1) {
  const bowl = cyl(g, 0.13 * s, 0.07 * s, 0.09 * s, mat("#1f2a44", { r: 0.35 }), x, y + 0.045 * s, z, 26);
  cyl(g, 0.118 * s, 0.118 * s, 0.008, mat("#d8b27a", { r: 0.3 }), x, y + 0.075 * s, z, 26);
  for (let i = 0; i < 5; i++) { const n = tor(g, 0.045 * s, 0.012 * s, mat("#fbf8ee", { r: 0.5 }), x + (i - 2) * 0.012 * s, y + 0.085 * s, z, PI); n.rotation.x = PI / 2; n.rotation.z = i * 0.5; }
  for (let i = 0; i < 6; i++) cyl(g, 0.008 * s, 0.008 * s, 0.012, mat("#5fae3a"), x - 0.03 * s + (i % 3) * 0.025 * s, y + 0.095 * s, z - 0.03 * s + Math.floor(i / 3) * 0.025 * s, 8);
  return bowl;
}
function tempura(g, x, y, z, kind) {
  if (kind === "ebi") { const b = sph(g, 0.035, mat("#e8a64a", { r: 0.8 }), x, y + 0.02, z, 2.2, 0.6, 0.8); b.rotation.y = 0.4; sph(g, 0.018, mat("#e2503a"), x + 0.07, y + 0.02, z + 0.02, 1.2, 0.6, 0.8); }
  else if (kind === "kakiage") { sph(g, 0.05, mat("#d99a3e", { r: 0.9 }), x, y + 0.025, z, 1.1, 0.5, 1.1); for (let i = 0; i < 5; i++) box(g, 0.05, 0.008, 0.01, mat(i % 2 ? "#e8b85a" : "#7fae4a"), x - 0.03 + i * 0.015, y + 0.045, z - 0.02 + (i % 3) * 0.02).rotation.y = i; }
  else { cyl(g, 0.022, 0.022, 0.1, mat("#d9a04a", { r: 0.8 }), x, y + 0.022, z, 14).rotation.z = PI / 2; }
}
function chair(g, x, z, ry = 0) {
  const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c);
  box(c, 0.4, 0.04, 0.4, mat("#b98a55", { r: 0.55 }), 0, 0.44, 0);
  for (const [dx, dz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(c, 0.035, 0.44, 0.035, mat("#6e4a2a"), dx, 0.22, dz);
  box(c, 0.4, 0.34, 0.035, mat("#a87a48", { r: 0.55 }), 0, 0.64, -0.18);
}

export function buildMarugame(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-M"; root.add(F); floors.M = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const KC = rooms.marugame_kitchen, LN = rooms.marugame_line, ST = rooms.marugame_seat;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const oak = mat("#fff", { map: woodTex("#c49a66", [2, 1]), r: 0.55 }), oakD = mat("#6e4a2a", { r: 0.55 });
  const beam = mat("#3e2a1c", { r: 0.7 }), steel = mat("#c4cad1", { m: 0.75, r: 0.3 });
  const plaster = mat("#f4efe4", { r: 0.95 });

  // ---------- 外殼 ----------
  box(root, 13.6, 0.4, 10.6, mat("#2a2622", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 12.6, 0.08, 9.6, mat("#fff", { map: woodTex("#b98a55", [6, 5]), r: 0.6 }), 0, 0, 0).receiveShadow = true;
  box(F, 13.6, 0.06, 1.2, mat("#fff", { map: tileTex("#9a948a", "#8a847a", "#6e6a64", 8, [8, 1]) }), 0, 0, 5.4).receiveShadow = true;
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  wall(12.8, 3.1, 0.16, plaster, 0, 1.55, -4.88);
  wall(12.8, 1.0, 0.05, oak, 0, 0.5, -4.77);
  wall(0.16, 3.1, 9.8, plaster, -6.38, 1.55, 0);
  wall(0.05, 1.0, 9.8, oak, -6.27, 0.5, 0);
  wall(0.16, 3.1, 9.8, plaster, 6.38, 1.55, 0);
  wall(0.05, 1.0, 9.8, oak, 6.27, 0.5, 0);
  // 木樑（牆頂橫樑＋柱）
  box(F, 12.8, 0.18, 0.18, beam, 0, 3.0, -4.7);
  box(F, 0.18, 0.18, 9.6, beam, -6.2, 3.0, 0); box(F, 0.18, 0.18, 9.6, beam, 6.2, 3.0, 0);
  for (const x of [-6.1, -3.0, 0.0, 3.0, 6.1]) box(F, 0.16, 2.1, 0.08, beam, x, 2.0, -4.74);
  for (const z of [-3.2, -0.6, 2.0]) { box(F, 0.08, 2.1, 0.16, beam, -6.24, 2.0, z); box(F, 0.08, 2.1, 0.16, beam, 6.24, 2.0, z); }
  // 正面：木格柵＋玻璃
  const glass = mat("#e8f2f4", { t: 0.16, r: 0.05 });
  const slat = mat("#fff", { map: woodTex("#a8764a", [4, 1]), r: 0.6 });
  for (const [x0, x1] of [[-6.3, -1.3], [1.3, 6.3]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.95, 0.16, slat, cx, 0.47, 4.8); wall(w, 1.35, 0.04, glass, cx, 1.62, 4.8); for (let x = x0 + 0.45; x < x1; x += 0.55) wall(0.06, 1.35, 0.06, oakD, x, 1.62, 4.82); }
  for (const x of [-1.3, 1.3]) wall(0.14, 2.5, 0.18, beam, x, 1.25, 4.8);
  for (const s of [-1, 1]) box(F, 1.15, 2.3, 0.04, glass, s * 0.62, 1.15, 4.8);
  // 招牌（朝外 +z 的平面，從總覽鏡頭看由左至右）
  const sg = signTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.1), mat("#fff", { map: sg, e: "#ffffff", ei: 0.35, emap: sg })); sign.position.set(0, 2.78, 4.93); F.add(sign);
  box(F, 7.4, 1.2, 0.12, mat("#e9e1cf"), 0, 2.78, 4.86);
  box(F, 7.6, 0.08, 0.2, beam, 0, 3.36, 4.88);
  // 藍色暖簾
  const noren = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.72), mat("#fff", { map: norenTex(), r: 0.9, side: THREE.DoubleSide })); noren.position.set(0, 2.0, 4.72); F.add(noren);
  box(ST, 0.06, 0.06, 2.5, beam, 0, 2.38, 4.72).rotation.y = PI / 2;
  // 入口盆栽與立牌
  for (const x of [-5.6, 5.6]) { cyl(ST, 0.22, 0.17, 0.36, mat("#7a5a3a"), x, 0.18, 4.1, 16); sph(ST, 0.4, mat("#4f8a3f", { r: 0.9 }), x, 0.76, 4.1, 1, 1.2, 1); }
  box(ST, 0.5, 0.8, 0.04, mat("#fff", { map: textTex(["本日", "営業中"], "#f7f2e6", "#1d2f5c", 160, 240, "bold 52px serif") }), -2.0, 0.4, 5.3).rotation.x = -0.15;

  // ---------- オープンキッチン（後牆） ----------
  box(KC, 12.4, 1.05, 0.9, oak, 0, 0.52, -4.25);
  box(KC, 12.5, 0.06, 1.0, mat("#e8e2d4", { r: 0.35 }), 0, 1.07, -4.25);
  // 廚房掛牌
  const kt = textTex(["打ちたて", "茹でたて"], "#1d2f5c", "#f7f2e6", 420, 150, "bold 56px serif");
  box(KC, 1.8, 0.62, 0.05, mat("#fff", { map: kt, e: "#ffffff", ei: 0.25, emap: kt }), 0.2, 2.45, -4.76);
  // 麵粉袋與麵團
  for (let i = 0; i < 3; i++) { rbox(KC, 0.42, 0.6, 0.26, 0.06, mat("#efe6cf", { r: 0.9 }), 4.4 + i * 0.5, 1.4, -4.55); box(KC, 0.3, 0.12, 0.01, mat("#1d2f5c"), 4.4 + i * 0.5, 1.45, -4.41); }
  // 吊燈
  for (const x of [-4.5, -1.5, 1.5, 4.5]) { cyl(F, 0.006, 0.006, 0.7, mat("#222"), x, 2.85, -2.6, 6); cone(F, 0.22, 0.2, mat("#f2e2c0", { e: "#ffd9a0", ei: 0.6 }), x, 2.42, -2.6).rotation.x = PI; }

  // ---------- セルフのトレーレール（左 → 右） ----------
  const RZ = -1.3;
  box(LN, 11.6, 0.9, 0.8, oak, -0.2, 0.45, RZ - 0.55);
  box(LN, 11.7, 0.05, 0.9, mat("#efe8d8", { r: 0.35 }), -0.2, 0.92, RZ - 0.55);
  // レール（兩條不鏽鋼管）
  for (const dz of [-0.12, 0.12]) { const rail = cyl(LN, 0.018, 0.018, 11.6, steel, -0.2, 0.86, RZ + dz, 10); rail.rotation.z = PI / 2; }
  for (let x = -5.8; x <= 5.4; x += 1.4) box(LN, 0.03, 0.08, 0.3, steel, x, 0.82, RZ);
  // 各站吊牌
  const tags = [[-3.2, "うどん"], [-0.9, "天ぷら"], [1.5, "おにぎり"], [3.9, "レジ"]];
  for (const [x, t] of tags) { const tx = textTex([t], "#1d2f5c", "#f7f2e6", 260, 90, "bold 52px serif"); box(LN, 0.9, 0.3, 0.03, mat("#fff", { map: tx, e: "#ffffff", ei: 0.25, emap: tx }), x, 2.25, RZ - 0.9); cyl(LN, 0.005, 0.005, 0.6, mat("#222"), x, 2.7, RZ - 0.9, 6); }

  // ---------- 薬味コーナー（右側） ----------
  box(ST, 0.9, 0.9, 2.4, oak, 5.5, 0.45, 0.9);
  box(ST, 1.0, 0.05, 2.5, mat("#efe8d8", { r: 0.35 }), 5.5, 0.92, 0.9);
  const yt = textTex(["薬味コーナー"], "#1d2f5c", "#f7f2e6", 420, 100, "bold 52px serif");
  box(ST, 0.04, 0.36, 1.6, mat("#fff", { map: yt, e: "#ffffff", ei: 0.25, emap: yt }), 6.2, 2.2, 0.9);
  // しょうが・だし
  cyl(ST, 0.1, 0.09, 0.1, mat("#f4efe2"), 5.5, 1.0, 1.55, 18); sph(ST, 0.07, mat("#efe3b8"), 5.5, 1.07, 1.55, 1, 0.5, 1);
  cyl(ST, 0.12, 0.12, 0.3, steel, 5.5, 1.1, 1.95, 20); cyl(ST, 0.02, 0.02, 0.1, mat("#333"), 5.38, 1.05, 1.95, 8).rotation.z = PI / 2;

  // ---------- 食事テーブル（前方） ----------
  const table = (cx, cz, hero) => {
    const G = hero ? ST : LN;
    box(G, 1.5, 0.06, 0.9, oak, cx, 0.72, cz);
    box(G, 0.12, 0.7, 0.12, oakD, cx, 0.36, cz);
    box(G, 0.7, 0.04, 0.5, oakD, cx, 0.03, cz);
    chair(G, cx - 0.35, cz + 0.78, PI); chair(G, cx + 0.35, cz + 0.78, PI);
    chair(G, cx - 0.35, cz - 0.78, 0); chair(G, cx + 0.35, cz - 0.78, 0);
    if (!hero) { udonBowl(G, cx - 0.25, 0.75, cz, 0.9); tray(G, cx + 0.2, 0.76, cz + 0.05); }
  };
  table(-4.6, 1.6, false); table(-2.2, 1.6, false);
  table(-4.6, 3.5, false);
  table(0.6, 2.6, true);
  table(3.2, 2.8, false);
  // 給水器
  rbox(ST, 0.6, 1.3, 0.5, 0.02, steel, -5.9, 0.65, -0.2);
  box(ST, 0.4, 0.3, 0.02, mat("#2a4a7a"), -5.9, 0.95, 0.06);
  for (const x of [-6.02, -5.78]) cyl(ST, 0.015, 0.015, 0.08, mat("#333"), x, 0.82, 0.08, 8);
  for (let i = 0; i < 5; i++) cyl(ST, 0.035, 0.03, 0.08, mat("#e6f3f8", { t: 0.4 }), -5.9, 1.34 + i * 0.02, -0.2, 14, true);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const HX = 0.6, HZ = 2.6, TY = 0.75;
  const B = {
    noodle_vat(g) { // 大釜
      cyl(g, 0.62, 0.56, 0.7, steel, 0, 0.35, 0, 32);
      tor(g, 0.62, 0.035, steel, 0, 0.7, 0).rotation.x = PI / 2;
      const bt = brothTex();
      cyl(g, 0.58, 0.58, 0.02, mat("#fff", { map: bt, r: 0.25 }), 0, 0.66, 0, 32);
      for (let i = 0; i < 9; i++) { const a = i * 0.7; const n = tor(g, 0.07, 0.016, mat("#fbf8ee"), Math.cos(a) * 0.3, 0.68, Math.sin(a) * 0.3, PI * 1.4); n.rotation.x = PI / 2; n.rotation.z = a; }
      // 湯切りざる
      const za = cyl(g, 0.2, 0.16, 0.16, mat("#d8dde2", { m: 0.6, r: 0.35 }), 0.25, 0.78, 0.1, 20, true);
      cyl(g, 0.012, 0.012, 0.5, mat("#8a6238"), 0.55, 0.95, 0.1, 8).rotation.z = -0.9;
      // 湯気
      for (let i = 0; i < 7; i++) sph(g, 0.1 + (i % 3) * 0.04, mat("#ffffff", { t: 0.28, r: 1 }), -0.3 + (i % 4) * 0.2, 0.95 + i * 0.16, -0.1 + (i % 2) * 0.2, 1, 1.3, 1);
      box(g, 0.7, 0.2, 0.02, mat("#fff", { map: textTex(["大釜"], "#1d2f5c", "#f7f2e6", 220, 70, "bold 46px serif") }), 0, 0.42, 0.6);
      hit(g, 1.4, 1.9, 1.4, 0, 0.9, 0);
    },
    noodle_prep(g) { // 手打ち作業台
      box(g, 1.8, 0.86, 0.9, oak, 0, 0.43, 0);
      box(g, 1.9, 0.06, 1.0, mat("#f3ead6", { r: 0.5 }), 0, 0.89, 0);
      // 伸ばした生地
      rbox(g, 0.8, 0.03, 0.55, 0.01, mat("#f6efd8", { r: 0.8 }), -0.35, 0.935, 0.05);
      for (let i = 0; i < 7; i++) box(g, 0.012, 0.025, 0.5, mat("#fbf8ee"), 0.25 + i * 0.035, 0.935, 0.05);
      // 麺棒
      const pin = cyl(g, 0.035, 0.035, 0.9, mat("#d8b27a", { r: 0.5 }), -0.35, 0.97, -0.28, 14); pin.rotation.z = PI / 2;
      // 包丁
      box(g, 0.36, 0.012, 0.12, steel, 0.62, 0.93, -0.3); box(g, 0.14, 0.03, 0.035, mat("#3a2a1c"), 0.86, 0.935, -0.3);
      // 粉
      for (let i = 0; i < 10; i++) sph(g, 0.012, mat("#ffffff"), -0.8 + (i % 5) * 0.08, 0.925, 0.35 - Math.floor(i / 5) * 0.06);
      hit(g, 2.0, 1.1, 1.1, 0, 0.5, 0);
    },
    tray_rail(g) { // トレー
      for (let i = 0; i < 6; i++) tray(g, 0, 0.02 + i * 0.022, 0, i % 2 ? "#7a3f24" : "#8a4a2a");
      tray(g, 0.55, 0.012, 0.02);
      hit(g, 1.2, 0.3, 0.45, 0.25, 0.1, 0);
    },
    udon_bowl(g) { // うどん
      tray(g, 0, 0.01, 0);
      udonBowl(g, -0.02, 0.02, 0, 1.15);
      // 小鉢（かしわ天など）
      cyl(g, 0.05, 0.04, 0.04, mat("#f4efe2"), 0.15, 0.04, 0.08, 16);
      hit(g, 0.5, 0.3, 0.36, 0, 0.12, 0);
    },
    tempura_shelf(g) { // 天ぷら
      box(g, 1.5, 0.03, 0.5, steel, 0, 0.02, 0);
      box(g, 1.5, 0.5, 0.02, mat("#e6f3f8", { t: 0.25 }), 0, 0.28, -0.25);
      for (const x of [-0.74, 0.74]) box(g, 0.02, 0.5, 0.5, mat("#e6f3f8", { t: 0.25 }), x, 0.28, 0);
      box(g, 1.5, 0.02, 0.5, mat("#e6f3f8", { t: 0.25 }), 0, 0.53, 0);
      tempura(g, -0.5, 0.035, 0.05, "ebi"); tempura(g, -0.2, 0.035, -0.08, "ebi");
      tempura(g, 0.1, 0.035, 0.02, "kakiage"); tempura(g, 0.35, 0.035, -0.1, "kakiage");
      tempura(g, 0.55, 0.035, 0.08, "chikuwa");
      // トング
      for (const s of [-1, 1]) { const t = box(g, 0.22, 0.008, 0.02, steel, 0.45, 0.06, 0.18); t.rotation.y = s * 0.15; }
      hit(g, 1.6, 0.65, 0.6, 0, 0.28, 0);
    },
    onigiri_shelf(g) { // おにぎり
      box(g, 1.3, 0.03, 0.5, oak, 0, 0.02, 0);
      const oni = (x, z, wrap) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.045, 3), mat("#fbfaf4", { r: 0.8 })); o.rotation.x = PI / 2; o.rotation.y = PI; o.position.set(x, 0.06, z); g.add(o); box(g, 0.04, 0.035, 0.048, mat(wrap), x, 0.055, z + 0.005); };
      oni(-0.45, 0.08, "#1f2a1a"); oni(-0.25, -0.08, "#1f2a1a"); oni(-0.05, 0.08, "#2a3a22");
      // いなり
      for (let i = 0; i < 3; i++) rbox(g, 0.12, 0.05, 0.07, 0.02, mat("#c8823a", { r: 0.6 }), 0.2 + i * 0.15, 0.06, (i % 2 ? -0.08 : 0.08));
      box(g, 0.5, 0.12, 0.01, mat("#fff", { map: textTex(["おにぎり"], "#f7f2e6", "#1d2f5c", 220, 60, "bold 40px serif") }), -0.3, 0.12, -0.25);
      hit(g, 1.4, 0.3, 0.6, 0, 0.12, 0);
    },
    marugame_register(g) { // レジ
      rbox(g, 1.2, 0.2, 0.7, 0.02, oakD, 0, 0.1, 0);
      rbox(g, 0.36, 0.3, 0.28, 0.02, mat("#2c2f36"), -0.25, 0.35, -0.08);
      const t = textTex(["お会計", "¥780"], "#12301c", "#b8ffd0", 200, 140, "bold 40px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.22), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-0.25, 0.36, 0.065); g.add(face);
      rbox(g, 0.36, 0.1, 0.34, 0.01, mat("#3a3d44"), 0.28, 0.25, 0.05);
      box(g, 0.5, 0.14, 0.02, mat("#fff", { map: textTex(["レジ"], "#1d2f5c", "#f7f2e6", 220, 70, "bold 46px serif") }), 0.25, 0.1, 0.36);
      hit(g, 1.3, 0.7, 0.8, 0, 0.3, 0);
    },
    yakumi_corner(g) { // 薬味コーナー（台全体）
      box(g, 0.8, 0.02, 1.0, mat("#efe8d8"), 0, 0.01, 0);
      for (let i = 0; i < 4; i++) cyl(g, 0.035, 0.03, 0.07, mat("#e6f3f8", { t: 0.4 }), -0.25 + i * 0.16, 0.055, -0.38, 14, true);
      box(g, 0.3, 0.12, 0.02, mat("#fff", { map: textTex(["ご自由に"], "#1d2f5c", "#f7f2e6", 220, 70, "bold 40px serif") }), 0, 0.08, 0.48);
      hit(g, 0.9, 0.4, 1.1, 0, 0.15, 0);
    },
    negi_tub(g) { // ねぎ
      cyl(g, 0.14, 0.12, 0.1, steel, 0, 0.05, 0, 22);
      for (let i = 0; i < 26; i++) { const a = i * 2.4; cyl(g, 0.009, 0.009, 0.012, mat(i % 3 ? "#5fae3a" : "#e8f0d8"), Math.cos(a) * 0.09 * ((i % 5) / 5 + 0.2), 0.105, Math.sin(a) * 0.09 * ((i % 5) / 5 + 0.2), 6); }
      const sp = box(g, 0.16, 0.006, 0.02, steel, 0.1, 0.12, 0.06); sp.rotation.y = 0.5;
      hit(g, 0.34, 0.2, 0.34, 0, 0.08, 0);
    },
    tenkasu_tub(g) { // 天かす
      cyl(g, 0.14, 0.12, 0.1, steel, 0, 0.05, 0, 22);
      for (let i = 0; i < 22; i++) { const a = i * 1.9; sph(g, 0.018, mat(i % 2 ? "#e0b25a" : "#f0d28a", { r: 0.9 }), Math.cos(a) * 0.08 * ((i % 4) / 4 + 0.2), 0.11 + (i % 3) * 0.008, Math.sin(a) * 0.08 * ((i % 4) / 4 + 0.2), 1.2, 0.7, 1); }
      hit(g, 0.34, 0.2, 0.34, 0, 0.08, 0);
    },
    marugame_return(g) { // 返却口
      box(g, 1.3, 1.0, 0.7, oak, 0, 0.5, 0);
      box(g, 1.4, 0.05, 0.78, mat("#efe8d8"), 0, 1.02, 0);
      box(g, 0.9, 0.5, 0.02, mat("#1d1f24"), 0, 0.62, 0.36);
      for (let i = 0; i < 4; i++) tray(g, -0.35, 1.06 + i * 0.022, 0.1);
      for (let i = 0; i < 3; i++) cyl(g, 0.1, 0.06, 0.07, mat("#1f2a44"), 0.35, 1.08 + i * 0.03, 0.05, 20);
      box(g, 0.8, 0.22, 0.03, mat("#fff", { map: textTex(["返却口"], "#1d2f5c", "#f7f2e6", 260, 70, "bold 46px serif"), e: "#ffffff", ei: 0.25 }), 0, 1.35, 0.3);
      hit(g, 1.5, 1.6, 0.9, 0, 0.75, 0);
    },
  };
  add("noodle_vat", "marugame_kitchen", -3.6, 1.1, -4.25, 0);
  add("noodle_prep", "marugame_kitchen", 2.2, 1.1, -4.25, 0);
  add("tray_rail", "marugame_line", -5.2, 0.87, RZ, 0);
  add("udon_bowl", "marugame_line", -3.2, 0.87, RZ, 0);
  add("tempura_shelf", "marugame_line", -0.9, 0.94, RZ - 0.5, 0);
  add("onigiri_shelf", "marugame_line", 1.5, 0.94, RZ - 0.5, 0);
  add("yakumi_corner", "marugame_seat", 5.5, 0.945, 0.9, 0);
  add("negi_tub", "marugame_seat", 5.5, 0.945, 0.55, 0);
  add("tenkasu_tub", "marugame_seat", 5.5, 0.945, 1.15, 0);
  add("marugame_register", "marugame_seat", 3.9, 0.87, RZ, 0);
  add("marugame_return", "marugame_seat", 4.9, 0, 3.9, PI);
  return { rooms, objects, floors, H, HX, HZ, TY };
}
