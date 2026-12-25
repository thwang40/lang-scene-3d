// 「交通 › 🚆 JR／地鐵車站」場景 v19：JR 風車站大廳＋月台。外觀：綠白 JR 站名看板「JR 東京駅 STATION」（朝外 +z，總覽由左至右）；
// 開放式屋頂（只有柱子與局部雨棚）、大廳＋月台配置。
// 3 個分區：tr_ticket きっぷ・改札區（券売機、ICカード、改札機、駅員室）、
// tr_hall コンコース・案内區（コインロッカー、発車案内、のりかえ案内、ベンチ）、
// tr_platform ホーム・電車區（点字ブロック、ホームドア、電車（山手線風）、優先席）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const JR = "#1f8a3c", JRD = "#0f5f28";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

// JR 站名看板：白底＋綠色 JR 標誌＋「東京駅」＋「とうきょう」＋「Tōkyō」「TOKYO STATION」
function jrSignTex() {
  return canvasTex(1280, 220, (c, w, h) => {
    c.fillStyle = "#fbfbf8"; c.fillRect(0, 0, w, h);
    c.fillStyle = JR; c.fillRect(0, 0, w, 16); c.fillRect(0, h - 16, w, 16);
    c.textBaseline = "middle";
    // JR 標誌
    c.fillStyle = JR; c.font = "900 120px Arial, sans-serif"; c.textAlign = "left"; c.fillText("JR", 40, 92);
    c.fillStyle = JRD; c.font = "bold 30px Arial, sans-serif"; c.fillText("EAST", 48, 172);
    // 站名
    c.fillStyle = "#1a1a1a"; c.font = "900 128px 'Noto Sans JP', 'Hiragino Sans', sans-serif"; c.fillText("東京駅", 250, 104);
    c.fillStyle = "#333"; c.font = "bold 34px 'Noto Sans JP', sans-serif"; c.fillText("とうきょう", 262, 180);
    c.fillStyle = "#1a1a1a"; c.font = "bold 60px Arial, sans-serif"; c.fillText("Tōkyō", 640, 92);
    c.fillStyle = JR; c.font = "900 52px Arial, sans-serif"; c.fillText("TOKYO STATION", 640, 170);
    // 右側綠色 JR 線條裝飾
    c.fillStyle = JR; c.fillRect(1130, 50, 110, 18); c.fillRect(1130, 100, 110, 18); c.fillRect(1130, 150, 110, 18);
  });
}
function tactileTex() {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#f2c500"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#d9a800";
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(32 + i * 64, 32 + j * 64, 17, 0, PI * 2); c.fill(); }
    c.fillStyle = "#ffe066";
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(29 + i * 64, 29 + j * 64, 9, 0, PI * 2); c.fill(); }
  }, [1, 1]);
}

export function buildStation(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-T"; root.add(F); floors.T = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const TK = rooms.tr_ticket, HL = rooms.tr_hall, PF = rooms.tr_platform;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const white = mat("#f4f5f6", { r: 0.5 }), steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), dark = mat("#2a2e36", { r: 0.6 }), green = mat(JR, { r: 0.45 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 大廳地板（淺灰磁磚）z -1.2 .. 5.2
  box(F, 13.2, 0.08, 6.4, mat("#fff", { map: tileTex("#d9d6cc", "#e2dfd6", "#bdbab0", 8, [7, 4]) }), 0, 0, 2.0).receiveShadow = true;
  // 月台 z -3.6 .. -1.2
  box(PF, 13.2, 0.5, 2.4, mat("#fff", { map: tileTex("#cfcfc8", "#d8d8d0", "#b0b0a8", 8, [7, 2]) }), 0, 0.21, -2.4).receiveShadow = true;
  // 軌道區 z -5.4 .. -3.6
  box(F, 13.6, 0.1, 1.9, mat("#4a4640", { r: 0.95 }), 0, -0.05, -4.55).receiveShadow = true;
  for (let x = -6.4; x < 6.6; x += 0.45) box(F, 0.18, 0.06, 1.7, mat("#5a4636", { r: 0.9 }), x, 0.03, -4.55);
  for (const z of [-4.95, -4.15]) box(F, 13.6, 0.08, 0.07, steel, 0, 0.1, z);
  // 後牆（軌道另一側）
  box(F, 13.6, 2.6, 0.16, mat("#e8e6df", { r: 0.85 }), 0, 1.3, -5.55);
  box(F, 13.6, 0.3, 0.18, green, 0, 2.2, -5.54);
  // 左右矮牆
  for (const s of [-1, 1]) { box(F, 0.16, 1.2, 10.8, mat("#eceae4", { r: 0.85 }), s * 6.62, 0.6, -0.2); box(F, 0.18, 0.08, 10.8, green, s * 6.62, 1.22, -0.2); }

  // 開放式屋頂：柱子＋大廳上方局部雨棚（玻璃）
  const col = mat("#d5d8dc", { m: 0.4, r: 0.4 });
  for (const x of [-6.2, -2.1, 2.1, 6.2]) for (const z of [4.9, -1.0]) cyl(F, 0.11, 0.13, 3.6, col, x, 1.8, z);
  for (const x of [-6.2, 6.2]) cyl(F, 0.11, 0.13, 3.6, col, x, 1.8, -3.4);
  const roofGlass = mat("#cfe6f5", { t: 0.28, r: 0.1 });
  box(F, 13.0, 0.08, 6.2, roofGlass, 0, 3.62, 1.95);
  for (const z of [-1.1, 0.4, 1.9, 3.4, 4.95]) box(F, 13.0, 0.12, 0.1, col, 0, 3.56, z);
  for (const x of [-6.2, -2.1, 2.1, 6.2]) box(F, 0.12, 0.14, 6.2, col, x, 3.56, 1.95);

  // JR 站名看板（正面入口上方，朝外 +z，不旋轉 → 總覽由左至右）
  const sg = jrSignTex();
  box(F, 7.6, 1.25, 0.14, white, -2.7, 3.25, -5.42);
  plane(F, 7.4, 1.15, sg, -2.7, 3.25, -5.34, 0, 0.4);
  box(F, 7.7, 0.08, 0.18, green, -2.7, 2.6, -5.42);

  // 月台邊緣黃色點字磚帶（裝飾，物件 tr_tactile 另放一段可點選）
  const tac = mat("#fff", { map: tactileTex(), r: 0.8 });

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);

  const B = {
    tr_ticket_machine(g) { // 券売機（きっぷ・IC 自動售票機，三台一排）
      for (let i = 0; i < 3; i++) {
        const x = -0.95 + i * 0.95;
        rbox(g, 0.86, 1.85, 0.7, 0.03, mat("#e9ecef", { r: 0.45 }), x, 0.93, 0);
        box(g, 0.86, 0.22, 0.72, green, x, 1.78, 0.0);
        label(g, [i === 1 ? "IC・のりこし" : "きっぷ・IC"], JR, "#ffffff", 0.74, 0.16, x, 1.78, 0.365, 0, "bold 40px 'Noto Sans JP', sans-serif");
        // 觸控螢幕
        const scr = textTex(["きっぷ", "ICカード", "チャージ"], "#10243f", "#ffe27a", 220, 180, "bold 40px 'Noto Sans JP', sans-serif");
        plane(g, 0.56, 0.46, scr, x - 0.08, 1.32, 0.355, 0, 0.6);
        // 按鈕
        for (let k = 0; k < 3; k++) box(g, 0.1, 0.06, 0.02, mat(["#f2c500", "#3a7ad8", "#e85a4a"][k]), x + 0.3, 1.46 - k * 0.12, 0.355);
        // 紙鈔／硬幣口
        box(g, 0.22, 0.03, 0.02, dark, x + 0.22, 0.95, 0.355);
        box(g, 0.08, 0.02, 0.02, dark, x - 0.2, 0.98, 0.355);
        // 取票口
        box(g, 0.42, 0.16, 0.03, mat("#3a3f48"), x, 0.62, 0.355);
        box(g, 0.3, 0.06, 0.005, mat("#f6f1dc"), x, 0.64, 0.372);
        box(g, 0.86, 0.12, 0.72, dark, x, 0.06, 0);
      }
      hit(g, 2.9, 2.0, 0.9, 0, 0.95, 0);
    },
    tr_ic_card(g) { // ICカード（Suica 風綠色 IC 卡＋讀卡機）
      // 讀卡機立柱
      rbox(g, 0.34, 1.0, 0.3, 0.03, mat("#e3e7ea"), 0.35, 0.5, -0.1);
      box(g, 0.36, 0.06, 0.32, green, 0.35, 1.02, -0.1);
      const rd = textTex(["タッチ"], "#0b3d1e", "#9dffb8", 160, 120, "bold 48px 'Noto Sans JP', sans-serif");
      const top = plane(g, 0.26, 0.2, rd, 0.35, 1.06, -0.1, 0, 0.6); top.rotation.x = -PI / 2;
      // IC 卡（斜放在讀卡機上方）
      const card = new THREE.Group(); card.position.set(-0.05, 1.25, 0.05); card.rotation.set(-0.5, 0.3, 0.1); g.add(card);
      rbox(card, 0.54, 0.34, 0.012, 0.02, mat("#e8f6e4", { r: 0.4 }), 0, 0, 0);
      const ct = canvasTex(512, 322, (c, w, h) => {
        c.fillStyle = "#eaf7e6"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#7cc576"; c.fillRect(0, h * 0.62, w, h * 0.38);
        c.fillStyle = "#2f8f3a"; c.fillRect(0, h * 0.58, w, 10);
        c.fillStyle = JR; c.font = "900 70px Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("IC", 30, 70);
        c.fillStyle = "#1a1a1a"; c.font = "900 64px 'Noto Sans JP', sans-serif"; c.fillText("カード", 120, 72);
        c.fillStyle = "#ffffff"; c.font = "bold 44px Arial, sans-serif"; c.fillText("Suica", 30, 262);
        // 企鵝風小圖示
        c.fillStyle = "#1d3a5a"; c.beginPath(); c.ellipse(420, 240, 40, 55, 0, 0, PI * 2); c.fill();
        c.fillStyle = "#ffffff"; c.beginPath(); c.ellipse(420, 255, 26, 36, 0, 0, PI * 2); c.fill();
      });
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.33), mat("#fff", { map: ct, e: "#ffffff", ei: 0.25, emap: ct })); cm.position.z = 0.007; card.add(cm);
      hit(g, 1.1, 1.6, 0.7, 0.1, 0.8, 0);
    },
    tr_gate(g) { // 改札機（自動驗票閘門，三條通道＋IC 讀卡區＋綠色箭頭）
      for (let i = 0; i < 4; i++) {
        const x = -1.35 + i * 0.9;
        rbox(g, 0.26, 0.95, 1.7, 0.04, mat("#e6eaed", { r: 0.4 }), x, 0.48, 0);
        box(g, 0.27, 0.08, 1.72, green, x, 0.98, 0);
        // IC 讀卡面板
        const rd = textTex(["IC"], "#0b3d1e", "#9dffb8", 100, 100, "bold 60px Arial, sans-serif");
        const p = plane(g, 0.18, 0.18, rd, x, 1.03, 0.6, 0, 0.6); p.rotation.x = -PI / 2;
        // 通行顯示（綠箭頭／紅叉）
        const ind = textTex([i === 2 ? "×" : "↓"], "#111", i === 2 ? "#ff4040" : "#39d353", 100, 100, "bold 70px sans-serif");
        plane(g, 0.16, 0.12, ind, x, 0.8, 0.86, 0, 0.6);
        // 閘門擋板
        if (i < 3) { const flap = box(g, 0.02, 0.5, 0.5, mat("#8fd3ff", { t: 0.55, r: 0.1 }), x + 0.14, 0.62, 0.1); flap.rotation.y = 0; }
      }
      // 上方「出口／のりかえ」指示
      box(g, 0.06, 1.4, 0.06, steel, -1.35, 1.7, -0.7); box(g, 0.06, 1.4, 0.06, steel, 1.35, 1.7, -0.7);
      label(g, ["改札 出口 Exit"], "#f6c500", "#1a1a1a", 2.8, 0.34, 0, 2.35, -0.7, 0, "bold 52px 'Noto Sans JP', sans-serif");
      hit(g, 3.1, 2.6, 1.9, 0, 1.25, 0);
    },
    tr_staff(g) { // 駅員室（站務員窗口＋綠色「駅員室」牌）
      box(g, 2.2, 2.5, 1.2, mat("#eef0f1", { r: 0.7 }), 0, 1.25, -0.4);
      // 窗口
      box(g, 1.6, 1.0, 0.04, mat("#bfe0f5", { t: 0.35, r: 0.05 }), 0, 1.45, 0.21);
      box(g, 1.7, 0.06, 0.08, steel, 0, 1.97, 0.22); box(g, 1.7, 0.06, 0.08, steel, 0, 0.93, 0.22);
      for (const s of [-1, 1]) box(g, 0.06, 1.1, 0.08, steel, s * 0.83, 1.45, 0.22);
      // 窗口下方檯面
      box(g, 1.9, 0.06, 0.4, mat("#c9ced4"), 0, 0.9, 0.38);
      // 站務員（簡化人形）
      cyl(g, 0.16, 0.2, 0.55, mat("#1f3a5f"), 0, 1.25, -0.1);
      sph(g, 0.13, mat("#f1c9a5"), 0, 1.66, -0.1);
      box(g, 0.26, 0.06, 0.22, mat("#1f3a5f"), 0, 1.78, -0.08);
      label(g, ["駅員室"], JR, "#ffffff", 1.2, 0.3, 0, 2.25, 0.21, 0, "bold 60px 'Noto Sans JP', sans-serif");
      label(g, ["きっぷうりば"], "#ffffff", JR, 1.0, 0.18, 0, 0.55, 0.21, 0, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, 2.3, 2.6, 1.6, 0, 1.3, -0.2);
    },
    tr_locker(g) { // コインロッカー（投幣置物櫃，兩排）
      box(g, 2.6, 2.2, 0.6, mat("#dfe3e6", { r: 0.5 }), 0, 1.1, 0);
      box(g, 2.64, 0.2, 0.62, mat("#2f6fb5"), 0, 2.25, 0);
      label(g, ["コインロッカー"], "#2f6fb5", "#ffffff", 1.8, 0.18, 0, 2.25, 0.315, 0, "bold 44px 'Noto Sans JP', sans-serif");
      const cols = ["#c9d2d8", "#d6dde1", "#bfc9cf"];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
        const x = -1.04 + c * 0.52, y = 0.38 + r * 0.62;
        box(g, 0.48, 0.58, 0.02, mat(cols[(r + c) % 3]), x, y, 0.305);
        box(g, 0.06, 0.1, 0.02, mat(r === 1 && c === 2 ? "#e85a4a" : "#3a3f48"), x + 0.15, y, 0.325);
        box(g, 0.05, 0.02, 0.02, mat("#f2c500"), x + 0.15, y - 0.12, 0.325);
      }
      hit(g, 2.7, 2.4, 0.8, 0, 1.2, 0);
    },
    tr_departure(g) { // 発車案内（懸吊式 LED 發車看板）
      for (const s of [-1, 1]) cyl(g, 0.025, 0.025, 0.9, steel, s * 1.1, 3.05, 0);
      box(g, 3.0, 1.0, 0.12, mat("#1a1d22"), 0, 2.1, 0);
      const t = canvasTex(900, 300, (c, w, h) => {
        c.fillStyle = "#0b0d10"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#f2c500"; c.font = "bold 52px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("発車案内", 24, 44);
        c.fillStyle = "#ffffff"; c.font = "bold 36px Arial, sans-serif"; c.fillText("Departures", 260, 46);
        const rows = [["10:24", "山手線", "渋谷", "Yamanote"], ["10:31", "中央線", "新宿", "Chuo"], ["10:38", "京浜東北", "横浜", "Keihin"]];
        rows.forEach((r, i) => { const y = 110 + i * 62; c.fillStyle = "#ffb02e"; c.font = "bold 46px monospace"; c.fillText(r[0], 24, y); c.fillStyle = "#7CFC8A"; c.font = "bold 44px 'Noto Sans JP', sans-serif"; c.fillText(r[1], 190, y); c.fillStyle = "#ffffff"; c.fillText(r[2], 440, y); c.fillStyle = "#9fd0ff"; c.font = "bold 34px Arial, sans-serif"; c.fillText(r[3], 600, y); });
      });
      plane(g, 2.9, 0.92, t, 0, 2.1, 0.065, 0, 0.8);
      hit(g, 3.1, 1.2, 0.4, 0, 2.1, 0);
    },
    tr_transfer(g) { // のりかえ案内（轉乘指示立牌，多色路線）
      for (const s of [-1, 1]) cyl(g, 0.035, 0.035, 2.4, steel, s * 0.7, 1.2, 0);
      box(g, 1.7, 1.1, 0.06, white, 0, 2.0, 0);
      const t = canvasTex(680, 440, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#f2c500"; c.fillRect(0, 0, w, 90);
        c.fillStyle = "#1a1a1a"; c.font = "900 60px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("のりかえ", 24, 46);
        c.font = "bold 36px Arial, sans-serif"; c.fillText("Transfer", 300, 48);
        const rows = [["#9acd32", "JY", "山手線 Yamanote"], ["#f15a22", "JC", "中央線 Chuo"], ["#00b2e5", "JK", "京浜東北線 Keihin-Tohoku"], ["#e60012", "M", "丸ノ内線 Marunouchi"]];
        rows.forEach((r, i) => { const y = 135 + i * 76; c.fillStyle = r[0]; c.fillRect(24, y - 28, 80, 56); c.fillStyle = "#ffffff"; c.font = "900 34px Arial, sans-serif"; c.textAlign = "center"; c.fillText(r[1], 64, y + 2); c.textAlign = "left"; c.fillStyle = "#1a1a1a"; c.font = "bold 38px 'Noto Sans JP', sans-serif"; c.fillText(r[2], 124, y + 2); c.fillStyle = "#1a1a1a"; c.font = "bold 40px sans-serif"; c.fillText("→", 610, y); });
      });
      plane(g, 1.64, 1.04, t, 0, 2.0, 0.035, 0, 0.35);
      hit(g, 1.8, 2.6, 0.3, 0, 1.3, 0);
    },
    tr_bench(g) { // ベンチ（月台／大廳候車長椅，不鏽鋼＋木條）
      const wood = mat("#b98a55", { r: 0.7 });
      for (let i = 0; i < 4; i++) box(g, 1.9, 0.05, 0.1, wood, 0, 0.45, -0.18 + i * 0.12);
      for (let i = 0; i < 3; i++) box(g, 1.9, 0.09, 0.04, wood, 0, 0.62 + i * 0.13, -0.26);
      for (const s of [-1, 1]) { box(g, 0.06, 0.45, 0.5, steel, s * 0.8, 0.22, 0); box(g, 0.05, 0.5, 0.05, steel, s * 0.8, 0.7, -0.26); }
      box(g, 0.05, 0.42, 0.05, steel, 0, 0.21, 0);
      hit(g, 2.0, 1.0, 0.7, 0, 0.5, -0.05);
    },
    tr_tactile(g) { // 点字ブロック（月台邊緣黃色導盲磚）
      const t = tactileTex();
      for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.025, 0.6), mat("#fff", { map: t, r: 0.8 })); m.position.set(-1.5 + i * 0.6, 0.012, 0); m.receiveShadow = true; g.add(m); }
      // 內側線狀導盲磚
      const lt = canvasTex(128, 128, (c, w, h) => { c.fillStyle = "#f2c500"; c.fillRect(0, 0, w, h); c.fillStyle = "#d9a800"; for (let i = 0; i < 4; i++) c.fillRect(8 + i * 32, 0, 16, h); });
      for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.025, 0.6), mat("#fff", { map: lt, r: 0.8 })); m.position.set(-1.5 + i * 0.6, 0.012, 0.6); g.add(m); }
      hit(g, 3.7, 0.2, 1.3, 0, 0.08, 0.3);
    },
    tr_screen_door(g) { // ホームドア（月台門，玻璃門＋不鏽鋼框，中間兩扇打開）
      const glassD = mat("#bfe3f7", { t: 0.4, r: 0.1 });
      const L = 4.2;
      box(g, L, 0.08, 0.16, steel, 0, 1.36, 0);
      for (const x of [-2.1, -1.05, 1.05, 2.1]) box(g, 0.1, 1.36, 0.16, mat("#dfe3e6"), x, 0.68, 0);
      // 固定玻璃
      box(g, 0.95, 1.2, 0.04, glassD, -1.57, 0.66, 0);
      box(g, 0.95, 1.2, 0.04, glassD, 1.57, 0.66, 0);
      // 打開的門（滑到兩側）
      box(g, 0.9, 1.2, 0.04, glassD, -0.62, 0.66, 0.06);
      box(g, 0.9, 1.2, 0.04, glassD, 0.62, 0.66, 0.06);
      box(g, 0.95, 0.12, 0.05, green, -1.57, 1.2, 0.01); box(g, 0.95, 0.12, 0.05, green, 1.57, 1.2, 0.01);
      label(g, ["ホームドア"], "#ffffff", JR, 0.8, 0.14, -1.57, 0.9, 0.03, 0, "bold 44px 'Noto Sans JP', sans-serif");
      hit(g, L + 0.1, 1.45, 0.3, 0, 0.7, 0);
    },
    tr_train(g) { // 電車（JR 山手線風銀色車廂＋綠色腰帶；面向月台 +z 的車門打開，看得到車內地板、座椅、吊環）
      const body = mat("#dfe3e7", { m: 0.45, r: 0.35 }), stripe = mat("#8cc63f", { r: 0.5 }), greenD = mat("#1f8a3c", { r: 0.5 });
      const Lc = 7.6, zf = 0.85, zb = -0.85;
      const interior = mat("#f3efe2", { r: 0.8 }), floorI = mat("#7d8270", { r: 0.8 });
      // 地板、後壁、車頂、左右端
      box(g, Lc, 0.12, 1.7, body, 0, 0.36, 0);
      box(g, Lc, 0.04, 1.5, floorI, 0, 0.44, 0);
      box(g, Lc, 2.3, 0.08, body, 0, 1.5, zb + 0.04);
      box(g, Lc, 0.16, 1.7, mat("#b8bec4", { m: 0.4, r: 0.4 }), 0, 2.62, 0);
      for (const s of [-1, 1]) box(g, 0.1, 2.3, 1.7, body, s * (Lc / 2 - 0.05), 1.5, 0);
      for (const x of [-2.4, 0.4, 2.6]) box(g, 1.0, 0.14, 0.8, mat("#9aa1a8", { m: 0.5 }), x, 2.76, 0);
      // 面向月台的車側：分段牆面，門洞留空
      const doors = [-1.9, 1.9];
      const segs = [[-Lc / 2, doors[0] - 0.65], [doors[0] + 0.65, doors[1] - 0.65], [doors[1] + 0.65, Lc / 2]];
      for (const [x0, x1] of segs) {
        const w = x1 - x0, cx = (x0 + x1) / 2;
        box(g, w, 0.62, 0.08, body, cx, 0.73, zf - 0.04);          // 窗下
        box(g, w, 0.5, 0.08, body, cx, 2.4, zf - 0.04);           // 窗上
        box(g, w, 0.36, 0.09, stripe, cx, 2.0, zf - 0.04);        // 綠色腰帶
        // 窗
        const n = Math.max(1, Math.round(w / 0.75));
        for (let i = 0; i < n; i++) { const wx = x0 + (i + 0.5) * (w / n); box(g, Math.min(0.62, w / n - 0.12), 0.78, 0.03, mat("#22303f", { r: 0.15, m: 0.3 }), wx, 1.42, zf - 0.02); }
        box(g, w, 0.1, 0.09, greenD, cx, 0.5, zf - 0.03);
      }
      for (const x of doors) {
        // 門楣（綠色腰帶延續）＋門檻
        box(g, 1.3, 0.36, 0.09, stripe, x, 2.0, zf - 0.04);
        box(g, 1.3, 0.42, 0.09, body, x, 2.4, zf - 0.04);
        box(g, 1.3, 0.1, 0.3, mat("#e8c400"), x, 0.44, zf - 0.1);
        // 滑開的車門（貼在門洞兩側外）
        for (const s of [-1, 1]) { box(g, 0.56, 1.78, 0.03, mat("#cfd5da", { m: 0.45, r: 0.35 }), x + s * 0.95, 1.31, zf + 0.015); box(g, 0.36, 0.6, 0.01, mat("#22303f", { r: 0.15 }), x + s * 0.95, 1.72, zf + 0.035); }
        // 車內：長條座椅、吊環、扶手桿
        box(g, 1.2, 0.08, 0.42, mat("#2f6fb5"), x, 0.72, zb + 0.3);
        box(g, 1.2, 0.42, 0.06, mat("#3a7cc4"), x, 0.95, zb + 0.1);
        box(g, 1.2, 0.03, 0.03, steel, x, 2.25, 0.1);
        for (const s of [-1, 1]) { cyl(g, 0.008, 0.008, 0.2, mat("#333"), x + s * 0.32, 2.14, 0.1); tor(g, 0.07, 0.013, mat("#f4f4f4"), x + s * 0.32, 1.97, 0.1); }
        for (const s of [-1, 1]) cyl(g, 0.022, 0.022, 1.8, steel, x + s * 0.62, 1.32, 0.45);
        // 車內燈光
        box(g, 1.1, 0.02, 0.3, mat("#ffffff", { e: "#fff6d8", ei: 0.9 }), x, 2.52, 0);
      }
      // 車內其餘座椅（從窗戶下方隱約可見）
      for (const x of [-3.0, 0, 3.0]) { box(g, 1.4, 0.08, 0.42, mat("#2f6fb5"), x, 0.72, zb + 0.3); box(g, 1.4, 0.42, 0.06, mat("#3a7cc4"), x, 0.95, zb + 0.1); }
      // JR 標誌、行先表示
      label(g, ["JR"], "#dfe3e7", JR, 0.5, 0.26, -3.25, 0.78, zf + 0.005, 0, "900 70px Arial, sans-serif");
      label(g, ["山手線"], "#1a1a1a", "#ffb02e", 0.7, 0.22, 3.2, 2.4, zf + 0.005, 0, "bold 50px 'Noto Sans JP', sans-serif");
      // 車輪
      for (const x of [-2.6, -1.6, 1.6, 2.6]) for (const z of [-0.6, 0.6]) { const w = cyl(g, 0.3, 0.3, 0.1, dark, x, 0.3, z); w.rotation.x = PI / 2; }
      hit(g, Lc + 0.2, 2.9, 1.9, 0, 1.45, 0);
    },
    tr_priority(g) { // 優先席（車內優先席座位＋吊環，獨立可點選的一小段車廂內裝）
      // 座椅（藍色座面＋愛心標示）
      box(g, 1.6, 0.4, 0.5, mat("#2d5fa8"), 0, 0.42, 0);
      box(g, 1.6, 0.5, 0.08, mat("#3a6fbf"), 0, 0.8, -0.22);
      for (let i = 0; i < 3; i++) box(g, 0.02, 0.4, 0.5, mat("#1f4580"), -0.27 + i * 0.53 - 0.26, 0.63, 0);
      const ht = canvasTex(200, 200, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#e8456b"; c.font = "bold 120px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("♥", w / 2, h / 2 + 6); });
      plane(g, 0.22, 0.22, ht, 0, 0.82, -0.175, 0, 0.2);
      label(g, ["優先席"], "#ffffff", "#2d5fa8", 0.6, 0.16, 0, 1.12, -0.17, 0, "bold 50px 'Noto Sans JP', sans-serif");
      // 吊環桿
      box(g, 1.6, 0.03, 0.03, steel, 0, 1.9, 0.25);
      for (const x of [-0.55, 0, 0.55]) { cyl(g, 0.008, 0.008, 0.22, mat("#333"), x, 1.78, 0.25); const r = tor(g, 0.075, 0.014, mat(x === 0 ? "#f2c500" : "#f4f4f4"), x, 1.6, 0.25); }
      for (const s of [-1, 1]) cyl(g, 0.025, 0.025, 0.5, steel, s * 0.75, 1.65, 0.25);
      hit(g, 1.8, 2.0, 0.8, 0, 1.0, 0);
    },
  };

  // ---------- 配置 ----------
  // きっぷ・改札區（前方左側）
  add("tr_ticket_machine", "tr_ticket", -4.6, 0.04, 3.9, 0);
  add("tr_ic_card", "tr_ticket", -2.3, 0.04, 3.6, 0.2);
  add("tr_gate", "tr_ticket", -3.4, 0.04, 1.0, 0);
  add("tr_staff", "tr_ticket", -5.4, 0.04, 0.4, PI / 2);
  // コンコース・案内區（前方右側）
  add("tr_locker", "tr_hall", 5.9, 0.04, 2.6, -PI / 2);
  add("tr_departure", "tr_hall", 3.2, 0.04, 2.6, 0);
  add("tr_transfer", "tr_hall", 1.2, 0.04, 3.9, 0);
  add("tr_bench", "tr_hall", 3.4, 0.04, 0.2, 0);
  // ホーム・電車區（後方）
  add("tr_tactile", "tr_platform", -3.6, 0.46, -1.55, 0);
  // 其餘點字磚帶
  for (let x = -0.3; x < 6.4; x += 0.6) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.025, 0.6), tac); m.position.set(x, 0.472, -1.55); PF.add(m); }
  add("tr_screen_door", "tr_platform", 4.55, 0.46, -3.45, 0);
  add("tr_train", "tr_platform", 0.2, 0.0, -4.55, 0);
  add("tr_priority", "tr_platform", -1.7, 0.44, -4.95, 0);
  return { rooms, objects, floors, H };
}
