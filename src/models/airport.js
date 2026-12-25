// 「交通 › ✈️ 機場報到登機」場景 v19：國際線航廈。外觀：深藍底白色大字「INTERNATIONAL TERMINAL 出発・到着」（朝外 +z，總覽由左至右）；
// 挑高玻璃帷幕、明亮大廳。
// 3 個分區：ar_checkin チェックイン・手荷物區（チェックインカウンター、手荷物カウンター、搭乗券、パスポート）、
// ar_security 保安検査・出国審査區（保安検査 X 光機＋金屬探測門、出国審査、案内所、空港バス／タクシー指示）、
// ar_arrival 搭乗口・到着區（搭乗口 GATE 12、待合席、手荷物受取轉盤、税関）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const NAVY = "#0d2a5c", SKY = "#1f6fd1";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

function terminalSignTex() {
  return canvasTex(1536, 220, (c, w, h) => {
    c.fillStyle = NAVY; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2c500"; c.fillRect(0, h - 14, w, 14);
    c.textBaseline = "middle"; c.textAlign = "left";
    // 飛機圖示
    c.fillStyle = "#ffffff"; c.font = "120px sans-serif"; c.fillText("✈", 36, h / 2 + 4);
    c.fillStyle = "#ffffff"; c.font = "900 92px Arial, sans-serif"; c.fillText("INTERNATIONAL TERMINAL", 190, h / 2 - 22);
    c.fillStyle = "#f2c500"; c.font = "bold 50px 'Noto Sans JP', sans-serif"; c.fillText("出発 ・ 到着   Departures / Arrivals", 196, h / 2 + 58);
  });
}

export function buildAirport(root, category) {
  const H = 3.6, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-Q"; root.add(F); floors.Q = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const CI = rooms.ar_checkin, SE = rooms.ar_security, AR = rooms.ar_arrival;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const white = mat("#f4f5f6", { r: 0.5 }), steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), navy = mat(NAVY, { r: 0.45 }), dark = mat("#2a2e36");

  // 地基、地板
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 13.2, 0.08, 10.4, mat("#fff", { map: tileTex("#e6e8ea", "#eef0f2", "#d2d5d9", 8, [7, 6]) }), 0, 0, 0).receiveShadow = true;
  // 前方車道（路邊接送）
  box(F, 14.4, 0.05, 1.4, mat("#4a4e55", { r: 0.95 }), 0, -0.02, 6.0).receiveShadow = true;
  box(F, 14.4, 0.12, 0.3, mat("#d8dadd"), 0, 0.02, 5.25).receiveShadow = true;

  // 後牆＋左右玻璃帷幕
  box(F, 13.4, 3.6, 0.16, mat("#f2f4f6", { r: 0.85 }), 0, 1.8, -5.28);
  box(F, 13.4, 0.25, 0.18, navy, 0, 3.3, -5.27);
  const glass = mat("#cfe6f7", { t: 0.2, r: 0.05 }), frame = mat("#9aa3ad", { m: 0.5, r: 0.35 });
  for (const s of [-1, 1]) {
    const gl = box(F, 0.04, 3.4, 10.4, glass, s * 6.6, 1.7, 0);
    for (let z = -5.2; z <= 5.2; z += 1.3) box(F, 0.08, 3.4, 0.08, frame, s * 6.6, 1.7, z);
    box(F, 0.1, 0.1, 10.4, frame, s * 6.6, 3.4, 0);
  }
  // 正面玻璃帷幕（中間入口留空）
  for (const [x0, x1] of [[-6.6, -1.6], [1.6, 6.6]]) { const cx = (x0 + x1) / 2, w = x1 - x0; box(F, w, 2.2, 0.04, glass, cx, 1.1, 5.2); for (let x = x0; x <= x1 + 0.01; x += 1.25) box(F, 0.08, 2.2, 0.08, frame, x, 1.1, 5.22); }
  // 挑高屋頂桁架（開放，只留樑）
  for (const z of [-5.2, -2.6, 0, 2.6, 5.2]) box(F, 13.4, 0.14, 0.14, frame, 0, 3.7, z);
  for (const x of [-6.6, -3.3, 0, 3.3, 6.6]) box(F, 0.14, 0.14, 10.4, frame, x, 3.7, 0);
  for (const z of [-3.9, -1.3, 1.3, 3.9]) for (const x of [-3.3, 3.3]) box(F, 2.4, 0.04, 0.2, mat("#ffffff", { e: "#ffffff", ei: 1.1 }), x, 3.6, z);

  // 航廈招牌（正面上方，朝外 +z）
  const sg = terminalSignTex();
  box(F, 9.6, 1.2, 0.14, navy, -0.8, 3.95, -5.16);
  plane(F, 9.4, 1.12, sg, -0.8, 3.95, -5.08, 0, 0.45);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);
  const suitcase = (g, x, y, z, c, ry = 0, s = 1) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.y = ry; g.add(q); rbox(q, 0.42 * s, 0.6 * s, 0.24 * s, 0.04, mat(c, { r: 0.4 }), 0, 0.3 * s, 0); box(q, 0.2 * s, 0.03, 0.03, dark, 0, 0.72 * s, 0); for (const k of [-1, 1]) box(q, 0.02, 0.14 * s, 0.02, steel, k * 0.08 * s, 0.66 * s, 0); for (const k of [-1, 1]) cyl(q, 0.03, 0.03, 0.03, dark, k * 0.14 * s, 0.02, 0.08 * s); return q; };

  const B = {
    ar_checkin(g) { // チェックインカウンター（報到櫃檯兩座＋上方航班顯示幕）
      for (let i = 0; i < 2; i++) {
        const x = -1.1 + i * 2.2;
        rbox(g, 1.9, 1.05, 0.8, 0.03, mat("#e9edf1"), x, 0.53, 0.3);
        box(g, 1.96, 0.06, 0.86, navy, x, 1.08, 0.3);
        label(g, ["CHECK-IN " + (i + 1)], SKY, "#ffffff", 1.0, 0.18, x, 0.7, 0.71, 0, "bold 46px Arial, sans-serif");
        // 後方牆與航班顯示
        box(g, 1.9, 2.4, 0.2, mat("#dfe4ea"), x, 1.2, -0.9);
        const fl = canvasTex(400, 260, (c, w, h) => { c.fillStyle = "#071a36"; c.fillRect(0, 0, w, h); c.fillStyle = "#f2c500"; c.font = "bold 50px Arial, sans-serif"; c.textBaseline = "middle"; c.fillText(i ? "NH 872" : "JL 005", 20, 50); c.fillStyle = "#ffffff"; c.font = "bold 44px Arial, sans-serif"; c.fillText(i ? "JAKARTA" : "TAIPEI", 20, 120); c.fillStyle = "#7CFC8A"; c.font = "bold 36px Arial, sans-serif"; c.fillText("CHECK-IN", 20, 200); c.fillStyle = "#ffffff"; c.fillText(i ? "14:05" : "10:30", 250, 50); });
        plane(g, 1.5, 0.95, fl, x, 2.0, -0.79, 0, 0.8);
        // 櫃檯上的螢幕
        box(g, 0.4, 0.3, 0.03, dark, x + 0.4, 1.28, 0.1);
        box(g, 0.04, 0.16, 0.04, dark, x + 0.4, 1.16, 0.1);
      }
      hit(g, 4.4, 2.6, 1.8, 0, 1.3, -0.2);
    },
    ar_baggage(g) { // 手荷物カウンター（行李磅秤＋輸送帶託運口）
      rbox(g, 0.9, 0.45, 1.6, 0.03, steel, -0.7, 0.23, 0.4);
      box(g, 0.8, 0.03, 1.4, dark, -0.7, 0.47, 0.4);
      suitcase(g, -0.7, 0.48, 0.5, "#c0392b", 0, 0.9);
      // 磅秤顯示
      box(g, 0.3, 0.5, 0.2, mat("#e3e7ea"), -0.7, 0.25, 1.35);
      label(g, ["18.5kg"], "#0b1f14", "#7CFC8A", 0.26, 0.12, -0.7, 0.4, 1.46, 0, "bold 40px monospace");
      // 輸送帶
      rbox(g, 1.3, 0.5, 2.2, 0.03, mat("#9aa3ad", { m: 0.4 }), 0.55, 0.25, -0.2);
      for (let i = 0; i < 8; i++) box(g, 1.1, 0.01, 0.2, mat(i % 2 ? "#2a2e36" : "#3a3f48"), 0.55, 0.505, -1.15 + i * 0.27);
      suitcase(g, 0.55, 0.5, -0.6, "#2d5fa8", 0.1, 0.85);
      // 後方簾幕口
      box(g, 1.4, 1.4, 0.1, mat("#dfe4ea"), 0.55, 1.2, -1.35);
      for (let i = 0; i < 6; i++) box(g, 0.18, 0.9, 0.02, mat("#3a4a66", { t: 0.8 }), 0.0 + i * 0.21, 0.95, -1.29);
      label(g, ["手荷物カウンター"], NAVY, "#ffffff", 1.3, 0.2, 0.0, 2.05, -1.28, 0, "bold 42px 'Noto Sans JP', sans-serif");
      hit(g, 2.6, 2.2, 3.0, 0, 1.0, 0);
    },
    ar_boarding_pass(g) { // 搭乗券（登機證，放在小桌上）
      box(g, 0.7, 0.7, 0.5, mat("#e9edf1"), 0, 0.35, 0);
      const t = canvasTex(600, 240, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = NAVY; c.fillRect(0, 0, w, 50);
        c.fillStyle = "#ffffff"; c.font = "bold 34px Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("BOARDING PASS  搭乗券", 16, 26);
        c.fillStyle = "#1a1a1a"; c.font = "bold 34px Arial, sans-serif"; c.fillText("JL 005   TPE", 16, 90);
        c.font = "bold 28px Arial, sans-serif"; c.fillText("GATE 12    SEAT 24A    10:30", 16, 140);
        c.fillStyle = "#333"; for (let i = 0; i < 40; i++) c.fillRect(16 + i * 9, 175, (i % 3) + 2, 45);
        c.strokeStyle = "#999"; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(470, 50); c.lineTo(470, h); c.stroke();
        c.fillStyle = "#1a1a1a"; c.font = "bold 26px Arial, sans-serif"; c.fillText("24A", 500, 120);
      });
      const m = plane(g, 0.6, 0.24, t, 0, 0.705, 0, 0, 0.25); m.rotation.x = -PI / 2;
      hit(g, 0.8, 0.8, 0.6, 0, 0.4, 0);
    },
    ar_passport(g) { // パスポート（護照，深紅色封面＋登機證旁）
      box(g, 0.7, 0.7, 0.5, mat("#e9edf1"), 0, 0.35, 0);
      rbox(g, 0.3, 0.02, 0.42, 0.005, mat("#6e1d2a", { r: 0.6 }), 0, 0.71, 0);
      const t = canvasTex(300, 420, (c, w, h) => { c.fillStyle = "#6e1d2a"; c.fillRect(0, 0, w, h); c.fillStyle = "#e8c86a"; c.font = "bold 40px 'Noto Sans JP', serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("日本国", w / 2, 70); c.fillText("旅券", w / 2, 130); c.beginPath(); c.arc(w / 2, 230, 50, 0, PI * 2); c.lineWidth = 6; c.strokeStyle = "#e8c86a"; c.stroke(); c.font = "bold 30px serif"; c.fillText("JAPAN", w / 2, 330); c.fillText("PASSPORT", w / 2, 375); });
      const m = plane(g, 0.29, 0.41, t, 0, 0.722, 0, 0, 0.2); m.rotation.x = -PI / 2;
      hit(g, 0.8, 0.8, 0.6, 0, 0.4, 0);
    },
    ar_security(g) { // 保安検査（X 光行李輸送帶＋金屬探測門）
      // X 光機
      rbox(g, 1.1, 1.1, 0.9, 0.04, mat("#e3e7ea"), -0.3, 0.95, -0.6);
      box(g, 0.7, 0.6, 0.02, mat("#1b1b1b"), -0.3, 0.95, -0.14);
      for (const s of [-1, 1]) { rbox(g, 0.8, 0.7, 1.0, 0.03, steel, -0.3, 0.35, -0.6 + s * 0.95); for (let i = 0; i < 4; i++) box(g, 0.7, 0.01, 0.18, dark, -0.3, 0.705, -0.6 + s * 0.95 - 0.36 + i * 0.24); }
      rbox(g, 0.36, 0.24, 0.5, 0.03, mat("#3a3f48"), -0.3, 0.82, 0.35);
      // 螢幕
      box(g, 0.5, 0.4, 0.04, dark, -1.1, 1.2, 0.2);
      label(g, ["X-RAY"], "#071a36", "#7CFC8A", 0.46, 0.34, -1.1, 1.2, 0.225, 0, "bold 50px Arial, sans-serif");
      cyl(g, 0.03, 0.03, 0.9, steel, -1.1, 0.5, 0.2);
      // 金屬探測門
      const gx = 1.2;
      for (const s of [-1, 1]) rbox(g, 0.16, 2.2, 0.6, 0.03, mat("#d6dade", { m: 0.3 }), gx + s * 0.5, 1.1, 0.3);
      rbox(g, 1.16, 0.2, 0.6, 0.03, mat("#d6dade", { m: 0.3 }), gx, 2.25, 0.3);
      box(g, 0.08, 0.5, 0.02, mat("#39d353", { e: "#39d353", ei: 0.6 }), gx + 0.5, 1.6, 0.61);
      label(g, ["保安検査", "SECURITY"], NAVY, "#ffffff", 1.6, 0.4, 0.3, 2.75, -0.9, 0, "bold 44px 'Noto Sans JP', sans-serif");
      box(g, 1.7, 0.44, 0.05, white, 0.3, 2.75, -0.93);
      hit(g, 3.2, 3.0, 3.0, 0, 1.4, -0.2);
    },
    ar_immigration(g) { // 出国審査（出境審查亭，玻璃窗＋審查官）
      for (let i = 0; i < 2; i++) {
        const x = -0.8 + i * 1.6;
        rbox(g, 1.3, 1.05, 1.0, 0.03, mat("#e3e7ea"), x, 0.53, 0);
        box(g, 1.34, 0.05, 1.04, navy, x, 1.07, 0);
        box(g, 1.2, 1.1, 0.04, mat("#bfe0f5", { t: 0.35 }), x, 1.65, -0.45);
        for (const s of [-1, 1]) box(g, 0.06, 1.2, 0.08, steel, x + s * 0.62, 1.65, -0.45);
        box(g, 1.3, 0.12, 0.12, steel, x, 2.24, -0.45);
        // 審查官
        cyl(g, 0.14, 0.18, 0.45, mat("#2b3a55"), x, 1.3, -0.2);
        sph(g, 0.12, mat("#f1c9a5"), x, 1.64, -0.2);
        label(g, ["出国審査"], NAVY, "#ffffff", 1.1, 0.2, x, 2.45, -0.42, 0, "bold 46px 'Noto Sans JP', sans-serif");
      }
      label(g, ["IMMIGRATION"], "#f2c500", NAVY, 2.6, 0.26, 0, 2.8, -0.42, 0, "900 50px Arial, sans-serif");
      hit(g, 3.2, 3.0, 1.4, 0, 1.45, -0.2);
    },
    ar_kiosk(g) { // 案内所（服務台／資訊站，i 標誌）
      cyl(g, 0.9, 1.0, 1.05, mat("#e9edf1"), 0, 0.53, 0, 40);
      cyl(g, 0.98, 0.98, 0.06, navy, 0, 1.08, 0, 40);
      cyl(g, 0.04, 0.04, 1.6, steel, 0, 1.85, -0.3);
      const t = canvasTex(256, 256, (c, w, h) => { c.fillStyle = SKY; c.beginPath(); c.arc(w / 2, h / 2, 120, 0, PI * 2); c.fill(); c.fillStyle = "#ffffff"; c.font = "900 170px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("i", w / 2, h / 2 + 10); });
      const s = new THREE.Mesh(new THREE.CircleGeometry(0.42, 40), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t, side: THREE.DoubleSide })); s.position.set(0, 2.75, -0.3); g.add(s);
      label(g, ["案内所"], NAVY, "#ffffff", 0.9, 0.22, 0, 0.7, 0.97, 0, "bold 50px 'Noto Sans JP', sans-serif");
      hit(g, 2.0, 3.2, 2.0, 0, 1.55, 0);
    },
    ar_bus(g) { // 空港バス（路邊機場巴士／計程車指示牌）
      cyl(g, 0.05, 0.05, 2.6, steel, 0, 1.3, 0);
      box(g, 1.3, 0.9, 0.06, white, 0, 2.3, 0);
      const t = canvasTex(520, 360, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = SKY; c.fillRect(0, 0, w, 170);
        c.fillStyle = "#ffffff"; c.font = "bold 64px sans-serif"; c.textBaseline = "middle"; c.fillText("🚌", 20, 60);
        c.font = "900 52px 'Noto Sans JP', sans-serif"; c.fillText("空港バス", 130, 60);
        c.font = "bold 36px Arial, sans-serif"; c.fillText("Airport Bus →", 130, 125);
        c.fillStyle = "#f2a51a"; c.fillRect(0, 180, w, 170);
        c.fillStyle = "#1a1a1a"; c.font = "bold 64px sans-serif"; c.fillText("🚕", 20, 240);
        c.font = "900 52px 'Noto Sans JP', sans-serif"; c.fillText("タクシー", 130, 240);
        c.font = "bold 36px Arial, sans-serif"; c.fillText("Taxi →", 130, 305);
      });
      plane(g, 1.26, 0.86, t, 0, 2.3, 0.035, 0, 0.3);
      hit(g, 1.4, 2.8, 0.3, 0, 1.4, 0);
    },
    ar_gate(g) { // 搭乗口（GATE 12 登機門櫃檯＋航班顯示）
      rbox(g, 2.0, 1.1, 0.7, 0.03, mat("#e9edf1"), 0, 0.55, 0.4);
      box(g, 2.06, 0.06, 0.76, navy, 0, 1.12, 0.4);
      box(g, 2.4, 2.6, 0.16, mat("#dfe4ea"), 0, 1.3, -0.6);
      const t = canvasTex(600, 400, (c, w, h) => { c.fillStyle = "#071a36"; c.fillRect(0, 0, w, h); c.fillStyle = "#f2c500"; c.font = "900 120px Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("GATE 12", 30, 90); c.fillStyle = "#ffffff"; c.font = "bold 60px 'Noto Sans JP', sans-serif"; c.fillText("搭乗口", 30, 210); c.fillStyle = "#7CFC8A"; c.font = "bold 50px Arial, sans-serif"; c.fillText("JL 005  TAIPEI", 30, 320); });
      plane(g, 2.1, 1.4, t, 0, 1.8, -0.51, 0, 0.8);
      // 登機門通道
      box(g, 1.0, 2.1, 0.05, mat("#8fb8d8", { t: 0.4 }), 1.8, 1.05, -0.6);
      hit(g, 3.0, 2.7, 1.6, 0.3, 1.3, -0.1);
    },
    ar_seat(g) { // 待合席（登機門候機座椅，一排三張＋扶手）
      const seat = mat("#2d5fa8", { r: 0.5 });
      for (let i = 0; i < 3; i++) {
        const x = -0.7 + i * 0.7;
        rbox(g, 0.6, 0.08, 0.55, 0.03, seat, x, 0.44, 0.05);
        const b = rbox(g, 0.6, 0.6, 0.08, 0.03, seat, x, 0.78, -0.25); b.rotation.x = -0.1;
      }
      for (const x of [-1.05, -0.35, 0.35, 1.05]) box(g, 0.05, 0.22, 0.5, steel, x, 0.58, 0.0);
      box(g, 2.1, 0.08, 0.08, steel, 0, 0.3, -0.1);
      for (const s of [-1, 1]) box(g, 0.06, 0.3, 0.5, steel, s * 0.9, 0.15, 0);
      hit(g, 2.2, 1.2, 0.8, 0, 0.55, -0.05);
    },
    ar_carousel(g) { // 手荷物受取（行李轉盤＋行李箱）
      rbox(g, 3.4, 0.5, 1.6, 0.5, steel, 0, 0.25, 0);
      rbox(g, 3.0, 0.52, 1.2, 0.45, mat("#c9ced4"), 0, 0.26, 0);
      // 轉盤帶（深色橢圓環）
      const belt = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.74, 48), mat("#2a2e36", { r: 0.6, side: THREE.DoubleSide })); belt.rotation.x = -PI / 2; belt.scale.set(2.0, 1.0, 1); belt.position.y = 0.525; g.add(belt);
      suitcase(g, -0.9, 0.52, 0.45, "#c0392b", 0.2, 0.8);
      suitcase(g, 0.6, 0.52, -0.45, "#2d5fa8", -0.3, 0.75);
      suitcase(g, 1.1, 0.52, 0.4, "#3a3f48", 0.5, 0.7);
      // 指示牌
      cyl(g, 0.04, 0.04, 2.2, steel, -1.9, 1.1, -0.6);
      label(g, ["手荷物受取", "BAGGAGE CLAIM"], "#f2c500", NAVY, 1.5, 0.5, -1.9, 2.1, -0.6, 0, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, 3.6, 2.4, 1.8, -0.1, 1.0, 0);
    },
    ar_customs(g) { // 税関（海關檢查櫃檯＋綠色申報通道指示）
      rbox(g, 1.8, 1.0, 0.8, 0.03, mat("#e3e7ea"), 0, 0.5, 0);
      box(g, 1.86, 0.06, 0.86, mat("#2f7d4f"), 0, 1.02, 0);
      cyl(g, 0.14, 0.18, 0.45, mat("#2f4f3a"), 0.2, 1.25, -0.15);
      sph(g, 0.12, mat("#f1c9a5"), 0.2, 1.58, -0.15);
      box(g, 0.26, 0.06, 0.22, mat("#2f4f3a"), 0.2, 1.7, -0.13);
      box(g, 1.6, 0.5, 0.06, white, 0, 2.3, -0.5);
      for (const s of [-1, 1]) cyl(g, 0.03, 0.03, 2.1, steel, s * 0.75, 1.05, -0.5);
      label(g, ["税関 CUSTOMS"], "#2f7d4f", "#ffffff", 1.5, 0.4, 0, 2.3, -0.46, 0, "bold 50px 'Noto Sans JP', sans-serif");
      label(g, ["申告なし Nothing to declare"], "#2f7d4f", "#ffffff", 1.4, 0.16, 0, 0.7, 0.41, 0, "bold 34px 'Noto Sans JP', sans-serif");
      hit(g, 2.0, 2.6, 1.2, 0, 1.25, -0.1);
    },
  };

  // ---------- 配置 ----------
  // チェックイン・手荷物區（後方左側）
  add("ar_checkin", "ar_checkin", -3.6, 0.04, -4.2, 0);
  add("ar_baggage", "ar_checkin", 0.6, 0.04, -3.6, 0);
  add("ar_boarding_pass", "ar_checkin", -4.6, 0.04, -2.3, 0.1);
  add("ar_passport", "ar_checkin", -3.4, 0.04, -2.2, -0.1);
  // 保安検査・出国審査區（右側後方～中間）
  add("ar_security", "ar_security", 4.2, 0.04, -3.4, 0);
  add("ar_immigration", "ar_security", 4.4, 0.04, -0.6, -PI / 2);
  add("ar_kiosk", "ar_security", 1.8, 0.04, 2.6, 0);
  add("ar_bus", "ar_security", 5.6, 0.04, 4.4, -0.4);
  // 搭乗口・到着區（左側～前方）
  add("ar_gate", "ar_arrival", -4.8, 0.04, 0.6, PI / 2);
  add("ar_seat", "ar_arrival", -2.6, 0.04, 1.2, 0);
  { const g2 = new THREE.Group(); B.ar_seat(g2); g2.position.set(-2.6, 0.04, 2.6); AR.add(g2); shadow(g2); }
  add("ar_carousel", "ar_arrival", -3.4, 0.04, 4.2, 0);
  add("ar_customs", "ar_arrival", 0.2, 0.04, 4.3, 0);
  return { rooms, objects, floors, H };
}
