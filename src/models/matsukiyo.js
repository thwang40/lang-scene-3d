// 「藥妝・購物 › 💊 松本清藥妝」場景 v18：マツモトキヨシ風ドラッグストア。外觀：亮黃色招牌＋粗體寶藍字「マツモトキヨシ」＋「薬」＋紅色「TAX FREE」；
// 店内：明亮白色磁磚地板、LED 燈條、正面玻璃自動門、黃色／紅色促銷 POP（特価・おすすめ）。
// 3 個分區：mk_medicine 醫藥・保健品區（薬カウンター、風邪薬、目薬、ビタミン）、
// mk_beauty 美妝・日用品區（化粧品試用台、パック面膜牆、日焼け止め、買い物かご）、
// mk_taxfree 免稅結帳區（免税レジ＋紅色 TAX FREE 橫幅、パスポート、免税袋、クーポン）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex } from "./kit.js";
import { buildShell, textTex } from "./lawson.js";
const PI = Math.PI;
const YELLOW = "#ffd400", BLUE = "#1d3fa8", RED = "#e2231a";

function mkSignTex() {
  return canvasTex(1024, 200, (c, w, h) => {
    c.fillStyle = YELLOW; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 12); c.fillRect(0, h - 12, w, 12);
    c.textBaseline = "middle"; c.textAlign = "left";
    c.fillStyle = BLUE; c.font = "900 112px 'Noto Sans JP', 'Hiragino Sans', sans-serif";
    c.fillText("マツモトキヨシ", 40, h / 2 + 4);
    // 薬（藍底白字方塊）
    c.fillStyle = BLUE; c.fillRect(690, 40, 120, 120);
    c.fillStyle = "#ffffff"; c.font = "900 92px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.fillText("薬", 750, 104);
    // TAX FREE（紅底白字）
    c.fillStyle = RED; c.fillRect(830, 52, 176, 96);
    c.fillStyle = "#ffffff"; c.font = "bold 44px Arial, sans-serif"; c.fillText("TAX FREE", 918, 102);
  });
}
const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

export function buildMatsukiyo(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-D"; root.add(F); floors.D = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const MD = rooms.mk_medicine, BT = rooms.mk_beauty, TF = rooms.mk_taxfree;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const { glass } = buildShell(root, category, F, rooms, { tile1: "#f6f7f8", tile2: "#fcfcfd", grout: "#dfe1e4", outTile: "#c9c7c0", outTile2: "#d4d2cb", wall: "#fcfcfc", frame: "#c9ced4" });
  const white = mat("#f4f5f6", { r: 0.5 }), yellow = mat(YELLOW, { r: 0.5 }), blue = mat(BLUE, { r: 0.45 }), steel = mat("#c9ced4", { m: 0.7, r: 0.3 });

  // 招牌（朝外 +z，不旋轉 → 從總覽鏡頭由左至右閱讀）
  const sg = mkSignTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.05), mat("#fff", { map: sg, e: "#ffffff", ei: 0.45, emap: sg })); sign.position.set(0, 2.82, 4.95); sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 8.6, 1.15, 0.12, white, 0, 2.82, 4.88);
  // 黃・藍腰線
  box(F, 12.8, 0.14, 0.2, yellow, 0, 2.24, 4.9); box(F, 12.8, 0.06, 0.2, blue, 0, 2.12, 4.9);
  box(F, 0.02, 0.14, 9.6, yellow, -6.29, 2.3, 0); box(F, 12.6, 0.14, 0.02, yellow, 0, 2.3, -4.79);

  // 促銷 POP 卡片（掛在貨架前緣）
  const pop = (G, text, bg, fg, x, y, z, ry = 0, w = 0.34) => { const t = textTex([text], bg, fg, 200, 120, "bold 64px 'Noto Sans JP', sans-serif"); return plane(G, w, w * 0.6, t, x, y, z, ry, 0.2); };

  // ---------- 後牆左：藥品・保健品層架 ----------
  const backShelf = (x0, x1, label, cols, popTxt) => {
    const w = x1 - x0, cx = (x0 + x1) / 2, z = -4.42;
    box(MD, w, 2.2, 0.7, white, cx, 1.1, z);
    box(MD, w, 0.2, 0.74, yellow, cx, 2.25, z);
    const lt = textTex([label], YELLOW, BLUE, 512, 80, "bold 46px 'Noto Sans JP', sans-serif");
    plane(MD, w * 0.6, 0.17, lt, cx, 2.25, z + 0.38);
    for (let s = 0; s < 4; s++) {
      const y = 0.42 + s * 0.45;
      box(MD, w - 0.1, 0.03, 0.6, mat("#eef0f4"), cx, y - 0.12, z + 0.05);
      const n = Math.floor((w - 0.3) / 0.2);
      for (let i = 0; i < n; i++) { const c = cols[(i + s * 2) % cols.length]; box(MD, 0.15, 0.24, 0.1, mat(c, { r: 0.55 }), x0 + 0.25 + i * 0.2, y, z + 0.12); box(MD, 0.15, 0.06, 0.105, mat("#ffffff"), x0 + 0.25 + i * 0.2, y + 0.05, z + 0.12); }
      pop(MD, s % 2 ? "特価" : popTxt, s % 2 ? RED : YELLOW, s % 2 ? "#ffffff" : RED, x0 + 0.5 + (s % 3) * 0.9, y - 0.12, z + 0.37, 0, 0.3);
    }
  };
  backShelf(-6.0, -3.4, "かぜ薬・胃腸薬", ["#e85a4a", "#f2a33a", "#4a8ad8", "#f4f4f0", "#5ab06a"], "おすすめ");
  backShelf(-3.2, -0.6, "ビタミン・サプリ", ["#f0c040", "#ffffff", "#e88a3a", "#7ac070", "#d8e8f8"], "おすすめ");

  // ---------- 左牆：パック 面膜牆 ----------
  {
    const z0 = -0.9, z1 = 2.4, d = z1 - z0, cz = (z0 + z1) / 2, x = -5.9;
    box(BT, 0.7, 2.2, d, white, x, 1.1, cz);
    box(BT, 0.74, 0.2, d, mat("#f08ab0"), x, 2.25, cz);
    const cols = ["#f4a0c0", "#f8d0e0", "#b8d8f4", "#f8e8a0", "#c8ecc8", "#e0c8f4"];
    for (let s = 0; s < 4; s++) {
      const y = 0.3 + s * 0.46;
      box(BT, 0.6, 0.025, d - 0.08, mat("#fbf8f0"), x + 0.04, y, cz);
      const n = Math.floor((d - 0.2) / 0.28);
      for (let i = 0; i < n; i++) { box(BT, 0.3, 0.36, 0.04, mat(cols[(i + s) % cols.length], { r: 0.7 }), x + 0.1, y + 0.19, z0 + 0.2 + i * 0.28); box(BT, 0.16, 0.08, 0.045, mat("#ffffff"), x + 0.1, y + 0.24, z0 + 0.2 + i * 0.28); }
    }
    const lt = textTex(["パック"], "#f08ab0", "#ffffff", 300, 80, "bold 50px 'Noto Sans JP', sans-serif");
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.16), mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt })); lab.rotation.y = PI / 2; lab.position.set(x + 0.38, 2.25, cz); BT.add(lab);
  }

  // ---------- 中島：化粧品・日焼け止め・日用品 ----------
  const gondola = (G, cx, cz, len, cols, label, bg, fg) => {
    box(G, 0.9, 0.12, len, mat("#d8dce0"), cx, 0.06, cz);
    box(G, 0.06, 1.6, len, white, cx, 0.85, cz);
    for (const s of [-1, 1]) for (let r = 0; r < 4; r++) {
      const y = 0.25 + r * 0.34;
      box(G, 0.42, 0.025, len - 0.05, mat("#eef0f2"), cx + s * 0.24, y, cz);
      const n = Math.floor((len - 0.2) / 0.2);
      for (let i = 0; i < n; i++) { const c = cols[(i + r * 3 + (s > 0 ? 1 : 0)) % cols.length]; const zz = cz - len / 2 + 0.2 + i * 0.2; if (r % 2) { cyl(G, 0.05, 0.05, 0.22, mat(c, { r: 0.35 }), cx + s * 0.25, y + 0.12, zz, 12); cyl(G, 0.025, 0.025, 0.04, mat("#ffffff"), cx + s * 0.25, y + 0.25, zz, 8); } else { box(G, 0.14, 0.22, 0.1, mat(c, { r: 0.5 }), cx + s * 0.25, y + 0.12, zz); } }
      if (s > 0) pop(G, r % 2 ? "特価" : "おすすめ", r % 2 ? RED : YELLOW, r % 2 ? "#ffffff" : RED, cx + 0.46, y, cz - len / 2 + 0.6 + r * 0.7, PI / 2, 0.28);
    }
    const lt = textTex([label], bg, fg, 400, 80, "bold 44px 'Noto Sans JP', sans-serif");
    box(G, 0.1, 0.2, len * 0.7, mat("#fff", { map: lt, e: "#ffffff", ei: 0.25, emap: lt }), cx, 1.74, cz);
  };
  gondola(BT, -3.2, 0.9, 3.2, ["#f4c0d0", "#f8e0e8", "#d8c0f0", "#ffffff", "#f0d0a0"], "化粧品", "#f08ab0", "#ffffff");
  gondola(BT, -1.0, 0.9, 3.2, ["#ffd84a", "#3a7ad8", "#ffffff", "#f0a030", "#7ad0f0"], "日焼け止め・日用品", YELLOW, BLUE);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);

  const B = {
    mk_pharmacy(g) { // 薬カウンター（藥劑師諮詢櫃檯＋白十字／薬 招牌）
      rbox(g, 2.4, 1.05, 0.8, 0.03, mat("#f2f4f6"), 0, 0.53, 0);
      box(g, 2.46, 0.06, 0.86, mat("#e2e8ee"), 0, 1.08, 0);
      box(g, 2.4, 0.2, 0.02, blue, 0, 0.8, 0.41);
      label(g, ["薬 カウンター"], BLUE, "#ffffff", 1.3, 0.17, 0, 0.8, 0.425);
      // 後方藥櫃
      box(g, 2.4, 1.3, 0.4, white, 0, 1.75, -0.75);
      for (let s = 0; s < 3; s++) { box(g, 2.3, 0.02, 0.36, mat("#e6eaf0"), 0, 1.25 + s * 0.4, -0.72); for (let i = 0; i < 10; i++) box(g, 0.16, 0.26, 0.12, mat(["#ffffff", "#d8ecff", "#ffe8c0", "#e8f8e0"][(i + s) % 4]), -1.0 + i * 0.22, 1.39 + s * 0.4, -0.68); }
      // 招牌：白底綠十字＋薬
      box(g, 1.6, 0.5, 0.06, mat("#ffffff", { e: "#ffffff", ei: 0.3 }), 0, 2.62, -0.75);
      box(g, 0.3, 0.09, 0.02, mat("#1fa04a"), -0.5, 2.62, -0.71); box(g, 0.09, 0.3, 0.02, mat("#1fa04a"), -0.5, 2.62, -0.71);
      label(g, ["薬・相談"], "#ffffff", BLUE, 0.8, 0.34, 0.2, 2.62, -0.71, 0, "bold 60px 'Noto Sans JP', sans-serif");
      // 櫃檯上的藥袋與處方箋
      rbox(g, 0.3, 0.36, 0.06, 0.01, mat("#ffffff"), 0.6, 1.29, 0.1);
      box(g, 0.3, 0.08, 0.065, blue, 0.6, 1.42, 0.1);
      box(g, 0.26, 0.005, 0.34, mat("#f8f4e0"), -0.3, 1.115, 0.12);
      hit(g, 2.6, 2.9, 1.4, 0, 1.45, -0.2);
    },
    mk_cold_med(g) { // 風邪薬（彩色藥盒）
      const cols = ["#e85a4a", "#f2a33a", "#4a8ad8", "#5ab06a"];
      cols.forEach((c, i) => { box(g, 0.18, 0.28, 0.09, mat(c), -0.3 + i * 0.2, 0.14, 0); box(g, 0.18, 0.07, 0.095, mat("#ffffff"), -0.3 + i * 0.2, 0.2, 0); });
      for (let i = 0; i < 3; i++) box(g, 0.18, 0.28, 0.09, mat(cols[(i + 1) % 4]), -0.2 + i * 0.2, 0.42, -0.01);
      hit(g, 0.9, 0.62, 0.3, 0, 0.3, 0);
    },
    mk_eyedrops(g) { // 目薬（小型展示架）
      box(g, 0.7, 0.04, 0.34, mat("#e8eef6"), 0, 0.02, 0);
      box(g, 0.7, 0.34, 0.03, mat("#e8eef6"), 0, 0.2, -0.16);
      for (let t = 0; t < 2; t++) for (let i = 0; i < 4; i++) {
        const x = -0.26 + i * 0.17, y = 0.04 + t * 0.0, z = 0.07 - t * 0.14;
        rbox(g, 0.08, 0.13, 0.05, 0.015, mat(["#3a8ad8", "#ffffff", "#5ab0e8", "#f0f4ff"][i], { r: 0.3 }), x, y + 0.065, z);
        cyl(g, 0.014, 0.02, 0.04, mat("#ffffff"), x, y + 0.15, z, 8);
        box(g, 0.06, 0.05, 0.052, mat(i % 2 ? RED : BLUE), x, y + 0.06, z);
      }
      label(g, ["目薬"], BLUE, "#ffffff", 0.4, 0.12, 0, 0.3, -0.14);
      hit(g, 0.8, 0.45, 0.45, 0, 0.2, 0);
    },
    mk_vitamins(g) { // ビタミン（保健品瓶罐與補充包）
      const cols = ["#f0c040", "#ffffff", "#e88a3a", "#7ac070"];
      cols.forEach((c, i) => { cyl(g, 0.075, 0.075, 0.24, mat(c, { r: 0.4 }), -0.3 + i * 0.2, 0.12, 0.04, 16); cyl(g, 0.06, 0.06, 0.04, mat(BLUE), -0.3 + i * 0.2, 0.26, 0.04, 12); box(g, 0.1, 0.08, 0.01, mat("#fff8e0"), -0.3 + i * 0.2, 0.12, 0.116); });
      for (let i = 0; i < 3; i++) rbox(g, 0.16, 0.22, 0.05, 0.02, mat(["#f8e8b0", "#d8f0d0", "#f8d8c0"][i]), -0.18 + i * 0.18, 0.11, -0.12);
      hit(g, 0.9, 0.36, 0.4, 0, 0.17, 0);
    },
    mk_cosmetics(g) { // 化粧品（發光美妝試用台＋口紅・瓶罐・鏡子）
      rbox(g, 1.5, 0.95, 0.7, 0.03, mat("#fbf6f8"), 0, 0.48, 0);
      box(g, 1.56, 0.05, 0.76, mat("#ffffff", { e: "#fff0f6", ei: 0.4 }), 0, 0.98, 0);
      box(g, 1.5, 0.16, 0.02, mat("#f08ab0"), 0, 0.76, 0.36);
      label(g, ["化粧品"], "#f08ab0", "#ffffff", 0.8, 0.14, 0, 0.76, 0.375);
      // 口紅
      for (let i = 0; i < 5; i++) { const x = -0.6 + i * 0.13; cyl(g, 0.025, 0.025, 0.08, mat("#2a2a30", { m: 0.4 }), x, 1.045, 0.15, 10); cyl(g, 0.018, 0.02, 0.06, mat(["#d8304a", "#e8607a", "#b8203a", "#f08a9a", "#c0405a"][i]), x, 1.11, 0.15, 10); }
      // 瓶罐
      for (let i = 0; i < 4; i++) { const x = 0.15 + i * 0.15; cyl(g, 0.045, 0.045, 0.16, mat(["#f8e8f0", "#e8f0ff", "#fff4d8", "#f0e8ff"][i], { t: 0.85, r: 0.2 }), x, 1.085, 0.12, 14); cyl(g, 0.02, 0.02, 0.05, mat("#d8b060", { m: 0.6 }), x, 1.19, 0.12, 10); }
      // 鏡子（後方立鏡，發光邊框）
      box(g, 0.9, 0.7, 0.04, mat("#ffffff", { e: "#ffffff", ei: 0.5 }), 0, 1.45, -0.28);
      box(g, 0.8, 0.6, 0.01, mat("#dfeaf4", { m: 0.9, r: 0.05 }), 0, 1.45, -0.255);
      hit(g, 1.7, 1.9, 0.9, 0, 0.95, 0);
    },
    mk_facemask(g) { // パック（彩色面膜包）
      const cols = ["#f4a0c0", "#b8d8f4", "#f8e8a0", "#c8ecc8"];
      cols.forEach((c, i) => { box(g, 0.2, 0.28, 0.03, mat(c), -0.32 + i * 0.21, 0.14, 0); box(g, 0.12, 0.06, 0.035, mat("#ffffff"), -0.32 + i * 0.21, 0.18, 0); });
      for (let i = 0; i < 3; i++) box(g, 0.2, 0.28, 0.03, mat(cols[(i + 2) % 4]), -0.21 + i * 0.21, 0.14, -0.05);
      hit(g, 0.95, 0.34, 0.25, 0, 0.16, 0);
    },
    mk_sunscreen(g) { // 日焼け止め（黃・藍防曬瓶）
      const items = [["#ffd84a", "#3a7ad8"], ["#3a7ad8", "#ffd84a"], ["#ffffff", "#3a7ad8"], ["#ffd84a", "#f0a030"]];
      items.forEach(([c, cap], i) => { const x = -0.27 + i * 0.18; rbox(g, 0.12, 0.24, 0.07, 0.025, mat(c, { r: 0.4 }), x, 0.12, 0); cyl(g, 0.025, 0.03, 0.05, mat(cap), x, 0.265, 0, 10); box(g, 0.08, 0.07, 0.005, mat("#ffffff"), x, 0.12, 0.037); });
      rbox(g, 0.12, 0.2, 0.07, 0.03, mat("#7ad0f0"), -0.09, 0.1, -0.1);
      hit(g, 0.85, 0.34, 0.3, 0, 0.16, 0);
    },
    mk_basket(g) { // 買い物かご（黃色購物籃堆疊）
      for (let k = 0; k < 5; k++) {
        const y = 0.04 + k * 0.07;
        rbox(g, 0.46 - k * 0.005, 0.2, 0.34, 0.02, yellow, 0, y + 0.1, 0);
        box(g, 0.4, 0.16, 0.28, mat("#e8b800"), 0, y + 0.13, 0);
      }
      for (const s of [-1, 1]) { const h = tor(g, 0.16, 0.012, blue, 0, 0.5, s * 0.1, PI); h.rotation.y = PI / 2; }
      label(g, ["マツキヨ"], YELLOW, BLUE, 0.34, 0.1, 0, 0.2, 0.175);
      hit(g, 0.6, 0.75, 0.5, 0, 0.36, 0);
    },
    mk_taxfree_reg(g) { // 免税レジ（結帳櫃檯＋紅色 TAX FREE 橫幅＋收銀機）
      rbox(g, 3.6, 1.0, 0.9, 0.03, mat("#f2f4f6"), 0, 0.5, 0);
      box(g, 3.66, 0.06, 0.96, mat("#e6ecf2"), 0, 1.03, 0);
      box(g, 3.6, 0.18, 0.02, yellow, 0, 0.8, 0.46);
      box(g, 3.6, 0.06, 0.02, blue, 0, 0.66, 0.46);
      // 上方紅色 TAX FREE 橫幅
      for (const x of [-1.5, 1.5]) cyl(g, 0.015, 0.015, 0.6, steel, x, 2.3, -0.3, 8);
      box(g, 3.2, 0.5, 0.06, mat(RED, { e: RED, ei: 0.15 }), 0, 2.55, -0.3);
      { const bt = canvasTex(768, 160, (c, w, h) => { c.fillStyle = RED; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; c.font = "bold 92px Arial, 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TAX FREE  免税", w / 2, h / 2 + 2); }); plane(g, 3.0, 0.42, bt, 0, 2.55, -0.265, 0, 0.3); }
      // 收銀機（左側）
      rbox(g, 0.56, 0.34, 0.4, 0.02, mat("#3a3f48"), -1.25, 1.23, -0.05);
      const t = textTex(["合計", "¥ 8,640"], "#0a2a1a", "#b8ffd0", 220, 140, "bold 40px 'Noto Sans JP', sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.25), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-1.25, 1.46, -0.15); face.rotation.x = -0.5; g.add(face);
      box(g, 0.5, 0.08, 0.42, mat("#d8dce0"), -1.25, 1.1, -0.02);
      hit(g, 3.8, 2.9, 1.1, 0, 1.45, 0);
    },
    mk_passport(g) { // パスポート（護照＋掃描墊）
      rbox(g, 0.42, 0.03, 0.32, 0.01, mat("#2c3038"), 0, 0.015, 0);
      box(g, 0.36, 0.005, 0.26, mat("#9ad0ff", { e: "#6ab0ff", ei: 0.4 }), 0, 0.032, 0);
      const pp = rbox(g, 0.18, 0.02, 0.25, 0.005, mat("#7a1a24", { r: 0.5 }), 0.02, 0.045, 0.0);
      pp.rotation.y = 0.15;
      const t = textTex(["PASSPORT"], "#7a1a24", "#e8c860", 200, 80, "bold 34px serif");
      const f = plane(g, 0.15, 0.06, t, 0.02, 0.057, 0.05, 0, 0.1); f.rotation.x = -PI / 2; f.rotation.z = -0.15;
      hit(g, 0.5, 0.2, 0.4, 0, 0.08, 0);
    },
    mk_sealed_bag(g) { // 免税袋（透明紅條紋封口免稅袋）
      rbox(g, 0.46, 0.56, 0.12, 0.02, mat("#e8f4ff", { t: 0.45, r: 0.2 }), 0, 0.28, 0);
      box(g, 0.465, 0.08, 0.125, mat(RED), 0, 0.52, 0);
      for (let i = 0; i < 3; i++) box(g, 0.14, 0.2, 0.06, mat(["#f2a33a", "#f4a0c0", "#ffd84a"][i]), -0.14 + i * 0.14, 0.2, 0);
      label(g, ["TAX FREE"], "#e8f4ff", RED, 0.34, 0.09, 0, 0.4, 0.062, 0, "bold 40px Arial, sans-serif");
      hit(g, 0.56, 0.64, 0.3, 0, 0.3, 0);
    },
    mk_coupon(g) { // クーポン（手機優惠券立牌 5% OFF／免税10%）
      box(g, 0.3, 0.02, 0.16, mat("#e8ecf0"), 0, 0.01, 0);
      rbox(g, 0.2, 0.38, 0.02, 0.02, mat("#1c1e24"), 0.12, 0.2, 0.02);
      const ph = textTex(["クーポン", "5% OFF"], "#ffffff", RED, 200, 360, "bold 44px 'Noto Sans JP', sans-serif");
      plane(g, 0.17, 0.33, ph, 0.12, 0.2, 0.032, 0, 0.5);
      const st = textTex(["免税", "10%"], YELLOW, BLUE, 240, 300, "bold 70px 'Noto Sans JP', sans-serif");
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.012), mat("#fff", { map: st, e: "#ffffff", ei: 0.2, emap: st })); s.position.set(-0.14, 0.18, -0.02); s.rotation.x = -0.12; g.add(s);
      hit(g, 0.6, 0.46, 0.3, 0, 0.22, 0);
    },
  };

  // 醫藥・保健品區（後牆左側）
  add("mk_pharmacy", "mk_medicine", -4.4, 0, -3.55, 0);
  add("mk_cold_med", "mk_medicine", -1.9, 1.2, -4.05, 0);
  add("mk_vitamins", "mk_medicine", -0.9, 0.75, -4.05, 0);
  add("mk_eyedrops", "mk_medicine", -2.2, 0, -2.2, 0);
  // 小展示桌放目薬
  box(MD, 1.0, 0.8, 0.6, white, -2.2, 0.4, -2.2);
  objects.mk_eyedrops.position.y = 0.8;

  // 美妝・日用品區
  add("mk_facemask", "mk_beauty", -5.45, 0.76, 0.8, PI / 2);
  add("mk_cosmetics", "mk_beauty", -4.3, 0, 3.3, 0.35);
  add("mk_sunscreen", "mk_beauty", -0.55, 0.935, 0.9, PI / 2);
  add("mk_basket", "mk_beauty", -3.0, 0, 4.1, 0);

  // 免稅結帳區（右側，櫃檯沿右牆或後牆？放後牆右側面向店內）
  box(TF, 0.0, 0.0, 0.0, white, 0, 0, 0);
  add("mk_taxfree_reg", "mk_taxfree", 4.0, 0, -4.0, 0);
  add("mk_passport", "mk_taxfree", 3.55, 1.06, -3.85, 0);
  add("mk_sealed_bag", "mk_taxfree", 4.55, 1.06, -3.95, 0);
  add("mk_coupon", "mk_taxfree", 5.45, 1.06, -3.9, 0);
  // 自動門（裝飾）
  for (const s of [-1, 1]) box(BT, 1.15, 2.3, 0.04, glass, s * 0.6, 1.15, 4.8);
  box(BT, 2.6, 0.22, 0.2, mat("#e8eaec"), 0, 2.42, 4.8);
  return { rooms, objects, floors, H };
}
