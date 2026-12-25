// 「交通 › 🚕 計程車・叫車」場景 v20：路邊計程車招呼站＋叫車接送區。
// 外觀：後牆上方黃色招牌「TAXI のりば / PICKUP」（朝外 +z，總覽由左至右）、後方街屋剪影、柏油車道＋人行道。
// 3 個分區：tx_stand 乗り場・配車區（タクシー、タクシー乗り場、配車アプリ、ベンチ）、
// tx_cabin 乗車・座席區（自動ドア、後部座席、運転席、トランク）、
// tx_pay 料金・支払い區（料金メーター、カーナビ、決済端末、領収書）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const YEL = "#f5c400", BLK = "#15171b";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

function taxiSignTex() {
  return canvasTex(1400, 230, (c, w, h) => {
    c.fillStyle = YEL; c.fillRect(0, 0, w, h);
    c.fillStyle = BLK; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
    // 黑白棋盤邊
    for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? "#ffffff" : BLK; c.fillRect(i * 35, 14, 35, 16); c.fillStyle = i % 2 ? BLK : "#ffffff"; c.fillRect(i * 35, h - 30, 35, 16); }
    c.textBaseline = "middle"; c.textAlign = "left";
    c.fillStyle = BLK; c.font = "900 140px Arial, sans-serif"; c.fillText("TAXI", 50, h / 2 + 4);
    c.font = "900 104px 'Noto Sans JP', sans-serif"; c.fillText("のりば", 400, h / 2 + 6);
    c.font = "900 84px Arial, sans-serif"; c.fillText("PICKUP", 760, h / 2 - 26);
    c.font = "bold 46px 'Noto Sans JP', sans-serif"; c.fillText("TAXI STAND", 764, h / 2 + 52);
    // 右側計程車小圖示
    c.fillStyle = BLK; c.fillRect(1150, 92, 190, 62); c.fillRect(1185, 52, 120, 46);
    c.fillStyle = YEL; c.fillRect(1196, 60, 46, 32); c.fillRect(1250, 60, 46, 32);
    c.fillStyle = BLK; for (const x of [1190, 1300]) { c.beginPath(); c.arc(x, 158, 22, 0, PI * 2); c.fill(); }
    c.fillStyle = "#ffffff"; for (const x of [1190, 1300]) { c.beginPath(); c.arc(x, 158, 9, 0, PI * 2); c.fill(); }
  });
}
function checkerTex() {
  return canvasTex(256, 64, (c, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? "#ffffff" : BLK; c.fillRect(i * 32, j * 32, 32, 32); } }, [3, 1]);
}

export function buildTaxi(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-X"; root.add(F); floors.X = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const ST = rooms.tx_stand, CB = rooms.tx_cabin, PY = rooms.tx_pay;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), dark = mat("#2a2e36", { r: 0.6 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 車道（柏油）z -5.2 .. 1.4
  box(F, 13.2, 0.08, 6.6, mat("#4b4f56", { r: 0.95 }), 0, 0, -1.9).receiveShadow = true;
  // 車道標線
  for (let x = -6.0; x < 6.2; x += 1.6) box(F, 0.9, 0.01, 0.12, mat("#e8e8e0"), x, 0.045, -4.3);
  // 招呼站黃色框線
  box(F, 6.4, 0.012, 0.1, mat(YEL), -0.2, 0.046, -2.6); box(F, 6.4, 0.012, 0.1, mat(YEL), -0.2, 0.046, 1.1);
  for (const x of [-3.4, 3.0]) box(F, 0.1, 0.012, 3.7, mat(YEL), x, 0.046, -0.75);
  // 人行道 z 1.4 .. 5.2
  box(F, 13.2, 0.2, 3.8, mat("#fff", { map: tileTex("#cfcbc0", "#d9d5ca", "#b5b1a6", 8, [8, 2]) }), 0, 0.06, 3.3).receiveShadow = true;
  box(F, 13.2, 0.22, 0.12, mat("#e3e0d8"), 0, 0.07, 1.42);
  // 後牆＋後方街屋
  box(F, 13.6, 2.4, 0.16, mat("#d9d6cf", { r: 0.85 }), 0, 1.2, -5.55);
  const blds = [[-6.0, 3.6, "#8d97a6"], [-4.3, 4.4, "#a3a9b3"], [-2.6, 3.2, "#7f8a99"], [2.8, 4.0, "#98a0ab"], [4.5, 3.4, "#87919f"], [6.0, 4.2, "#a0a6b0"]];
  for (const [x, hh, c] of blds) {
    box(F, 1.6, hh, 0.8, mat(c, { r: 0.8 }), x, hh / 2 - 0.2, -6.05);
    for (let y = 0.6; y < hh - 0.6; y += 0.7) for (const dx of [-0.4, 0.4]) box(F, 0.36, 0.36, 0.02, mat("#d7ecfa", { e: "#ffe9a8", ei: 0.25 }), x + dx, y, -5.64);
  }
  // 招牌（後牆上方，朝 +z）
  box(F, 8.4, 1.35, 0.14, mat(BLK), -1.6, 3.35, -5.42);
  plane(F, 8.2, 1.25, taxiSignTex(), -1.6, 3.35, -5.34, 0, 0.4);
  for (const x of [-5.4, 2.2]) cyl(F, 0.06, 0.06, 1.4, steel, x, 2.0, -5.45);
  // 街燈
  for (const x of [-6.2, 6.2]) { cyl(F, 0.06, 0.08, 4.2, mat("#5b6169", { m: 0.5 }), x, 2.1, 4.6); box(F, 0.5, 0.12, 0.3, mat("#fff6d0", { e: "#ffe9a0", ei: 0.9 }), x + (x < 0 ? 0.3 : -0.3), 4.2, 4.6); }

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);
  const wheel = (g, x, z) => { const w = cyl(g, 0.33, 0.33, 0.22, mat("#1b1b1d", { r: 0.9 }), x, 0.33, z, 24); w.rotation.x = PI / 2; const hb = cyl(g, 0.17, 0.17, 0.23, steel, x, 0.33, z, 20); hb.rotation.x = PI / 2; };
  const seat = (g, x, z, c, w = 0.62) => { rbox(g, 0.56, 0.14, w, 0.05, mat(c, { r: 0.8 }), x, 0.66, z); const b = rbox(g, 0.14, 0.66, w, 0.05, mat(c, { r: 0.8 }), x + 0.3, 0.98, z); b.rotation.z = -0.12; rbox(g, 0.16, 0.16, w * 0.5, 0.05, mat(c, { r: 0.8 }), x + 0.36, 1.36, z); };

  const B = {
    tx_taxi(g) { // タクシー（黑／黃日本計程車，開放式車頂剖面，車頂 TAXI 燈）
      const body = mat(BLK, { m: 0.35, r: 0.3 }), trim = mat("#3a3d44", { m: 0.4, r: 0.4 });
      const L = 4.6, W = 1.85, zf = W / 2;
      // 底盤、地板
      rbox(g, L, 0.34, W, 0.08, body, 0, 0.42, 0);
      box(g, 3.3, 0.03, W - 0.2, mat("#8a8175", { r: 0.9 }), -0.25, 0.6, 0);
      // 引擎蓋（前方 -x）與行李廂側（+x）
      rbox(g, 1.05, 0.42, W - 0.04, 0.08, body, -1.75, 0.78, 0);
      // 側裙（近側 +z 較低，方便看車內）
      box(g, 3.2, 0.42, 0.08, body, -0.1, 0.8, zf - 0.04);
      box(g, 3.2, 0.8, 0.08, body, -0.1, 0.99, -zf + 0.04);
      // 黃黑棋盤腰帶
      const ck = mat("#fff", { map: checkerTex(), r: 0.5 });
      box(g, 3.2, 0.12, 0.02, ck, -0.1, 0.9, zf + 0.005);
      box(g, 3.2, 0.12, 0.02, ck, -0.1, 1.2, -zf - 0.005);
      // 車窗框柱（A/B/C 柱）與遠側窗
      for (const x of [-1.25, 0.25, 1.55]) for (const s of [-1, 1]) box(g, 0.08, 0.62, 0.08, body, x, 1.32, s * (zf - 0.04));
      box(g, 2.8, 0.06, 0.08, body, 0.15, 1.64, -zf + 0.04);
      const glass = mat("#bcdcf0", { t: 0.3, r: 0.05 });
      box(g, 1.4, 0.56, 0.03, glass, -0.5, 1.33, -zf + 0.02);
      box(g, 1.2, 0.56, 0.03, glass, 0.9, 1.33, -zf + 0.02);
      // 前擋風玻璃（斜）
      const ws = box(g, 0.04, 0.66, W - 0.16, glass, -1.22, 1.32, 0); ws.rotation.z = -0.35;
      for (const s of [-1, 1]) { const p = box(g, 0.06, 0.7, 0.06, body, -1.22, 1.32, s * (zf - 0.04)); p.rotation.z = -0.35; }
      // 後窗
      box(g, 0.04, 0.5, W - 0.2, glass, 1.55, 1.36, 0);
      // 車頂邊框（開放式車頂：只留四周框）
      for (const s of [-1, 1]) box(g, 2.85, 0.06, 0.1, body, 0.15, 1.68, s * (zf - 0.05));
      box(g, 0.1, 0.06, W - 0.1, body, -1.25, 1.68, 0); box(g, 0.1, 0.06, W - 0.1, body, 1.55, 1.68, 0);
      // 車頂 TAXI 燈（發光）
      box(g, 0.12, 0.1, 0.12, dark, 0.1, 1.74, 0);
      rbox(g, 0.62, 0.26, 0.3, 0.06, mat("#fff4b0", { e: "#ffd84a", ei: 1.4 }), 0.1, 1.9, 0);
      label(g, ["TAXI"], "#ffe27a", BLK, 0.5, 0.2, 0.1, 1.9, 0.155, 0, "900 60px Arial, sans-serif");
      label(g, ["TAXI"], "#ffe27a", BLK, 0.5, 0.2, 0.1, 1.9, -0.155, PI, "900 60px Arial, sans-serif");
      // 遠側前門、後門線條
      for (const x of [-0.5, 0.9]) box(g, 0.02, 0.7, 0.01, trim, x + 0.7, 0.98, -zf - 0.005);
      // 近側前門（關）
      box(g, 0.02, 0.4, 0.01, trim, -1.2, 0.8, zf + 0.005); box(g, 0.16, 0.04, 0.03, steel, -0.1, 0.95, zf + 0.01);
      // 車頭燈、尾燈、車牌、保險桿
      for (const s of [-1, 1]) { box(g, 0.04, 0.16, 0.36, mat("#fffbe0", { e: "#fff4c0", ei: 0.8 }), -L / 2 - 0.005, 0.72, s * 0.62); box(g, 0.04, 0.2, 0.26, mat("#c8202a", { e: "#a01018", ei: 0.5 }), L / 2 + 0.005, 0.98, s * 0.68); }
      box(g, 0.1, 0.16, W, mat("#2b2d31"), -L / 2 + 0.02, 0.4, 0); box(g, 0.1, 0.16, W, mat("#2b2d31"), L / 2 - 0.02, 0.4, 0);
      label(g, ["品川 500"], "#1f7a3a", "#ffffff", 0.34, 0.16, -L / 2 - 0.03, 0.5, 0, -PI / 2, "bold 40px 'Noto Sans JP', sans-serif");
      // 後視鏡
      for (const s of [-1, 1]) rbox(g, 0.1, 0.12, 0.2, 0.03, body, -1.15, 1.08, s * (zf + 0.1));
      for (const x of [-1.45, 1.45]) for (const z of [-zf + 0.02, zf - 0.02]) wheel(g, x, z);
      hit(g, L + 0.2, 2.1, W + 0.3, 0, 1.0, 0);
    },
    tx_pole(g) { // タクシー乗り場（招呼站立牌）
      cyl(g, 0.05, 0.06, 2.6, steel, 0, 1.3, 0);
      cyl(g, 0.22, 0.26, 0.08, dark, 0, 0.04, 0);
      box(g, 0.9, 0.9, 0.08, mat(BLK), 0, 2.25, 0);
      const t = canvasTex(400, 400, (c, w, h) => {
        c.fillStyle = YEL; c.fillRect(0, 0, w, h); c.strokeStyle = BLK; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
        c.fillStyle = BLK; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 92px Arial, sans-serif"; c.fillText("TAXI", w / 2, 100);
        c.font = "900 70px 'Noto Sans JP', sans-serif"; c.fillText("のりば", w / 2, 205);
        c.font = "bold 44px Arial, sans-serif"; c.fillText("TAXI STAND", w / 2, 310);
      });
      plane(g, 0.82, 0.82, t, 0, 2.25, 0.045, 0, 0.4);
      plane(g, 0.82, 0.82, t, 0, 2.25, -0.045, PI, 0.4);
      label(g, ["1番のりば"], "#ffffff", BLK, 0.7, 0.18, 0, 1.62, 0.03, 0, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, 1.0, 2.8, 0.5, 0, 1.4, 0);
    },
    tx_app(g) { // 配車アプリ（叫車 App 手機立牌＋PICKUP 接送點指示牌）
      // 手機（放大的道具）
      const ph = new THREE.Group(); ph.position.set(-0.35, 1.25, 0.1); ph.rotation.set(-0.25, 0.25, 0); g.add(ph);
      rbox(ph, 0.62, 1.2, 0.06, 0.06, mat("#1d1f24", { r: 0.3 }), 0, 0, 0);
      const scr = canvasTex(360, 700, (c, w, h) => {
        c.fillStyle = "#f4f7fb"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#1faa59"; c.fillRect(0, 0, w, 90);
        c.fillStyle = "#ffffff"; c.font = "900 48px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("配車アプリ", 20, 46);
        // 地圖
        c.fillStyle = "#e3eadf"; c.fillRect(14, 104, w - 28, 330);
        c.strokeStyle = "#ffffff"; c.lineWidth = 18; c.beginPath(); c.moveTo(20, 300); c.lineTo(340, 220); c.stroke(); c.beginPath(); c.moveTo(150, 110); c.lineTo(200, 430); c.stroke();
        c.strokeStyle = "#2f7de1"; c.lineWidth = 10; c.beginPath(); c.moveTo(70, 380); c.lineTo(170, 300); c.lineTo(290, 170); c.stroke();
        c.fillStyle = "#e23b3b"; c.beginPath(); c.arc(290, 170, 18, 0, PI * 2); c.fill();
        c.fillStyle = BLK; c.fillRect(50, 366, 40, 24);
        c.fillStyle = "#1d1f24"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.fillText("タクシーを呼ぶ", 30, 490);
        c.fillStyle = "#555"; c.font = "bold 32px 'Noto Sans JP', sans-serif"; c.fillText("あと 3分 ・ ¥1,200", 30, 545);
        c.fillStyle = "#1faa59"; c.fillRect(30, 590, w - 60, 80);
        c.fillStyle = "#ffffff"; c.font = "900 42px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.fillText("予約する", w / 2, 630);
      });
      const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.12), mat("#fff", { map: scr, e: "#ffffff", ei: 0.55, emap: scr })); sm.position.z = 0.032; ph.add(sm);
      cyl(g, 0.03, 0.03, 0.7, steel, -0.35, 0.35, 0.0);
      // PICKUP 接送點指示牌
      cyl(g, 0.04, 0.05, 2.2, steel, 0.55, 1.1, -0.1);
      box(g, 0.9, 0.62, 0.06, mat("#1faa59"), 0.55, 1.95, -0.1);
      label(g, ["PICKUP"], "#1faa59", "#ffffff", 0.84, 0.26, 0.55, 2.08, -0.065, 0, "900 64px Arial, sans-serif");
      label(g, ["配車アプリ乗り場"], "#1faa59", "#ffffff", 0.84, 0.2, 0.55, 1.82, -0.065, 0, "bold 40px 'Noto Sans JP', sans-serif");
      hit(g, 1.8, 2.4, 0.8, 0.1, 1.2, 0);
    },
    tx_bench(g) { // ベンチ（招呼站候車長椅）
      const wood = mat("#8a6a45", { r: 0.7 }), metal = mat("#3d434b", { m: 0.5, r: 0.4 });
      for (let i = 0; i < 4; i++) box(g, 1.8, 0.05, 0.1, wood, 0, 0.46, -0.18 + i * 0.12);
      for (let i = 0; i < 3; i++) box(g, 1.8, 0.09, 0.04, wood, 0, 0.64 + i * 0.13, -0.26);
      for (const s of [-1, 1]) { box(g, 0.06, 0.46, 0.5, metal, s * 0.78, 0.23, 0); box(g, 0.05, 0.5, 0.05, metal, s * 0.78, 0.7, -0.26); box(g, 0.05, 0.05, 0.5, metal, s * 0.86, 0.66, -0.02); }
      hit(g, 1.9, 1.0, 0.7, 0, 0.5, -0.05);
    },
    tx_door(g) { // 自動ドア（計程車左後自動門，向外打開）
      const body = mat(BLK, { m: 0.35, r: 0.3 });
      const d = new THREE.Group(); d.position.set(-0.55, 0, 0); d.rotation.y = -1.0; g.add(d);
      rbox(d, 1.05, 0.62, 0.07, 0.03, body, 0.52, 0.72, 0);
      box(d, 1.05, 0.1, 0.02, mat("#fff", { map: checkerTex(), r: 0.5 }), 0.52, 0.9, 0.04);
      for (const x of [0.03, 1.01]) box(d, 0.06, 0.6, 0.06, body, x, 1.32, 0);
      box(d, 1.05, 0.06, 0.07, body, 0.52, 1.62, 0);
      box(d, 0.94, 0.54, 0.02, mat("#bcdcf0", { t: 0.3, r: 0.05 }), 0.52, 1.32, 0);
      box(d, 0.98, 0.56, 0.02, mat("#4a4036", { r: 0.8 }), 0.52, 0.72, -0.04);
      box(d, 0.16, 0.04, 0.03, steel, 0.86, 0.95, 0.05);
      // 「自動ドア」貼紙
      label(d, ["自動ドア"], YEL, BLK, 0.5, 0.12, 0.52, 0.58, 0.04, 0, "bold 44px 'Noto Sans JP', sans-serif");
      // 門檻黃色警示
      box(g, 1.1, 0.02, 0.08, mat(YEL), 0, 0.6, -0.08);
      hit(g, 1.3, 1.8, 1.3, -0.1, 0.9, 0.45);
    },
    tx_rear_seat(g) { // 後部座席（後座長椅＋白色蕾絲椅套＋安全帶）
      const c = mat("#e9e4d6", { r: 0.85 }), base = mat("#5a5148", { r: 0.8 });
      box(g, 0.62, 0.3, 1.5, base, 0, 0.5, 0);
      rbox(g, 0.6, 0.14, 1.5, 0.05, c, -0.02, 0.7, 0);
      const b = rbox(g, 0.14, 0.7, 1.5, 0.05, c, 0.28, 1.02, 0); b.rotation.z = -0.1;
      for (const z of [-0.5, 0, 0.5]) box(g, 0.02, 0.6, 0.02, mat("#cfc8b6"), 0.2, 1.02, z);
      for (const z of [-0.5, 0.5]) rbox(g, 0.18, 0.16, 0.34, 0.05, c, 0.34, 1.42, z);
      // 安全帶
      const belt = box(g, 0.02, 0.7, 0.07, mat("#2c2f36"), 0.2, 1.02, -0.62); belt.rotation.x = 0.0;
      box(g, 0.08, 0.06, 0.08, mat("#b9bec6", { m: 0.6 }), 0.05, 0.8, -0.3);
      label(g, ["後部座席"], "#ffffff", BLK, 0.6, 0.14, 0.37, 1.25, 0, PI / 2, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, 0.9, 1.6, 1.7, 0.05, 0.85, 0);
    },
    tx_driver(g) { // 運転席（駕駛座＋方向盤＋司機）
      seat(g, 0.05, 0, "#3a3f4a", 0.6);
      // 司機
      cyl(g, 0.15, 0.19, 0.5, mat("#f4f4f4"), 0.02, 1.05, 0);
      sph(g, 0.12, mat("#f1c9a5"), 0.0, 1.42, 0);
      box(g, 0.24, 0.05, 0.22, mat("#1d2a44"), 0.0, 1.53, 0);
      box(g, 0.12, 0.03, 0.2, mat("#1d2a44"), -0.14, 1.5, 0);
      // 方向盤（右側駕駛：日本車在右側，這裡位於 -z 側）
      const sw = tor(g, 0.18, 0.022, mat("#1b1b1d"), -0.42, 1.08, 0); sw.rotation.y = PI / 2; sw.rotation.x = 0.35;
      const col = cyl(g, 0.025, 0.025, 0.3, dark, -0.52, 0.98, 0); col.rotation.z = PI / 2 - 0.4;
      // 儀表板
      rbox(g, 0.36, 0.3, 1.5, 0.05, mat("#26282d", { r: 0.5 }), -0.72, 0.92, 0.35);
      hit(g, 1.2, 1.7, 0.9, -0.2, 0.85, 0);
    },
    tx_trunk(g) { // トランク（打開的行李廂＋行李箱）
      const body = mat(BLK, { m: 0.35, r: 0.3 });
      box(g, 0.95, 0.5, 1.7, body, 0, 0.72, 0);
      box(g, 0.8, 0.04, 1.5, mat("#3a3632"), 0, 0.62, 0);
      // 內壁
      for (const s of [-1, 1]) box(g, 0.9, 0.36, 0.06, mat("#2a2c31"), 0, 0.8, s * 0.8);
      box(g, 0.06, 0.36, 1.6, mat("#2a2c31"), -0.44, 0.8, 0);
      // 打開的廂蓋
      const lid = new THREE.Group(); lid.position.set(0.46, 0.98, 0); lid.rotation.z = -1.05; g.add(lid);
      rbox(lid, 0.95, 0.06, 1.72, 0.03, body, -0.46, 0.03, 0);
      box(lid, 0.8, 0.01, 1.5, mat("#2a2c31"), -0.46, -0.005, 0);
      // 行李箱
      rbox(g, 0.5, 0.34, 0.72, 0.05, mat("#d8453a", { r: 0.4 }), -0.02, 0.86, -0.25);
      box(g, 0.52, 0.02, 0.74, mat("#8e2420"), -0.02, 0.92, -0.25);
      rbox(g, 0.36, 0.26, 0.5, 0.04, mat("#3a78c8", { r: 0.5 }), 0.02, 0.82, 0.45);
      hit(g, 1.2, 1.9, 1.9, 0, 0.95, 0);
    },
    tx_meter(g) { // 料金メーター（計費表，放在儀表板上）
      box(g, 0.5, 0.04, 0.7, mat("#26282d"), 0, 0.02, 0);
      rbox(g, 0.22, 0.3, 0.56, 0.03, mat("#1b1d22", { r: 0.4 }), 0, 0.19, 0);
      const t = canvasTex(400, 220, (c, w, h) => {
        c.fillStyle = "#0a0c0a"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#ffb02e"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("料金メーター", 16, 36);
        c.fillStyle = "#7CFC8A"; c.font = "bold 84px monospace"; c.fillText("¥1,200", 40, 130);
        c.fillStyle = "#ff5050"; c.font = "bold 34px 'Noto Sans JP', sans-serif"; c.fillText("賃走", 300, 190);
      });
      plane(g, 0.5, 0.26, t, 0.115, 0.2, 0, PI / 2, 0.9);
      for (let i = 0; i < 3; i++) box(g, 0.02, 0.04, 0.08, mat(["#e8453a", "#f2c500", "#3a7ad8"][i]), 0.115, 0.07, -0.18 + i * 0.18);
      hit(g, 0.5, 0.5, 0.8, 0, 0.25, 0);
    },
    tx_gps(g) { // カーナビ（儀表板上的導航螢幕）
      box(g, 0.16, 0.06, 0.2, dark, 0.05, 0.03, 0);
      cyl(g, 0.02, 0.03, 0.16, dark, 0.05, 0.12, 0);
      const s = new THREE.Group(); s.position.set(0, 0.36, 0); s.rotation.y = PI / 2; s.rotation.x = -0.15; g.add(s);
      rbox(s, 0.62, 0.4, 0.04, 0.02, mat("#15171b"), 0, 0, 0);
      const t = canvasTex(480, 300, (c, w, h) => {
        c.fillStyle = "#e8efe3"; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#ffffff"; c.lineWidth = 22; c.beginPath(); c.moveTo(0, 200); c.lineTo(480, 120); c.stroke(); c.beginPath(); c.moveTo(200, 0); c.lineTo(260, 300); c.stroke();
        c.strokeStyle = "#3b82e6"; c.lineWidth = 12; c.beginPath(); c.moveTo(40, 260); c.lineTo(220, 190); c.lineTo(240, 80); c.lineTo(440, 50); c.stroke();
        c.fillStyle = "#e23b3b"; c.beginPath(); c.moveTo(60, 230); c.lineTo(40, 275); c.lineTo(82, 272); c.closePath(); c.fill();
        c.fillStyle = "rgba(10,20,40,.8)"; c.fillRect(0, 0, w, 44);
        c.fillStyle = "#ffffff"; c.font = "bold 30px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("カーナビ  東京駅  あと 12分", 12, 23);
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.36), mat("#fff", { map: t, e: "#ffffff", ei: 0.7, emap: t })); m.position.z = 0.022; s.add(m);
      hit(g, 0.5, 0.7, 0.8, 0, 0.35, 0);
    },
    tx_payment(g) { // 決済端末（後座前方的刷卡／QR 支付平板）
      cyl(g, 0.025, 0.03, 0.5, dark, 0, 0.25, -0.05);
      const s = new THREE.Group(); s.position.set(0, 0.62, 0); s.rotation.y = PI / 2; s.rotation.x = -0.3; g.add(s);
      rbox(s, 0.5, 0.66, 0.04, 0.03, mat("#f1f2f4", { r: 0.4 }), 0, 0, 0);
      const t = canvasTex(360, 480, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#1f4fa3"; c.fillRect(0, 0, w, 70);
        c.fillStyle = "#ffffff"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("決済端末", 16, 36);
        c.fillStyle = "#1a1a1a"; c.font = "900 64px monospace"; c.fillText("¥1,200", 60, 130);
        // QR
        c.fillStyle = "#111"; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if ((i * 7 + j * 3 + i * j) % 3 !== 0) c.fillRect(110 + i * 16, 180 + j * 16, 14, 14);
        for (const [x, y] of [[110, 180], [206, 180], [110, 276]]) { c.fillStyle = "#111"; c.fillRect(x, y, 44, 44); c.fillStyle = "#fff"; c.fillRect(x + 8, y + 8, 28, 28); c.fillStyle = "#111"; c.fillRect(x + 16, y + 16, 12, 12); }
        c.fillStyle = "#1f4fa3"; c.fillRect(30, 360, 140, 90);
        c.fillStyle = "#ffffff"; c.font = "bold 34px 'Noto Sans JP', sans-serif"; c.fillText("カード", 52, 405);
        c.fillStyle = "#1faa59"; c.fillRect(190, 360, 140, 90);
        c.fillStyle = "#ffffff"; c.fillText("QR", 240, 405);
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.62), mat("#fff", { map: t, e: "#ffffff", ei: 0.6, emap: t })); m.position.z = 0.022; s.add(m);
      // 讀卡縫
      box(s, 0.3, 0.02, 0.02, dark, 0, -0.3, 0.025);
      hit(g, 0.6, 1.0, 0.6, 0, 0.5, 0);
    },
    tx_receipt(g) { // 領収書（收據，放在小托盤上）
      rbox(g, 0.5, 0.03, 0.4, 0.01, mat("#2b2d31"), 0, 0.015, 0);
      const t = canvasTex(300, 460, (c, w, h) => {
        c.fillStyle = "#fbfaf4"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#1a1a1a"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 60px 'Noto Sans JP', sans-serif"; c.fillText("領収書", w / 2, 60);
        c.font = "bold 30px sans-serif"; c.fillText("RECEIPT", w / 2, 115);
        c.textAlign = "left"; c.font = "bold 30px 'Noto Sans JP', sans-serif";
        c.fillText("乗車  10:05", 24, 180); c.fillText("降車  10:24", 24, 225);
        c.font = "900 44px 'Noto Sans JP', sans-serif"; c.fillText("合計 ¥1,200", 24, 300);
        c.font = "bold 26px 'Noto Sans JP', sans-serif"; c.fillText("東京タクシー", 24, 370);
        for (let i = 0; i < 26; i++) c.fillRect(24 + i * 10, 400, (i % 3) + 2, 36);
      });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.52), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); p.rotation.x = -PI / 2; p.rotation.z = 0.2; p.position.set(0, 0.035, 0); g.add(p);
      hit(g, 0.6, 0.2, 0.6, 0, 0.08, 0);
    },
  };

  // ---------- 配置 ----------
  // 計程車（車頭朝 -x），tx_taxi 本體
  const TX = -0.2, TZ = -0.75;
  add("tx_taxi", "tx_stand", TX, 0.04, TZ, 0);
  // 乗り場・配車區（人行道）
  add("tx_pole", "tx_stand", -4.6, 0.16, 2.6, 0);
  add("tx_app", "tx_stand", 4.6, 0.16, 2.9, 0);
  add("tx_bench", "tx_stand", 0.2, 0.16, 4.3, 0);
  // 乗車・座席區（車內／車側）
  add("tx_door", "tx_cabin", TX + 0.35, 0.04, TZ + 0.93, 0);
  add("tx_rear_seat", "tx_cabin", TX + 0.95, 0.04, TZ + 0.0, 0);
  add("tx_driver", "tx_cabin", TX - 0.75, 0.04, TZ - 0.42, 0);
  add("tx_trunk", "tx_cabin", TX + 1.85, 0.04, TZ, 0);
  // 料金・支払い區
  add("tx_meter", "tx_pay", TX - 1.02, 0.98, TZ - 0.1, 0);
  add("tx_gps", "tx_pay", TX - 1.0, 0.98, TZ + 0.5, 0);
  add("tx_payment", "tx_pay", TX + 0.2, 0.6, TZ + 0.42, 0);
  add("tx_receipt", "tx_pay", TX + 0.55, 0.8, TZ - 0.45, 0);
  return { rooms, objects, floors, H };
}
