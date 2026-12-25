// 「餐廳 › 🍢 居酒屋」場景 v13：鳥貴族風居酒屋。入口：木格柵門面、紅提燈、黃黑「焼鳥 居酒屋」招牌、暖簾；
// 後方開放式炭火烤台（炭火焼き台）＋玻璃擋板＋抽油煙罩＋串燒排列＋生ビールサーバー；四組木製ボックス席（杉木高隔板、坐墊長椅、吊燈、牆上菜單木牌）；
// 主角桌：焼き鳥、生ビール、ハイボール、枝豆＋キャベツ、串入れ、居酒屋タブレット、取り皿、伝票。
// 3 個分區：izakaya_entry 入口・提燈區、izakaya_drinks 乾杯・點餐區、izakaya_food 串燒・結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const CEDAR = "#b9824c", RED = "#c8201a";

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function slatTex(base = "#c8945c", rep = [4, 1]) {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#6e4522"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { c.fillStyle = base; c.fillRect(x + 3, 0, 11, h); c.fillStyle = "rgba(255,230,190,.25)"; c.fillRect(x + 4, 0, 2, h); }
  }, rep);
}
function signTex() { //：文字左右翻轉繪製，貼在 -z 面時才是正的 → 這裡直接畫，模型用 DoubleSide 平面朝 +z
  return canvasTex(1024, 200, (c, w, h) => {

    c.fillStyle = "#f5c518"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#1a1a1a"; c.fillRect(0, 0, w, 12); c.fillRect(0, h - 12, w, 12);
    c.fillStyle = "#1a1a1a"; c.font = "bold 120px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("焼鳥 居酒屋", w / 2 - 60, h / 2 + 6);
    c.fillStyle = RED; c.beginPath(); c.arc(w - 110, h / 2, 70, 0, PI * 2); c.fill();
    c.fillStyle = "#fff"; c.font = "bold 44px serif"; c.fillText("焼鳥", w - 110, h / 2 - 20); c.fillText("均一", w - 110, h / 2 + 28);
  });
}
function lanternTex(text = "焼鳥") {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#d8231c"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(90,0,0,.35)"; c.lineWidth = 3; for (let y = 16; y < h; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.fillStyle = "#1a1a1a"; c.fillRect(0, 0, w, 22); c.fillRect(0, h - 22, w, 22);
    c.fillStyle = "#fff"; c.font = "bold 64px serif"; c.textAlign = "center"; c.textBaseline = "middle";
    [...text].forEach((ch, i, a) => c.fillText(ch, w / 2, h / 2 + (i - (a.length - 1) / 2) * 70));
  });
}
function norenTex() {
  return canvasTex(512, 180, (c, w, h) => {
    c.fillStyle = "#7a1a14"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f7ecd2"; c.font = "bold 84px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("居酒屋", w / 2, h / 2 + 6);
    c.fillStyle = "#7a1a14"; for (let i = 1; i < 4; i++) c.fillRect(i * w / 4 - 3, h * 0.55, 6, h);
  });
}
function plaqueTex(name, price) {
  return canvasTex(160, 360, (c, w, h) => {
    c.fillStyle = "#e8c48a"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#6e4522"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = "#2a1a10"; c.font = "bold 62px serif"; c.textAlign = "center"; c.textBaseline = "middle";
    [...name].forEach((ch, i, a) => c.fillText(ch, w / 2, 60 + (i - (a.length - 1) / 2) * 62 + (a.length > 4 ? 0 : 20)));
    c.fillStyle = RED; c.font = "bold 40px sans-serif"; c.fillText(price, w / 2, h - 40);
  });
}
function tabletTex() {
  return canvasTex(256, 180, (c, w, h) => {
    c.fillStyle = "#fff8ea"; c.fillRect(0, 0, w, h);
    c.fillStyle = RED; c.fillRect(0, 0, w, 34); c.fillStyle = "#fff"; c.font = "bold 24px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ご注文 居酒屋", w / 2, 18);
    ["生ビール", "ハイボール", "ねぎま", "枝豆"].forEach((t, i) => { const x = 10 + (i % 2) * 120, y = 46 + Math.floor(i / 2) * 64; c.fillStyle = "#f6e2b0"; c.fillRect(x, y, 112, 54); c.fillStyle = "#2a1a10"; c.font = "bold 24px sans-serif"; c.fillText(t, x + 56, y + 28); });
  });
}

function lantern(p, x, y, z, s = 1, text = "焼鳥") {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); p.add(g);
  const t = lanternTex(text);
  const body = cyl(g, 0.2, 0.2, 0.46, mat("#fff", { map: t, e: "#ff6a3a", ei: 0.55, emap: t, r: 0.6 }), 0, 0, 0, 24);
  cyl(g, 0.12, 0.14, 0.04, mat("#1a1a1a"), 0, 0.25, 0, 18); cyl(g, 0.14, 0.12, 0.04, mat("#1a1a1a"), 0, -0.25, 0, 18);
  return g;
}
function beerMug(g, x, y, z, s = 1) {
  const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b);
  cyl(b, 0.065, 0.058, 0.17, mat("#f4c542", { r: 0.15, t: 0.92 }), 0, 0.085, 0, 24);
  cyl(b, 0.068, 0.066, 0.035, mat("#fffaf0", { r: 0.9 }), 0, 0.18, 0, 24);
  const h = tor(b, 0.045, 0.011, mat("#f8f4ea", { t: 0.55, r: 0.1 }), 0.075, 0.085, 0, PI * 1.3); h.rotation.z = -PI * 0.65;
  cyl(b, 0.067, 0.067, 0.17, mat("#ffffff", { t: 0.22, r: 0.05 }), 0, 0.085, 0, 24, true);
  return b;
}
function highball(g, x, y, z) {
  cyl(g, 0.042, 0.038, 0.19, mat("#d99a3c", { t: 0.85, r: 0.1 }), x, y + 0.095, z, 22);
  for (const [dx, dy, dz] of [[-0.012, 0.1, 0.005], [0.014, 0.13, -0.008], [0.0, 0.16, 0.01]]) box(g, 0.03, 0.03, 0.03, mat("#ffffff", { t: 0.55, r: 0.1 }), x + dx, y + dy, z + dz);
  const lem = cyl(g, 0.03, 0.03, 0.008, mat("#f4dc4a"), x + 0.035, y + 0.18, z, 18); lem.rotation.z = 0.3;
  cyl(g, 0.044, 0.044, 0.19, mat("#ffffff", { t: 0.18, r: 0.05 }), x, y + 0.095, z, 22, true);
}
function skewer(g, x, y, z, rot, negi = false) {
  const s = new THREE.Group(); s.position.set(x, y, z); s.rotation.y = rot; g.add(s);
  const stick = cyl(s, 0.004, 0.004, 0.3, mat("#e2c28a"), 0, 0, 0, 6); stick.rotation.x = PI / 2;
  for (let i = 0; i < 4; i++) {
    const zz = -0.09 + i * 0.05;
    if (negi && i % 2) cyl(s, 0.018, 0.018, 0.035, mat("#e8f0d8"), 0, 0, zz, 10).rotation.x = PI / 2;
    else rbox(s, 0.045, 0.03, 0.042, 0.01, mat(i % 2 ? "#8a4a22" : "#a35a2a", { r: 0.5 }), 0, 0, zz);
  }
}

export function buildIzakaya(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-Z"; root.add(F); floors.Z = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const E = rooms.izakaya_entry, D = rooms.izakaya_drinks, FD = rooms.izakaya_food;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const cedar = mat("#fff", { map: woodTex(CEDAR, [2, 1]), r: 0.55 }), cedarD = mat("#7a4e28", { r: 0.55 });
  const slat = mat("#fff", { map: slatTex("#c8945c", [5, 1]), r: 0.6 });
  const steel = mat("#c4cad1", { m: 0.75, r: 0.3 });

  // ---------- 外殼 ----------
  box(root, 13.6, 0.4, 10.6, mat("#23262e", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 12.6, 0.08, 9.6, mat("#fff", { map: woodTex("#8a5a34", [6, 5]), r: 0.6 }), 0, 0, 0).receiveShadow = true;
  box(F, 13.6, 0.06, 1.2, mat("#fff", { map: tileTex("#6e6a64", "#605c56", "#4a4742", 8, [8, 1]) }), 0, 0, 5.4).receiveShadow = true;
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  const cream = mat("#efe0c4", { r: 0.9 });
  wall(12.8, 3.1, 0.16, cream, 0, 1.55, -4.88);
  wall(12.8, 1.2, 0.05, slat, 0, 0.6, -4.77);
  wall(0.16, 3.1, 9.8, cream, -6.38, 1.55, 0);
  wall(0.05, 1.2, 9.8, slat, -6.27, 0.6, 0);
  wall(0.16, 1.2, 9.6, slat, 6.3, 0.6, 0);
  // 正面：木格柵門面
  const glass = mat("#f6d9a0", { t: 0.16, r: 0.05 });
  for (const [x0, x1] of [[-6.3, -1.3], [1.3, 6.3]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.95, 0.16, slat, cx, 0.47, 4.8); wall(w, 1.35, 0.04, glass, cx, 1.62, 4.8); for (let x = x0 + 0.4; x < x1; x += 0.5) wall(0.05, 1.35, 0.06, cedarD, x, 1.62, 4.82); }
  for (const x of [-1.3, 1.3]) wall(0.12, 2.5, 0.18, cedarD, x, 1.25, 4.8);
  for (const s of [-1, 1]) box(F, 1.15, 2.3, 0.04, glass, s * 0.62, 1.15, 4.8);
  // 招牌（朝外 +z 的平面）
  const sg = signTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.0), mat("#fff", { map: sg, e: "#ffffff", ei: 0.35, emap: sg })); sign.position.set(-0.6, 2.78, 4.93); F.add(sign);
  box(F, 6.6, 1.1, 0.12, mat("#3a2616"), -0.6, 2.78, 4.86);
  // 暖簾
  const noren = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.7), mat("#fff", { map: norenTex(), r: 0.9, side: THREE.DoubleSide })); noren.position.set(0, 2.0, 4.72); F.add(noren);
  // 門口紅提燈（主角 red_lantern 之外的裝飾）
  for (const x of [-2.0, 2.0, -4.6, 4.6]) lantern(E, x, 2.05, 5.05, 0.9, x < 0 ? "焼鳥" : "居酒屋");
  box(E, 11.8, 0.06, 0.06, cedarD, 0, 2.36, 5.05);
  // 入口：下駄箱與入口櫃台
  rbox(E, 1.4, 1.0, 0.4, 0.02, cedar, -5.2, 0.5, 3.9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) box(E, 0.3, 0.26, 0.01, mat("#6a4222"), -5.7 + j * 0.33, 0.2 + i * 0.3, 4.11);
  rbox(E, 1.2, 1.0, 0.55, 0.02, cedarD, 4.9, 0.5, 3.8);
  box(E, 1.3, 0.05, 0.62, cedar, 4.9, 1.02, 3.8);
  box(E, 0.3, 0.2, 0.25, mat("#2a2a2c"), 4.9, 1.14, 3.8);
  for (const [x, z] of [[-5.6, -3.9]]) { cyl(E, 0.22, 0.17, 0.36, mat("#6b4a30"), x, 0.18, z, 16); sph(E, 0.42, mat("#3f7a3a", { r: 0.9 }), x, 0.78, z, 1, 1.2, 1); }

  // ---------- 炭火烤台・吧台 ----------
  const GZ = -4.0;
  box(FD, 7.6, 1.0, 0.9, mat("#3a2a20"), -0.4, 0.5, -3.0); // 吧台
  box(FD, 7.8, 0.06, 1.0, cedar, -0.4, 1.03, -3.0);
  // 炭火焼き台
  box(FD, 4.2, 0.3, 0.7, mat("#2a2420", { r: 0.8 }), -0.6, 1.2, GZ + 0.55);
  const coals = canvasTex(256, 64, (c, w, h) => { c.fillStyle = "#2a0c06"; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { c.fillStyle = ["#ff5a1a", "#ff8a2a", "#ffb347", "#7a1a08"][i % 4]; c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 6, 0, PI * 2); c.fill(); } });
  box(FD, 4.0, 0.04, 0.66, mat("#fff", { map: coals, e: "#ff6a22", ei: 1.1, emap: coals }), -0.6, 1.36, GZ + 0.55);
  for (let i = 0; i < 14; i++) { const bar = cyl(FD, 0.008, 0.008, 0.66, steel, -2.5 + i * 0.29, 1.41, GZ + 0.55, 6); bar.rotation.x = PI / 2; }
  for (let i = 0; i < 8; i++) skewer(FD, -2.3 + i * 0.48, 1.45, GZ + 0.57, PI / 2 + (i % 2) * 0.1, i % 3 === 0);
  box(FD, 4.4, 0.55, 0.03, mat("#d8ecf5", { t: 0.2, r: 0.05 }), -0.6, 1.62, GZ + 0.95); // 玻璃擋板
  box(FD, 4.6, 0.4, 1.0, steel, -0.6, 2.75, GZ + 0.5); // 抽油煙罩
  // 生ビールサーバー
  box(D, 0.7, 0.12, 0.4, steel, 2.6, 1.12, -3.0);
  for (const x of [2.45, 2.75]) { cyl(D, 0.045, 0.05, 0.42, mat("#e0b040", { m: 0.6, r: 0.3 }), x, 1.38, -3.05, 16); box(D, 0.03, 0.03, 0.12, steel, x, 1.5, -2.9); }
  for (let i = 0; i < 3; i++) beerMug(D, 2.2 + i * 0.25, 1.06, -2.75, 0.8);
  // 吧台椅
  for (let i = 0; i < 6; i++) { const x = -3.6 + i * 1.25; cyl(FD, 0.04, 0.05, 0.6, mat("#2a2a2c", { m: 0.4 }), x, 0.3, -2.1, 12); cyl(FD, 0.19, 0.18, 0.07, mat("#8a2a22", { r: 0.7 }), x, 0.63, -2.1, 20); }
  // 後牆菜單
  box(D, 5.6, 0.7, 0.03, mat("#1d1a16"), -0.6, 2.05, -4.76);
  const mb = textTex(["焼鳥 全品均一  ¥360", "生ビール  ハイボール  枝豆"], "#1d1a16", "#f6d36b", 640, 120, "bold 44px serif");
  box(D, 5.4, 0.62, 0.01, mat("#fff", { map: mb, e: "#ffffff", ei: 0.2, emap: mb }), -0.6, 2.05, -4.74);

  // ---------- 木製ボックス席 ×4 ----------
  const booth = (cx, cz, hero) => {
    const G = hero ? FD : D;
    // 桌
    box(G, 1.5, 0.06, 0.9, cedar, cx, 0.72, cz);
    box(G, 0.2, 0.7, 0.2, cedarD, cx, 0.36, cz);
    // 長椅（前後）
    for (const s of [-1, 1]) { box(G, 1.6, 0.42, 0.42, cedarD, cx, 0.21, cz + s * 0.78); rbox(G, 1.6, 0.08, 0.42, 0.03, mat("#8e2a22", { r: 0.8 }), cx, 0.46, cz + s * 0.78); box(G, 1.6, 0.5, 0.06, cedar, cx, 0.72, cz + s * 1.0); }
    // 高隔板（左右）
    for (const s of [-1, 1]) { box(G, 0.06, 1.7, 2.3, cedar, cx + s * 1.05, 0.85, cz); box(G, 0.08, 0.05, 2.3, cedarD, cx + s * 1.05, 1.72, cz); }
    // 吊燈
    cyl(G, 0.008, 0.008, 0.7, mat("#222"), cx, 2.85, cz, 6);
    cyl(G, 0.06, 0.26, 0.2, mat("#f2c27a", { e: "#ffb45a", ei: 0.9, r: 0.5 }), cx, 2.42, cz, 20);
    if (!hero) {
      beerMug(G, cx - 0.3, 0.75, cz + 0.1, 0.9); beerMug(G, cx + 0.3, 0.75, cz - 0.1, 0.9);
      cyl(G, 0.1, 0.08, 0.05, mat("#f4efe6", { r: 0.3 }), cx, 0.775, cz, 20);
    }
  };
  booth(-4.3, -0.6, false);
  booth(-4.3, 2.2, true);
  booth(4.3, -0.6, false);
  booth(4.3, 2.2, false);
  for (const [tx, tz] of [[-0.6, 0.6], [-0.6, 2.8], [1.6, 1.7]]) {
    cyl(D, 0.55, 0.55, 0.05, cedar, tx, 0.72, tz, 28);
    cyl(D, 0.08, 0.1, 0.7, cedarD, tx, 0.35, tz, 14);
    for (let k = 0; k < 4; k++) { const a = k * PI / 2 + 0.4; const sx = tx + Math.cos(a) * 0.85, sz = tz + Math.sin(a) * 0.85; cyl(D, 0.04, 0.05, 0.44, cedarD, sx, 0.22, sz, 10); cyl(D, 0.18, 0.17, 0.05, mat("#8e2a22", { r: 0.8 }), sx, 0.46, sz, 18); }
    beerMug(D, tx - 0.15, 0.745, tz + 0.05, 0.85); cyl(D, 0.09, 0.07, 0.05, mat("#3d5a80", { r: 0.3 }), tx + 0.18, 0.77, tz - 0.08, 18);
    cyl(D, 0.008, 0.008, 0.7, mat("#222"), tx, 2.85, tz, 6); lantern(D, tx, 2.25, tz, 0.7, "酒");
  }
  // 牆上菜單木牌（左牆）
  [["焼鳥全品均一", "¥360"], ["生ビール", "¥360"], ["ハイボール", "¥360"], ["枝豆", "¥360"], ["キャベツ盛", "¥360"]].forEach(([n, p], i) => {
    const t = plaqueTex(n, p);
    box(D, 0.02, 0.62, 0.3, mat("#fff", { map: t }), -6.22, 1.95, -2.6 + i * 0.42);
  });
  // 右側牆：海報
  for (let i = 0; i < 3; i++) box(D, 0.02, 0.7, 0.5, mat("#fff", { map: textTex([["焼鳥", "刺身", "唐揚げ"][i]], "#f8ecd0", RED, 200, 280, "bold 60px serif") }), 6.2, 1.95, -1.5 + i * 0.8);

  const HX = -4.3, HZ = 2.2, TY = 0.75;
  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const B = {
    red_lantern(g) { lantern(g, 0, 0, 0, 1.25, "焼鳥"); cyl(g, 0.006, 0.006, 0.3, mat("#222"), 0, 0.45, 0, 6); hit(g, 0.6, 0.9, 0.6, 0, 0, 0); },
    charcoal_grill(g) { // 以烤台前緣為中心的可點擊範圍（烤台本體在場景中）
      hit(g, 4.4, 1.0, 1.0, 0, 0.4, 0);
    },
    draft_beer(g) { beerMug(g, 0, 0, 0); hit(g, 0.24, 0.24, 0.18, 0.02, 0.1, 0); },
    highball_glass(g) { highball(g, 0, 0, 0); hit(g, 0.14, 0.24, 0.14, 0, 0.1, 0); },
    izakaya_tablet(g) {
      box(g, 0.05, 0.2, 0.16, mat("#3a3a3e"), 0, 0.1, -0.06).rotation.x = -0.3;
      const t = tabletTex();
      const scr = rbox(g, 0.3, 0.21, 0.015, 0.008, mat("#1c1f24"), 0, 0.15, 0); scr.rotation.x = -0.25;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.19), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); face.position.set(0, 0.152, 0.012); face.rotation.x = -0.25; g.add(face);
      hit(g, 0.36, 0.32, 0.2, 0, 0.15, 0);
    },
    edamame_bowl(g) { // 枝豆＋キャベツ盛
      cyl(g, 0.1, 0.06, 0.06, mat("#3d5a80", { r: 0.3 }), 0, 0.03, 0, 22);
      for (let i = 0; i < 9; i++) { const a = i * 0.7; sph(g, 0.028, mat(i % 2 ? "#7fb04a" : "#6a9c3c", { r: 0.6 }), Math.cos(a) * 0.05, 0.065 + (i % 3) * 0.012, Math.sin(a) * 0.045, 1.6, 0.6, 0.8); }
      cyl(g, 0.12, 0.09, 0.05, mat("#f4efe6", { r: 0.3 }), 0.28, 0.025, 0.02, 22);
      for (let i = 0; i < 6; i++) box(g, 0.07, 0.012, 0.05, mat(i % 2 ? "#cfe3a8" : "#b8d48c"), 0.28 + ((i % 3) - 1) * 0.05, 0.055 + Math.floor(i / 3) * 0.012, 0.02 + (Math.floor(i / 3) - 0.5) * 0.05).rotation.y = i;
      hit(g, 0.56, 0.14, 0.26, 0.13, 0.06, 0);
    },
    yakitori_skewers(g) {
      rbox(g, 0.36, 0.025, 0.2, 0.01, mat("#2f3d52", { r: 0.3 }), 0, 0.012, 0);
      skewer(g, 0, 0.04, -0.06, 0.05, true); skewer(g, 0.0, 0.04, 0.0, -0.04); skewer(g, 0, 0.04, 0.06, 0.03, true);
      sph(g, 0.025, mat("#f2d24a"), 0.13, 0.035, -0.06, 1, 0.5, 1);
      hit(g, 0.42, 0.1, 0.26, 0, 0.04, 0);
    },
    skewer_cup(g) { // 串入れ
      cyl(g, 0.055, 0.045, 0.15, mat("#c8a26a", { map: slatTex("#d8b27a", [2, 1]), r: 0.6 }), 0, 0.075, 0, 20);
      for (let i = 0; i < 5; i++) { const s = cyl(g, 0.004, 0.004, 0.26, mat("#e2c28a"), -0.025 + i * 0.012, 0.2, (i % 2) * 0.02 - 0.01, 6); s.rotation.z = (i - 2) * 0.12; s.rotation.x = (i % 3 - 1) * 0.1; }
      hit(g, 0.16, 0.32, 0.16, 0, 0.15, 0);
    },
    sharing_plate(g) { // 取り皿＋筷子
      for (let i = 0; i < 4; i++) { cyl(g, 0.075, 0.05, 0.018, mat("#f7f4ee", { r: 0.25 }), 0, 0.009 + i * 0.016, 0, 24); tor(g, 0.07, 0.004, mat("#2f4f7a"), 0, 0.018 + i * 0.016, 0).rotation.x = PI / 2; }
      rbox(g, 0.2, 0.012, 0.04, 0.004, mat("#3a2a20"), 0.02, 0.006, 0.12);
      for (const dz of [0.112, 0.128]) { const c = cyl(g, 0.004, 0.003, 0.22, mat("#d8b27a"), 0.02, 0.016, dz, 6); c.rotation.z = PI / 2; }
      hit(g, 0.24, 0.1, 0.3, 0, 0.04, 0.05);
    },
    izakaya_bill(g) { // 伝票夾
      rbox(g, 0.12, 0.012, 0.2, 0.005, mat("#3a2616", { r: 0.5 }), 0, 0.006, 0);
      box(g, 0.09, 0.003, 0.16, mat("#fff", { map: textTex(["伝票", "¥3,240"], "#fffdf6", "#222", 120, 200, "bold 40px sans-serif") }), 0, 0.013, 0.01);
      box(g, 0.12, 0.03, 0.02, steel, 0, 0.025, -0.09);
      hit(g, 0.18, 0.08, 0.26, 0, 0.03, 0);
    },
  };
  add("red_lantern", "izakaya_entry", 0, 2.0, 5.06, 0);
  add("charcoal_grill", "izakaya_entry", -0.6, 1.0, GZ + 0.55, 0);
  add("draft_beer", "izakaya_drinks", HX - 0.42, TY, HZ + 0.18, 0.4);
  add("highball_glass", "izakaya_drinks", HX - 0.2, TY, HZ - 0.22, 0);
  add("izakaya_tablet", "izakaya_drinks", HX + 0.5, TY, HZ - 0.2, -0.5);
  add("edamame_bowl", "izakaya_drinks", HX + 0.1, TY, HZ + 0.25, 0);
  add("yakitori_skewers", "izakaya_food", HX - 0.05, TY, HZ + 0.0, 0.1);
  add("skewer_cup", "izakaya_food", HX + 0.55, TY, HZ + 0.22, 0);
  add("sharing_plate", "izakaya_food", HX - 0.55, TY, HZ - 0.2, 0);
  add("izakaya_bill", "izakaya_food", HX + 0.3, TY, HZ + 0.05, 0.3);
  return { rooms, objects, floors, H };
}
