// 「餐廳 › 🍜 一蘭」場景 v13：一蘭拉麵「味集中カウンター」。入口：紅底綠字「天然とんこつラーメン 一蘭」招牌、深色木門面、紅黑暖簾、
// 食券機、空席案内板（緑 空／赤 満 LED）。整排個人隔板座：深色木高隔板、黑色軟墊高腳椅、每席前方竹簾（すだれ）出餐口與後方廚房走道、
// 桌上オーダー用紙＋紅鉛筆、とんこつラーメン（黑碗紅邊、白湯、中央赤い秘伝のたれ）、替玉プレート、呼び出しボタン、冷水蛇口＋杯塔、
// 掛衣架・荷物フック；角落廁所牆上一排衛生紙架。
// 3 個分區：ichiran_entry 入口・食券區、ichiran_booth 味集中個人座、ichiran_meal 拉麵・加麵區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const RED = "#b5121b", GREEN = "#1f6b3a", DARKWOOD = "#3b2618";

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function fasciaTex() {
  return canvasTex(1024, 200, (c, w, h) => {
    c.translate(w, 0); c.scale(-1, 1);



    c.fillStyle = RED; c.fillRect(0, 0, w, h);
    c.fillStyle = "#7d0b12"; c.fillRect(0, h - 14, w, 14); c.fillRect(0, 0, w, 8);
    c.fillStyle = "#ffffff"; c.font = "bold 64px serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("天然とんこつラーメン", 60, h / 2 + 4);
    c.fillStyle = "#f4f1e6"; c.fillRect(690, 26, 280, h - 52);
    c.fillStyle = GREEN; c.font = "bold 110px serif"; c.textAlign = "center"; c.fillText("一蘭", 830, h / 2 + 6);
  });
}
function norenTex() {
  return canvasTex(512, 200, (c, w, h) => {

    c.fillStyle = "#141414"; c.fillRect(0, 0, w, h);
    c.fillStyle = RED; c.fillRect(0, 0, w, 26);
    c.fillStyle = "#f3efe4"; c.font = "bold 96px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("一蘭", w / 2, h / 2 + 16);
    c.fillStyle = "#141414"; for (let i = 1; i < 3; i++) c.fillRect(i * w / 3 - 4, h * 0.5, 8, h);
  });
}
function seatBoardTex() {
  return canvasTex(512, 300, (c, w, h) => {
    c.fillStyle = "#1b1b1d"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f3efe4"; c.font = "bold 40px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("空席案内", w / 2, 34);
    const st = ["空", "満", "空", "空", "満", "空", "満", "空", "空", "満", "空", "空", "満", "空"];
    for (let i = 0; i < 14; i++) {
      const col = i % 7, row = Math.floor(i / 7), x = 22 + col * 68, y = 70 + row * 108;
      const free = st[i] === "空";
      c.fillStyle = free ? "#19c34a" : "#e0241f"; c.fillRect(x, y, 58, 92);
      c.fillStyle = free ? "#063d16" : "#fff4f0"; c.font = "bold 46px sans-serif"; c.fillText(st[i], x + 29, y + 48);
      c.fillStyle = "rgba(255,255,255,.7)"; c.font = "bold 16px sans-serif"; c.fillText(String(i + 1), x + 29, y + 12);
    }
  });
}
function ticketTex() {
  return canvasTex(384, 512, (c, w, h) => {
    c.fillStyle = "#f2efe8"; c.fillRect(0, 0, w, h);
    c.fillStyle = RED; c.fillRect(0, 0, w, 64);
    c.fillStyle = "#fff"; c.font = "bold 40px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("一蘭 食券", w / 2, 34);
    const items = [["ラーメン", "¥980", "#f3ead2"], ["替玉", "¥210", "#f7e3b0"], ["半熟塩ゆでたまご", "¥150", "#f6efd8"], ["のり", "¥120", "#e6efd8"], ["きくらげ", "¥120", "#eadfd2"], ["チャーシュー", "¥260", "#f3dcc8"], ["替え麺 かた", "¥210", "#f7e3b0"], ["抹茶", "¥150", "#dceedd"], ["セット", "¥1,250", "#f8d9d4"]];
    items.forEach(([n, p, bg], i) => {
      const col = i % 3, row = Math.floor(i / 3), x = 14 + col * 120, y = 82 + row * 112;
      c.fillStyle = bg; c.fillRect(x, y, 112, 100);
      c.strokeStyle = "#8a1a14"; c.lineWidth = 4; c.strokeRect(x, y, 112, 100);
      c.fillStyle = "#2a1a12"; c.font = n.length > 4 ? "bold 17px sans-serif" : "bold 26px sans-serif"; c.fillText(n, x + 56, y + 36);
      c.fillStyle = RED; c.font = "bold 26px sans-serif"; c.fillText(p, x + 56, y + 72);
    });
    c.fillStyle = "#2b2f36"; c.fillRect(30, 430, 150, 60); c.fillStyle = "#c9ced6"; c.fillRect(210, 436, 140, 22);
  });
}
function orderTex() {
  return canvasTex(300, 400, (c, w, h) => {
    c.fillStyle = "#fbfaf6"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#b5121b"; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = RED; c.font = "bold 34px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("一蘭  オーダー用紙", w / 2, 34);
    const rows = [["味の濃さ", ["薄い", "基本", "濃い"]], ["こってり度", ["なし", "基本", "こってり"]], ["にんにく", ["なし", "基本", "入り"]], ["ねぎ", ["なし", "基本", "白ねぎ"]], ["麺のかたさ", ["やわ", "基本", "かた"]]];
    c.textAlign = "left";
    rows.forEach(([lab, opts], r) => {
      const y = 78 + r * 62;
      c.fillStyle = "#222"; c.font = "bold 22px sans-serif"; c.fillText(lab, 18, y);
      opts.forEach((o, i) => {
        const x = 30 + i * 88;
        c.strokeStyle = "#444"; c.lineWidth = 2; c.strokeRect(x, y + 14, 20, 20);
        c.fillStyle = "#333"; c.font = "18px sans-serif"; c.fillText(o, x + 26, y + 25);
        if (i === 1) { c.strokeStyle = "#d21f1f"; c.lineWidth = 4; c.beginPath(); c.ellipse(x + 10, y + 24, 15, 14, 0, 0, PI * 2); c.stroke(); }
      });
    });
  });
}
function sudareTex() {
  return canvasTex(128, 256, (c, w, h) => {
    c.fillStyle = "#c9a86a"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 9) { c.fillStyle = x % 18 ? "#d8bb7e" : "#b8955a"; c.fillRect(x, 0, 7, h); c.fillStyle = "rgba(90,60,20,.35)"; c.fillRect(x + 7, 0, 2, h); }
    c.fillStyle = "#5a3a1a"; for (const y of [40, 130, 220]) c.fillRect(0, y, w, 3);
  });
}
function woodPanelTex(rep) {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#4a2f1d"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { c.fillStyle = x % 64 ? "#543624" : "#45291a"; c.fillRect(x + 2, 0, 28, h); c.fillStyle = "rgba(20,10,5,.5)"; c.fillRect(x, 0, 2, h); }
  }, rep);
}

// とんこつラーメン：黑碗紅邊、乳白湯、中央赤い秘伝のたれ、叉燒、蔥
function ramenBowl(g, x, y, z, s = 1) {
  const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b);
  const black = mat("#17171a", { r: 0.3 });
  cyl(b, 0.15, 0.07, 0.085, black, 0, 0.043, 0, 32);
  tor(b, 0.148, 0.009, mat(RED, { r: 0.35 }), 0, 0.085, 0).rotation.x = PI / 2;
  cyl(b, 0.138, 0.136, 0.006, mat("#f1eadb", { r: 0.25 }), 0, 0.078, 0, 32);
  sph(b, 0.035, mat("#b3201a", { r: 0.35 }), 0, 0.082, 0, 1, 0.25, 1);
  for (const [dx, dz, r] of [[-0.07, -0.03, 0.3], [-0.05, 0.05, -0.2]]) { const ch = cyl(b, 0.035, 0.035, 0.012, mat("#c98a6a", { r: 0.5 }), dx, 0.084, dz, 20); ch.rotation.y = r; }
  for (let i = 0; i < 9; i++) cyl(b, 0.008, 0.008, 0.006, mat(i % 2 ? "#4f9a3a" : "#7cc25a"), 0.04 + (i % 3) * 0.022, 0.084, -0.06 + Math.floor(i / 3) * 0.02, 8);
  box(b, 0.012, 0.006, 0.24, mat("#d8b27a"), 0.1, 0.1, 0.02).rotation.y = 0.3;
  box(b, 0.012, 0.006, 0.24, mat("#d8b27a"), 0.125, 0.1, 0.02).rotation.y = 0.3;
  return b;
}

export function buildIchiran(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-I"; root.add(F); floors.I = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const E = rooms.ichiran_entry, BT = rooms.ichiran_booth, ML = rooms.ichiran_meal;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const dw = mat("#fff", { map: woodPanelTex([3, 1]), r: 0.6 }), dwSolid = mat(DARKWOOD, { r: 0.55 });
  const counterTop = mat("#2a2320", { r: 0.35 }), steel = mat("#c4cad1", { m: 0.75, r: 0.3 });

  // ---------- 外殼 ----------
  box(root, 12.6, 0.4, 10.0, mat("#23262e", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 11.6, 0.08, 9.1, mat("#fff", { map: woodTex("#6b4a30", [5, 4]), r: 0.6 }), 0, 0, 0).receiveShadow = true;
  box(F, 12.6, 0.06, 1.1, mat("#fff", { map: tileTex("#8d8a84", "#7d7a74", "#5e5b56", 8, [8, 1]) }), 0, 0, 5.1).receiveShadow = true;
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  const plaster = mat("#d9cdb8", { r: 0.9 });
  wall(11.8, 3.1, 0.16, plaster, 0, 1.55, -4.62);
  wall(11.8, 1.3, 0.05, dw, 0, 0.65, -4.51);
  wall(0.16, 3.1, 9.3, plaster, -5.82, 1.55, 0);
  wall(0.05, 1.3, 9.3, dw, -5.71, 0.65, 0);
  wall(0.16, 1.25, 9.3, dwSolid, 5.82, 0.62, 0); // 右側矮牆（剖面）
  // 正面：深色木門面＋玻璃＋紅招牌
  const glass = mat("#cfe6f5", { t: 0.18, r: 0.05 });
  for (const [x0, x1] of [[-5.8, -1.25], [1.25, 5.8]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 0.9, 0.16, dwSolid, cx, 0.45, 4.55); wall(w, 1.5, 0.04, glass, cx, 1.65, 4.55); }
  for (const x of [-1.25, 1.25]) wall(0.12, 2.5, 0.18, dwSolid, x, 1.25, 4.55);
  for (const s of [-1, 1]) box(F, 1.1, 2.3, 0.04, glass, s * 0.6, 1.15, 4.55);
  wall(11.9, 0.7, 0.22, mat(RED, { r: 0.5 }), 0, 2.78, 4.62);
  { const ft = fasciaTex(); const fm = new THREE.Mesh(new THREE.PlaneGeometry(11.9, 0.7), mat("#fff", { map: ft, r: 0.5, e: "#ffffff", ei: 0.12, emap: ft })); fm.position.set(0, 2.78, 4.75); F.add(fm); }
  box(F, 2.5, 0.62, 0.02, mat("#fff", { map: norenTex(), r: 0.9, side: THREE.DoubleSide }), 0, 2.05, 4.5);
  // 天花板燈（吊燈）
  for (const x of [-4, -2, 0, 2, 4]) for (const z of [-1.2, 1.8]) { cyl(F, 0.01, 0.01, 0.5, mat("#222"), x, 2.9, z, 6); cyl(F, 0.16, 0.22, 0.12, mat("#f6e2b8", { e: "#ffd79a", ei: 0.8 }), x, 2.6, z, 18); }

  // ---------- 廚房走道（竹簾後方） ----------
  box(ML, 9.6, 0.9, 0.7, steel, -0.6, 0.45, -4.05);
  box(ML, 9.6, 0.04, 0.76, mat("#9aa2ab", { m: 0.7, r: 0.35 }), -0.6, 0.92, -4.05);
  for (let i = 0; i < 6; i++) { const x = -4.6 + i * 1.5; cyl(ML, 0.26, 0.24, 0.42, steel, x, 1.15, -4.1, 22); cyl(ML, 0.27, 0.27, 0.03, mat("#8d959e", { m: 0.7 }), x, 1.37, -4.1, 22); }
  for (let i = 0; i < 10; i++) cyl(ML, 0.13, 0.07, 0.04, mat("#17171a", { r: 0.3 }), -3.8 + (i % 5) * 0.3, 0.96 + Math.floor(i / 5) * 0.04, -3.95, 20);
  box(ML, 9.6, 0.5, 0.9, steel, -0.6, 2.75, -4.0); // 抽油煙罩
  // 廚房牆：綠色一蘭標誌
  box(ML, 1.4, 0.7, 0.02, mat("#fff", { map: textTex(["一蘭"], "#f4f1e6", GREEN, 256, 128, "bold 90px serif") }), 3.6, 2.1, -4.5);

  // ---------- 味集中カウンター：整排個人隔板座 ----------
  const N = 7, PITCH = 1.12, X0 = -4.0, CZ = -2.55, TOPY = 1.0;
  const boothXs = Array.from({ length: N }, (_, i) => X0 + i * PITCH);
  const HERO = 3;
  const sudare = mat("#fff", { map: sudareTex(), r: 0.8, side: THREE.DoubleSide });
  // 連續檯面與前板
  const len = N * PITCH + 0.1;
  const cxm = X0 + (N - 1) * PITCH / 2;
  box(BT, len, 0.06, 0.95, counterTop, cxm, TOPY - 0.03, CZ + 0.25);
  box(BT, len, TOPY - 0.06, 0.08, dwSolid, cxm, (TOPY - 0.06) / 2, CZ + 0.7);
  box(BT, len, 0.04, 0.3, dwSolid, cxm, 0.25, CZ + 0.55); // 踏腳板
  // 竹簾上方橫樑與廚房窗口框
  box(BT, len, 0.12, 0.12, dwSolid, cxm, 2.25, CZ - 0.22);
  box(BT, len, 0.9, 0.06, mat("#1d1510"), cxm, 2.75, CZ - 0.25);
  const stool = (x, z) => { cyl(BT, 0.05, 0.06, 0.62, mat("#1a1a1c", { m: 0.4 }), x, 0.31, z, 14); cyl(BT, 0.22, 0.24, 0.03, mat("#1a1a1c"), x, 0.02, z, 20); cyl(BT, 0.21, 0.2, 0.09, mat("#2b2320", { r: 0.7 }), x, 0.66, z, 24); };
  const faucet = (x) => { // 冷水蛇口＋杯塔
    cyl(BT, 0.018, 0.02, 0.26, steel, x, TOPY + 0.13, CZ - 0.12, 12);
    const sp = cyl(BT, 0.014, 0.014, 0.14, steel, x, TOPY + 0.25, CZ - 0.05, 10); sp.rotation.x = PI / 2;
    cyl(BT, 0.02, 0.02, 0.02, mat("#3a6fb0"), x, TOPY + 0.27, CZ - 0.12, 10);
    for (let i = 0; i < 3; i++) cyl(BT, 0.04, 0.034, 0.09, mat("#e6f1f6", { t: 0.45, r: 0.1 }), x + 0.13, TOPY + 0.045 + i * 0.035, CZ - 0.08, 16);
    box(BT, 0.16, 0.01, 0.16, steel, x, TOPY + 0.005, CZ - 0.04);
  };
  const callBtn = (x) => { rbox(BT, 0.09, 0.025, 0.09, 0.01, mat("#e8e4dc"), x, TOPY + 0.012, CZ + 0.55); cyl(BT, 0.028, 0.03, 0.018, mat(RED, { e: "#ff3020", ei: 0.35 }), x, TOPY + 0.03, CZ + 0.55, 16); };
  const hook = (x) => { box(BT, 0.05, 0.05, 0.08, mat("#b8a070", { m: 0.6 }), x, 1.55, CZ + 0.72 - 0.0); };
  boothXs.forEach((x, i) => {
    // 竹簾：半放下（主角席的竹簾是獨立物品 bamboo_blind）
    if (i === HERO) { stool(x, CZ + 1.25); return; }
    const bl = box(BT, PITCH - 0.12, 0.78, 0.02, sudare, x, 1.78, CZ - 0.2); bl.castShadow = true;
    cyl(BT, 0.025, 0.025, PITCH - 0.1, mat("#8a6238"), x, 1.38, CZ - 0.19, 10).rotation.z = PI / 2;
    stool(x, CZ + 1.25);
    if (i !== HERO) {
      faucet(x - 0.36);
      callBtn(x + 0.36);
      if (i % 2 === 0) ramenBowl(BT, x, TOPY, CZ + 0.18, 0.95);
      else { box(BT, 0.22, 0.004, 0.3, mat("#fbfaf6"), x - 0.05, TOPY + 0.003, CZ + 0.42); }
      rbox(BT, 0.2, 0.02, 0.14, 0.005, mat("#b9c0c7", { m: 0.8, r: 0.3 }), x + 0.2, TOPY + 0.01, CZ + 0.45);
    }
  });
  // 高隔板（每席之間＋兩端）
  for (let i = 0; i <= N; i++) {
    const x = X0 - PITCH / 2 + i * PITCH;
    box(BT, 0.05, 1.0, 1.55, dw, x, TOPY + 0.49, CZ + 0.45);
    box(BT, 0.06, 0.04, 1.55, dwSolid, x, TOPY + 1.0, CZ + 0.45);
  }
  // 座位背後：掛衣架立柱與荷物フック
  for (const x of [X0 - PITCH / 2, X0 + (N - 0.5) * PITCH]) { box(BT, 0.08, 2.2, 0.08, dwSolid, x, 1.1, CZ + 1.95); }
  box(BT, N * PITCH + 0.1, 0.08, 0.08, dwSolid, cxm, 2.16, CZ + 1.95);
  boothXs.forEach((x, i) => { if (i !== HERO) { box(BT, 0.04, 0.12, 0.04, dwSolid, x + 0.3, 2.05, CZ + 1.95); const hk = tor(BT, 0.035, 0.008, mat("#b8a070", { m: 0.6 }), x + 0.3, 1.96, CZ + 1.95, PI * 1.3); hk.rotation.y = PI / 2; } });

  // ---------- 入口 ----------
  // 候位長椅、植栽、立牌
  rbox(E, 1.8, 0.42, 0.5, 0.04, dwSolid, -3.9, 0.21, 3.3);
  rbox(E, 1.8, 0.08, 0.5, 0.03, mat("#5a1a1a", { r: 0.8 }), -3.9, 0.45, 3.3);
  for (const [x, z] of [[-5.2, 3.9], [5.2, -3.6]]) { cyl(E, 0.22, 0.17, 0.36, mat("#6b4a30"), x, 0.18, z, 16); sph(E, 0.42, mat("#3f7a3a", { r: 0.9 }), x, 0.78, z, 1, 1.2, 1); }
  // 右側走道：桌上調味料架、回收口
  rbox(E, 0.6, 0.9, 1.6, 0.02, dwSolid, 5.1, 0.45, -1.2);
  for (let i = 0; i < 3; i++) cyl(E, 0.05, 0.05, 0.16, mat(["#b3261e", "#2a2a2a", "#e8e0c8"][i]), 5.1, 0.98, -1.7 + i * 0.45, 14);
  // 廁所外的洗手台
  rbox(ML, 0.9, 0.8, 0.5, 0.02, mat("#e8e4dc"), 3.0, 0.4, 3.6);
  rbox(ML, 0.5, 0.08, 0.34, 0.03, mat("#ffffff"), 3.0, 0.84, 3.6);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const B = {
    ichiran_ticket_machine(g) { // 食券機
      rbox(g, 0.95, 1.85, 0.55, 0.04, mat("#ece8df", { r: 0.45 }), 0, 0.925, 0);
      box(g, 0.95, 0.22, 0.56, mat(RED), 0, 1.74, 0.005);
      box(g, 0.7, 0.14, 0.01, mat("#fff", { map: textTex(["食券"], RED, "#fff", 200, 60, "bold 44px serif") }), 0, 1.74, 0.29);
      box(g, 0.78, 1.04, 0.02, mat("#fff", { map: ticketTex(), e: "#ffffff", ei: 0.25, emap: ticketTex() }), 0, 1.08, 0.28);
      box(g, 0.3, 0.05, 0.02, mat("#1c1f24"), -0.2, 0.46, 0.28); // 紙幣口
      cyl(g, 0.035, 0.035, 0.02, mat("#9aa2ab", { m: 0.7 }), 0.22, 0.47, 0.28, 14).rotation.x = PI / 2; // 硬貨口
      rbox(g, 0.42, 0.16, 0.06, 0.01, mat("#2b2f36"), 0, 0.26, 0.28); // 食券取出口
      box(g, 0.3, 0.01, 0.08, mat("#f6e7b8"), 0, 0.27, 0.33);
      hit(g, 1.05, 1.95, 0.7, 0, 0.95, 0);
    },
    seat_board(g) { // 空席案内板
      rbox(g, 1.5, 0.95, 0.08, 0.02, mat("#2a2a2c", { r: 0.5 }), 0, 0, 0);
      const t = seatBoardTex();
      box(g, 1.4, 0.84, 0.01, mat("#fff", { map: t, e: "#ffffff", ei: 0.55, emap: t }), 0, 0, 0.045);
      hit(g, 1.6, 1.05, 0.2, 0, 0, 0);
    },
    solo_booth(g) { // 味集中隔板座：以主角席為中心，含高隔板、檯面、竹簾窗、高腳椅
      box(g, PITCH - 0.05, 0.012, 0.9, mat("#3a302a", { r: 0.4 }), 0, 0.0, -0.1);
      for (const s of [-1, 1]) { box(g, 0.055, 1.0, 1.55, dw, s * PITCH / 2, 0.49, 0.1); box(g, 0.065, 0.04, 1.55, dwSolid, s * PITCH / 2, 1.0, 0.1); }
      cyl(g, 0.05, 0.06, 0.62, mat("#1a1a1c", { m: 0.4 }), 0, -0.68, 0.9, 14);
      cyl(g, 0.22, 0.24, 0.03, mat("#1a1a1c"), 0, -0.97, 0.9, 20);
      cyl(g, 0.21, 0.2, 0.09, mat("#2b2320", { r: 0.7 }), 0, -0.33, 0.9, 24);
      hit(g, PITCH + 0.1, 1.5, 1.9, 0, 0.2, 0.2);
    },
    order_sheet(g) { // オーダー用紙＋紅鉛筆
      const t = orderTex();
      box(g, 0.24, 0.003, 0.32, mat("#fff", { map: t }), 0, 0.002, 0);
      const pen = cyl(g, 0.006, 0.006, 0.17, mat("#d0241f"), 0.15, 0.008, 0.0, 8); pen.rotation.x = PI / 2; pen.rotation.z = 0.2;
      hit(g, 0.4, 0.06, 0.38, 0.02, 0.02, 0);
    },
    bamboo_blind(g) { // すだれ（半放下）
      box(g, PITCH - 0.12, 0.8, 0.02, sudare, 0, 0, 0);
      cyl(g, 0.028, 0.028, PITCH - 0.08, mat("#8a6238"), 0, -0.41, 0.005, 10).rotation.z = PI / 2;
      box(g, PITCH - 0.06, 0.05, 0.06, dwSolid, 0, 0.42, 0);
      hit(g, PITCH, 1.0, 0.16, 0, 0, 0);
    },
    water_faucet(g) { // 冷水蛇口＋杯塔
      cyl(g, 0.02, 0.022, 0.28, steel, 0, 0.14, -0.06, 12);
      const sp = cyl(g, 0.015, 0.015, 0.15, steel, 0, 0.27, 0.01, 10); sp.rotation.x = PI / 2;
      cyl(g, 0.022, 0.022, 0.02, mat("#3a6fb0"), 0, 0.29, -0.06, 10);
      box(g, 0.18, 0.012, 0.18, steel, 0, 0.006, 0.02);
      for (let i = 0; i < 4; i++) cyl(g, 0.042, 0.036, 0.095, mat("#e6f1f6", { t: 0.45, r: 0.1 }), 0.15, 0.048 + i * 0.035, -0.02, 16);
      hit(g, 0.36, 0.36, 0.26, 0.06, 0.16, 0);
    },
    coat_hook(g) { // ハンガー・荷物フック：立柱掛衣架＋外套＋座位下掛鉤與包包
      box(g, 0.05, 2.1, 0.05, dwSolid, 0, 1.05, -0.1);
      box(g, 0.05, 0.05, 0.3, dwSolid, 0, 2.05, 0.02);
      const hk = tor(g, 0.035, 0.008, mat("#c8b080", { m: 0.6 }), 0, 1.95, 0.12, PI * 1.4); hk.rotation.y = PI / 2;
      // 衣架
      const h1 = tor(g, 0.16, 0.008, mat("#8a6238"), 0, 1.72, 0.12, PI); h1.rotation.y = PI / 2;
      box(g, 0.02, 0.36, 0.44, mat("#2d3a55", { r: 0.85 }), 0, 1.5, 0.12); // 外套
      sph(g, 0.1, mat("#2d3a55", { r: 0.85 }), 0, 1.68, 0.12, 0.5, 0.5, 1.6);
      // 包包
      rbox(g, 0.26, 0.3, 0.14, 0.04, mat("#7a4a2a", { r: 0.7 }), 0.0, 0.55, 0.2);
      tor(g, 0.07, 0.01, mat("#4a2a16"), 0, 0.72, 0.2, PI);
      hit(g, 0.5, 2.2, 0.5, 0, 1.1, 0.08);
    },
    tonkotsu_ramen(g) { ramenBowl(g, 0, 0, 0); hit(g, 0.36, 0.16, 0.36, 0, 0.06, 0); },
    kaedama_plate(g) { // 替玉プレート＋替玉食券
      rbox(g, 0.24, 0.018, 0.16, 0.006, mat("#c9d0d6", { m: 0.85, r: 0.25 }), 0, 0.009, 0);
      box(g, 0.12, 0.003, 0.07, mat("#fff", { map: textTex(["替玉"], "#fff7e0", RED, 120, 70, "bold 44px sans-serif") }), -0.02, 0.02, 0);
      hit(g, 0.3, 0.08, 0.22, 0, 0.03, 0);
    },
    ichiran_call_btn(g) { // 呼び出しボタン
      rbox(g, 0.1, 0.028, 0.1, 0.01, mat("#e8e4dc"), 0, 0.014, 0);
      cyl(g, 0.032, 0.034, 0.02, mat(RED, { e: "#ff3020", ei: 0.45 }), 0, 0.036, 0, 18);
      hit(g, 0.16, 0.08, 0.16, 0, 0.03, 0);
    },
    ichiran_restroom(g) { // 廁所：門＋牆上多個衛生紙架
      box(g, 1.5, 2.4, 0.08, dwSolid, 0, 1.2, -0.1);
      rbox(g, 0.9, 2.1, 0.05, 0.01, mat("#5a3a24", { r: 0.5 }), -0.2, 1.05, -0.04);
      sph(g, 0.03, mat("#c8b080", { m: 0.7 }), 0.15, 1.0, 0.0);
      box(g, 0.3, 0.12, 0.01, mat("#fff", { map: textTex(["トイレ"], "#f4f1e6", "#222", 200, 80, "bold 52px sans-serif") }), -0.2, 1.85, -0.01);
      for (let i = 0; i < 4; i++) {
        const y = 0.55 + i * 0.42;
        box(g, 0.16, 0.05, 0.12, steel, 0.55, y + 0.1, 0.0);
        cyl(g, 0.06, 0.06, 0.12, mat("#fbfbf8", { r: 0.9 }), 0.55, y, 0.03, 18).rotation.z = PI / 2;
        box(g, 0.1, 0.12, 0.004, mat("#fbfbf8"), 0.55, y - 0.1, 0.085);
      }
      hit(g, 1.6, 2.5, 0.4, 0, 1.2, 0);
    },
  };
  const HX = boothXs[HERO];
  add("ichiran_ticket_machine", "ichiran_entry", -4.6, 0.04, 1.6, PI / 2);
  add("seat_board", "ichiran_entry", -5.66, 1.85, -0.6, PI / 2);
  add("solo_booth", "ichiran_booth", HX, TOPY, CZ + 0.35, 0);
  add("order_sheet", "ichiran_booth", HX - 0.12, TOPY, CZ + 0.42, 0);
  add("bamboo_blind", "ichiran_booth", HX, 1.78, CZ - 0.2, 0);
  add("water_faucet", "ichiran_booth", HX - 0.36, TOPY, CZ - 0.02, 0);
  add("coat_hook", "ichiran_booth", HX + 0.32, 0.04, CZ + 1.85, 0);
  add("tonkotsu_ramen", "ichiran_meal", HX + 0.02, TOPY, CZ + 0.12, 0);
  add("kaedama_plate", "ichiran_meal", HX + 0.3, TOPY, CZ + 0.46, 0);
  add("ichiran_call_btn", "ichiran_meal", HX + 0.42, TOPY, CZ + 0.2, 0);
  add("ichiran_restroom", "ichiran_meal", 4.6, 0.04, 3.2, -PI / 2);
  return { rooms, objects, floors, H };
}
