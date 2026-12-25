// 「藥妝・購物 › 👕 UNIQLO 服飾」場景 v18：UNIQLO 風極簡日系服飾店。外觀：白牆＋紅底白字「UNIQLO」方塊標誌＋「ファッション」＋黃色「SALE」；
// 店内：明亮白牆、淺橡木地板、LED 燈條、正面玻璃門。
// 3 個分區：ap_display 展示・選購區（マネキン、ハンガーラック、サイズ棚 S/M/L/XL、値札 ¥1,990 SALE）、
// ap_fitting 試穿・修改區（試着室、姿見、裾上げ櫃台、試着ベンチ）、
// ap_checkout 自助結帳・免稅區（セルフレジ RFID 投入箱＋觸控螢幕、クレジットカード、レシート、紙袋）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, woodTex } from "./kit.js";
import { buildShell, textTex } from "./lawson.js";
const PI = Math.PI;
const RED = "#e60012", DARK = "#2a2a2e";

function uniqloSignTex() {
  return canvasTex(1024, 200, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    // 紅色方塊標誌
    c.fillStyle = RED; c.fillRect(30, 22, 156, 156);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "900 44px Arial, sans-serif"; c.fillText("UNI", 108, 66); c.fillText("QLO", 108, 134);
    c.fillStyle = RED; c.font = "900 104px Arial, sans-serif"; c.textAlign = "left"; c.fillText("UNIQLO", 215, h / 2 + 4);
    c.fillStyle = DARK; c.font = "bold 50px 'Noto Sans JP', sans-serif"; c.fillText("ファッション", 600, h / 2 + 6);
    c.fillStyle = "#ffd400"; c.fillRect(880, 56, 124, 88);
    c.fillStyle = RED; c.font = "900 46px Arial, sans-serif"; c.textAlign = "center"; c.fillText("SALE", 942, 102);
  });
}
const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

// 掛在衣架上的衣服（上衣＋袖子）
function shirt(g, x, y, z, color, ry = 0) {
  const s = new THREE.Group(); s.position.set(x, y, z); s.rotation.y = ry; g.add(s);
  tor(s, 0.035, 0.006, mat("#b8bcc2", { m: 0.6 }), 0, 0.02, 0).rotation.y = PI / 2;
  box(s, 0.03, 0.08, 0.006, mat("#b8bcc2", { m: 0.6 }), 0, -0.03, 0);
  rbox(s, 0.3, 0.42, 0.05, 0.02, mat(color, { r: 0.85 }), 0, -0.28, 0);
  for (const k of [-1, 1]) { const sl = rbox(s, 0.1, 0.2, 0.05, 0.02, mat(color, { r: 0.85 }), k * 0.18, -0.17, 0); sl.rotation.z = k * 0.35; }
  return s;
}

export function buildApparel(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-A"; root.add(F); floors.A = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const DP = rooms.ap_display, FT = rooms.ap_fitting, CK = rooms.ap_checkout;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  buildShell(root, category, F, rooms, { tile1: "#f6f7f8", tile2: "#fcfcfd", grout: "#dfe1e4", outTile: "#c9c7c0", outTile2: "#d4d2cb", wall: "#fcfcfc", frame: "#b8bcc2" });
  // 淺橡木地板（蓋在磁磚上）
  box(F, 12.56, 0.02, 9.56, mat("#fff", { map: woodTex("#dcb98a", [5, 4]), r: 0.7 }), 0, 0.05, 0).receiveShadow = true;
  const white = mat("#f4f5f6", { r: 0.5 }), red = mat(RED, { r: 0.45 }), steel = mat("#c9ced4", { m: 0.7, r: 0.3 }), oak = mat("#d8b27e", { r: 0.7 });

  // 招牌（朝外 +z，不旋轉 → 從總覽鏡頭由左至右閱讀）
  const sg = uniqloSignTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.05), mat("#fff", { map: sg, e: "#ffffff", ei: 0.4, emap: sg })); sign.position.set(0, 2.82, 4.95); sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 8.6, 1.15, 0.12, white, 0, 2.82, 4.88);
  box(F, 12.8, 0.08, 0.2, red, 0, 2.22, 4.9);

  // ---------- 左牆：壁面層架（摺好的衣服） ----------
  {
    const z0 = -1.2, z1 = 3.6, d = z1 - z0, cz = (z0 + z1) / 2, x = -5.95;
    box(DP, 0.6, 2.4, d, white, x, 1.2, cz);
    const cols = ["#f4f4f4", "#2a3a5a", "#c83a3a", "#d8c8a0", "#6a8ab0", "#3a3a3a", "#e8d0d8"];
    for (let s = 0; s < 5; s++) {
      const y = 0.2 + s * 0.44;
      box(DP, 0.56, 0.03, d - 0.06, oak, x + 0.02, y, cz);
      const n = Math.floor((d - 0.2) / 0.42);
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) rbox(DP, 0.34, 0.05, 0.3, 0.015, mat(cols[(i + s + k) % cols.length], { r: 0.9 }), x + 0.04, y + 0.04 + k * 0.05, z0 + 0.3 + i * 0.42);
    }
  }

  // ---------- 後牆左：壁面衣架（掛衣） ----------
  {
    const x0 = -6.0, x1 = -2.6, w = x1 - x0, cx = (x0 + x1) / 2;
    box(FT, w, 2.4, 0.3, white, cx, 1.2, -4.62);
    const cols = ["#c8a070", "#2a3a5a", "#e8e0d0", "#8a2a2a", "#4a6a4a"];
    for (const y of [1.2, 2.1]) { box(FT, w - 0.2, 0.03, 0.03, steel, cx, y + 0.55, -4.3); for (let i = 0; i < 9; i++) shirt(FT, x0 + 0.3 + i * 0.35, y + 0.55, -4.3, cols[(i + (y > 2 ? 2 : 0)) % cols.length]); }
  }

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);

  const mannequin = (g, x, z, shirtC, pantsC, ry = 0) => {
    const m = new THREE.Group(); m.position.set(x, 0.25, z); m.rotation.y = ry; g.add(m);
    const skin = mat("#f2efe8", { r: 0.5 });
    cyl(m, 0.05, 0.06, 0.75, pantsC, -0.08, 0.38, 0, 12); cyl(m, 0.05, 0.06, 0.75, pantsC, 0.08, 0.38, 0, 12);
    rbox(m, 0.34, 0.55, 0.2, 0.06, shirtC, 0, 1.02, 0);
    rbox(m, 0.36, 0.16, 0.22, 0.04, pantsC, 0, 0.78, 0);
    for (const s of [-1, 1]) { const a = cyl(m, 0.04, 0.035, 0.55, shirtC, s * 0.22, 1.0, 0, 10); a.rotation.z = s * 0.12; }
    cyl(m, 0.04, 0.045, 0.08, skin, 0, 1.33, 0, 10);
    sph(m, 0.11, skin, 0, 1.46, 0, 0.9, 1.15, 0.95);
  };

  const B = {
    ap_mannequin(g) { // マネキン（展示台上的模特兒）
      box(g, 2.2, 0.25, 1.0, white, 0, 0.125, 0);
      box(g, 2.2, 0.03, 1.0, oak, 0, 0.26, 0);
      mannequin(g, -0.55, 0, mat("#d83a3a", { r: 0.85 }), mat("#2a3a5a", { r: 0.85 }), 0.2);
      mannequin(g, 0.55, 0, mat("#f0ead8", { r: 0.85 }), mat("#8a7a60", { r: 0.85 }), -0.2);
      hit(g, 2.3, 2.1, 1.1, 0, 1.05, 0);
    },
    ap_rack(g) { // ハンガーラック（金屬衣架掛彩色上衣・外套）
      for (const s of [-1, 1]) { box(g, 0.04, 0.04, 0.6, steel, s * 0.9, 0.02, 0); cyl(g, 0.02, 0.02, 1.5, steel, s * 0.9, 0.75, 0, 8); }
      cyl(g, 0.018, 0.018, 1.84, steel, 0, 1.5, 0, 8).rotation.z = PI / 2;
      const cols = ["#3a6ac8", "#f0f0f0", "#e0b040", "#3a3a3a", "#c84a5a", "#6aa070", "#d8c8a8", "#7a5ac8"];
      for (let i = 0; i < 8; i++) shirt(g, -0.78 + i * 0.22, 1.5, 0, cols[i], PI / 2);
      hit(g, 2.0, 1.6, 0.7, 0, 0.8, 0);
    },
    ap_size_table(g) { // サイズ棚（摺好的 T 恤・毛衣＋S M L XL 標示）
      box(g, 2.4, 0.8, 1.1, oak, 0, 0.4, 0);
      box(g, 2.46, 0.04, 1.16, mat("#e6c89a"), 0, 0.82, 0);
      const cols = ["#f4f4f4", "#2a3a5a", "#c83a3a", "#d8c8a0"];
      ["S", "M", "L", "XL"].forEach((sz, i) => {
        const x = -0.9 + i * 0.6;
        for (let k = 0; k < 5; k++) rbox(g, 0.42, 0.05, 0.36, 0.015, mat(cols[(i + k) % 4], { r: 0.9 }), x, 0.87 + k * 0.05, -0.15);
        box(g, 0.02, 0.22, 0.02, steel, x, 0.95, 0.42);
        const t = textTex([sz], "#ffffff", DARK, 120, 90, "bold 60px Arial, sans-serif");
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.012), mat("#fff", { map: t })); p.position.set(x, 1.1, 0.42); g.add(p);
      });
      hit(g, 2.5, 1.3, 1.2, 0, 0.65, 0);
    },
    ap_price_tag(g) { // 値札（紅白促銷價格立牌 ¥1,990 / SALE）
      box(g, 0.6, 0.04, 0.4, steel, 0, 0.02, 0);
      cyl(g, 0.02, 0.02, 1.0, steel, 0, 0.5, 0, 8);
      const t = canvasTex(300, 400, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = RED; c.fillRect(0, 0, w, 110);
        c.fillStyle = "#ffffff"; c.font = "900 80px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SALE", w / 2, 58);
        c.fillStyle = RED; c.font = "900 84px Arial, sans-serif"; c.fillText("¥1,990", w / 2, 230);
        c.fillStyle = DARK; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.fillText("期間限定", w / 2, 330);
      });
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.03), mat("#fff", { map: t, e: "#ffffff", ei: 0.15, emap: t })); b.position.set(0, 1.35, 0); g.add(b);
      hit(g, 0.7, 1.8, 0.5, 0, 0.9, 0);
    },
    ap_fitting_room(g) { // 試着室（三間試衣間＋布簾＋FITTING 招牌）
      const w = 3.3;
      box(g, w, 2.5, 1.3, white, 0, 1.25, -0.65);
      for (let i = 0; i <= 3; i++) box(g, 0.06, 2.3, 0.08, oak, -w / 2 + i * (w / 3), 1.15, 0.02);
      box(g, w, 0.08, 0.1, oak, 0, 2.32, 0.02);
      const curt = ["#d8c8b0", "#c8b8a0", "#d8c8b0"];
      for (let i = 0; i < 3; i++) {
        const cx = -w / 2 + (i + 0.5) * (w / 3);
        const open = i === 1 ? 0.45 : 0.0;
        box(g, w / 3 - 0.08 - open, 2.1, 0.04, mat(curt[i], { r: 0.95 }), cx - open / 2, 1.2, 0.04);
        for (let k = 0; k < 5; k++) box(g, 0.02, 2.1, 0.05, mat("#c0b098"), cx - open / 2 - (w / 3 - 0.1 - open) / 2 + k * 0.2, 1.2, 0.045);
        if (open) box(g, 0.4, 0.5, 0.02, mat("#dfeaf4", { m: 0.9, r: 0.05 }), cx + 0.3, 1.5, -0.2);
      }
      box(g, 1.4, 0.34, 0.05, mat(DARK), 0, 2.62, -0.1);
      label(g, ["FITTING  試着室"], "#2a2a2e", "#ffffff", 1.3, 0.28, 0, 2.62, -0.07, 0, "bold 46px Arial, 'Noto Sans JP', sans-serif");
      hit(g, w + 0.1, 2.9, 1.5, 0, 1.45, -0.6);
    },
    ap_mirror(g) { // 姿見（試衣間外的全身鏡）
      box(g, 0.8, 1.9, 0.06, oak, 0, 0.95, 0);
      box(g, 0.7, 1.8, 0.01, mat("#dfeaf4", { m: 0.95, r: 0.04 }), 0, 0.95, 0.035);
      box(g, 0.9, 0.05, 0.4, steel, 0, 0.025, 0.05);
      hit(g, 0.9, 2.0, 0.4, 0, 1.0, 0);
    },
    ap_hemming(g) { // 裾上げ（修改櫃檯＋摺好的牛仔褲・捲尺・珠針）
      rbox(g, 1.8, 0.95, 0.7, 0.03, white, 0, 0.48, 0);
      box(g, 1.86, 0.05, 0.76, oak, 0, 0.98, 0);
      label(g, ["裾上げ  HEMMING"], "#2a2a2e", "#ffffff", 1.2, 0.16, 0, 0.72, 0.36, 0, "bold 40px 'Noto Sans JP', Arial, sans-serif");
      // 縫紉機
      rbox(g, 0.5, 0.12, 0.26, 0.02, mat("#f0f0f0"), -0.5, 1.07, -0.1);
      box(g, 0.1, 0.3, 0.22, mat("#f0f0f0"), -0.7, 1.22, -0.1);
      box(g, 0.36, 0.08, 0.2, mat("#f0f0f0"), -0.46, 1.38, -0.1);
      // 摺好的牛仔褲
      for (let k = 0; k < 3; k++) rbox(g, 0.4, 0.05, 0.3, 0.015, mat(["#3a5a8a", "#2a3a5a", "#5a7aaa"][k], { r: 0.9 }), 0.25, 1.03 + k * 0.05, 0.05);
      // 捲尺
      cyl(g, 0.07, 0.07, 0.025, mat("#f0d040"), 0.68, 1.02, 0.18, 18);
      // 珠針盒
      cyl(g, 0.05, 0.05, 0.04, mat(RED), 0.62, 1.03, -0.15, 14);
      for (let i = 0; i < 4; i++) cyl(g, 0.004, 0.004, 0.06, steel, 0.6 + i * 0.014, 1.07, -0.15, 4);
      hit(g, 1.9, 1.5, 0.9, 0, 0.75, 0);
    },
    ap_bench(g) { // 試着ベンチ（木製軟墊長凳＋鞋拔・室內拖鞋）
      for (const s of [-1, 1]) box(g, 0.06, 0.4, 0.4, oak, s * 0.6, 0.2, 0);
      box(g, 1.4, 0.06, 0.46, oak, 0, 0.42, 0);
      rbox(g, 1.36, 0.08, 0.42, 0.03, mat("#b8a890", { r: 0.95 }), 0, 0.49, 0);
      rbox(g, 0.05, 0.02, 0.3, 0.01, mat("#8a6a40"), -0.4, 0.54, 0.02);
      for (const x of [0.25, 0.42]) rbox(g, 0.13, 0.05, 0.28, 0.03, mat("#e8e0d0", { r: 0.95 }), x, 0.555, 0.02);
      hit(g, 1.5, 0.7, 0.6, 0, 0.35, 0);
    },
    ap_self_reg(g) { // セルフレジ（RFID 投入箱＋觸控螢幕）
      rbox(g, 1.3, 0.9, 1.0, 0.03, white, -0.2, 0.45, 0);
      box(g, 1.36, 0.05, 1.06, mat("#e8e8ea"), -0.2, 0.92, 0);
      // 投入箱（黑色內槽）
      box(g, 0.9, 0.02, 0.7, mat("#1c1c20"), -0.25, 0.95, 0.05);
      for (const [dx, dz, w, d] of [[0, -0.32, 0.96, 0.04], [0, 0.42, 0.96, 0.04], [-0.48, 0.05, 0.04, 0.78], [0.48, 0.05, 0.04, 0.78]]) box(g, w, 0.1, d, mat("#d0d0d4"), -0.25 + dx, 0.99, dz);
      // 箱內衣服
      rbox(g, 0.4, 0.04, 0.3, 0.015, mat("#3a6ac8"), -0.35, 0.98, 0.05);
      rbox(g, 0.36, 0.04, 0.28, 0.015, mat("#f0f0f0"), -0.1, 1.0, 0.1);
      label(g, ["RFID"], "#e8e8ea", DARK, 0.4, 0.1, -0.25, 0.7, 0.51, 0, "bold 40px Arial, sans-serif");
      // 觸控螢幕（右側立柱）
      cyl(g, 0.04, 0.05, 1.1, steel, 0.75, 0.55, -0.2, 10);
      const scr = canvasTex(300, 220, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
        c.fillStyle = RED; c.fillRect(0, 0, w, 50);
        c.fillStyle = "#ffffff"; c.font = "bold 32px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("セルフレジ", w / 2, 26);
        c.fillStyle = DARK; c.font = "bold 30px 'Noto Sans JP', sans-serif"; c.fillText("合計  ¥3,980", w / 2, 110);
        c.fillStyle = RED; c.fillRect(60, 150, 180, 50);
        c.fillStyle = "#ffffff"; c.font = "bold 30px 'Noto Sans JP', sans-serif"; c.fillText("お支払い", w / 2, 176);
      });
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.46, 0.04), mat("#fff", { map: scr, e: "#ffffff", ei: 0.35, emap: scr })); s.position.set(0.75, 1.3, -0.15); s.rotation.x = -0.25; g.add(s);
      box(g, 0.66, 0.5, 0.02, mat(DARK), 0.75, 1.3, -0.18).rotation.x = -0.25;
      hit(g, 1.9, 1.7, 1.2, 0.1, 0.85, 0);
    },
    ap_card(g) { // クレジットカード（刷卡機＋感應的信用卡）
      rbox(g, 0.22, 0.36, 0.1, 0.02, mat("#2c3038"), 0, 0.2, -0.04);
      box(g, 0.16, 0.12, 0.01, mat("#9ad0ff", { e: "#6ab0ff", ei: 0.4 }), 0, 0.28, 0.015);
      for (let i = 0; i < 9; i++) box(g, 0.035, 0.025, 0.01, mat("#c8ccd0"), -0.05 + (i % 3) * 0.05, 0.08 + Math.floor(i / 3) * 0.035, 0.015);
      const card = rbox(g, 0.26, 0.16, 0.008, 0.01, mat("#d8b040", { m: 0.5, r: 0.3 }), 0.02, 0.3, 0.12);
      card.rotation.x = -0.3;
      box(g, 0.05, 0.04, 0.002, mat("#e8e0b0", { m: 0.6 }), -0.04, 0.31, 0.126).rotation.x = -0.3;
      hit(g, 0.4, 0.5, 0.35, 0, 0.22, 0.04);
    },
    ap_receipt(g) { // レシート（出單口＋紙本收據）
      rbox(g, 0.3, 0.2, 0.26, 0.02, mat("#3a3f48"), 0, 0.1, -0.06);
      box(g, 0.22, 0.015, 0.01, mat("#111"), 0, 0.14, 0.072);
      const rp = box(g, 0.16, 0.005, 0.34, mat("#fbfbf8"), 0, 0.1, 0.2);
      for (let i = 0; i < 5; i++) box(g, 0.11, 0.001, 0.012, mat("#888"), 0, 0.1035, 0.1 + i * 0.05);
      hit(g, 0.4, 0.3, 0.5, 0, 0.12, 0.08);
    },
    ap_paper_bag(g) { // 紙袋（棕・白紙袋堆疊）
      const bag = (x, y, z, c, logo) => {
        rbox(g, 0.4, 0.5, 0.16, 0.01, mat(c, { r: 0.85 }), x, y + 0.25, z);
        for (const s of [-1, 1]) { const h = tor(g, 0.07, 0.008, mat(c === "#ffffff" ? "#cccccc" : "#8a6030"), x + s * 0.09, y + 0.5, z); }
        if (logo) { const t = textTex(["UNIQLO"], c, RED, 200, 60, "900 40px Arial, sans-serif"); plane(g, 0.26, 0.08, t, x, y + 0.28, z + 0.082, 0, 0.1); }
      };
      bag(-0.24, 0, 0, "#c89860", false);
      bag(0.22, 0, 0.02, "#ffffff", true);
      bag(0.0, 0, -0.2, "#ffffff", true);
      hit(g, 0.95, 0.66, 0.55, 0, 0.32, -0.06);
    },
  };

  // 展示・選購區（前方）
  add("ap_mannequin", "ap_display", -3.6, 0.05, 3.4, 0.25);
  add("ap_rack", "ap_display", -1.2, 0.05, 2.2, 0);
  { const g2 = new THREE.Group(); B.ap_rack(g2); g2.position.set(-1.2, 0.05, 0.4); DP.add(g2); shadow(g2); }
  add("ap_size_table", "ap_display", -4.0, 0.05, 0.6, 0);
  add("ap_price_tag", "ap_display", -2.4, 0.05, 3.9, 0.3);
  // 試穿・修改區（後方）
  add("ap_fitting_room", "ap_fitting", -0.2, 0.05, -3.45, 0);
  add("ap_mirror", "ap_fitting", -2.3, 0.05, -3.0, 0.35);
  add("ap_hemming", "ap_fitting", -4.6, 0.05, -2.6, PI / 2);
  add("ap_bench", "ap_fitting", -2.6, 0.05, -1.9, 0.2);
  // 自助結帳・免稅區（右側）
  add("ap_self_reg", "ap_checkout", 3.6, 0.05, -3.6, 0);
  add("ap_card", "ap_checkout", 4.75, 0.98, -3.35, 0);
  add("ap_receipt", "ap_checkout", 2.75, 0.98, -3.3, 0);
  add("ap_paper_bag", "ap_checkout", 5.3, 0.05, -1.6, -PI / 2);
  box(CK, 1.0, 0.8, 1.2, white, 5.4, 0.45, -1.6);
  objects.ap_paper_bag.position.y = 0.85;
  return { rooms, objects, floors, H };
}
