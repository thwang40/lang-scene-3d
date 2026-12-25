// 「餐廳」場景（v11）：單層開放剖面的日式休閒餐廳，約 16×12m。木地板、奶油色牆＋磚紅腰牆、吊燈、入口玻璃門＋暖簾、L 型吧台＋出餐口、卡座與餐桌、結帳櫃檯、角落洗手間。
// 5 個分區：rest_entrance 入口・候位區、rest_dining 用餐座位區、rest_food 料理・餐點區、rest_counter 吧台・出餐口、rest_checkout 結帳櫃檯・洗手間。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, CHROME = (c = "#d9dee4") => mat(c, { m: 0.9, r: 0.22 });
const CERAMIC = (c = "#f7f4ee") => mat(c, { r: 0.25 });

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
const noodle = (g, x, y, z, r, col = "#f1d27a") => { const t = tor(g, r, 0.012, mat(col, { r: 0.6 }), x, y, z); t.rotation.x = PI / 2; return t; };

const B = {
  waiting_list(g) { // 候位登記簿：木質立架＋登記簿＋筆
    box(g, 0.5, 0.04, 0.4, mat("#5a3a24", WOOD), 0, 0.02, 0);
    box(g, 0.06, 1.05, 0.06, mat("#6b4528", WOOD), 0, 0.55, -0.12);
    const top = new THREE.Group(); top.position.set(0, 1.02, 0); top.rotation.x = -0.35; g.add(top);
    box(top, 0.46, 0.03, 0.36, mat("#8a5a34", WOOD), 0, 0, 0.04);
    rbox(top, 0.34, 0.02, 0.26, 0.005, mat("#fbf7ee"), 0, 0.025, 0.05);
    for (let i = 0; i < 5; i++) box(top, 0.24, 0.003, 0.006, mat("#7d8a99"), -0.02, 0.037, -0.03 + i * 0.04);
    const pen = cyl(top, 0.006, 0.006, 0.13, mat("#2b4c7e"), 0.12, 0.045, 0.12, 10); pen.rotation.x = PI / 2;
    hit(g, 0.6, 1.2, 0.5, 0, 0.6, 0);
  },
  signboard_menu(g) { // A 字招牌菜單
    const wd = mat("#4a3324", WOOD);
    for (const s of [-1, 1]) { const p = new THREE.Group(); p.rotation.x = s * 0.2; g.add(p); box(p, 0.62, 0.9, 0.03, wd, 0, 0.46, s * 0.1);
      const face = textTex(["MENU", "ラーメン", "ぎょうざ"], "#1f2a24", "#f6e7b8", 256, 320, "bold 52px sans-serif");
      box(p, 0.52, 0.78, 0.006, mat("#fff", { map: face }), 0, 0.46, s * 0.118); }
    box(g, 0.66, 0.04, 0.06, wd, 0, 0.92, 0);
    hit(g, 0.75, 1.0, 0.6, 0, 0.5, 0);
  },
  waiting_bench(g) {
    const wd = mat("#a8744a", WOOD);
    rbox(g, 1.5, 0.07, 0.46, 0.02, wd, 0, 0.44, 0);
    rbox(g, 1.5, 0.36, 0.06, 0.02, wd, 0, 0.72, -0.21);
    for (const x of [-0.66, 0.66]) { box(g, 0.06, 0.42, 0.4, mat("#3a3f47", { m: 0.6 }), x, 0.21, 0); }
    rbox(g, 1.36, 0.06, 0.4, 0.02, mat("#c9553f", { r: 0.9 }), 0, 0.5, 0.01);
  },
  umbrella_stand(g) {
    cyl(g, 0.17, 0.15, 0.5, mat("#6d7b88", { m: 0.7, r: 0.35 }), 0, 0.25, 0, 24, true); cyl(g, 0.15, 0.15, 0.02, mat("#4b5560"), 0, 0.01, 0);
    const um = (x, z, tilt, col) => { const u = new THREE.Group(); u.position.set(x, 0.04, z); u.rotation.z = tilt; g.add(u);
      cyl(u, 0.025, 0.012, 0.62, mat(col, { r: 0.6 }), 0, 0.36, 0, 12); const h = tor(u, 0.035, 0.009, mat("#3b2a20"), 0.035, 0.7, 0, PI); h.rotation.z = -PI / 2; };
    um(-0.05, 0.02, 0.08, "#2f5fa8"); um(0.06, -0.04, -0.1, "#d94b4b"); um(0.0, 0.07, 0.02, "#f0c040");
    hit(g, 0.45, 0.85, 0.45, 0, 0.42, 0);
  },
  hand_sanitizer(g) { // 小几＋酒精瓶
    cyl(g, 0.2, 0.22, 0.04, mat("#7a5234", WOOD), 0, 0.86, 0); cyl(g, 0.03, 0.03, 0.84, CHROME("#8d949c"), 0, 0.42, 0); cyl(g, 0.16, 0.18, 0.03, CHROME("#8d949c"), 0, 0.015, 0);
    cyl(g, 0.055, 0.06, 0.2, mat("#bfe6f2", { t: 0.6, r: 0.1 }), 0, 0.98, 0, 20); cyl(g, 0.02, 0.02, 0.05, mat("#f2f2f2"), 0, 1.1, 0, 12);
    box(g, 0.07, 0.015, 0.015, mat("#f2f2f2"), 0.035, 1.12, 0);
    box(g, 0.08, 0.09, 0.002, mat("#3f8fbf"), 0, 0.98, 0.061);
    hit(g, 0.5, 1.2, 0.5, 0, 0.6, 0);
  },
  rest_menu(g) { // 立在桌上的菜單
    const cover = mat("#7a2e2a", { r: 0.5 });
    for (const s of [-1, 1]) { const p = new THREE.Group(); p.rotation.x = s * 0.25; g.add(p); rbox(p, 0.24, 0.34, 0.012, 0.004, cover, 0, 0.17, s * 0.045);
      const pg = textTex(["メニュー", "らーめん", "ぎょうざ", "ごはん"], "#fffaf0", "#3a2a20", 192, 256, "bold 34px sans-serif");
      box(p, 0.2, 0.3, 0.003, mat("#fff", { map: pg }), 0, 0.17, s * 0.0525); }
    hit(g, 0.32, 0.4, 0.2, 0, 0.18, 0);
  },
  dining_table(g) {
    rbox(g, 1.3, 0.06, 0.8, 0.02, mat("#b98552", WOOD), 0, 0.73, 0);
    for (const [x, z] of [[-0.56, -0.32], [0.56, -0.32], [-0.56, 0.32], [0.56, 0.32]]) box(g, 0.06, 0.7, 0.06, mat("#6e4a2c", WOOD), x, 0.35, z);
    // 兩張椅子
    for (const s of [-1, 1]) { const c = new THREE.Group(); c.position.set(0, 0, s * 0.66); c.rotation.y = s > 0 ? PI : 0; g.add(c);
      rbox(c, 0.42, 0.05, 0.4, 0.02, mat("#8d5e38", WOOD), 0, 0.45, 0); for (const [x, z] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) box(c, 0.04, 0.45, 0.04, mat("#6e4a2c", WOOD), x, 0.225, z);
      rbox(c, 0.42, 0.4, 0.04, 0.015, mat("#8d5e38", WOOD), 0, 0.68, -0.18); }
  },
  order_tablet(g) { // 點餐平板＋服務鈴
    rbox(g, 0.26, 0.012, 0.18, 0.005, mat("#20242b", { r: 0.3 }), -0.06, 0.006, 0.02);
    const scr = textTex(["注文", "＋  －"], "#2f6fb5", "#ffffff", 256, 176, "bold 48px sans-serif");
    box(g, 0.23, 0.002, 0.15, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.35 }), -0.06, 0.013, 0.02);
    cyl(g, 0.05, 0.055, 0.012, CHROME("#c9ced4"), 0.16, 0.006, -0.02, 20); sph(g, 0.042, CHROME("#e3c46a"), 0.16, 0.03, -0.02, 1, 0.7, 1); sph(g, 0.01, CHROME("#e3c46a"), 0.16, 0.062, -0.02);
    hit(g, 0.5, 0.1, 0.3, 0, 0.04, 0);
  },
  water_glass(g) {
    cyl(g, 0.042, 0.034, 0.12, mat("#d7eef7", { t: 0.38, r: 0.05 }), 0, 0.06, 0, 24, true);
    cyl(g, 0.037, 0.032, 0.085, mat("#9fd3ee", { t: 0.55, r: 0.1 }), 0, 0.045, 0, 24);
    cyl(g, 0.034, 0.034, 0.006, mat("#cfeaf6", { t: 0.5 }), 0, 0.003, 0, 24);
    hit(g, 0.14, 0.16, 0.14, 0, 0.07, 0);
  },
  cutlery_set(g) { // 餐具筒：筷子＋湯匙
    cyl(g, 0.06, 0.05, 0.13, CERAMIC("#3d5a6c"), 0, 0.065, 0, 24);
    const stick = (x, z, rz, col, spoon) => { const s = new THREE.Group(); s.position.set(x, 0.1, z); s.rotation.z = rz; g.add(s);
      cyl(s, 0.004, 0.005, 0.2, mat(col, WOOD), 0, 0.1, 0, 8); if (spoon) sph(s, 0.018, CHROME(), 0, 0.21, 0, 1, 1.3, 0.5); };
    stick(-0.02, 0, 0.12, "#c8965a"); stick(-0.008, 0.01, 0.08, "#c8965a"); stick(0.02, -0.005, -0.1, "#b9c0c7", true); stick(0.03, 0.015, -0.16, "#d8b27a");
    hit(g, 0.2, 0.34, 0.2, 0, 0.16, 0);
  },
  napkin_box(g) {
    rbox(g, 0.16, 0.08, 0.12, 0.01, mat("#e8dcc4", WOOD), 0, 0.04, 0);
    box(g, 0.1, 0.004, 0.03, mat("#b9a98a"), 0, 0.081, 0);
    const n = box(g, 0.09, 0.05, 0.004, mat("#ffffff"), 0, 0.1, 0); n.rotation.x = 0.2;
    hit(g, 0.2, 0.16, 0.16, 0, 0.07, 0);
  },
  condiment_rack(g) { // 調味料架：醬油、醋、辣椒、胡椒
    rbox(g, 0.34, 0.015, 0.14, 0.005, mat("#5b3d27", WOOD), 0, 0.008, 0);
    box(g, 0.34, 0.06, 0.012, mat("#5b3d27", WOOD), 0, 0.03, -0.064);
    const bottle = (x, col, cap, h = 0.13) => { cyl(g, 0.028, 0.03, h, mat(col, { t: 0.85, r: 0.2 }), x, 0.015 + h / 2, 0, 16); cyl(g, 0.014, 0.014, 0.025, mat(cap), x, 0.015 + h + 0.012, 0, 12); };
    bottle(-0.12, "#2a1a12", "#d84a3a"); bottle(-0.04, "#e9dcc0", "#3a7d44"); bottle(0.04, "#c8322a", "#f2f2f2", 0.11);
    cyl(g, 0.022, 0.024, 0.08, mat("#333", { t: 0.7 }), 0.12, 0.055, 0, 14); cyl(g, 0.023, 0.023, 0.02, CHROME(), 0.12, 0.105, 0, 14);
    hit(g, 0.4, 0.22, 0.2, 0, 0.1, 0);
  },
  bag_basket(g) { // 桌邊置物籃
    const w = mat("#c9a36a", { r: 0.85 });
    rbox(g, 0.36, 0.02, 0.28, 0.01, w, 0, 0.01, 0);
    for (const s of [-1, 1]) { box(g, 0.36, 0.16, 0.015, w, 0, 0.1, s * 0.135); box(g, 0.015, 0.16, 0.28, w, s * 0.175, 0.1, 0); }
    rbox(g, 0.26, 0.14, 0.16, 0.04, mat("#7b4f8a", { r: 0.8 }), 0, 0.1, 0); tor(g, 0.06, 0.008, mat("#5d3a6a"), 0, 0.18, 0, PI);
    hit(g, 0.42, 0.3, 0.34, 0, 0.14, 0);
  },
  ramen_bowl(g) { // 拉麵碗
    const bowl = cyl(g, 0.15, 0.07, 0.1, CERAMIC("#f3efe6"), 0, 0.05, 0, 32); bowl.material = bowl.material;
    tor(g, 0.15, 0.008, mat("#b8322a"), 0, 0.1, 0).rotation.x = PI / 2;
    cyl(g, 0.135, 0.13, 0.006, mat("#e2b866", { r: 0.3 }), 0, 0.085, 0, 32);
    for (let i = 0; i < 3; i++) noodle(g, 0, 0.089 + i * 0.002, 0, 0.05 + i * 0.025);
    cyl(g, 0.045, 0.045, 0.012, mat("#f6c9c0"), -0.05, 0.095, 0.03, 20); tor(g, 0.018, 0.006, mat("#e58b9a"), -0.05, 0.102, 0.03).rotation.x = PI / 2;
    sph(g, 0.035, mat("#fff4d6"), 0.05, 0.095, 0.04, 1, 0.6, 1); sph(g, 0.016, mat("#f2a33a"), 0.05, 0.108, 0.04, 1, 0.5, 1);
    box(g, 0.06, 0.004, 0.05, mat("#1f3b2a"), 0.02, 0.093, -0.06);
    for (let i = 0; i < 4; i++) sph(g, 0.008, mat("#4f9a45"), -0.02 + i * 0.018, 0.094, -0.02 + (i % 2) * 0.02);
    const ch = cyl(g, 0.004, 0.004, 0.24, mat("#c8965a", WOOD), 0.02, 0.13, 0.0, 8); ch.rotation.z = PI / 2 - 0.25; ch.rotation.y = 0.4;
    hit(g, 0.36, 0.2, 0.36, 0, 0.08, 0);
  },
  soup_spoon(g) { // レンゲ（放在小碟上）
    cyl(g, 0.07, 0.06, 0.012, CERAMIC("#e8eef2"), 0, 0.006, 0, 24);
    const sp = new THREE.Group(); sp.position.set(0, 0.018, 0); sp.rotation.y = 0.5; g.add(sp);
    sph(sp, 0.04, CERAMIC("#fbfaf6"), 0, 0, 0.05, 1, 0.35, 1.25);
    box(sp, 0.018, 0.006, 0.12, CERAMIC("#fbfaf6"), 0, 0.004, -0.06);
    hit(g, 0.2, 0.06, 0.22, 0, 0.03, 0);
  },
  drink_cup(g) { // 茶杯（附茶托）
    cyl(g, 0.065, 0.065, 0.01, CERAMIC("#d9c7a6"), 0, 0.005, 0, 24);
    cyl(g, 0.045, 0.036, 0.07, CERAMIC("#5c7f6e"), 0, 0.045, 0, 24, true);
    cyl(g, 0.04, 0.034, 0.05, mat("#9fbf6a", { r: 0.2 }), 0, 0.04, 0, 24);
    const h = tor(g, 0.02, 0.005, CERAMIC("#5c7f6e"), 0.05, 0.045, 0, PI * 1.4); h.rotation.z = -PI * 0.7;
    hit(g, 0.18, 0.12, 0.18, 0, 0.05, 0);
  },
  side_dish(g) { // 小菜盤：餃子
    cyl(g, 0.12, 0.1, 0.018, CERAMIC("#f4f1ea"), 0, 0.009, 0, 28);
    for (let i = 0; i < 4; i++) { const a = -0.6 + i * 0.4; const d = sph(g, 0.035, mat("#f0dcae", { r: 0.6 }), Math.sin(a) * 0.06, 0.035, Math.cos(a) * 0.05 - 0.01, 1.3, 0.6, 0.8); d.rotation.y = a; }
    cyl(g, 0.025, 0.022, 0.015, mat("#2b1d14"), 0.0, 0.026, 0.07, 14);
    hit(g, 0.28, 0.1, 0.28, 0, 0.04, 0);
  },
  dessert_plate(g) { // 甜點盤：布丁
    cyl(g, 0.11, 0.09, 0.016, CERAMIC("#fbf8f2"), 0, 0.008, 0, 28);
    cyl(g, 0.045, 0.055, 0.06, mat("#f6d77a", { r: 0.35 }), 0, 0.046, 0, 24);
    cyl(g, 0.046, 0.046, 0.01, mat("#a5652a", { r: 0.2 }), 0, 0.08, 0, 24);
    sph(g, 0.012, mat("#d8342f"), 0.012, 0.09, 0, 1, 0.8, 1);
    sph(g, 0.025, mat("#fffdf6"), -0.07, 0.03, 0.04, 1, 0.6, 1);
    hit(g, 0.26, 0.12, 0.26, 0, 0.05, 0);
  },
  takeout_box(g) { // 外帶盒
    rbox(g, 0.2, 0.1, 0.15, 0.01, mat("#f6f1e4", { r: 0.8 }), 0, 0.05, 0);
    rbox(g, 0.21, 0.02, 0.16, 0.008, mat("#efe6d2", { r: 0.8 }), 0, 0.108, 0);
    box(g, 0.2, 0.035, 0.002, mat("#c0392b"), 0, 0.06, 0.076);
    const hd = tor(g, 0.05, 0.004, mat("#d8c9a8"), 0, 0.12, 0, PI); hd.rotation.y = 0;
    hit(g, 0.26, 0.2, 0.2, 0, 0.09, 0);
  },
  bar_stool(g) {
    cyl(g, 0.18, 0.18, 0.07, mat("#8e3b32", { r: 0.7 }), 0, 0.66, 0, 28);
    cyl(g, 0.03, 0.03, 0.62, CHROME("#9aa2aa"), 0, 0.32, 0, 16);
    cyl(g, 0.2, 0.22, 0.025, CHROME("#7d858d"), 0, 0.012, 0, 28);
    const ring = tor(g, 0.13, 0.01, CHROME("#9aa2aa"), 0, 0.24, 0); ring.rotation.x = PI / 2;
  },
  kitchen_pass(g) { // 出餐口：窗口框＋檯面＋剛做好的餐點＋叫號鈴
    box(g, 1.6, 0.08, 0.5, mat("#c9ced4", { m: 0.6, r: 0.3 }), 0, 1.0, 0.1);
    for (const x of [-0.78, 0.78]) box(g, 0.08, 1.0, 0.12, mat("#5b3d27", WOOD), x, 1.5, -0.1);
    box(g, 1.64, 0.08, 0.12, mat("#5b3d27", WOOD), 0, 2.02, -0.1);
    const t = textTex(["お渡し口"], "#f4e3b2", "#7a2e2a", 256, 64, "bold 40px sans-serif");
    box(g, 0.5, 0.12, 0.01, mat("#fff", { map: t }), 0, 2.14, -0.04);
    cyl(g, 0.13, 0.06, 0.08, CERAMIC("#f3efe6"), -0.35, 1.08, 0.1, 28); cyl(g, 0.115, 0.11, 0.005, mat("#e2b866"), -0.35, 1.105, 0.1, 28);
    cyl(g, 0.11, 0.09, 0.016, CERAMIC("#f4f1ea"), 0.25, 1.05, 0.12, 24);
    sph(g, 0.04, mat("#f0dcae"), 0.25, 1.075, 0.12, 1.4, 0.5, 0.9);
    cyl(g, 0.04, 0.045, 0.012, CHROME("#c9ced4"), 0.6, 1.046, 0.2, 18); sph(g, 0.034, CHROME("#e3c46a"), 0.6, 1.07, 0.2, 1, 0.7, 1);
    hit(g, 1.7, 1.3, 0.6, 0, 1.4, 0.05);
  },
  open_kitchen(g) { // 開放式爐台
    rbox(g, 1.8, 0.86, 0.7, 0.02, mat("#bfc5cb", { m: 0.6, r: 0.35 }), 0, 0.43, 0);
    box(g, 1.86, 0.05, 0.76, CHROME("#d7dce0"), 0, 0.885, 0);
    for (const x of [-0.5, 0.1]) { cyl(g, 0.16, 0.16, 0.012, mat("#1d1f22"), x, 0.915, 0.02, 24); tor(g, 0.1, 0.008, mat("#3a3d42"), x, 0.922, 0.02).rotation.x = PI / 2; }
    // 大湯鍋
    cyl(g, 0.2, 0.18, 0.22, CHROME("#c8ced4"), -0.5, 1.03, 0.02, 28); for (const s of [-1, 1]) box(g, 0.07, 0.025, 0.04, mat("#222"), -0.5 + s * 0.23, 1.1, 0.02);
    cyl(g, 0.185, 0.185, 0.006, mat("#e8d7a8"), -0.5, 1.13, 0.02, 28);
    // 平底鍋
    cyl(g, 0.15, 0.13, 0.05, mat("#2a2c30", { r: 0.5 }), 0.1, 0.945, 0.02, 28); box(g, 0.2, 0.02, 0.035, mat("#2a2c30"), 0.32, 0.95, 0.02);
    // 抽油煙機
    box(g, 1.6, 0.12, 0.6, CHROME("#c3c9cf"), -0.1, 2.25, -0.05); box(g, 0.4, 0.5, 0.4, CHROME("#c3c9cf"), -0.1, 2.55, -0.1);
    for (const x of [-0.7, -0.3, 0.1, 0.5]) cyl(g, 0.018, 0.018, 0.02, mat("#222"), x, 0.6, 0.355, 12).rotation.x = PI / 2;
  },
  water_pitcher(g) { // 冰水壺
    cyl(g, 0.075, 0.065, 0.24, mat("#d9eef7", { t: 0.4, r: 0.05 }), 0, 0.12, 0, 24, true);
    cyl(g, 0.066, 0.06, 0.16, mat("#a9d8ee", { t: 0.55 }), 0, 0.085, 0, 24);
    for (const [x, y, z] of [[-0.02, 0.13, 0.01], [0.025, 0.15, -0.01], [0.0, 0.11, -0.025]]) rbox(g, 0.028, 0.028, 0.028, 0.004, mat("#eef8fd", { t: 0.7 }), x, y, z);
    const h = tor(g, 0.05, 0.009, mat("#d9eef7", { t: 0.5 }), -0.085, 0.13, 0, PI * 1.2); h.rotation.z = PI * 0.4;
    cyl(g, 0.078, 0.078, 0.015, CHROME("#c9ced4"), 0, 0.247, 0, 24);
    hit(g, 0.26, 0.3, 0.22, 0, 0.13, 0);
  },
  hot_towel(g) { // おしぼり＋小籃
    rbox(g, 0.24, 0.04, 0.16, 0.01, mat("#b58a55", { r: 0.85 }), 0, 0.02, 0);
    for (let i = 0; i < 3; i++) { const t = cyl(g, 0.028, 0.028, 0.18, mat(i === 1 ? "#fbfbf6" : "#f1eee4", { r: 0.95 }), 0, 0.065, -0.045 + i * 0.045, 18); t.rotation.z = PI / 2; }
    hit(g, 0.28, 0.14, 0.2, 0, 0.06, 0);
  },
  rest_cash_register(g) {
    rbox(g, 0.4, 0.14, 0.38, 0.02, mat("#3b4048", { r: 0.5 }), 0, 0.07, 0);
    const scr = textTex(["合計", "¥1,280"], "#bfe8c8", "#173a22", 256, 128, "bold 40px sans-serif");
    const s = box(g, 0.26, 0.16, 0.04, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.4 }), -0.04, 0.24, -0.1); s.rotation.x = -0.3;
    box(g, 0.03, 0.08, 0.03, mat("#3b4048"), -0.04, 0.17, -0.12);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(g, 0.05, 0.012, 0.04, mat("#d8dde2"), -0.1 + i * 0.07, 0.145, 0.02 + j * 0.05);
    box(g, 0.36, 0.06, 0.02, mat("#2a2e34"), 0, 0.04, 0.19);
  },
  bill_folder(g) { // 帳單夾
    rbox(g, 0.14, 0.012, 0.22, 0.004, mat("#2d2a28", { r: 0.6 }), 0, 0.006, 0);
    box(g, 0.1, 0.003, 0.16, mat("#fffdf7"), 0.005, 0.014, 0.01);
    for (let i = 0; i < 4; i++) box(g, 0.07, 0.001, 0.004, mat("#8a8f96"), 0.0, 0.016, -0.04 + i * 0.03);
    box(g, 0.14, 0.014, 0.03, mat("#b8923f", { m: 0.6 }), 0, 0.007, -0.095);
    hit(g, 0.2, 0.05, 0.28, 0, 0.02, 0);
  },
  card_terminal(g) {
    const t = new THREE.Group(); t.rotation.x = -0.35; t.position.y = 0.03; g.add(t);
    rbox(t, 0.1, 0.035, 0.2, 0.01, mat("#2b3038", { r: 0.5 }), 0, 0, 0);
    const scr = textTex(["¥1,280"], "#cfe6ff", "#10243a", 128, 64, "bold 30px sans-serif");
    box(t, 0.08, 0.002, 0.05, mat("#fff", { map: scr, emap: scr, e: "#ffffff", ei: 0.3 }), 0, 0.0185, -0.06);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(t, 0.018, 0.006, 0.014, mat("#c9ced4"), -0.025 + i * 0.025, 0.02, 0.0 + j * 0.022);
    box(g, 0.12, 0.02, 0.22, mat("#3b4048"), 0, 0.01, 0);
    hit(g, 0.16, 0.1, 0.26, 0, 0.04, 0);
  },
  rest_receipt(g) {
    const p = box(g, 0.07, 0.002, 0.18, mat("#fffef9"), 0, 0.002, 0); p.rotation.y = 0.2;
    for (let i = 0; i < 6; i++) { const l = box(g, 0.05, 0.0008, 0.004, mat("#6b7078"), 0, 0.0035, -0.07 + i * 0.024); l.rotation.y = 0.2; }
    hit(g, 0.16, 0.03, 0.24, 0, 0.01, 0);
  },
  restroom_sink(g) { // 洗手間洗手台＋鏡子
    rbox(g, 0.7, 0.7, 0.46, 0.02, mat("#8a6a4a", WOOD), 0, 0.35, 0);
    rbox(g, 0.74, 0.05, 0.5, 0.015, mat("#e8e4dc", { r: 0.3 }), 0, 0.725, 0);
    cyl(g, 0.2, 0.14, 0.1, CERAMIC("#fbfbf8"), 0, 0.79, 0.02, 28);
    cyl(g, 0.17, 0.17, 0.005, mat("#bcd9e8", { t: 0.6 }), 0, 0.8, 0.02, 28);
    cyl(g, 0.015, 0.015, 0.2, CHROME(), 0, 0.85, -0.16, 12); box(g, 0.03, 0.03, 0.14, CHROME(), 0, 0.95, -0.1);
    box(g, 0.6, 0.7, 0.02, mat("#cfe3ee", { m: 0.9, r: 0.05 }), 0, 1.55, -0.22);
    box(g, 0.66, 0.76, 0.015, mat("#6e4a2c", WOOD), 0, 1.55, -0.235);
    cyl(g, 0.025, 0.025, 0.1, mat("#f3d27a", { t: 0.7 }), 0.26, 0.8, -0.1, 12);
  },
};

export function buildRestaurant(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-R"; root.add(F); floors.R = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  // 地面底座＋人行道
  const slab = box(root, 17.2, 0.4, 13.6, mat("#2a2f3a", { r: 0.8 }), 0, -0.22, 0.3); slab.receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  const walk = box(rooms.rest_entrance, 17.2, 0.06, 1.6, mat("#fff", { map: tileTex("#b9b3a8", "#aaa49a", "#8f8a80", 8, [8, 1]) }), 0, 0.0, 6.8); walk.receiveShadow = true;
  // 木地板
  const floorM = mat("#fff", { map: woodTex("#b98552", [6, 5]), r: 0.7 });
  const fl = box(F, 16, 0.08, 12, floorM, 0, 0.0, 0); fl.receiveShadow = true;
  // 牆：後牆（-z）與左牆（-x）全高；前牆（+z）只做腰牆＋入口玻璃門；右牆（+x）做腰牆（剖面）
  const cream = mat("#f3e6cf", { r: 0.9 }), brick = mat("#fff", { map: tileTex("#a8503c", "#9a4736", "#d8c8b4", 8, [6, 1]), r: 0.85 }), wain = mat("#7a5234", WOOD);
  const wall = (w, h, d, m, x, y, z, parent = F) => { const b = box(parent, w, h, d, m, x, y, z); b.castShadow = true; return b; };
  wall(16.2, 3.0, 0.16, cream, 0, 1.5, -6.08); wall(16.2, 1.0, 0.18, brick, 0, 0.5, -6.07);
  wall(0.16, 3.0, 12.2, cream, -8.08, 1.5, 0); wall(0.18, 1.0, 12.2, brick, -8.07, 0.5, 0);
  // 前牆：左段與右段（中間留門），高 1.05 腰牆，上方玻璃
  const glass = mat("#cfe6f5", { t: 0.22, r: 0.05 });
  for (const [x0, x1] of [[-8, -1.2], [1.2, 8]]) { const cx = (x0 + x1) / 2, w = x1 - x0;
    wall(w, 1.0, 0.16, wain, cx, 0.5, 6.0); wall(w, 0.06, 0.2, mat("#5b3d27", WOOD), cx, 1.02, 6.0);
    wall(w, 1.9, 0.04, glass, cx, 2.0, 6.0);
    for (let x = x0; x <= x1 + 0.01; x += 1.7) wall(0.06, 2.0, 0.08, mat("#5b3d27", WOOD), x, 2.0, 6.0); }
  wall(16.2, 0.14, 0.2, mat("#5b3d27", WOOD), 0, 3.0, 6.0);
  // 右牆腰牆
  wall(0.16, 1.0, 12.0, wain, 8.0, 0.5, 0); wall(0.2, 0.06, 12.0, mat("#5b3d27", WOOD), 8.0, 1.02, 0);
  // 入口玻璃門（雙開）＋門框＋暖簾
  const E = rooms.rest_entrance;
  for (const x of [-1.2, 1.2]) wall(0.1, 2.5, 0.18, mat("#5b3d27", WOOD), x, 1.25, 6.0, E);
  wall(2.5, 0.12, 0.18, mat("#5b3d27", WOOD), 0, 2.5, 6.0, E);
  for (const s of [-1, 1]) { const d = box(E, 1.1, 2.36, 0.04, glass, s * 0.56, 1.2, 6.0); box(E, 0.03, 0.5, 0.06, CHROME(), s * 0.12, 1.15, 6.04); void d; }
  const norenTex = canvasTex(512, 160, (c, w, h) => { c.fillStyle = "#263b63"; c.fillRect(0, 0, w, h); c.fillStyle = "#f4efe2"; c.font = "bold 96px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ラーメン", w / 2, h / 2 + 6); c.fillStyle = "#263b63"; for (let x = w / 4; x < w; x += w / 4) c.fillRect(x - 3, h * 0.55, 6, h); });
  box(E, 2.3, 0.62, 0.02, mat("#fff", { map: norenTex, r: 0.9 }), 0, 2.12, 5.86);
  box(E, 2.4, 0.04, 0.04, mat("#3b2a20"), 0, 2.44, 5.86);
  // 入口地墊
  box(E, 1.8, 0.015, 0.9, mat("#6b3a2e", { r: 0.95 }), 0, 0.05, 5.2);
  // 招牌（外牆上方）
  const signTex = textTex(["らーめん 食堂"], "#b8322a", "#fff4d6", 512, 128, "bold 72px sans-serif");
  box(E, 3.2, 0.6, 0.12, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.25 }), 0, 3.25, 6.12);

  // ---------- 吧台・出餐口（後牆，L 型） ----------
  const C = rooms.rest_counter;
  const counterTop = mat("#d8b27e", WOOD), counterBody = mat("#6e4a2c", WOOD);
  rbox(C, 6.2, 1.0, 0.7, 0.02, counterBody, -1.6, 0.5, -4.55);
  rbox(C, 6.4, 0.07, 0.86, 0.02, counterTop, -1.6, 1.03, -4.55);
  box(C, 6.2, 0.08, 0.02, mat("#caa46a", WOOD), -1.6, 0.2, -4.19);
  // L 段（右側往前）
  rbox(C, 0.7, 1.0, 2.6, 0.02, counterBody, 1.85, 0.5, -3.0);
  rbox(C, 0.86, 0.07, 2.7, 0.02, counterTop, 1.85, 1.03, -3.0);
  // 吧台後方層架與瓶罐
  box(C, 5.6, 0.04, 0.3, mat("#8a5a34", WOOD), -2.2, 1.7, -5.8); box(C, 5.6, 0.04, 0.3, mat("#8a5a34", WOOD), -2.2, 2.15, -5.8);
  for (let i = 0; i < 9; i++) { const x = -4.7 + i * 0.62; cyl(C, 0.05, 0.05, 0.26, mat(["#3b5d3a", "#7a2e2a", "#d8c48a", "#2c3e5a"][i % 4], { t: 0.9, r: 0.2 }), x, 1.85, -5.8, 14); cyl(C, 0.05, 0.05, 0.22, mat(["#c9a24a", "#e8e0cc", "#5a3a2a"][i % 3]), x + 0.25, 2.28, -5.8, 14); }
  // 後牆掛的布簾（暖簾，廚房上方）
  // 吊燈
  const pend = (x, z, col = "#f2c27a") => { cyl(F, 0.008, 0.008, 0.7, mat("#222"), x, 2.75, z, 6); const sh = cone(F, 0.26, 0.22, mat("#2f3338", { r: 0.5 }), x, 2.32, z); sh.rotation.x = PI; sph(F, 0.06, mat("#fff1c9", { e: "#ffd58a", ei: 1.2 }), x, 2.2, z); void col; };
  pend(-3.2, -0.4); pend(0.2, -0.4); pend(-3.2, 2.6); pend(0.2, 2.6); pend(-1.6, -4.0); pend(5.2, -3.6);
  const pl1 = new THREE.PointLight("#ffd9a0", 18, 14, 1.6); pl1.position.set(-1.5, 2.6, 0.5); F.add(pl1);
  const pl2 = new THREE.PointLight("#ffd9a0", 10, 12, 1.6); pl2.position.set(5.0, 2.6, -2.0); F.add(pl2);

  // ---------- 用餐座位區：卡座（左牆）＋盆栽 ----------
  const D = rooms.rest_dining;
  const booth = (z) => { rbox(D, 0.7, 0.45, 1.5, 0.04, mat("#8e3b32", { r: 0.8 }), -7.55, 0.25, z); rbox(D, 0.14, 0.7, 1.5, 0.04, mat("#8e3b32", { r: 0.8 }), -7.86, 0.75, z);
    rbox(D, 0.7, 0.45, 1.5, 0.04, mat("#8e3b32", { r: 0.8 }), -4.55, 0.25, z); rbox(D, 0.14, 0.7, 1.5, 0.04, mat("#8e3b32", { r: 0.8 }), -4.24, 0.75, z); };
  booth(2.6);
  // 左牆掛畫
  for (const [z, col] of [[-1.0, "#e9d9b8"], [1.2, "#d9e4ea"], [3.6, "#f0dcc8"]]) { box(D, 0.03, 0.8, 0.6, mat("#4a3324", WOOD), -7.97, 2.0, z); box(D, 0.01, 0.7, 0.5, mat(col), -7.95, 2.0, z); }
  // 盆栽
  const plant = (x, z) => { cyl(D, 0.22, 0.17, 0.36, mat("#b5654a", { r: 0.8 }), x, 0.18, z, 18); for (const [dx, dz, h] of [[0, 0, 0.9], [0.12, 0.05, 0.7], [-0.1, -0.06, 0.75]]) { const lf = sph(D, 0.2, mat("#4f8f45", { r: 0.9 }), x + dx, 0.36 + h * 0.5, z + dz, 0.7, h, 0.25); lf.rotation.y = dx * 5; } };
  plant(-7.4, -5.3); plant(7.4, 5.3);

  // ---------- 結帳櫃檯・洗手間（右側） ----------
  const K = rooms.rest_checkout;
  rbox(K, 1.8, 1.0, 0.7, 0.02, mat("#5b3d27", WOOD), 6.4, 0.5, 1.6);
  rbox(K, 1.9, 0.06, 0.8, 0.02, mat("#d8b27e", WOOD), 6.4, 1.03, 1.6);
  const reg = textTex(["お会計"], "#f4e3b2", "#7a2e2a", 256, 80, "bold 46px sans-serif");
  box(K, 0.9, 0.26, 0.04, mat("#fff", { map: reg }), 6.4, 2.3, 5.86);
  // 洗手間隔間（右後角）：兩面牆＋門
  const wcWall = mat("#e6eef0", { r: 0.85 });
  wall(0.1, 2.5, 2.8, wcWall, 4.6, 1.25, -4.6, K); wall(3.4, 2.5, 0.1, wcWall, 6.3, 1.25, -3.2, K);
  box(K, 0.08, 2.1, 0.9, mat("#9cc3cf", { r: 0.6 }), 4.62, 1.05, -4.0);
  sph(K, 0.03, CHROME(), 4.68, 1.05, -3.65);
  const wcTex = textTex(["WC"], "#3f7f9a", "#ffffff", 128, 128, "bold 60px sans-serif");
  box(K, 0.02, 0.3, 0.3, mat("#fff", { map: wcTex }), 4.54, 1.9, -4.0);
  const wcFloor = box(K, 3.3, 0.02, 2.7, mat("#fff", { map: tileTex("#dfe7ea", "#d2dde1", "#b9c6cb", 6, [3, 3]) }), 6.3, 0.05, -4.6); wcFloor.receiveShadow = true;

  // ---------- 物品 ----------
  const objects = {};
  const T = 0.76; // 桌面高度
  const PLACE = [
    ["waiting_list", "rest_entrance", -2.6, 0.04, 4.9, 0.3], ["signboard_menu", "rest_entrance", 2.7, 0.04, 6.9, -0.3], ["waiting_bench", "rest_entrance", -5.2, 0.04, 5.2, 0],
    ["umbrella_stand", "rest_entrance", 2.2, 0.04, 5.2, 0], ["hand_sanitizer", "rest_entrance", -1.9, 0.04, 5.3, 0],
    ["dining_table", "rest_dining", -1.6, 0.04, -0.4, 0],
    ["rest_menu", "rest_dining", -1.6, T, -0.62, 0], ["order_tablet", "rest_dining", -1.05, T, -0.66, 0], ["water_glass", "rest_dining", -2.05, T, -0.66, 0],
    ["cutlery_set", "rest_dining", -0.98, T, 0.02, 0], ["napkin_box", "rest_dining", -2.12, T, -0.02, 0], ["condiment_rack", "rest_dining", -1.6, T, 0.04, 0],
    ["bag_basket", "rest_dining", -0.62, 0.04, 0.1, 0],
    // 第二張餐桌（料理・餐點區）
    ["ramen_bowl", "rest_food", -3.2, T, 2.6, 0], ["soup_spoon", "rest_food", -2.92, T, 2.86, 0], ["drink_cup", "rest_food", -2.72, T, 2.36, 0],
    ["side_dish", "rest_food", -3.66, T, 2.36, 0], ["dessert_plate", "rest_food", -3.72, T, 2.88, 0], ["takeout_box", "rest_food", -2.66, T, 2.7, 0],
    ["bar_stool", "rest_counter", -2.6, 0.04, -3.75, 0], ["kitchen_pass", "rest_counter", 0.2, 0.04, -5.55, 0], ["open_kitchen", "rest_counter", -2.6, 0.04, -5.6, 0],
    ["water_pitcher", "rest_counter", -1.2, 1.065, -4.5, 0], ["hot_towel", "rest_counter", -3.9, 1.065, -4.5, 0],
    ["rest_cash_register", "rest_checkout", 6.0, 1.06, 1.55, PI], ["bill_folder", "rest_checkout", 6.75, 1.06, 1.62, 0.2], ["card_terminal", "rest_checkout", 6.4, 1.06, 1.85, PI],
    ["rest_receipt", "rest_checkout", 7.05, 1.06, 1.45, 0], ["restroom_sink", "rest_checkout", 6.6, 0.04, -5.7, 0],
  ];
  // 料理區的第二張餐桌（家具，非單字）
  const FT = rooms.rest_food;
  rbox(FT, 1.5, 0.06, 0.9, 0.02, mat("#b98552", WOOD), -3.2, 0.73, 2.6);
  for (const [x, z] of [[-3.84, 2.24], [-2.56, 2.24], [-3.84, 2.96], [-2.56, 2.96]]) box(FT, 0.06, 0.7, 0.06, mat("#6e4a2c", WOOD), x, 0.35, z);
  for (const s of [-1, 1]) { rbox(FT, 0.42, 0.05, 0.4, 0.02, mat("#8d5e38", WOOD), -3.2, 0.45, 2.6 + s * 0.72); for (const [x, z] of [[-3.38, -0.17], [-3.02, -0.17], [-3.38, 0.17], [-3.02, 0.17]]) box(FT, 0.04, 0.45, 0.04, mat("#6e4a2c", WOOD), x, 0.225, 2.6 + s * 0.72 + z); rbox(FT, 0.42, 0.4, 0.04, 0.015, mat("#8d5e38", WOOD), -3.2, 0.68, 2.6 + s * 0.9); }
  // 卡座中間的桌子（家具）
  rbox(D, 1.4, 0.05, 0.8, 0.02, mat("#b98552", WOOD), -6.05, 0.7, 2.6); box(D, 0.1, 0.66, 0.1, mat("#6e4a2c", WOOD), -6.05, 0.35, 2.6);
  // 其他吧台椅（家具）
  for (const x of [-1.4, -0.2]) { const s = new THREE.Group(); B.bar_stool(s); s.position.set(x, 0.04, -3.75); C.add(s); }
  for (const [id, rid, x, y, z, ry] of PLACE) { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); objects[id] = g; }
  return { rooms, objects, floors, H };
}
