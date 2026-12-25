// 「超商・超市 › 🏪 7-Eleven」場景 v16：セブン-イレブン風コンビニ。外觀：白牆＋綠・橘・紅三色條紋、「7-ELEVEN セブン-イレブン」招牌；
// 店内：白色＋米色磁磚地板、明亮 LED 燈條、正面玻璃自動門。
// 3 個分區：seven_hot 熱食・咖啡區（セブンカフェ、おでん、肉まん、揚げ物）、
// seven_aisle 冷凍・飲品貨架區（冷凍食品・アイス、ペットボトル、サンドイッチ、日用品）、
// seven_checkout 結帳・自助服務區（レジ、電子レンジ、電子マネー、ゴミ箱）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { buildShell, textTex } from "./lawson.js";
const PI = Math.PI;
const GREEN = "#00833e", ORANGE = "#f58220", RED = "#e2231a";

function sevenSignTex() {
  return canvasTex(1024, 200, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    const bands = [[GREEN, 0, 16], [ORANGE, 16, 28], [RED, 28, 40]];
    for (const [col, a, b] of bands) { c.fillStyle = col; c.fillRect(0, a, w, b - a); c.fillRect(0, h - b, w, b - a); }
    // 7 標誌
    c.fillStyle = RED; c.font = "bold 130px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("7", 110, h / 2 + 6);
    c.fillStyle = GREEN; c.fillRect(70, h / 2 - 62, 80, 12);
    c.fillStyle = ORANGE; c.font = "bold 104px Arial, sans-serif"; c.textAlign = "left"; c.fillText("ELEVEN", 180, h / 2 + 4);
    c.fillStyle = GREEN; c.font = "bold 46px sans-serif"; c.fillText("セブン-イレブン", 640, h / 2 + 22);
  });
}

export function buildSeven(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-V"; root.add(F); floors.V = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const HO = rooms.seven_hot, AI = rooms.seven_aisle, CK = rooms.seven_checkout;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const { glass } = buildShell(root, category, F, rooms, { tile1: "#f1ece2", tile2: "#f7f4ee", grout: "#d6d0c4", outTile: "#c8c2b6", outTile2: "#d2ccc0", wall: "#fbfaf7", frame: "#d0d4d8" });
  const white = mat("#f4f5f6", { r: 0.5 }), steel = mat("#c9ced4", { m: 0.7, r: 0.3 }), green = mat(GREEN, { r: 0.45 });

  // 招牌（朝外 +z，不旋轉）
  const sg = sevenSignTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 1.05), mat("#fff", { map: sg, e: "#ffffff", ei: 0.45, emap: sg })); sign.position.set(0, 2.82, 4.95); sign.material.side = THREE.DoubleSide; F.add(sign);
  box(F, 8.6, 1.15, 0.12, white, 0, 2.82, 4.88);
  // 三色條紋腰帶
  [[GREEN, 2.3], [ORANGE, 2.22], [RED, 2.14]].forEach(([c, y]) => { box(F, 12.8, 0.07, 0.2, mat(c, { e: c, ei: 0.15 }), 0, y, 4.9); box(F, 0.02, 0.07, 9.6, mat(c), -6.29, y, 0); box(F, 12.6, 0.07, 0.02, mat(c), 0, y, -4.79); });

  // ---------- 後牆：ペットボトル 冷藏櫃 ----------
  const drinkBack = (x0, x1, label) => {
    const w = x1 - x0, cx = (x0 + x1) / 2, z = -4.42;
    box(AI, w, 2.2, 0.7, white, cx, 1.1, z);
    box(AI, w, 0.18, 0.74, green, cx, 2.25, z);
    const lt = textTex([label], GREEN, "#ffffff", 512, 80, "bold 46px sans-serif");
    box(AI, w * 0.5, 0.16, 0.02, mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt }), cx, 2.25, z + 0.38);
    const cols = ["#3a8a3a", "#c83a2a", "#e8c040", "#3a6ac8", "#f0f0f0", "#8a4a2a", "#e07aa0"];
    for (let s = 0; s < 4; s++) {
      const y = 0.42 + s * 0.45;
      box(AI, w - 0.1, 0.03, 0.6, mat("#e8eef4"), cx, y - 0.12, z + 0.05);
      const n = Math.floor((w - 0.3) / 0.2);
      for (let i = 0; i < n; i++) { cyl(AI, 0.055, 0.055, 0.24, mat(cols[(i + s * 2) % cols.length], { r: 0.35 }), x0 + 0.25 + i * 0.2, y, z + 0.1, 12); cyl(AI, 0.025, 0.03, 0.04, mat("#f4f4f4"), x0 + 0.25 + i * 0.2, y + 0.14, z + 0.1, 8); }
    }
    const doors = Math.round(w / 0.75);
    for (let i = 0; i < doors; i++) { const x = x0 + (i + 0.5) * w / doors; box(AI, w / doors - 0.04, 1.9, 0.02, mat("#cfe8f8", { t: 0.16 }), x, 1.15, z + 0.36); box(AI, 0.04, 1.9, 0.04, steel, x0 + i * w / doors, 1.15, z + 0.37); }
  };
  drinkBack(-5.9, -1.6, "ペットボトル");

  // ---------- 左牆：サンドイッチ 冷藏櫃 ----------
  const sandWall = (z0, z1) => {
    const d = z1 - z0, cz = (z0 + z1) / 2, x = -5.9;
    box(AI, 0.75, 2.0, d, white, x, 1.0, cz);
    box(AI, 0.8, 0.18, d, green, x, 2.05, cz);
    const cols = ["#f4f0e0", "#f8f4ea", "#efe6d0", "#f6efe2"];
    for (let s = 0; s < 3; s++) {
      const y = 0.45 + s * 0.5;
      box(AI, 0.62, 0.03, d - 0.1, mat("#e8eef4"), x + 0.05, y - 0.08, cz);
      const n = Math.floor((d - 0.2) / 0.26);
      for (let i = 0; i < n; i++) { const b = box(AI, 0.3, 0.12, 0.2, mat(cols[(i + s) % cols.length]), x + 0.08, y, z0 + 0.2 + i * 0.26); box(AI, 0.31, 0.03, 0.06, mat(["#e8c040", "#d85a4a", "#6aa84a"][(i + s) % 3]), x + 0.08, y + 0.02, z0 + 0.2 + i * 0.26); }
    }
    box(AI, 0.02, 1.7, d - 0.06, mat("#cfe8f8", { t: 0.14 }), x + 0.38, 1.05, cz);
    const lt = textTex(["サンドイッチ"], GREEN, "#ffffff", 420, 80, "bold 44px sans-serif");
    box(AI, 0.02, 0.16, 1.5, mat("#fff", { map: lt, e: "#ffffff", ei: 0.3, emap: lt }), x + 0.41, 2.05, cz);
  };
  sandWall(-3.8, -0.6);

  // ---------- 中島：日用品 ----------
  const gondola = (cx, cz, len, cols, label) => {
    box(AI, 0.9, 0.12, len, mat("#d8dce0"), cx, 0.06, cz);
    box(AI, 0.06, 1.7, len, white, cx, 0.9, cz);
    for (const s of [-1, 1]) for (let r = 0; r < 4; r++) {
      const y = 0.25 + r * 0.38;
      box(AI, 0.42, 0.025, len - 0.05, mat("#eef0f2"), cx + s * 0.24, y, cz);
      const n = Math.floor((len - 0.2) / 0.26);
      for (let i = 0; i < n; i++) box(AI, 0.3, 0.26, 0.2, mat(cols[(i + r * 3 + (s > 0 ? 1 : 0)) % cols.length], { r: 0.6 }), cx + s * 0.25, y + 0.14, cz - len / 2 + 0.2 + i * 0.26);
    }
    const lt = textTex([label], GREEN, "#ffffff", 400, 80, "bold 44px sans-serif");
    box(AI, 0.1, 0.2, len * 0.7, mat("#fff", { map: lt, e: "#ffffff", ei: 0.25, emap: lt }), cx, 1.82, cz);
  };
  gondola(-2.4, 0.2, 3.2, ["#f0f0f0", "#7ab8e0", "#f0c0d0", "#d0e8c0", "#f4e0a0"], "日用品");
  gondola(-0.2, 0.2, 3.2, ["#e8b030", "#d84a3a", "#4a8ad8", "#f0e0a0", "#7ab84a"], "お菓子");

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, fs = "bold 44px sans-serif") => { const t = textTex(lines, bg, fg, 320, 90, fs); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); m.position.set(x, y, z); g.add(m); return m; };

  const B = {
    seven_cafe(g) { // セブンカフェ
      rbox(g, 0.66, 0.95, 0.56, 0.03, mat("#f2f3f4"), 0, 0.48, 0);
      box(g, 0.68, 0.12, 0.58, mat("#2b2f36"), 0, 1.0, 0);
      // 咖啡豆槽
      cyl(g, 0.12, 0.1, 0.2, mat("#3a2418", { t: 0.55 }), 0, 1.16, -0.08, 16);
      const scr = textTex(["7カフェ"], "#ffffff", GREEN, 220, 120, "bold 48px sans-serif");
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.2), mat("#fff", { map: scr, e: "#ffffff", ei: 0.4, emap: scr })); s.position.set(0, 0.76, 0.285); g.add(s);
      box(g, 0.46, 0.03, 0.26, steel, 0, 0.14, 0.2);
      for (const x of [-0.07, 0.07]) cyl(g, 0.015, 0.015, 0.06, mat("#333"), x, 0.46, 0.22, 8);
      cyl(g, 0.045, 0.035, 0.12, mat("#f4efe4"), 0, 0.21, 0.2, 14);
      box(g, 0.05, 0.05, 0.01, mat(ORANGE), 0.24, 0.6, 0.285);
      hit(g, 0.75, 1.35, 0.7, 0, 0.65, 0);
    },
    seven_oden(g) { // おでん
      rbox(g, 1.1, 0.5, 0.66, 0.02, steel, 0, 0.25, 0);
      box(g, 1.0, 0.04, 0.56, mat("#8a5a2a", { r: 0.3 }), 0, 0.5, 0);
      // 仕切り
      for (const x of [-0.25, 0.25]) box(g, 0.015, 0.08, 0.56, steel, x, 0.52, 0);
      box(g, 1.0, 0.08, 0.015, steel, 0, 0.52, 0);
      const items = [["#f0e6c8", -0.38, -0.14], ["#e8d8a0", -0.12, -0.14], ["#c8a070", 0.12, -0.14], ["#f4f0e0", 0.38, -0.14], ["#d8b070", -0.38, 0.14], ["#f0e0b0", -0.12, 0.14], ["#b89060", 0.12, 0.14], ["#e8e0c0", 0.38, 0.14]];
      for (const [c, x, z] of items) { rbox(g, 0.14, 0.08, 0.14, 0.02, mat(c), x, 0.55, z); cyl(g, 0.006, 0.006, 0.16, mat("#e8d8b0"), x + 0.04, 0.64, z, 6); }
      box(g, 1.04, 0.46, 0.02, mat("#e8f4ff", { t: 0.18 }), 0, 0.74, 0.32);
      box(g, 1.04, 0.46, 0.02, mat("#e8f4ff", { t: 0.18 }), 0, 0.74, -0.32);
      box(g, 1.1, 0.03, 0.66, mat("#eef2f4"), 0, 0.98, 0);
      for (let i = 0; i < 3; i++) sph(g, 0.04, mat("#ffffff", { t: 0.25 }), -0.2 + i * 0.2, 1.08 + i * 0.06, 0, 1, 1.4, 1);
      label(g, ["おでん"], "#7a4a1a", "#fff4d0", 0.5, 0.12, 0, 0.3, 0.335);
      hit(g, 1.2, 1.1, 0.75, 0, 0.5, 0);
    },
    seven_nikuman(g) { // 肉まん（蒸し器）
      rbox(g, 0.8, 0.7, 0.56, 0.02, steel, 0, 0.35, 0);
      box(g, 0.72, 0.56, 0.02, mat("#fff4d8", { t: 0.22 }), 0, 0.36, 0.285);
      for (let s = 0; s < 2; s++) { box(g, 0.7, 0.015, 0.46, steel, 0, 0.2 + s * 0.26, 0); for (let i = 0; i < 3; i++) { sph(g, 0.09, mat("#f8f4ea", { r: 0.8 }), -0.22 + i * 0.22, 0.28 + s * 0.26, 0.02, 1, 0.8, 1); sph(g, 0.02, mat("#e8e0d0"), -0.22 + i * 0.22, 0.35 + s * 0.26, 0.02); } }
      box(g, 0.82, 0.1, 0.58, mat(RED), 0, 0.75, 0);
      label(g, ["肉まん"], RED, "#fff4d0", 0.5, 0.1, 0, 0.75, 0.295);
      hit(g, 0.9, 0.85, 0.65, 0, 0.4, 0);
    },
    seven_fried(g) { // 揚げ物
      rbox(g, 0.9, 0.6, 0.56, 0.02, mat("#f4f5f6"), 0, 0.3, 0);
      box(g, 0.82, 0.46, 0.02, mat("#ffe2a8", { t: 0.25 }), 0, 0.32, 0.285);
      for (let i = 0; i < 4; i++) sph(g, 0.07, mat("#c8882a", { r: 0.7 }), -0.3 + i * 0.2, 0.2, 0.02, 1.2, 0.7, 0.9);
      for (let i = 0; i < 3; i++) rbox(g, 0.16, 0.05, 0.1, 0.02, mat("#d8a040"), -0.22 + i * 0.22, 0.42, 0.02);
      box(g, 0.92, 0.1, 0.58, mat(ORANGE), 0, 0.65, 0);
      label(g, ["揚げ物"], ORANGE, "#ffffff", 0.5, 0.1, 0, 0.65, 0.295);
      hit(g, 1.0, 0.75, 0.65, 0, 0.36, 0);
    },
    seven_frozen(g) { // 冷凍食品・アイス（平型冷凍ケース）
      rbox(g, 1.9, 0.85, 0.9, 0.03, white, 0, 0.43, 0);
      box(g, 1.92, 0.08, 0.92, green, 0, 0.88, 0);
      box(g, 1.76, 0.02, 0.76, mat("#dfeef8"), 0, 0.8, 0);
      const cols = ["#e05a7a", "#f0e0a0", "#8a5a3a", "#6ab0e0", "#f4f4f0", "#d84a3a", "#7ac070", "#f0a040"];
      for (let i = 0; i < 8; i++) rbox(g, 0.34, 0.08, 0.26, 0.02, mat(cols[i]), -0.66 + (i % 4) * 0.44, 0.84, i < 4 ? -0.18 : 0.18);
      for (const s of [-1, 1]) box(g, 0.86, 0.02, 0.8, mat("#d8f0ff", { t: 0.22 }), s * 0.45, 0.93, 0);
      label(g, ["冷凍食品・アイス"], GREEN, "#ffffff", 1.1, 0.14, 0, 0.6, 0.455);
      hit(g, 2.0, 1.0, 1.0, 0, 0.48, 0);
    },
    seven_bottle(g) { // ペットボトル
      for (let i = 0; i < 3; i++) {
        const c = ["#3a8a3a", "#e8eef4", "#c8a060"][i];
        cyl(g, 0.055, 0.055, 0.24, mat(c, { t: i === 1 ? 0.6 : 1, r: 0.3 }), -0.15 + i * 0.15, 0.12, 0, 14);
        cyl(g, 0.03, 0.05, 0.05, mat(c, { t: i === 1 ? 0.6 : 1 }), -0.15 + i * 0.15, 0.265, 0, 12);
        cyl(g, 0.025, 0.025, 0.03, mat(["#2a6a2a", "#3a6ac8", "#c83a2a"][i]), -0.15 + i * 0.15, 0.3, 0, 8);
        cyl(g, 0.056, 0.056, 0.09, mat("#ffffff"), -0.15 + i * 0.15, 0.11, 0, 14);
      }
      hit(g, 0.55, 0.4, 0.25, 0, 0.16, 0);
    },
    seven_sandwich(g) { // サンドイッチ
      for (let i = 0; i < 2; i++) {
        const s = new THREE.Group(); g.add(s); s.position.set(-0.14 + i * 0.28, 0.1, 0);
        const tri = cyl(s, 0.16, 0.16, 0.07, mat("#f8f4ea"), 0, 0, 0, 3); tri.rotation.x = PI / 2;
        box(s, 0.2, 0.02, 0.075, mat(i ? "#e8c040" : "#7ab84a"), 0, -0.02, 0);
      }
      hit(g, 0.7, 0.3, 0.25, 0, 0.1, 0);
    },
    seven_daily(g) { // 日用品
      cyl(g, 0.07, 0.07, 0.26, mat("#7ab8e0"), -0.2, 0.13, 0, 14); cyl(g, 0.03, 0.03, 0.06, mat("#ffffff"), -0.2, 0.29, 0, 8);
      rbox(g, 0.22, 0.16, 0.1, 0.02, mat("#f0c0d0"), 0.04, 0.08, 0);
      rbox(g, 0.16, 0.24, 0.08, 0.01, mat("#d0e8c0"), 0.26, 0.12, 0);
      hit(g, 0.7, 0.36, 0.25, 0.02, 0.16, 0);
    },
    seven_register(g) { // レジ（セルフレジ）
      rbox(g, 0.9, 0.95, 0.7, 0.02, white, 0, 0.48, 0);
      box(g, 0.96, 0.05, 0.76, mat("#e2e6ea"), 0, 0.98, 0);
      const t = textTex(["合計", "¥540"], "#0a2a1a", "#b8ffd0", 200, 140, "bold 40px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.25), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-0.2, 1.2, -0.08); face.rotation.x = -0.3; g.add(face);
      box(g, 0.06, 0.2, 0.06, mat("#3a3f48"), -0.2, 1.08, -0.1);
      // 投入口・釣銭口
      rbox(g, 0.3, 0.22, 0.3, 0.02, mat("#3a3f48"), 0.26, 1.1, 0.1);
      box(g, 0.16, 0.015, 0.06, mat("#111"), 0.26, 1.215, 0.1);
      box(g, 0.22, 0.06, 0.02, mat("#111"), 0.26, 1.04, 0.255);
      label(g, ["セルフレジ"], GREEN, "#ffffff", 0.6, 0.12, 0, 0.7, 0.355);
      hit(g, 1.0, 1.4, 0.8, 0, 0.65, 0);
    },
    seven_microwave(g) { // 電子レンジ
      rbox(g, 0.62, 0.4, 0.46, 0.02, mat("#e8eaec"), 0, 0.2, 0);
      box(g, 0.4, 0.28, 0.01, mat("#1c2026", { r: 0.2 }), -0.08, 0.2, 0.232);
      box(g, 0.12, 0.28, 0.012, mat("#c8ccd0"), 0.22, 0.2, 0.233);
      for (let i = 0; i < 4; i++) box(g, 0.06, 0.03, 0.005, mat(GREEN), 0.22, 0.3 - i * 0.06, 0.241);
      hit(g, 0.7, 0.45, 0.55, 0, 0.22, 0);
    },
    seven_emoney(g) { // 電子マネー端末
      rbox(g, 0.26, 0.06, 0.32, 0.015, mat("#f0f2f4"), 0, 0.03, 0);
      const e = textTex(["タッチ"], GREEN, "#e8f6ee", 160, 120, "bold 44px sans-serif");
      const ef = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.16), mat("#fff", { map: e, e: "#ffffff", ei: 0.4, emap: e })); ef.position.set(0, 0.062, 0.02); ef.rotation.x = -PI / 2; g.add(ef);
      box(g, 0.03, 0.3, 0.03, mat("#888"), 0, 0.15, -0.15);
      hit(g, 0.36, 0.3, 0.4, 0, 0.12, 0);
    },
    seven_trash(g) { // ゴミ箱（分別）
      const cols = [["#e8eaec", "ペットボトル"], ["#dfe8d8", "びん・かん"], ["#f0e4d8", "ごみ"]];
      cols.forEach(([c, t], i) => {
        const x = -0.36 + i * 0.36;
        rbox(g, 0.32, 0.8, 0.36, 0.02, mat(c), x, 0.4, 0);
        box(g, 0.34, 0.06, 0.38, mat([GREEN, ORANGE, RED][i]), x, 0.82, 0);
        box(g, 0.2, 0.08, 0.02, mat("#333"), x, 0.7, 0.185);
        label(g, [t], "#ffffff", "#333333", 0.3, 0.08, x, 0.5, 0.185, "bold 40px sans-serif");
      });
      hit(g, 1.1, 0.9, 0.45, 0, 0.42, 0);
    },
  };

  // 熱食・咖啡櫃檯（右牆）
  box(HO, 5.2, 1.0, 0.9, mat("#f0f2f4"), 3.5, 0.5, -4.25);
  box(HO, 5.3, 0.06, 1.0, mat("#e6e2da"), 3.5, 1.03, -4.25);
  [[GREEN, 0.9], [ORANGE, 0.84], [RED, 0.78]].forEach(([c, y]) => box(HO, 5.2, 0.05, 0.02, mat(c), 3.5, y, -3.79));
  add("seven_cafe", "seven_hot", 1.5, 1.06, -4.2, 0);
  add("seven_oden", "seven_hot", 2.8, 1.06, -4.2, 0);
  add("seven_nikuman", "seven_hot", 4.1, 1.06, -4.2, 0);
  add("seven_fried", "seven_hot", 5.3, 1.06, -4.2, 0);

  add("seven_frozen", "seven_aisle", -4.4, 0, 1.6, 0);
  add("seven_bottle", "seven_aisle", -3.6, 0, -3.75, 0);
  add("seven_sandwich", "seven_aisle", -5.25, 0.0, -2.2, PI / 2);
  add("seven_daily", "seven_aisle", -1.95, 1.0, 0.2, PI / 2);

  // 結帳櫃檯（前方右側，與熱食櫃檯相連）
  box(CK, 0.9, 1.0, 1.6, mat("#f0f2f4"), 5.6, 0.5, 2.6);
  box(CK, 1.0, 0.06, 1.7, mat("#e6e2da"), 5.6, 1.03, 2.6);
  add("seven_register", "seven_checkout", 5.55, 1.06, 3.15, -PI / 2);
  add("seven_emoney", "seven_checkout", 5.35, 1.06, 2.6, -PI / 2);
  add("seven_microwave", "seven_checkout", 5.6, 1.06, 1.9, -PI / 2);
  add("seven_trash", "seven_checkout", -4.6, 0, 4.25, PI);
  // 自動門（裝飾）
  for (const s of [-1, 1]) box(CK, 1.15, 2.3, 0.04, glass, s * 0.6, 1.15, 4.8);
  box(CK, 2.6, 0.22, 0.2, mat("#e8eaec"), 0, 2.42, 4.8);
  return { rooms, objects, floors, H };
}
