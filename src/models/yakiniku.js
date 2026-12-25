// 「餐廳 › 🥩 燒肉店」場景 v14：焼肉ライク風一人燒肉店。外觀：黑底紅金「焼肉 炭火」招牌、暖色木格柵入口、黑色暖簾；
// 左排：一人焼肉カウンター（每席內嵌無煙ロースター、抽屜、桌上調味料、點餐パネル）；右排：3 組團體ボックス席（深木隔板、桌上烤爐、上方垂吊銀色ダクト）；
// 後牆：發光肉品菜單燈箱（カルビ・ハラミ・タン塩・焼肉セット）＋備餐出菜口；入口旁：紙エプロン架與お会計レジ（薄荷糖小碟）。
// 3 個分區：yakiniku_grill 烤網・抽煙區、yakiniku_meat 肉盤・沾醬區、yakiniku_service 自助・結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function slatTex(base = "#c8945c") {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#5a3a1e"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { c.fillStyle = base; c.fillRect(x + 3, 0, 11, h); c.fillStyle = "rgba(255,230,190,.25)"; c.fillRect(x + 4, 0, 2, h); }
  }, [4, 1]);
}
function emberTex() {
  return canvasTex(128, 128, (c, w, h) => {
    c.fillStyle = "#3a0e04"; c.fillRect(0, 0, w, h);
    let s = 3; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 70; i++) { c.fillStyle = ["#ff5a1a", "#ff8a2a", "#ffb347", "#ffd27a", "#7a1a08"][i % 5]; c.beginPath(); c.arc(rnd() * w, rnd() * h, 3 + rnd() * 6, 0, PI * 2); c.fill(); }
  });
}
function signTex() {
  return canvasTex(1024, 220, (c, w, h) => {
    c.fillStyle = "#111113"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#b3201a"; c.fillRect(0, 0, 26, h); c.fillRect(w - 26, 0, 26, h);
    c.strokeStyle = "#d8b25a"; c.lineWidth = 8; c.strokeRect(40, 14, w - 80, h - 28);
    c.fillStyle = "#e8c878"; c.font = "bold 140px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("焼肉 炭火", w / 2 + 40, h / 2 + 8);
    c.fillStyle = "#b3201a"; c.fillRect(70, 50, 110, 120);
    c.fillStyle = "#fff"; c.font = "bold 46px serif"; c.fillText("一人", 125, 90); c.fillText("焼肉", 125, 136);
  });
}
function norenTex() {
  return canvasTex(512, 200, (c, w, h) => {
    c.fillStyle = "#161618"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c878"; c.font = "bold 96px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("焼肉", w / 2, h / 2 + 4);
    c.fillStyle = "#161618"; for (let i = 1; i < 4; i++) c.fillRect(i * w / 4 - 3, h * 0.55, 6, h);
  });
}
function menuTex() {
  return canvasTex(1024, 300, (c, w, h) => {
    c.fillStyle = "#141416"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c878"; c.fillRect(0, 0, w, 8); c.fillRect(0, h - 8, w, 8);
    const items = [["カルビ", "¥690"], ["ハラミ", "¥750"], ["タン塩", "¥890"], ["焼肉セット", "¥1,180"]];
    items.forEach(([n, p], i) => {
      const x = 16 + i * 250;
      c.fillStyle = "#2a1a16"; c.fillRect(x, 24, 236, 252);
      c.fillStyle = i % 2 ? "#c8453a" : "#b8352c"; c.beginPath(); c.ellipse(x + 118, 110, 86, 50, 0, 0, PI * 2); c.fill();
      c.strokeStyle = "#f3d9d0"; c.lineWidth = 5; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + 50, 110 + k * 16); c.lineTo(x + 186, 104 + k * 16); c.stroke(); }
      c.fillStyle = "#fff4dc"; c.font = "bold 52px sans-serif"; c.textAlign = "center"; c.fillText(n, x + 118, 205);
      c.fillStyle = "#e8c878"; c.font = "bold 36px sans-serif"; c.fillText(p, x + 118, 252);
    });
  });
}
function panelTex() {
  return canvasTex(256, 180, (c, w, h) => {
    c.fillStyle = "#fff8ee"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#b3201a"; c.fillRect(0, 0, w, 34); c.fillStyle = "#fff"; c.font = "bold 24px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ご注文 焼肉", w / 2, 18);
    ["カルビ", "ハラミ", "タン塩", "ご飯"].forEach((t, i) => { const x = 10 + (i % 2) * 120, y = 46 + Math.floor(i / 2) * 64; c.fillStyle = "#f6dfc0"; c.fillRect(x, y, 112, 54); c.fillStyle = "#2a1a10"; c.font = "bold 26px sans-serif"; c.fillText(t, x + 56, y + 28); });
  });
}
function apronTex() {
  return canvasTex(160, 200, (c, w, h) => {
    c.fillStyle = "#fbf7ee"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#b3201a"; c.font = "bold 40px serif"; c.textAlign = "center"; c.fillText("焼肉", w / 2, 90);
    c.fillStyle = "#555"; c.font = "bold 26px sans-serif"; c.fillText("エプロン", w / 2, 135);
  });
}

// 內嵌無煙ロースター：黑色框、發光炭火、烤網條
function roaster(g, x, y, z, w = 0.46, d = 0.36, ember) {
  box(g, w + 0.08, 0.03, d + 0.08, mat("#1b1b1d", { m: 0.5, r: 0.4 }), x, y + 0.005, z);
  box(g, w, 0.02, d, mat("#fff", { map: ember, e: "#ff6a22", ei: 1.3, emap: ember }), x, y + 0.012, z);
  const n = Math.round(w / 0.035);
  for (let i = 0; i <= n; i++) { const b = cyl(g, 0.005, 0.005, d, mat("#9aa0a6", { m: 0.8, r: 0.3 }), x - w / 2 + (i * w) / n, y + 0.03, z, 6); b.rotation.x = PI / 2; }
}
function duct(g, x, z, top = 3.15, bottom = 1.55) {
  const steel = mat("#b9c0c7", { m: 0.8, r: 0.28 }), dark = mat("#2a2c30", { m: 0.5, r: 0.4 });
  cyl(g, 0.11, 0.11, top - bottom - 0.25, steel, x, (top + bottom + 0.25) / 2, z, 20);
  cyl(g, 0.3, 0.12, 0.26, dark, x, bottom + 0.12, z, 24);
  cyl(g, 0.31, 0.31, 0.03, steel, x, bottom, z, 24);
  cyl(g, 0.13, 0.13, 0.05, dark, x, top - 0.02, z, 20);
}
function stool(g, x, z, col = "#2b2b2e") {
  cyl(g, 0.035, 0.045, 0.44, mat("#1a1a1c", { m: 0.4 }), x, 0.22, z, 12);
  cyl(g, 0.19, 0.18, 0.06, mat(col, { r: 0.7 }), x, 0.47, z, 20);
  cyl(g, 0.2, 0.2, 0.015, mat("#3a3a3e", { m: 0.6 }), x, 0.012, z, 20);
}
function beefSlice(g, x, y, z, rot = 0, col = "#c8403a") {
  const s = rbox(g, 0.15, 0.014, 0.09, 0.005, mat(col, { r: 0.45 }), x, y, z); s.rotation.y = rot;
  for (const k of [-0.02, 0.015]) { const f = box(g, 0.11, 0.003, 0.008, mat("#f6e6df"), x, y + 0.007, z); f.rotation.y = rot; f.position.x += Math.sin(rot) * k; f.position.z += Math.cos(rot) * k; }
  return s;
}

export function buildYakiniku(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-Y"; root.add(F); floors.Y = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const GR = rooms.yakiniku_grill, MT = rooms.yakiniku_meat, SV = rooms.yakiniku_service;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const oak = mat("#fff", { map: woodTex("#b98a55", [2, 1]), r: 0.55 }), oakD = mat("#6e4a2a", { r: 0.55 });
  const charcoal = mat("#2a2b2f", { r: 0.8 }), darkWood = mat("#3b2a20", { r: 0.6 });
  const slat = mat("#fff", { map: slatTex("#c8945c"), r: 0.6 });
  const steel = mat("#b9c0c7", { m: 0.8, r: 0.28 });
  const ember = emberTex();

  // ---------- 外殼 ----------
  box(root, 13.6, 0.4, 10.6, mat("#1c1d21", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 12.6, 0.08, 9.6, mat("#fff", { map: woodTex("#7a5234", [6, 5]), r: 0.6 }), 0, 0, 0).receiveShadow = true;
  box(F, 13.6, 0.06, 1.2, mat("#fff", { map: tileTex("#4a4a4e", "#3e3e42", "#2c2c30", 8, [8, 1]) }), 0, 0, 5.4).receiveShadow = true;
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  const wallM = mat("#3a3b40", { r: 0.9 }), lower = mat("#26272b", { r: 0.85 });
  wall(12.8, 3.1, 0.16, wallM, 0, 1.55, -4.88);
  wall(12.8, 1.1, 0.05, lower, 0, 0.55, -4.77);
  wall(0.16, 3.1, 9.8, wallM, -6.38, 1.55, 0);
  wall(0.05, 1.1, 9.8, mat("#fff", { map: woodTex("#8a5a34", [4, 1]), r: 0.6 }), -6.27, 0.55, 0);
  wall(0.16, 3.1, 9.8, wallM, 6.38, 1.55, 0);
  wall(0.05, 1.1, 9.8, lower, 6.27, 0.55, 0);
  // 正面：暖色木格柵＋玻璃
  const glass = mat("#ffd9a0", { t: 0.16, r: 0.05 });
  for (const [x0, x1] of [[-6.3, -1.3], [1.3, 6.3]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.95, 0.16, slat, cx, 0.47, 4.8); wall(w, 1.35, 0.04, glass, cx, 1.62, 4.8); for (let x = x0 + 0.4; x < x1; x += 0.5) wall(0.05, 1.35, 0.06, oakD, x, 1.62, 4.82); }
  for (const x of [-1.3, 1.3]) wall(0.12, 2.5, 0.18, mat("#1a1a1c"), x, 1.25, 4.8);
  for (const s of [-1, 1]) box(F, 1.15, 2.3, 0.04, glass, s * 0.62, 1.15, 4.8);
  // 招牌
  const sg = signTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.1), mat("#fff", { map: sg, e: "#ffffff", ei: 0.4, emap: sg })); sign.position.set(0, 2.78, 4.93); sign.rotation.y = Math.PI; sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 7.4, 1.2, 0.12, mat("#0c0c0e"), 0, 2.78, 4.86);
  box(F, 7.4, 0.04, 0.16, mat("#b3201a", { e: "#b3201a", ei: 0.4 }), 0, 2.2, 4.88);
  // 黑色暖簾
  const noren = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.72), mat("#fff", { map: norenTex(), r: 0.9, side: THREE.DoubleSide })); noren.position.set(0, 2.0, 4.72); F.add(noren);
  // 入口：鞋櫃、盆栽、立牌
  rbox(SV, 1.3, 1.0, 0.4, 0.02, darkWood, -5.3, 0.5, 4.0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) box(SV, 0.28, 0.26, 0.01, mat("#2a1d14"), -5.78 + j * 0.32, 0.2 + i * 0.3, 4.21);
  cyl(SV, 0.22, 0.17, 0.36, mat("#3a3a3e"), 5.6, 0.18, 4.1, 16); sph(SV, 0.4, mat("#3f7a3a", { r: 0.9 }), 5.6, 0.76, 4.1, 1, 1.2, 1);
  box(SV, 0.5, 0.8, 0.04, mat("#fff", { map: textTex(["本日", "営業中"], "#111113", "#e8c878", 160, 240, "bold 52px serif") }), -2.0, 0.4, 5.3).rotation.x = -0.15;

  // ---------- 後牆：菜單燈箱＋備餐出菜口 ----------
  const mb = menuTex();
  box(GR, 7.2, 1.25, 0.06, mat("#0c0c0e"), -1.2, 2.25, -4.76);
  box(GR, 7.0, 1.12, 0.01, mat("#fff", { map: mb, e: "#ffffff", ei: 0.55, emap: mb }), -1.2, 2.25, -4.72);
  // 出菜口（右側後牆）
  box(MT, 2.6, 1.1, 0.08, mat("#111113"), 4.6, 1.75, -4.74);
  box(MT, 2.3, 0.8, 0.02, mat("#f4e2c0", { e: "#ffd9a0", ei: 0.5 }), 4.6, 1.72, -4.69);
  box(MT, 2.8, 0.08, 0.5, steel, 4.6, 1.26, -4.5);
  for (let i = 0; i < 3; i++) { rbox(MT, 0.42, 0.04, 0.26, 0.01, mat("#f4f1ea"), 3.8 + i * 0.8, 1.32, -4.5); beefSlice(MT, 3.8 + i * 0.8, 1.35, -4.5, 0.2, i === 1 ? "#b8352c" : "#c8403a"); }
  box(MT, 2.4, 0.3, 0.02, mat("#fff", { map: textTex(["お肉 受け取り口"], "#b3201a", "#fff4dc", 400, 60, "bold 40px sans-serif"), e: "#ffffff", ei: 0.3 }), 4.6, 2.45, -4.7);

  // ---------- 左排：一人焼肉カウンター ----------
  const CX = -4.55;
  box(GR, 1.0, 0.72, 7.0, darkWood, CX, 0.36, -0.3);
  box(GR, 1.15, 0.06, 7.1, oak, CX, 0.75, -0.3);
  const seats = [-3.0, -1.65, -0.3, 1.05, 2.4];
  for (const z of seats) {
    roaster(GR, CX + 0.05, 0.78, z, 0.5, 0.4, ember);
    stool(GR, CX + 1.05, z, "#7a1f1a");
    // 抽屜把手
    box(GR, 0.02, 0.12, 0.5, mat("#2a2a2c"), CX + 0.51, 0.55, z);
    box(GR, 0.03, 0.02, 0.16, steel, CX + 0.53, 0.55, z);
    // 桌上小物：醬料瓶、水杯
    cyl(GR, 0.03, 0.03, 0.12, mat("#5a2a14"), CX - 0.38, 0.84, z - 0.32, 12);
    cyl(GR, 0.035, 0.03, 0.09, mat("#d8eef5", { t: 0.5 }), CX - 0.38, 0.825, z + 0.34, 14);
    // 隔板
    box(GR, 0.9, 0.42, 0.04, mat("#2a2b2f"), CX - 0.05, 1.0, z + 0.67);
  }
  // 一人カウンター上方吊燈
  for (const z of seats) { cyl(GR, 0.006, 0.006, 0.6, mat("#111"), CX, 2.9, z, 6); cyl(GR, 0.05, 0.18, 0.16, mat("#f2c27a", { e: "#ffb45a", ei: 0.9 }), CX, 2.52, z, 18); }

  // ---------- 右排：團體ボックス席 ×3（含ダクト） ----------
  const booth = (cx, cz, hero) => {
    const G = hero ? MT : GR;
    box(G, 1.7, 0.06, 1.0, oak, cx, 0.72, cz);
    box(G, 0.25, 0.7, 0.25, darkWood, cx, 0.36, cz);
    for (const s of [-1, 1]) { box(G, 1.8, 0.42, 0.44, darkWood, cx, 0.21, cz + s * 0.8); rbox(G, 1.8, 0.08, 0.44, 0.03, mat("#5a1c18", { r: 0.8 }), cx, 0.46, cz + s * 0.8); box(G, 1.8, 0.55, 0.06, darkWood, cx, 0.74, cz + s * 1.03); }
    for (const s of [-1, 1]) { box(G, 0.06, 1.6, 2.4, darkWood, cx + s * 1.15, 0.8, cz); box(G, 0.08, 0.04, 2.4, oakD, cx + s * 1.15, 1.62, cz); }
    duct(G, cx, cz);
    if (!hero) {
      roaster(G, cx, 0.75, cz, 0.56, 0.42, ember);
      rbox(G, 0.3, 0.03, 0.2, 0.01, mat("#f4f1ea"), cx - 0.62, 0.765, cz + 0.2); beefSlice(G, cx - 0.62, 0.79, cz + 0.2, 0.1);
      cyl(G, 0.07, 0.05, 0.06, mat("#f4efe6"), cx + 0.62, 0.78, cz - 0.2, 18);
    }
  };
  booth(3.6, -2.6, false);
  booth(3.6, 0.0, false);
  booth(3.6, 2.6, true);
  booth(-0.3, -1.2, false);
  booth(-0.3, 1.6, false);
  // 中央走道：服務推車與醬料架
  rbox(SV, 0.7, 0.8, 0.5, 0.02, steel, -0.6, 0.4, -3.6);
  for (const y of [0.3, 0.6]) box(SV, 0.66, 0.02, 0.46, mat("#d8dde2", { m: 0.6 }), -0.6, y, -3.6);
  for (let i = 0; i < 3; i++) rbox(SV, 0.18, 0.05, 0.18, 0.01, mat("#f4f1ea"), -0.8 + i * 0.2, 0.83, -3.6);
  for (const [x, z] of [[-1.2, 3.6], [0.4, 3.4]]) { cyl(SV, 0.32, 0.32, 0.72, oak, x, 0.36, z, 24); cyl(SV, 0.34, 0.34, 0.03, oakD, x, 0.73, z, 24); stool(SV, x + 0.55, z + 0.2); stool(SV, x - 0.55, z - 0.2); }

  // ---------- 主角桌（右前ボックス席） ----------
  const HX = 3.6, HZ = 2.6, TY = 0.75;
  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const B = {
    grill_net(g) { // 主角桌的烤網（含下方發光炭火）
      roaster(g, 0, 0, 0, 0.6, 0.44, ember);
      beefSlice(g, -0.08, 0.045, 0.02, 0.2); beefSlice(g, 0.1, 0.045, -0.04, -0.3, "#a8322a");
      hit(g, 0.74, 0.12, 0.58, 0, 0.04, 0);
    },
    exhaust_duct(g) { hit(g, 0.7, 1.7, 0.7, 0, -0.85, 0); }, // ダクト本體在場景中，從上方垂下
    yakiniku_tongs(g) {
      for (const s of [-1, 1]) { const a = box(g, 0.012, 0.006, 0.26, steel, s * 0.012, 0.004, 0); a.rotation.y = s * 0.06; const tip = rbox(g, 0.03, 0.005, 0.06, 0.002, steel, s * 0.026, 0.004, 0.15); tip.rotation.y = s * 0.06; }
      cyl(g, 0.008, 0.008, 0.02, mat("#222"), 0, 0.004, -0.12, 8);
      hit(g, 0.12, 0.05, 0.36, 0, 0.01, 0.02);
    },
    yakiniku_tablet(g) {
      box(g, 0.05, 0.2, 0.16, mat("#2a2a2c"), 0, 0.1, -0.06).rotation.x = -0.3;
      const t = panelTex();
      const scr = rbox(g, 0.3, 0.21, 0.015, 0.008, mat("#1c1f24"), 0, 0.15, 0); scr.rotation.x = -0.25;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.19), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); face.position.set(0, 0.152, 0.012); face.rotation.x = -0.25; g.add(face);
      hit(g, 0.36, 0.32, 0.2, 0, 0.15, 0);
    },
    meat_platter(g) { // 肉の盛り合わせ＋レモン
      rbox(g, 0.42, 0.025, 0.28, 0.01, mat("#1f1f22", { r: 0.3 }), 0, 0.012, 0);
      beefSlice(g, -0.12, 0.03, -0.06, 0.1, "#c8322c"); beefSlice(g, -0.1, 0.03, 0.05, -0.15, "#b02a26");
      beefSlice(g, 0.03, 0.03, -0.06, 0.25, "#d8403a"); beefSlice(g, 0.04, 0.03, 0.05, 0.05, "#c8322c");
      beefSlice(g, 0.02, 0.042, 0.0, 0.4, "#b8302a");
      const lem = cyl(g, 0.035, 0.035, 0.012, mat("#f4dc4a"), 0.16, 0.03, -0.08, 18); lem.rotation.z = 0.2;
      sph(g, 0.025, mat("#6aa84a"), 0.16, 0.035, 0.08, 1.3, 0.4, 0.8);
      hit(g, 0.48, 0.08, 0.34, 0, 0.03, 0);
    },
    sauce_dish(g) { // 三格タレ皿
      rbox(g, 0.27, 0.025, 0.1, 0.01, mat("#f4f1ea", { r: 0.3 }), 0, 0.012, 0);
      const cols = ["#4a2410", "#f2d24a", "#c8322a"];
      cols.forEach((c, i) => { box(g, 0.075, 0.012, 0.075, mat(c, { r: 0.25 }), -0.085 + i * 0.085, 0.026, 0); });
      for (const x of [-0.042, 0.043]) box(g, 0.008, 0.02, 0.1, mat("#e6e1d8"), x, 0.02, 0);
      hit(g, 0.32, 0.06, 0.15, 0, 0.02, 0);
    },
    rice_kimchi(g) {
      cyl(g, 0.085, 0.06, 0.07, mat("#2b2b2e", { r: 0.3 }), -0.1, 0.035, 0, 22);
      sph(g, 0.08, mat("#fbfaf6", { r: 0.9 }), -0.1, 0.07, 0, 1, 0.45, 1);
      cyl(g, 0.07, 0.05, 0.05, mat("#f4efe6", { r: 0.3 }), 0.1, 0.025, 0, 20);
      for (let i = 0; i < 5; i++) rbox(g, 0.045, 0.018, 0.03, 0.006, mat(i % 2 ? "#d9482a" : "#c83a22"), 0.1 + ((i % 3) - 1) * 0.035, 0.055, ((i % 2) - 0.5) * 0.04).rotation.y = i;
      hit(g, 0.4, 0.12, 0.2, 0, 0.05, 0);
    },
    lettuce_wrap(g) { // サンチュ
      cyl(g, 0.11, 0.08, 0.04, mat("#3d5a3a", { r: 0.4 }), 0, 0.02, 0, 22);
      for (let i = 0; i < 6; i++) { const a = i * 1.05; const lf = sph(g, 0.06, mat(i % 2 ? "#7fbf4a" : "#6aaa3c", { r: 0.7 }), Math.cos(a) * 0.04, 0.045 + (i % 3) * 0.012, Math.sin(a) * 0.035, 1.2, 0.25, 0.9); lf.rotation.y = a; }
      hit(g, 0.28, 0.1, 0.26, 0, 0.04, 0);
    },
    paper_apron(g) { // 紙エプロン架
      box(g, 0.04, 1.1, 0.3, darkWood, -0.16, 0.55, 0);
      box(g, 0.36, 0.04, 0.34, darkWood, 0, 0.02, 0);
      for (let i = 0; i < 6; i++) box(g, 0.012, 0.42, 0.26, mat("#fbf7ee", { map: i === 5 ? apronTex() : null, r: 0.9 }), -0.08 + i * 0.03, 0.75, 0);
      box(g, 0.22, 0.12, 0.02, mat("#fff", { map: textTex(["紙エプロン"], "#b3201a", "#fff4dc", 220, 80, "bold 44px sans-serif") }), 0.0, 1.02, 0.16);
      hit(g, 0.42, 1.2, 0.4, 0, 0.55, 0);
    },
    yakiniku_checkout(g) { // お会計レジ＋薄荷糖
      rbox(g, 1.3, 1.0, 0.6, 0.02, darkWood, 0, 0.5, 0);
      box(g, 1.4, 0.05, 0.68, oak, 0, 1.02, 0);
      rbox(g, 0.32, 0.26, 0.26, 0.02, mat("#1c1f24"), -0.3, 1.18, -0.05);
      const t = textTex(["お会計", "¥3,480"], "#1c3a2a", "#b8ffd0", 200, 140, "bold 40px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.2), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-0.3, 1.19, 0.085); g.add(face);
      cyl(g, 0.07, 0.05, 0.04, mat("#e8eef2", { t: 0.6 }), 0.35, 1.065, 0.1, 18);
      for (let i = 0; i < 6; i++) sph(g, 0.014, mat(i % 2 ? "#f4f4f4" : "#bfe6c8"), 0.35 + Math.cos(i) * 0.035, 1.085, 0.1 + Math.sin(i) * 0.03);
      box(g, 0.5, 0.16, 0.02, mat("#fff", { map: textTex(["お会計"], "#111113", "#e8c878", 240, 80, "bold 50px serif"), e: "#ffffff", ei: 0.3 }), 0.25, 0.8, 0.31);
      hit(g, 1.5, 1.4, 0.8, 0, 0.65, 0);
    },
  };
  // 烤網・抽煙區
  add("grill_net", "yakiniku_grill", HX, TY, HZ, 0);
  add("exhaust_duct", "yakiniku_grill", HX, 1.55, HZ, 0);
  add("yakiniku_tongs", "yakiniku_grill", HX - 0.05, TY, HZ + 0.36, 1.3);
  add("yakiniku_tablet", "yakiniku_grill", HX + 0.62, TY, HZ - 0.28, -0.6);
  // 肉盤・沾醬區
  add("meat_platter", "yakiniku_meat", HX - 0.6, TY, HZ - 0.22, 0.1);
  add("sauce_dish", "yakiniku_meat", HX - 0.55, TY, HZ + 0.25, 0);
  add("rice_kimchi", "yakiniku_meat", HX + 0.55, TY, HZ + 0.22, 0);
  add("lettuce_wrap", "yakiniku_meat", HX + 0.12, TY, HZ - 0.36, 0);
  // 自助・結帳區（入口右側）
  add("paper_apron", "yakiniku_service", 2.3, 0, 4.1, 0);
  add("yakiniku_checkout", "yakiniku_service", 4.6, 0, 4.0, PI);
  return { rooms, objects, floors, H };
}
