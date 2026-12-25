// 「餐廳 › 🍽️ 家庭餐廳」場景 v14：Saizeriya／Gusto 風ファミレス。外觀：暖綠＋紅「ファミリーレストラン」招牌、玻璃窗牆、入口受付タブレット；
// 側牆ドリンクバー（汽水機＋發光口味鈕、コーヒーマシン＋杯堆、製氷機＋玻璃杯堆＋茶包架）與スープバー；中央走道貓耳配膳ロボット；
// 4～5 組綠／陶土色卡座、奶油色桌面、吊燈；主角桌：呼び出しベル、ハンバーグ鉄板、サラダ、パフェ；入口レジ＋伝票＋薄荷糖。
// 3 個分區：famires_bar 飲料吧・湯吧區、famires_seat 卡座・機器人區、famires_food 鐵板主餐・甜點結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const GREEN = "#3f7d4e", TERRA = "#b5613f", CREAM = "#f3e6cc";

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function signTex() {
  return canvasTex(1024, 220, (c, w, h) => {
    c.fillStyle = GREEN; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f6efe0"; c.fillRect(0, h - 26, w, 26);
    c.fillStyle = TERRA; c.fillRect(0, 0, w, 18);
    c.fillStyle = "#fff"; c.font = "bold 118px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ファミリーレストラン", w / 2 + 70, h / 2 + 4);
    c.fillStyle = "#f2c14e"; c.beginPath(); c.arc(120, h / 2, 72, 0, PI * 2); c.fill();
    c.fillStyle = TERRA; c.font = "bold 50px sans-serif"; c.fillText("洋食", 120, h / 2 + 4);
  });
}
function checkerTex() {
  return tileTex("#e8d3ad", "#c9a273", "#b08a5e", 8, [7, 5], true);
}
function sodaTex() {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#f4f6f8"; c.fillRect(0, 0, w, h);
    c.fillStyle = TERRA; c.fillRect(0, 0, w, 50); c.fillStyle = "#fff"; c.font = "bold 34px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ドリンクバー", w / 2, 26);
    const cols = ["#d8342a", "#f29a2e", "#3a9a4a", "#3a6ad8", "#8a4ab8", "#2aa8b8"];
    cols.forEach((col, i) => { const x = 28 + (i % 3) * 72, y = 78 + Math.floor(i / 3) * 80; c.fillStyle = col; c.beginPath(); c.arc(x + 26, y + 26, 26, 0, PI * 2); c.fill(); c.fillStyle = "#fff"; c.font = "bold 18px sans-serif"; c.fillText(["コーラ", "オレンジ", "メロン", "ソーダ", "ぶどう", "カルピス"][i], x + 26, y + 27); });
  });
}
function robotFaceTex() {
  return canvasTex(256, 200, (c, w, h) => {
    c.fillStyle = "#16243a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#7fe0ff";
    for (const x of [80, 176]) { c.beginPath(); c.arc(x, 80, 22, 0, PI * 2); c.fill(); }
    c.strokeStyle = "#7fe0ff"; c.lineWidth = 8; c.beginPath(); c.arc(128, 110, 40, 0.2 * PI, 0.8 * PI); c.stroke();
    c.fillStyle = "#ff9ab0"; for (const x of [48, 208]) { c.beginPath(); c.arc(x, 120, 12, 0, PI * 2); c.fill(); }
  });
}
function bellTex() {
  return canvasTex(128, 128, (c, w, h) => { c.fillStyle = "#d8342a"; c.fillRect(0, 0, w, h); c.fillStyle = "#fff"; c.font = "bold 34px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("呼び出", w / 2, 46); c.fillText("し", w / 2, 86); });
}
function drinkGlass(g, x, y, z, col = "#f2a33a", h = 0.13) {
  cyl(g, 0.04, 0.034, h, mat(col, { t: 0.85, r: 0.1 }), x, y + h / 2, z, 18);
  cyl(g, 0.042, 0.042, h, mat("#ffffff", { t: 0.2, r: 0.05 }), x, y + h / 2, z, 18, true);
}

export function buildFamires(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-F"; root.add(F); floors.F = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const BR = rooms.famires_bar, ST = rooms.famires_seat, FD = rooms.famires_food;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const wood = mat("#fff", { map: woodTex("#c9a273", [2, 1]), r: 0.55 }), woodD = mat("#8a6238", { r: 0.55 });
  const cream = mat(CREAM, { r: 0.5 }), steel = mat("#c4cad1", { m: 0.75, r: 0.3 });

  // ---------- 外殼 ----------
  box(root, 14.0, 0.4, 11.0, mat("#3a3328", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 13.0, 0.08, 10.0, mat("#fff", { map: checkerTex(), r: 0.6 }), 0, 0, 0).receiveShadow = true;
  box(F, 14.0, 0.06, 1.2, mat("#fff", { map: tileTex("#b9b2a6", "#aaa398", "#8a847a", 8, [8, 1]) }), 0, 0, 5.6).receiveShadow = true;
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  const wallM = mat("#f6ecd8", { r: 0.9 }), wain = mat("#fff", { map: woodTex("#b98a55", [4, 1]), r: 0.6 });
  wall(13.2, 3.1, 0.16, wallM, 0, 1.55, -5.08);
  wall(13.2, 1.0, 0.05, wain, 0, 0.5, -4.97);
  wall(0.16, 3.1, 10.2, wallM, -6.58, 1.55, 0);
  wall(0.05, 1.0, 10.2, wain, -6.47, 0.5, 0);
  wall(0.16, 3.1, 10.2, wallM, 6.58, 1.55, 0);
  wall(0.05, 1.0, 10.2, wain, 6.47, 0.5, 0);
  // 正面玻璃窗牆
  const glass = mat("#dff0f6", { t: 0.18, r: 0.05 });
  for (const [x0, x1] of [[-6.5, -1.3], [1.3, 6.5]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.6, 0.14, mat(GREEN), cx, 0.3, 5.0); wall(w, 1.8, 0.04, glass, cx, 1.5, 5.0); for (let x = x0 + 1.2; x < x1; x += 1.2) wall(0.06, 1.8, 0.06, woodD, x, 1.5, 5.02); }
  for (const x of [-1.3, 1.3]) wall(0.12, 2.5, 0.16, woodD, x, 1.25, 5.0);
  for (const s of [-1, 1]) box(F, 1.15, 2.3, 0.04, glass, s * 0.62, 1.15, 5.0);
  const sg = signTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 1.1), mat("#fff", { map: sg, e: "#ffffff", ei: 0.45, emap: sg })); sign.position.set(0, 2.82, 5.13); sign.rotation.y = Math.PI; sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 8.2, 1.2, 0.12, mat("#2f5e3b"), 0, 2.82, 5.06);
  // 窗邊植栽
  for (const x of [-5.6, 5.6]) { cyl(ST, 0.22, 0.17, 0.36, mat(TERRA), x, 0.18, 4.4, 16); sph(ST, 0.4, mat("#4f8a3f", { r: 0.9 }), x, 0.76, 4.4, 1, 1.2, 1); }

  // ---------- ドリンクバー・スープバー（後牆） ----------
  box(BR, 7.4, 0.95, 0.9, mat("#e9dcc2"), -1.6, 0.47, -4.45);
  box(BR, 7.6, 0.06, 1.0, mat("#f7f1e4", { r: 0.3 }), -1.6, 0.97, -4.45);
  box(BR, 7.4, 0.12, 0.02, mat(GREEN), -1.6, 0.8, -3.99);
  // ドリンクバー 標題燈箱
  const db = textTex(["ドリンクバー", "DRINK BAR"], GREEN, "#fff", 520, 140, "bold 56px sans-serif");
  box(BR, 2.4, 0.6, 0.06, mat("#fff", { map: db, e: "#ffffff", ei: 0.5, emap: db }), -3.6, 2.55, -4.95);
  // 汽水機背板
  const sd = sodaTex();
  box(BR, 1.5, 1.1, 0.5, mat("#e6eaee", { r: 0.3 }), -3.9, 1.55, -4.65);
  box(BR, 1.36, 0.96, 0.01, mat("#fff", { map: sd, e: "#ffffff", ei: 0.35, emap: sd }), -3.9, 1.58, -4.39);
  for (let i = 0; i < 4; i++) { box(BR, 0.05, 0.14, 0.08, mat("#2b2f36"), -4.4 + i * 0.33, 1.12, -4.36); }
  box(BR, 1.3, 0.03, 0.22, steel, -3.9, 1.0, -4.3);
  // コーヒーマシン
  rbox(BR, 1.0, 0.9, 0.55, 0.03, mat("#2c2f36", { r: 0.35 }), -1.7, 1.45, -4.62);
  box(BR, 0.7, 0.3, 0.01, mat("#fff", { map: textTex(["コーヒー"], "#1b1d22", "#f2c14e", 240, 100, "bold 44px sans-serif"), e: "#ffffff", ei: 0.3 }), -1.7, 1.72, -4.34);
  for (const x of [-1.85, -1.55]) cyl(BR, 0.025, 0.02, 0.1, steel, x, 1.38, -4.36, 12);
  box(BR, 0.8, 0.02, 0.25, steel, -1.7, 1.02, -4.36);
  for (let i = 0; i < 5; i++) cyl(BR, 0.05, 0.04, 0.06, mat("#f7f4ee"), -0.95, 1.03 + i * 0.055, -4.5, 16);
  // 製氷機
  rbox(BR, 0.9, 1.0, 0.6, 0.03, steel, 0.0, 1.5, -4.6);
  box(BR, 0.6, 0.4, 0.02, mat("#1f2328"), 0.0, 1.35, -4.29);
  box(BR, 0.5, 0.12, 0.01, mat("#fff", { map: textTex(["ICE"], "#1f2328", "#bfe6ff", 160, 60, "bold 40px sans-serif") }), 0.0, 1.78, -4.29);
  // 玻璃杯堆＋茶包架
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) cyl(BR, 0.045, 0.04, 0.12, mat("#e6f3f8", { t: 0.35, r: 0.05 }), 0.75 + k * 0.12, 1.06 + i * 0.03, -4.45, 16, true);
  box(BR, 0.5, 0.3, 0.25, wood, 1.45, 1.15, -4.5);
  for (let i = 0; i < 4; i++) box(BR, 0.09, 0.12, 0.01, mat(["#d8b26a", "#c86a4a", "#8ab86a", "#d8c8a0"][i]), 1.27 + i * 0.12, 1.2, -4.37);
  // スープバー
  box(BR, 1.6, 0.02, 0.6, mat("#3a3a3e"), 3.6, 1.0, -4.45);
  for (const x of [3.25, 3.95]) { cyl(BR, 0.26, 0.24, 0.26, steel, x, 1.14, -4.45, 24); cyl(BR, 0.25, 0.25, 0.02, mat(x < 3.5 ? "#e8a84a" : "#f1e3c0"), x, 1.27, -4.45, 24); const lid = sph(BR, 0.26, mat("#dfe6ea", { t: 0.35, m: 0.3 }), x, 1.28, -4.45, 1, 0.45, 1); lid.rotation.x = -0.3; }
  for (let i = 0; i < 4; i++) cyl(BR, 0.07, 0.05, 0.05, mat("#f7f4ee"), 4.55, 1.0 + i * 0.045, -4.4, 16);
  const sb = textTex(["スープバー"], TERRA, "#fff", 360, 110, "bold 56px sans-serif");
  box(BR, 1.5, 0.45, 0.06, mat("#fff", { map: sb, e: "#ffffff", ei: 0.45, emap: sb }), 3.6, 2.45, -4.95);

  // ---------- 卡座 ----------
  const booth = (cx, cz, hero, col) => {
    const G = hero ? FD : ST;
    rbox(G, 1.5, 0.05, 0.9, 0.02, cream, cx, 0.72, cz);
    cyl(G, 0.08, 0.1, 0.7, steel, cx, 0.35, cz, 14);
    for (const s of [-1, 1]) {
      box(G, 1.6, 0.4, 0.5, woodD, cx, 0.2, cz + s * 0.78);
      rbox(G, 1.6, 0.1, 0.5, 0.04, mat(col, { r: 0.8 }), cx, 0.45, cz + s * 0.78);
      rbox(G, 1.6, 0.6, 0.12, 0.05, mat(col, { r: 0.8 }), cx, 0.75, cz + s * 1.04);
    }
    for (const s of [-1, 1]) box(G, 0.05, 0.5, 2.2, wood, cx + s * 0.95, 0.95, cz);
    cyl(G, 0.006, 0.006, 0.6, mat("#333"), cx, 2.9, cz, 6);
    sph(G, 0.16, mat("#fff1d0", { e: "#ffd28a", ei: 0.9, r: 0.4 }), cx, 2.5, cz);
    if (!hero) {
      drinkGlass(G, cx - 0.3, 0.745, cz + 0.1, "#c8642a"); drinkGlass(G, cx + 0.3, 0.745, cz - 0.1, "#f2c14e");
      cyl(G, 0.12, 0.1, 0.02, mat("#f7f4ee"), cx, 0.755, cz, 22);
      rbox(G, 0.16, 0.2, 0.02, 0.005, mat("#fff", { map: textTex(["MENU"], GREEN, "#fff", 120, 160, "bold 30px sans-serif") }), cx + 0.5, 0.85, cz - 0.3).rotation.x = -0.2;
    }
  };
  booth(-4.6, -2.6, false, GREEN);
  booth(-4.6, 0.0, false, TERRA);
  booth(-4.6, 2.6, false, GREEN);
  booth(4.4, -2.4, false, TERRA);
  booth(4.4, 2.4, true, GREEN);
  // 中央小圓桌
  for (const [x, z] of [[0.2, -1.6], [0.2, 2.6]]) {
    cyl(ST, 0.5, 0.5, 0.05, cream, x, 0.72, z, 28); cyl(ST, 0.07, 0.09, 0.7, steel, x, 0.35, z, 14);
    for (const s of [-1, 1]) { cyl(ST, 0.04, 0.05, 0.44, woodD, x + s * 0.8, 0.22, z, 10); cyl(ST, 0.2, 0.19, 0.07, mat(s > 0 ? GREEN : TERRA, { r: 0.8 }), x + s * 0.8, 0.47, z, 18); }
    drinkGlass(ST, x, 0.745, z, "#e08a3a");
  }

  // ---------- 入口：レジ ----------
  // （受付タブレット與ロボット、桌上物品為可點擊物件）

  const HX = 4.4, HZ = 2.4, TY = 0.745;
  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const B = {
    drink_bar(g) { // 汽水機出杯區的杯子
      drinkGlass(g, -0.2, 0, 0.05, "#6a3a1a", 0.14); drinkGlass(g, 0.15, 0, -0.02, "#f29a2e", 0.14);
      hit(g, 1.7, 1.3, 0.9, 0, 0.55, -0.25);
    },
    coffee_machine(g) {
      cyl(g, 0.045, 0.035, 0.07, mat("#f7f4ee"), 0, 0.035, 0.1, 16);
      cyl(g, 0.038, 0.038, 0.01, mat("#4a2a14"), 0, 0.068, 0.1, 16);
      hit(g, 1.2, 1.1, 0.9, 0, 0.45, -0.2);
    },
    ice_dispenser(g) {
      drinkGlass(g, 0, 0, 0.05, "#e8f4fa", 0.12);
      for (const [dx, dz] of [[-0.01, 0.0], [0.012, 0.01]]) box(g, 0.025, 0.025, 0.025, mat("#ffffff", { t: 0.7 }), dx, 0.1, 0.05 + dz);
      hit(g, 1.1, 1.2, 0.9, 0, 0.5, -0.2);
    },
    soup_bar(g) {
      const l = cyl(g, 0.012, 0.012, 0.3, steel, 0.1, 0.16, 0.1, 8); l.rotation.z = 0.5;
      cyl(g, 0.07, 0.05, 0.06, mat("#f7f4ee"), -0.25, 0.03, 0.12, 18);
      cyl(g, 0.06, 0.06, 0.005, mat("#e8a84a"), -0.25, 0.055, 0.12, 18);
      hit(g, 1.8, 0.8, 0.9, 0, 0.25, -0.15);
    },
    delivery_robot(g) { // 貓耳配膳ロボット
      const body = mat("#f4f6f8", { r: 0.35 }), navy = mat("#1f3358", { r: 0.4 });
      rbox(g, 0.5, 0.18, 0.46, 0.08, navy, 0, 0.12, 0);
      for (const s of [-1, 1]) { const wh = cyl(g, 0.07, 0.07, 0.04, mat("#111"), s * 0.26, 0.07, 0.05, 16); wh.rotation.z = PI / 2; }
      cyl(g, 0.16, 0.2, 0.75, body, 0, 0.58, 0, 24);
      box(g, 0.3, 0.5, 0.02, navy, 0, 0.55, 0.17);
      // 托盤層
      for (const y of [0.62, 0.98]) { rbox(g, 0.62, 0.025, 0.5, 0.01, body, 0, y, 0.02); }
      // 托盤上的餐點
      cyl(g, 0.12, 0.1, 0.03, mat("#2a2a2c", { m: 0.4 }), -0.12, 1.01, 0.02, 20);
      sph(g, 0.08, mat("#6e3b1e", { r: 0.6 }), -0.12, 1.05, 0.02, 1, 0.45, 1);
      cyl(g, 0.1, 0.08, 0.03, mat("#f7f4ee"), 0.15, 0.65, 0.02, 20);
      sph(g, 0.07, mat("#7fbf4a"), 0.15, 0.68, 0.02, 1, 0.5, 1);
      // 頭＋貓耳＋笑臉螢幕
      rbox(g, 0.42, 0.34, 0.36, 0.12, body, 0, 1.2, 0);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.25), mat("#fff", { map: robotFaceTex(), e: "#ffffff", ei: 0.6, emap: robotFaceTex() })); face.position.set(0, 1.2, 0.185); g.add(face);
      for (const s of [-1, 1]) { const ear = cone(g, 0.08, 0.16, body, s * 0.14, 1.44, 0); ear.rotation.z = -s * 0.2; const inner = cone(g, 0.045, 0.1, mat("#ffb0c0"), s * 0.14, 1.43, 0.03); inner.rotation.z = -s * 0.2; }
      hit(g, 0.75, 1.6, 0.65, 0, 0.78, 0);
    },
    famires_bell(g) {
      cyl(g, 0.07, 0.08, 0.03, mat("#2a2a2c"), 0, 0.015, 0, 22);
      const t = bellTex();
      cyl(g, 0.055, 0.06, 0.025, mat("#fff", { map: t, e: "#ffffff", ei: 0.25, emap: t }), 0, 0.042, 0, 22);
      hit(g, 0.2, 0.1, 0.2, 0, 0.04, 0);
    },
    famires_waiting(g) { // 受付タブレット・順番待ち
      box(g, 0.5, 1.0, 0.4, mat("#e9dcc2"), 0, 0.5, 0);
      const t = textTex(["受付", "順番待ち", "3組"], GREEN, "#fff", 220, 300, "bold 52px sans-serif");
      const scr = rbox(g, 0.42, 0.56, 0.03, 0.01, mat("#1c1f24"), 0, 1.25, 0); scr.rotation.x = -0.2;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.52), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(0, 1.25, 0.02); face.rotation.x = -0.2; g.add(face);
      box(g, 0.06, 0.25, 0.06, steel, 0, 1.0, -0.05);
      hit(g, 0.6, 1.6, 0.5, 0, 0.8, 0);
    },
    hamburg_steak(g) { // ハンバーグ鉄板
      rbox(g, 0.4, 0.022, 0.3, 0.01, wood, 0, 0.011, 0);
      cyl(g, 0.17, 0.15, 0.035, mat("#1c1c1e", { m: 0.55, r: 0.4 }), 0, 0.04, 0, 28);
      box(g, 0.14, 0.018, 0.035, mat("#1c1c1e", { m: 0.4 }), 0.23, 0.045, 0);
      sph(g, 0.095, mat("#6b3a1c", { r: 0.5 }), -0.035, 0.075, 0.0, 1.2, 0.55, 1.0);
      sph(g, 0.08, mat("#4a2612", { r: 0.25 }), -0.035, 0.1, 0.0, 1.15, 0.22, 0.95);
      sph(g, 0.055, mat("#fbfaf4"), 0.085, 0.062, 0.06, 1.25, 0.22, 1.05); sph(g, 0.024, mat("#f4b82a"), 0.085, 0.072, 0.06);
      for (let i = 0; i < 5; i++) sph(g, 0.012, mat("#f4d24a"), 0.07 + (i % 3) * 0.024, 0.062, -0.07 + Math.floor(i / 3) * 0.024);
      for (let i = 0; i < 3; i++) sph(g, 0.024, mat("#4f8a3a"), -0.11 + i * 0.025, 0.062, -0.085, 1, 0.8, 1);
      hit(g, 0.52, 0.14, 0.34, 0.04, 0.06, 0);
    },
    famires_salad(g) {
      cyl(g, 0.11, 0.06, 0.06, mat("#f7f4ee", { r: 0.3 }), 0, 0.03, 0, 22);
      for (let i = 0; i < 8; i++) { const a = i * 0.8; sph(g, 0.035, mat(i % 3 === 0 ? "#8fcf4f" : i % 3 === 1 ? "#6aaa3c" : "#b8dc7a", { r: 0.7 }), Math.cos(a) * 0.05, 0.065 + (i % 2) * 0.015, Math.sin(a) * 0.045, 1.2, 0.5, 1); }
      sph(g, 0.02, mat("#d8342a"), 0.02, 0.09, 0.01); sph(g, 0.018, mat("#f2c14e"), -0.03, 0.088, -0.02);
      hit(g, 0.28, 0.14, 0.26, 0, 0.06, 0);
    },
    parfait_glass(g) {
      cyl(g, 0.06, 0.025, 0.05, mat("#e6f3f8", { t: 0.35 }), 0, 0.025, 0, 18);
      cyl(g, 0.065, 0.06, 0.2, mat("#f6e2c8", { t: 0.55, r: 0.1 }), 0, 0.15, 0, 22);
      cyl(g, 0.058, 0.055, 0.06, mat("#6a3a22"), 0, 0.09, 0, 20);
      cyl(g, 0.06, 0.058, 0.05, mat("#f4c6d0"), 0, 0.15, 0, 20);
      sph(g, 0.055, mat("#fffaf2"), 0, 0.26, 0, 1, 0.7, 1);
      sph(g, 0.02, mat("#d8242a"), 0.01, 0.3, 0);
      sph(g, 0.018, mat("#f2c14e"), -0.03, 0.28, 0.02);
      const sp = cyl(g, 0.004, 0.004, 0.16, steel, 0.04, 0.3, -0.01, 6); sp.rotation.z = -0.3;
      hit(g, 0.18, 0.36, 0.18, 0, 0.17, 0);
    },
    famires_register(g) {
      rbox(g, 1.4, 1.0, 0.6, 0.02, wood, 0, 0.5, 0);
      box(g, 1.5, 0.05, 0.68, cream, 0, 1.02, 0);
      rbox(g, 0.34, 0.28, 0.26, 0.02, mat("#2c2f36"), -0.35, 1.19, -0.05);
      const t = textTex(["お会計", "¥2,140"], "#12301c", "#b8ffd0", 200, 140, "bold 40px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.21), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-0.35, 1.2, 0.085); g.add(face);
      // 伝票
      box(g, 0.1, 0.004, 0.18, mat("#fff", { map: textTex(["伝票", "|||||"], "#fffdf6", "#222", 100, 180, "bold 30px sans-serif") }), 0.15, 1.048, 0.08);
      cyl(g, 0.07, 0.05, 0.04, mat("#e8eef2", { t: 0.6 }), 0.45, 1.065, 0.1, 18);
      for (let i = 0; i < 6; i++) sph(g, 0.014, mat(i % 2 ? "#f4f4f4" : "#bfe6c8"), 0.45 + Math.cos(i) * 0.035, 1.085, 0.1 + Math.sin(i) * 0.03);
      box(g, 0.5, 0.16, 0.02, mat("#fff", { map: textTex(["レジ"], GREEN, "#fff", 240, 80, "bold 50px sans-serif"), e: "#ffffff", ei: 0.3 }), 0.3, 0.8, 0.31);
      hit(g, 1.6, 1.4, 0.8, 0, 0.65, 0);
    },
  };
  add("drink_bar", "famires_bar", -3.9, 1.0, -4.2, 0);
  add("coffee_machine", "famires_bar", -1.7, 1.0, -4.2, 0);
  add("ice_dispenser", "famires_bar", 0.0, 1.0, -4.2, 0);
  add("soup_bar", "famires_bar", 3.6, 1.0, -4.3, 0);
  add("delivery_robot", "famires_seat", -0.9, 0, 0.6, 0.4);
  add("famires_bell", "famires_seat", HX + 0.45, TY, HZ - 0.3, 0);
  add("famires_waiting", "famires_seat", -2.2, 0, 4.2, 0.2);
  add("hamburg_steak", "famires_food", HX - 0.15, TY, HZ + 0.02, 0);
  add("famires_salad", "famires_food", HX - 0.52, TY, HZ - 0.22, 0);
  add("parfait_glass", "famires_food", HX + 0.42, TY, HZ + 0.2, 0);
  add("famires_register", "famires_food", 4.6, 0, 4.2, PI);
  return { rooms, objects, floors, H };
}
