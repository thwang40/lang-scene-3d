// 「交通 › 🚌 公車・巴士站」場景 v20：玻璃頂公車候車亭＋低底盤公車（開放式車頂剖面，前後門打開）。
// 外觀：後牆上方藍白招牌「BUS STOP バス停」（朝外 +z，總覽由左至右）、柏油車道＋人行道。
// 3 個分區：bs_stop バス停・待合區（バス、バス停、時刻表、ベンチ）、
// bs_board 乗車・整理券區（運転席、整理券、ICカードリーダー、運賃箱）、
// bs_ride 車内・降車區（運賃表、降車ボタン、つり革、優先席）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const BLUE = "#1f5fae", BLUED = "#123f7a", GREEN = "#2f9e5a";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

function busSignTex() {
  return canvasTex(1400, 230, (c, w, h) => {
    c.fillStyle = "#f7f9fc"; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 18); c.fillRect(0, h - 18, w, 18);
    c.textBaseline = "middle"; c.textAlign = "left";
    // 公車圖示
    c.fillStyle = BLUE; c.fillRect(40, 70, 170, 100);
    c.fillStyle = "#cfe8fb"; c.fillRect(52, 82, 66, 44); c.fillRect(128, 82, 66, 44);
    c.fillStyle = BLUED; for (const x of [80, 172]) { c.beginPath(); c.arc(x, 172, 18, 0, PI * 2); c.fill(); }
    c.fillStyle = BLUE; c.font = "900 118px Arial, sans-serif"; c.fillText("BUS STOP", 250, h / 2 + 4);
    c.fillStyle = BLUED; c.font = "900 110px 'Noto Sans JP', sans-serif"; c.fillText("バス停", 900, h / 2 + 6);
    c.fillStyle = GREEN; c.fillRect(1240, 60, 120, 110);
    c.fillStyle = "#ffffff"; c.font = "900 70px Arial, sans-serif"; c.fillText("12", 1258, h / 2 + 4);
  });
}
function routeMapTex() {
  return canvasTex(520, 400, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 64);
    c.fillStyle = "#ffffff"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("路線図 Route Map", 18, 33);
    c.strokeStyle = GREEN; c.lineWidth = 14; c.beginPath(); c.moveTo(60, 340); c.lineTo(160, 250); c.lineTo(300, 270); c.lineTo(440, 120); c.stroke();
    c.strokeStyle = "#e07b1f"; c.lineWidth = 12; c.beginPath(); c.moveTo(40, 140); c.lineTo(250, 160); c.lineTo(470, 330); c.stroke();
    const stops = [[60, 340, "駅前"], [160, 250, "市役所"], [300, 270, "病院前"], [440, 120, "大学"]];
    c.font = "bold 28px 'Noto Sans JP', sans-serif";
    for (const [x, y, n] of stops) { c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x, y, 14, 0, PI * 2); c.fill(); c.strokeStyle = GREEN; c.lineWidth = 6; c.stroke(); c.fillStyle = "#1a1a1a"; c.fillText(n, x - 30, y - 30); }
  });
}
function timetableTex() {
  return canvasTex(520, 640, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 80);
    c.fillStyle = "#ffffff"; c.font = "900 52px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("時刻表", 20, 42);
    c.font = "bold 34px Arial, sans-serif"; c.fillText("Timetable", 200, 44);
    c.fillStyle = GREEN; c.fillRect(380, 16, 120, 50); c.fillStyle = "#ffffff"; c.font = "900 36px Arial, sans-serif"; c.fillText("12", 420, 42);
    c.fillStyle = "#e8eef7"; c.fillRect(0, 80, w, 50);
    c.fillStyle = "#1a1a1a"; c.font = "bold 32px 'Noto Sans JP', sans-serif"; c.fillText("時", 20, 106); c.fillText("平日 Weekdays", 110, 106); c.fillText("休日", 380, 106);
    const rows = [["7", "05  20  35  50", "15  45"], ["8", "00  12  24  36  48", "05  35"], ["9", "00  15  30  45", "05  35"], ["10", "00  20  40", "05  35"], ["11", "00  20  40", "05  35"], ["12", "00  20  40", "05  35"], ["13", "00  20  40", "05  35"], ["14", "00  20  40", "05  35"]];
    rows.forEach((r, i) => { const y = 160 + i * 58; if (i % 2) { c.fillStyle = "#f3f6fa"; c.fillRect(0, y - 28, w, 56); } c.fillStyle = BLUE; c.font = "bold 36px monospace"; c.fillText(r[0], 22, y); c.fillStyle = "#1a1a1a"; c.font = "bold 30px monospace"; c.fillText(r[1], 100, y); c.fillText(r[2], 380, y); });
  });
}

export function buildBus(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-Y"; root.add(F); floors.Y = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const SP = rooms.bs_stop, BD = rooms.bs_board, RD = rooms.bs_ride;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), dark = mat("#2a2e36", { r: 0.6 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 車道 z -5.2 .. 0.9
  box(F, 13.2, 0.08, 6.1, mat("#4b4f56", { r: 0.95 }), 0, 0, -2.15).receiveShadow = true;
  for (let x = -6.0; x < 6.2; x += 1.6) box(F, 0.9, 0.01, 0.12, mat("#e8e8e0"), x, 0.045, -4.5);
  // 人行道 z 0.9 .. 5.2
  box(F, 13.2, 0.2, 4.3, mat("#fff", { map: tileTex("#cfcbc0", "#d9d5ca", "#b5b1a6", 8, [8, 3]) }), 0, 0.06, 3.05).receiveShadow = true;
  box(F, 13.2, 0.22, 0.12, mat("#e3e0d8"), 0, 0.07, 0.92);
  // 後牆
  box(F, 13.6, 2.4, 0.16, mat("#d9dde2", { r: 0.85 }), 0, 1.2, -5.55);
  box(F, 13.6, 0.3, 0.18, mat(BLUE), 0, 2.1, -5.54);
  // 招牌（後牆上方偏左，朝 +z）
  box(F, 8.2, 1.3, 0.14, mat(BLUED), -2.0, 3.3, -5.42);
  plane(F, 8.0, 1.2, busSignTex(), -2.0, 3.3, -5.34, 0, 0.4);
  for (const x of [-5.7, 1.7]) cyl(F, 0.06, 0.06, 1.3, steel, x, 1.95, -5.45);

  // 候車亭（玻璃頂棚＋後玻璃牆＋路線圖），位於人行道後方偏右
  const frame = mat("#6d7680", { m: 0.5, r: 0.35 }), glass = mat("#cfe6f7", { t: 0.22, r: 0.05 });
  const SX = 3.6, SZ = 4.15;
  for (const x of [SX - 2.2, SX + 2.2]) for (const z of [SZ - 0.9, SZ + 0.9]) cyl(F, 0.06, 0.06, 2.7, frame, x, 1.51, z);
  box(F, 4.8, 0.06, 2.2, mat("#cfe8f7", { t: 0.18, r: 0.1 }), SX, 2.9, SZ);
  for (const z of [SZ - 1.05, SZ, SZ + 1.05]) box(F, 4.8, 0.08, 0.08, frame, SX, 2.84, z);
  box(F, 4.8, 0.16, 0.1, mat(BLUE), SX, 2.78, SZ - 1.08);
  box(F, 4.4, 2.0, 0.04, glass, SX, 1.55, SZ + 0.9);
  box(F, 0.04, 2.0, 1.8, glass, SX + 2.2, 1.55, SZ);
  // 路線圖（候車亭後玻璃上）
  box(F, 1.3, 1.05, 0.04, mat("#ffffff"), SX + 1.45, 1.75, SZ + 0.86);
  plane(F, 1.24, 0.98, routeMapTex(), SX + 1.45, 1.75, SZ + 0.83, PI, 0.3);
  plane(F, 1.24, 0.98, routeMapTex(), SX + 1.45, 1.75, SZ + 0.89, 0, 0.3);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);
  const wheel = (g, x, z) => { const w = cyl(g, 0.42, 0.42, 0.26, mat("#1b1b1d", { r: 0.9 }), x, 0.42, z, 24); w.rotation.x = PI / 2; const hb = cyl(g, 0.2, 0.2, 0.27, steel, x, 0.42, z, 20); hb.rotation.x = PI / 2; };

  const B = {
    bs_bus(g) { // バス（低底盤市區公車，開放式車頂剖面；近側 +z 前門（前 -x）與後門打開）
      const body = mat("#f1f3f0", { m: 0.2, r: 0.4 }), green = mat(GREEN, { r: 0.5 }), blue = mat(BLUE, { r: 0.5 });
      const L = 8.0, W = 2.3, zf = W / 2, zb = -W / 2;
      const glass = mat("#bcdcf0", { t: 0.3, r: 0.05 });
      // 底盤與地板（低底盤）
      box(g, L, 0.3, W, mat("#3a3f46"), 0, 0.3, 0);
      box(g, L - 0.2, 0.03, W - 0.16, mat("#a9b2ba", { r: 0.85 }), 0, 0.46, 0);
      // 遠側牆（-z）全高到窗
      box(g, L, 0.9, 0.08, body, 0, 0.9, zb + 0.04);
      box(g, L, 0.3, 0.08, green, 0, 1.5, zb + 0.04);
      for (let x = -3.3; x <= 3.4; x += 1.1) box(g, 0.9, 0.8, 0.03, mat("#22303f", { r: 0.15 }), x, 2.05, zb + 0.03);
      box(g, L, 0.3, 0.08, body, 0, 2.6, zb + 0.04);
      for (const x of [-3.85, -2.75, -1.65, -0.55, 0.55, 1.65, 2.75, 3.85]) box(g, 0.08, 1.1, 0.08, body, x, 2.05, zb + 0.04);
      // 前後端
      box(g, 0.08, 2.3, W, body, -L / 2 + 0.04, 1.6, 0);
      box(g, 0.08, 2.3, W, body, L / 2 - 0.04, 1.6, 0);
      // 前擋風玻璃
      box(g, 0.03, 1.1, W - 0.3, glass, -L / 2 + 0.0, 1.95, 0);
      // 行先表示（前面）
      label(g, ["12 駅前"], "#111", "#ffb02e", 1.2, 0.26, -L / 2 - 0.01, 2.55, 0, -PI / 2, "bold 48px 'Noto Sans JP', sans-serif");
      // 近側（+z）：門洞 前 x -3.3..-2.2、後 x 1.3..2.4
      const doors = [[-3.3, -2.2], [1.3, 2.4]];
      const segs = [[-L / 2, doors[0][0]], [doors[0][1], doors[1][0]], [doors[1][1], L / 2]];
      for (const [x0, x1] of segs) {
        const w = x1 - x0, cx = (x0 + x1) / 2;
        box(g, w, 0.5, 0.08, body, cx, 0.7, zf - 0.04);
        box(g, w, 0.18, 0.09, green, cx, 1.02, zf - 0.04);
        const n = Math.max(1, Math.round(w / 1.0));
        // 近側の窓ガラスは入れない（横からも車内が見えるオープンカット）
        for (let i = 0; i <= n; i++) box(g, 0.08, 1.3, 0.08, body, x0 + i * (w / n), 1.72, zf - 0.04);
        box(g, w, 0.3, 0.08, body, cx, 2.6, zf - 0.04);
      }
      for (const [x0, x1] of doors) {
        const cx = (x0 + x1) / 2, w = x1 - x0;
        box(g, w, 0.3, 0.08, body, cx, 2.6, zf - 0.04);
        box(g, w, 0.08, 0.36, mat("#e8c400"), cx, 0.46, zf + 0.1);
        // 打開的門片（折向車內兩側）
        for (const s of [-1, 1]) { const d = box(g, 0.03, 1.9, 0.46, glass, cx + s * (w / 2 - 0.03), 1.42, zf - 0.26); d.rotation.y = s * 0.25; }
      }
      label(g, ["出口"], "#ffffff", BLUE, 0.5, 0.16, -2.75, 2.42, zf + 0.005, 0, "bold 44px 'Noto Sans JP', sans-serif");
      label(g, ["入口"], "#ffffff", GREEN, 0.5, 0.16, 1.85, 2.42, zf + 0.005, 0, "bold 44px 'Noto Sans JP', sans-serif");
      // 車頂邊框（開放式）
      for (const s of [-1, 1]) box(g, L, 0.08, 0.12, body, 0, 2.76, s * (zf - 0.06));
      for (const x of [-L / 2 + 0.05, -1.3, 1.3, L / 2 - 0.05]) box(g, 0.1, 0.08, W - 0.1, body, x, 2.76, 0);
      // 側面塗裝：綠藍斜帶
      label(g, ["CITY BUS"], "#f1f3f0", GREEN, 1.2, 0.26, 3.2, 0.72, zb - 0.005, PI, "900 56px Arial, sans-serif");
      box(g, 1.6, 0.3, 0.02, blue, -0.2, 0.72, zb - 0.005);
      // 車燈
      for (const s of [-1, 1]) { box(g, 0.03, 0.16, 0.3, mat("#fffbe0", { e: "#fff4c0", ei: 0.8 }), -L / 2 - 0.005, 0.62, s * 0.85); box(g, 0.03, 0.26, 0.16, mat("#c8202a", { e: "#a01018", ei: 0.5 }), L / 2 + 0.005, 0.75, s * 0.9); }
      // 後視鏡
      for (const s of [-1, 1]) { box(g, 0.04, 0.04, 0.3, dark, -L / 2 + 0.1, 2.3, s * (zf + 0.15)); box(g, 0.06, 0.36, 0.16, dark, -L / 2 + 0.1, 2.1, s * (zf + 0.28)); }
      for (const x of [-2.6, 2.5]) for (const z of [zb + 0.05, zf - 0.05]) wheel(g, x, z);
      // 車內長條座椅（遠側）
      for (const x of [-0.6, 3.2]) { box(g, 1.6, 0.1, 0.45, mat("#3a7cc4"), x, 0.86, zb + 0.32); box(g, 1.6, 0.45, 0.08, mat("#2f6fb5"), x, 1.1, zb + 0.1); }
      hit(g, L + 0.2, 2.9, W + 0.4, 0, 1.45, 0);
    },
    bs_pole(g) { // バス停（公車站牌立柱）
      cyl(g, 0.05, 0.06, 3.0, steel, 0, 1.5, 0);
      cyl(g, 0.22, 0.26, 0.08, dark, 0, 0.04, 0);
      rbox(g, 0.9, 1.2, 0.08, 0.08, mat("#ffffff"), 0, 2.45, 0);
      const t = canvasTex(400, 540, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = BLUE; c.fillRect(0, 0, w, 110);
        c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 64px 'Noto Sans JP', sans-serif"; c.fillText("バス停", w / 2, 56);
        c.fillStyle = GREEN; c.beginPath(); c.arc(w / 2, 200, 62, 0, PI * 2); c.fill();
        c.fillStyle = "#ffffff"; c.font = "900 70px Arial, sans-serif"; c.fillText("12", w / 2, 202);
        c.fillStyle = "#1a1a1a"; c.font = "900 60px 'Noto Sans JP', sans-serif"; c.fillText("駅前", w / 2, 320);
        c.fillStyle = "#444"; c.font = "bold 40px Arial, sans-serif"; c.fillText("Ekimae", w / 2, 385);
        c.fillStyle = BLUE; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.fillText("BUS STOP", w / 2, 470);
      });
      plane(g, 0.84, 1.14, t, 0, 2.45, 0.045, 0, 0.4);
      plane(g, 0.84, 1.14, t, 0, 2.45, -0.045, PI, 0.4);
      hit(g, 1.0, 3.1, 0.5, 0, 1.55, 0);
    },
    bs_timetable(g) { // 時刻表（候車亭內的時刻表看板）
      for (const s of [-1, 1]) cyl(g, 0.035, 0.035, 2.1, steel, s * 0.62, 1.05, 0);
      box(g, 1.4, 1.7, 0.06, mat("#dfe3e6"), 0, 1.55, 0);
      plane(g, 1.3, 1.6, timetableTex(), 0, 1.55, 0.035, 0, 0.35);
      hit(g, 1.5, 2.5, 0.3, 0, 1.25, 0);
    },
    bs_bench(g) { // ベンチ（候車亭長椅）
      const seat = mat("#2f6fb5", { r: 0.6 });
      for (let i = 0; i < 3; i++) rbox(g, 0.56, 0.06, 0.46, 0.02, seat, -0.6 + i * 0.6, 0.46, 0);
      for (let i = 0; i < 3; i++) rbox(g, 0.56, 0.4, 0.05, 0.02, seat, -0.6 + i * 0.6, 0.72, -0.22);
      for (const s of [-1, 1]) box(g, 0.05, 0.44, 0.44, steel, s * 0.8, 0.22, 0);
      hit(g, 1.9, 1.0, 0.6, 0, 0.5, -0.05);
    },
    bs_driver(g) { // 運転席（公車駕駛座＋方向盤＋司機＋前方隔板）
      rbox(g, 0.55, 0.14, 0.55, 0.05, mat("#3a3f4a"), 0.1, 0.78, 0);
      rbox(g, 0.12, 0.7, 0.55, 0.05, mat("#3a3f4a"), 0.38, 1.12, 0);
      // 司機
      cyl(g, 0.15, 0.19, 0.5, mat("#3b5b8c"), 0.08, 1.12, 0);
      sph(g, 0.12, mat("#f1c9a5"), 0.06, 1.5, 0);
      box(g, 0.24, 0.05, 0.22, mat("#1d2a44"), 0.06, 1.61, 0);
      box(g, 0.12, 0.03, 0.2, mat("#1d2a44"), -0.08, 1.58, 0);
      // 方向盤
      const sw = tor(g, 0.22, 0.025, mat("#1b1b1d"), -0.38, 1.2, 0); sw.rotation.y = PI / 2; sw.rotation.z = 0.5;
      const col = cyl(g, 0.03, 0.03, 0.4, dark, -0.5, 1.0, 0); col.rotation.z = PI / 2 - 0.6;
      rbox(g, 0.4, 0.5, 1.0, 0.04, mat("#2b2e34"), -0.7, 0.95, 0);
      // 駕駛座後方隔板
      box(g, 0.04, 1.3, 0.9, mat("#cfe6f7", { t: 0.3 }), 0.62, 1.3, -0.1);
      label(g, ["運転席"], "#ffffff", BLUED, 0.5, 0.14, 0.65, 1.75, -0.1, PI / 2, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, 1.6, 2.0, 1.1, -0.1, 1.0, 0);
    },
    bs_ticket(g) { // 整理券（後門旁的整理券取票機＋取出的號碼券）
      cyl(g, 0.03, 0.03, 1.0, steel, 0, 0.5, -0.1);
      rbox(g, 0.34, 0.5, 0.26, 0.03, mat("#f0c23a", { r: 0.5 }), 0, 1.2, -0.1);
      label(g, ["整理券"], "#f0c23a", "#1a1a1a", 0.3, 0.1, 0, 1.38, 0.035, 0, "bold 44px 'Noto Sans JP', sans-serif");
      box(g, 0.2, 0.04, 0.02, dark, 0, 1.12, 0.035);
      // 號碼券
      const tk = canvasTex(160, 260, (c, w, h) => { c.fillStyle = "#fffdf2"; c.fillRect(0, 0, w, h); c.fillStyle = "#1a1a1a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "bold 34px 'Noto Sans JP', sans-serif"; c.fillText("整理券", w / 2, 50); c.font = "900 110px Arial, sans-serif"; c.fillStyle = "#c8202a"; c.fillText("3", w / 2, 160); });
      const p = plane(g, 0.16, 0.26, tk, 0.0, 1.0, 0.05, 0, 0.3); p.rotation.x = 0.1;
      hit(g, 0.6, 1.6, 0.5, 0, 0.8, 0);
    },
    bs_ic(g) { // ICカードリーダー（上車門旁的 IC 讀卡機）
      cyl(g, 0.03, 0.03, 0.95, steel, 0.25, 0.48, -0.1);
      rbox(g, 0.3, 0.36, 0.22, 0.03, mat("#2d5fa8"), 0.25, 1.1, -0.1);
      const rd = textTex(["IC"], "#0b2a4a", "#9fd8ff", 100, 100, "bold 60px Arial, sans-serif");
      const top = plane(g, 0.22, 0.16, rd, 0.25, 1.29, -0.1, 0, 0.7); top.rotation.x = -PI / 2;
      label(g, ["ICカードリーダー"], "#2d5fa8", "#ffffff", 0.6, 0.1, 0.25, 0.98, 0.015, 0, "bold 30px 'Noto Sans JP', sans-serif");
      // IC 卡（斜放上方）
      const card = new THREE.Group(); card.position.set(-0.18, 1.45, 0.05); card.rotation.set(-0.6, 0.3, 0.1); g.add(card);
      rbox(card, 0.46, 0.29, 0.012, 0.02, mat("#e8f6e4", { r: 0.4 }), 0, 0, 0);
      const ct = canvasTex(460, 290, (c, w, h) => { c.fillStyle = "#eaf7e6"; c.fillRect(0, 0, w, h); c.fillStyle = "#7cc576"; c.fillRect(0, h * 0.62, w, h * 0.38); c.fillStyle = "#1f8a3c"; c.font = "900 64px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("ICカード", 26, 80); c.fillStyle = "#ffffff"; c.font = "bold 40px Arial, sans-serif"; c.fillText("PASMO", 26, 236); });
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.28), mat("#fff", { map: ct, e: "#ffffff", ei: 0.25, emap: ct })); cm.position.z = 0.007; card.add(cm);
      hit(g, 0.9, 1.7, 0.6, 0, 0.85, 0);
    },
    bs_farebox(g) { // 運賃箱（前門旁的投幣箱＋紙鈔口＋IC 感應區）
      rbox(g, 0.6, 1.05, 0.55, 0.04, mat("#d8dde2", { r: 0.45 }), 0, 0.53, 0);
      box(g, 0.62, 0.08, 0.57, mat(BLUE), 0, 1.08, 0);
      // 投幣口
      cyl(g, 0.12, 0.16, 0.08, steel, -0.12, 1.14, 0.05);
      box(g, 0.03, 0.02, 0.12, dark, -0.12, 1.19, 0.05);
      // 紙鈔口
      box(g, 0.2, 0.02, 0.08, dark, 0.16, 1.13, 0.1);
      // 顯示
      label(g, ["運賃箱"], "#0b1f14", "#7CFC8A", 0.4, 0.14, 0, 0.86, 0.28, 0, "bold 44px 'Noto Sans JP', sans-serif");
      label(g, ["¥220"], "#0b0d10", "#ffb02e", 0.3, 0.12, 0, 0.66, 0.28, 0, "bold 44px monospace");
      hit(g, 0.8, 1.3, 0.7, 0, 0.65, 0);
    },
    bs_fare_display(g) { // 運賃表（車內前方上方的電子運賃表）
      for (const s of [-1, 1]) cyl(g, 0.015, 0.015, 0.3, steel, s * 0.8, 2.6, 0);
      box(g, 2.2, 0.8, 0.08, mat("#15171b"), 0, 2.1, 0);
      const t = canvasTex(880, 320, (c, w, h) => {
        c.fillStyle = "#0b0d10"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#f2c500"; c.font = "bold 50px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("運賃表", 20, 42);
        c.fillStyle = "#ffffff"; c.font = "bold 32px Arial, sans-serif"; c.fillText("Fares", 180, 44);
        const cells = [["1", "170"], ["2", "170"], ["3", "190"], ["4", "220"], ["5", "220"], ["6", "250"]];
        cells.forEach((cl, i) => { const x = 30 + i * 140, y = 180; c.fillStyle = "#e07b1f"; c.beginPath(); c.arc(x + 30, y, 40, 0, PI * 2); c.fill(); c.fillStyle = "#ffffff"; c.font = "900 48px Arial, sans-serif"; c.textAlign = "center"; c.fillText(cl[0], x + 30, y + 2); c.fillStyle = "#ffb02e"; c.font = "bold 44px monospace"; c.fillText(cl[1], x + 100, y + 2); c.textAlign = "left"; });
        c.fillStyle = "#7CFC8A"; c.font = "bold 34px 'Noto Sans JP', sans-serif"; c.fillText("つぎは 駅前", 560, 44);
      });
      plane(g, 2.12, 0.74, t, 0, 2.1, 0.045, 0, 0.85);
      plane(g, 2.12, 0.74, t, 0, 2.1, -0.045, PI, 0.85);
      hit(g, 2.3, 1.0, 0.3, 0, 2.1, 0);
    },
    bs_button(g) { // 降車ボタン（下車鈴按鈕，裝在扶手桿上）
      cyl(g, 0.025, 0.025, 2.2, mat("#e8c400", { m: 0.3, r: 0.4 }), 0, 1.1, 0);
      rbox(g, 0.16, 0.26, 0.1, 0.03, mat("#f4f4f4"), 0, 1.45, 0.05);
      const btn = cyl(g, 0.06, 0.06, 0.03, mat("#d8262c", { e: "#a01018", ei: 0.4 }), 0, 1.47, 0.11, 20); btn.rotation.x = PI / 2;
      label(g, ["降車ボタン"], "#d8262c", "#ffffff", 0.5, 0.12, 0, 1.72, 0.04, 0, "bold 40px 'Noto Sans JP', sans-serif");
      // 第二顆
      rbox(g, 0.16, 0.26, 0.1, 0.03, mat("#f4f4f4"), 0, 1.45, 0.0);
      hit(g, 0.5, 2.3, 0.4, 0, 1.15, 0);
    },
    bs_strap(g) { // つり革（車內吊環與橫桿）
      box(g, 2.2, 0.04, 0.04, steel, 0, 2.45, 0);
      for (const s of [-1, 1]) cyl(g, 0.02, 0.02, 0.3, steel, s * 1.05, 2.6, 0);
      for (let i = 0; i < 5; i++) {
        const x = -0.88 + i * 0.44;
        cyl(g, 0.008, 0.008, 0.26, mat("#333"), x, 2.3, 0);
        const r = tor(g, 0.085, 0.016, mat(i % 2 ? "#f4f4f4" : "#f2c500"), x, 2.08, 0);
      }
      label(g, ["つり革"], "#ffffff", BLUED, 0.5, 0.14, 0, 2.62, 0.03, 0, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, 2.3, 0.9, 0.4, 0, 2.25, 0);
    },
    bs_priority(g) { // 優先席（優先席座位＋愛心標示）
      const blue = mat("#2d5fa8", { r: 0.7 });
      for (let i = 0; i < 2; i++) { rbox(g, 0.56, 0.12, 0.5, 0.04, blue, -0.3 + i * 0.6, 0.86, 0); rbox(g, 0.56, 0.56, 0.1, 0.04, mat("#3a6cc0", { r: 0.7 }), -0.3 + i * 0.6, 1.16, -0.22); }
      box(g, 1.2, 0.36, 0.46, mat("#d8dde2"), 0, 0.62, 0);
      const ht = canvasTex(200, 200, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#e8456b"; c.font = "bold 120px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("♥", w / 2, h / 2 + 6); });
      plane(g, 0.2, 0.2, ht, 0, 1.18, -0.165, 0, 0.2);
      label(g, ["優先席"], "#ffffff", "#2d5fa8", 0.6, 0.16, 0, 1.56, -0.2, 0, "bold 50px 'Noto Sans JP', sans-serif");
      hit(g, 1.4, 1.8, 0.8, 0, 0.9, 0);
    },
  };

  // ---------- 配置 ----------
  // 公車（車頭朝 -x）停在路邊
  const BX = -0.3, BZ = -0.6;
  add("bs_bus", "bs_stop", BX, 0.04, BZ, 0);
  // バス停・待合區（人行道／候車亭）
  add("bs_pole", "bs_stop", -5.2, 0.16, 2.2, 0);
  add("bs_timetable", "bs_stop", 2.2, 0.16, 4.8, 0);
  add("bs_bench", "bs_stop", 4.2, 0.16, 4.55, 0);
  // 乗車・整理券區（車內）
  add("bs_driver", "bs_board", BX - 3.1, 0.04, BZ - 0.45, 0);
  add("bs_ticket", "bs_board", BX + 2.95, 0.46, BZ + 0.55, 0);
  add("bs_ic", "bs_board", BX + 1.25, 0.46, BZ + 0.6, 0);
  add("bs_farebox", "bs_board", BX - 2.05, 0.46, BZ + 0.55, 0);
  // 車内・降車區
  add("bs_fare_display", "bs_ride", BX - 2.2, 0.04, BZ - 0.1, 0);
  add("bs_button", "bs_ride", BX + 0.2, 0.46, BZ + 0.85, 0);
  add("bs_strap", "bs_ride", BX + 0.6, 0.04, BZ + 0.1, 0);
  add("bs_priority", "bs_ride", BX - 1.0, 0.04, BZ + 0.7, PI);
  return { rooms, objects, floors, H };
}
