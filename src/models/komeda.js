// 「餐廳 › ☕ 客美多咖啡」場景 v15：コメダ珈琲店風の喫茶店。外觀：レンガ腰壁＋濃い木の羽目板、「コメダ珈琲／喫茶店」招牌；
// 店内：赤いベルベットのボックスソファ＋木の仕切り、天井の梁とペンダントライト；主角桌：ブレンドコーヒー、シロノワール（ソフトクリーム＋さくらんぼ＋メープル）、
// モーニング（厚切りトースト＋ゆで卵）、小倉あん、アイスコーヒー（銀のジョッキ）；呼び出しベル、雑誌ラック、カウンター（サイフォン）、レジ。
// 3 個分區：komeda_seat 紅沙發・座位區、komeda_food 招牌餐點・咖啡區、komeda_service 櫃台・雜誌結帳區。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const RED = "#9e1f24", DARK = "#3a2418";

function textTex(lines, bg, fg, w = 256, h = 128, font = "bold 44px sans-serif") {
  return canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; lines.forEach((t, i) => c.fillText(t, w / 2, (h / (lines.length + 1)) * (i + 1))); });
}
function signTex() {
  return canvasTex(1024, 220, (c, w, h) => {
    c.fillStyle = "#f4ead6"; c.fillRect(0, 0, w, h);
    c.fillStyle = RED; c.fillRect(0, 0, w, 18); c.fillRect(0, h - 18, w, 18);
    c.fillStyle = RED; c.beginPath(); c.arc(120, h / 2, 74, 0, PI * 2); c.fill();
    c.fillStyle = "#f4ead6"; c.font = "bold 52px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("喫茶店", 120, h / 2 + 4);
    c.fillStyle = "#3a2418"; c.font = "bold 124px serif"; c.fillText("コメダ珈琲", w / 2 + 80, h / 2 + 6);
  });
}
function brickTex() {
  return canvasTex(512, 256, (c, w, h) => {
    c.fillStyle = "#c9b49a"; c.fillRect(0, 0, w, h);
    const bh = 32, bw = 84; let s = 11; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let r = 0; r < h / bh; r++) for (let x = -(r % 2) * bw / 2; x < w; x += bw) { c.fillStyle = ["#9a4a32", "#a8563a", "#8e422c", "#b0603f"][Math.floor(rnd() * 4)]; c.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6); }
  }, [4, 1]);
}
function panelTex() {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#3a2418"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { c.fillStyle = "#4a2e1e"; c.fillRect(x + 6, 6, 52, h - 12); c.strokeStyle = "#2a180e"; c.lineWidth = 3; c.strokeRect(x + 12, 14, 40, h - 28); }
  }, [4, 1]);
}

export function buildKomeda(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-K"; root.add(F); floors.K = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const SE = rooms.komeda_seat, FD = rooms.komeda_food, SV = rooms.komeda_service;
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const wood = mat("#fff", { map: woodTex("#8a5a34", [2, 1]), r: 0.5 }), woodD = mat(DARK, { r: 0.55 });
  const velvet = mat("#a8202a", { r: 0.85 }), velvetD = mat("#861820", { r: 0.85 });
  const steel = mat("#c9ced4", { m: 0.8, r: 0.25 }), beam = mat("#2e1c12", { r: 0.7 });
  const brick = mat("#fff", { map: brickTex(), r: 0.9 }), panel = mat("#fff", { map: panelTex(), r: 0.6 });

  // ---------- 外殼 ----------
  box(root, 13.6, 0.4, 10.6, mat("#2a1e16", { r: 0.8 }), 0, -0.22, 0.1).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  box(F, 12.6, 0.08, 9.6, mat("#fff", { map: woodTex("#6e4528", [6, 5]), r: 0.55 }), 0, 0, 0).receiveShadow = true;
  box(F, 13.6, 0.06, 1.2, mat("#fff", { map: tileTex("#8a7a68", "#7a6a58", "#5a4a3c", 8, [8, 1]) }), 0, 0, 5.4).receiveShadow = true;
  const wall = (w, h, d, m, x, y, z) => { const b = box(F, w, h, d, m, x, y, z); b.castShadow = true; b.receiveShadow = true; return b; };
  // レンガ腰壁＋木の羽目板
  wall(12.8, 3.1, 0.16, panel, 0, 1.55, -4.88);
  wall(12.8, 1.15, 0.05, brick, 0, 0.57, -4.77);
  wall(0.16, 3.1, 9.8, panel, -6.38, 1.55, 0);
  wall(0.05, 1.15, 9.8, brick, -6.27, 0.57, 0);
  wall(0.16, 3.1, 9.8, panel, 6.38, 1.55, 0);
  wall(0.05, 1.15, 9.8, brick, 6.27, 0.57, 0);
  // 天井の梁
  box(F, 12.8, 0.2, 0.2, beam, 0, 3.02, -4.68);
  for (const z of [-3.4, -1.2, 1.0, 3.2]) box(F, 12.6, 0.16, 0.18, beam, 0, 3.05, z);
  for (const x of [-4.2, 0, 4.2]) box(F, 0.18, 0.16, 9.6, beam, x, 3.05, 0);
  // ペンダントライト
  for (const [x, z] of [[-4.2, -2.2], [-1.4, -2.2], [1.4, -2.2], [4.2, -2.2], [-4.2, 2.2], [1.6, 2.4], [4.4, 0.2]]) {
    cyl(F, 0.006, 0.006, 0.55, mat("#1a120c"), x, 2.8, z, 6);
    const shade = cone(F, 0.2, 0.18, mat("#c8863a", { m: 0.4, r: 0.4, e: "#ffb45a", ei: 0.35 }), x, 2.46, z); shade.rotation.x = PI;
    sph(F, 0.05, mat("#fff1c8", { e: "#ffd28a", ei: 1.2 }), x, 2.36, z);
  }
  // 正面：レンガ＋木枠ガラス
  const glass = mat("#ffe2b0", { t: 0.16, r: 0.05 });
  for (const [x0, x1] of [[-6.3, -1.3], [1.3, 6.3]]) { const cx = (x0 + x1) / 2, w = x1 - x0; wall(w, 1.0, 0.16, brick, cx, 0.5, 4.8); wall(w, 1.3, 0.04, glass, cx, 1.65, 4.8); for (let x = x0 + 0.9; x < x1; x += 0.9) wall(0.07, 1.3, 0.07, woodD, x, 1.65, 4.82); }
  for (const x of [-1.3, 1.3]) wall(0.14, 2.5, 0.18, woodD, x, 1.25, 4.8);
  for (const s of [-1, 1]) box(F, 1.15, 2.3, 0.04, glass, s * 0.62, 1.15, 4.8);
  // 招牌（朝外 +z）
  const sg = signTex();
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.1), mat("#fff", { map: sg, e: "#ffffff", ei: 0.35, emap: sg })); sign.position.set(0, 2.78, 4.93); F.add(sign);
  box(F, 7.4, 1.2, 0.12, woodD, 0, 2.78, 4.86);
  // 入口：傘立て・観葉植物
  cyl(SV, 0.16, 0.14, 0.45, mat("#5a3a24"), -5.6, 0.22, 4.0, 16); for (let i = 0; i < 3; i++) cyl(SV, 0.015, 0.015, 0.7, mat(["#2a3a6a", "#8a2a2a", "#3a3a3a"][i]), -5.66 + i * 0.06, 0.5, 4.0, 6);
  cyl(SE, 0.24, 0.18, 0.4, mat("#8a4a30"), 5.6, 0.2, 4.1, 16); sph(SE, 0.42, mat("#3f7a3a", { r: 0.9 }), 5.6, 0.82, 4.1, 1, 1.3, 1);

  // ---------- 赤いボックスソファ ----------
  const booth = (cx, cz, hero, horiz = true) => {
    const G = hero ? FD : SE;
    // テーブル
    rbox(G, 1.3, 0.05, 0.8, 0.015, wood, cx, 0.71, cz);
    box(G, 0.1, 0.68, 0.1, woodD, cx, 0.35, cz);
    for (const s of [-1, 1]) {
      box(G, 1.7, 0.38, 0.56, woodD, cx, 0.19, cz + s * 0.78);
      rbox(G, 1.66, 0.12, 0.56, 0.05, velvet, cx, 0.44, cz + s * 0.78);
      rbox(G, 1.66, 0.78, 0.16, 0.06, velvetD, cx, 0.84, cz + s * 1.06);
      // 背もたれのボタン
      for (let i = 0; i < 4; i++) sph(G, 0.025, mat("#6e1016"), cx - 0.6 + i * 0.4, 0.9, cz + s * 0.97);
    }
    // 木の仕切り
    for (const s of [-1, 1]) { box(G, 0.06, 1.45, 2.5, wood, cx + s * 1.0, 0.72, cz); box(G, 0.08, 0.05, 2.5, woodD, cx + s * 1.0, 1.46, cz); }
    if (!hero) {
      cyl(G, 0.05, 0.035, 0.06, mat("#fbfaf6", { r: 0.25 }), cx - 0.25, 0.765, cz, 20);
      cyl(G, 0.075, 0.075, 0.012, mat("#fbfaf6", { r: 0.25 }), cx - 0.25, 0.742, cz, 22);
      cyl(G, 0.04, 0.04, 0.012, mat("#3a2418"), cx - 0.25, 0.795, cz, 18);
    }
  };
  booth(-4.4, -2.4, false); booth(-1.6, -2.4, false); booth(1.6, -2.4, false);
  booth(-4.4, 0.6, false); booth(-1.6, 0.6, false);
  booth(1.6, 2.2, true);
  booth(-4.4, 3.2, false);

  // ---------- カウンター（右奥） ----------
  box(SV, 3.2, 1.0, 0.8, woodD, 4.4, 0.5, -3.9);
  box(SV, 3.4, 0.06, 0.95, wood, 4.4, 1.03, -3.9);
  box(SV, 3.2, 0.08, 0.02, mat("#c8a050", { m: 0.6 }), 4.4, 0.85, -3.49);
  // 背面棚：カップ
  box(SV, 3.0, 0.04, 0.3, wood, 4.4, 1.9, -4.65);
  box(SV, 3.0, 0.04, 0.3, wood, 4.4, 2.35, -4.65);
  for (let i = 0; i < 8; i++) { cyl(SV, 0.05, 0.035, 0.07, mat("#fbfaf6"), 3.1 + i * 0.36, 1.955, -4.62, 16); }
  for (let i = 0; i < 6; i++) cyl(SV, 0.06, 0.05, 0.14, mat(i % 2 ? "#8a5a34" : "#c8a050"), 3.3 + i * 0.42, 2.44, -4.62, 16);
  const mt = textTex(["珈琲", "モーニング サービス"], "#3a2418", "#f4d58a", 520, 150, "bold 50px serif");
  box(SV, 2.2, 0.6, 0.04, mat("#fff", { map: mt, e: "#ffffff", ei: 0.25, emap: mt }), 4.4, 2.85 - 0.2, -4.76);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const HX = 1.6, HZ = 2.2, TY = 0.735;
  const saucer = (g, x, z) => { cyl(g, 0.085, 0.075, 0.012, mat("#fbfaf6", { r: 0.25 }), x, 0.006, z, 24); };
  const B = {
    komeda_booth(g) { // ボックス席（赤いソファ）
      rbox(g, 0.5, 0.1, 0.3, 0.04, velvet, 0, 0.05, 0);
      hit(g, 1.7, 0.9, 0.6, 0, 0.1, 0);
    },
    blend_coffee(g) { // ブレンドコーヒー
      saucer(g, 0, 0);
      cyl(g, 0.052, 0.038, 0.065, mat("#fbfaf6", { r: 0.22 }), 0, 0.045, 0, 22);
      cyl(g, 0.046, 0.046, 0.006, mat("#3a2012", { r: 0.2 }), 0, 0.072, 0, 22);
      const h = tor(g, 0.022, 0.006, mat("#fbfaf6"), 0.058, 0.045, 0); h.rotation.y = 0;
      for (let i = 0; i < 3; i++) sph(g, 0.018, mat("#ffffff", { t: 0.3 }), 0.01 * i, 0.12 + i * 0.05, 0, 1, 1.4, 1);
      hit(g, 0.2, 0.14, 0.18, 0, 0.06, 0);
    },
    shiro_noir(g) { // シロノワール
      cyl(g, 0.15, 0.14, 0.018, mat("#fbfaf6", { r: 0.25 }), 0, 0.009, 0, 28);
      // デニッシュ
      cyl(g, 0.12, 0.115, 0.06, mat("#d99a45", { r: 0.6 }), 0, 0.048, 0, 28);
      tor(g, 0.08, 0.014, mat("#b8742a"), 0, 0.08, 0).rotation.x = PI / 2;
      tor(g, 0.04, 0.012, mat("#c8843a"), 0, 0.081, 0).rotation.x = PI / 2;
      // ソフトクリーム
      cone(g, 0.075, 0.07, mat("#fffdf6", { r: 0.5 }), 0, 0.11, 0).rotation.x = PI;
      for (let i = 0; i < 4; i++) { const t = tor(g, 0.065 - i * 0.014, 0.02, mat("#fffdf6", { r: 0.45 }), 0, 0.12 + i * 0.035, 0); t.rotation.x = PI / 2; }
      cone(g, 0.018, 0.05, mat("#fffdf6"), 0, 0.27, 0);
      sph(g, 0.02, mat("#c8161d", { r: 0.3 }), 0.012, 0.3, 0);
      // メープルシロップ
      cyl(g, 0.028, 0.032, 0.09, mat("#c8842a", { t: 0.8, r: 0.15 }), 0.2, 0.045, 0.04, 16);
      cyl(g, 0.012, 0.012, 0.02, steel, 0.2, 0.1, 0.04, 10);
      hit(g, 0.46, 0.36, 0.34, 0.04, 0.17, 0);
    },
    morning_set(g) { // モーニング
      rbox(g, 0.26, 0.014, 0.2, 0.006, mat("#fbfaf6", { r: 0.25 }), 0, 0.007, 0);
      rbox(g, 0.15, 0.045, 0.14, 0.012, mat("#e2b46a", { r: 0.7 }), -0.04, 0.036, 0);
      rbox(g, 0.14, 0.004, 0.13, 0.002, mat("#f6f0e2"), -0.04, 0.06, 0);
      rbox(g, 0.05, 0.012, 0.04, 0.004, mat("#f6dc6a"), -0.04, 0.068, 0.0);
      // ゆで卵
      cyl(g, 0.035, 0.025, 0.025, mat("#fbfaf6"), 0.085, 0.02, 0.02, 16);
      sph(g, 0.028, mat("#fbf6ea"), 0.085, 0.05, 0.02, 1, 1.25, 1);
      hit(g, 0.3, 0.12, 0.24, 0, 0.05, 0);
    },
    ogura_an(g) { // 小倉あん
      cyl(g, 0.055, 0.04, 0.035, mat("#f4efe6", { r: 0.3 }), 0, 0.018, 0, 20);
      sph(g, 0.048, mat("#5a1e22", { r: 0.35 }), 0, 0.04, 0, 1, 0.55, 1);
      for (let i = 0; i < 8; i++) sph(g, 0.008, mat("#7a2a2e"), Math.cos(i) * 0.025, 0.06, Math.sin(i) * 0.025);
      hit(g, 0.14, 0.1, 0.14, 0, 0.04, 0);
    },
    iced_coffee(g) { // アイスコーヒー（銀のジョッキ）
      cyl(g, 0.045, 0.04, 0.13, steel, 0, 0.065, 0, 22);
      cyl(g, 0.04, 0.04, 0.006, mat("#3a2012"), 0, 0.128, 0, 20);
      for (let i = 0; i < 3; i++) box(g, 0.025, 0.022, 0.025, mat("#e8f4fa", { t: 0.6 }), -0.015 + i * 0.016, 0.136, (i % 2) * 0.015 - 0.008);
      const h = tor(g, 0.03, 0.006, steel, 0.055, 0.07, 0);
      cyl(g, 0.06, 0.06, 0.008, steel, 0, 0.004, 0, 22);
      const straw = cyl(g, 0.004, 0.004, 0.16, mat("#d83a3a"), 0.015, 0.17, 0, 6); straw.rotation.z = -0.2;
      hit(g, 0.16, 0.26, 0.14, 0.01, 0.12, 0);
    },
    komeda_bell(g) { // 呼び出しベル＋ナプキン・砂糖
      cyl(g, 0.045, 0.05, 0.02, mat("#2a2a2c"), 0, 0.01, 0, 18);
      sph(g, 0.04, mat("#d8b050", { m: 0.7, r: 0.25 }), 0, 0.03, 0, 1, 0.7, 1);
      cyl(g, 0.008, 0.008, 0.012, mat("#f4f0e0"), 0, 0.06, 0, 8);
      box(g, 0.1, 0.08, 0.06, mat("#c9ced4", { m: 0.5 }), 0.13, 0.04, 0);
      for (let i = 0; i < 3; i++) box(g, 0.08, 0.004, 0.05, mat("#fbfaf6"), 0.13, 0.082 + i * 0.004, 0);
      box(g, 0.07, 0.05, 0.05, wood, -0.12, 0.025, 0);
      hit(g, 0.36, 0.12, 0.12, 0, 0.05, 0);
    },
    magazine_rack(g) { // 雑誌ラック
      box(g, 1.1, 1.5, 0.32, woodD, 0, 0.75, -0.05);
      for (let r = 0; r < 3; r++) {
        box(g, 1.04, 0.03, 0.3, wood, 0, 0.3 + r * 0.42, 0.0);
        for (let i = 0; i < 4; i++) { const m = box(g, 0.2, 0.28, 0.02, mat(["#d8c8a0", "#b8503a", "#3a5a8a", "#e8e0cc", "#6a8a4a", "#c8a050"][(r * 4 + i) % 6]), -0.38 + i * 0.25, 0.46 + r * 0.42, 0.08); m.rotation.x = -0.2; }
      }
      // 新聞
      box(g, 0.36, 0.01, 0.26, mat("#fff", { map: textTex(["新聞"], "#f4f1e8", "#333", 160, 120, "bold 44px serif") }), 0.3, 1.56, 0.02);
      box(g, 0.7, 0.16, 0.02, mat("#fff", { map: textTex(["雑誌ラック"], RED, "#f4ead6", 300, 70, "bold 44px serif") }), 0, 1.62, 0.12);
      hit(g, 1.2, 1.8, 0.5, 0, 0.85, 0);
    },
    komeda_counter(g) { // カウンター（サイフォン）
      box(g, 1.2, 0.02, 0.5, wood, 0, 0.01, 0);
      // サイフォン 2 台
      for (const x of [-0.35, 0.0]) {
        cyl(g, 0.05, 0.06, 0.1, mat("#d8eef5", { t: 0.35 }), x, 0.07, 0, 18);
        sph(g, 0.055, mat("#e6f3f8", { t: 0.35 }), x, 0.2, 0);
        cyl(g, 0.012, 0.012, 0.08, mat("#e6f3f8", { t: 0.4 }), x, 0.14, 0, 8);
        cyl(g, 0.03, 0.035, 0.03, mat("#3a3a3e"), x, 0.03, 0.0, 12);
      }
      // エスプレッソマシン
      rbox(g, 0.42, 0.36, 0.34, 0.02, mat("#b8bec6", { m: 0.7, r: 0.3 }), 0.38, 0.2, -0.02);
      box(g, 0.36, 0.03, 0.16, mat("#2a2a2c"), 0.38, 0.05, 0.12);
      for (const x of [0.3, 0.46]) cyl(g, 0.03, 0.025, 0.04, mat("#fbfaf6"), x, 0.07, 0.12, 12);
      hit(g, 1.3, 0.5, 0.6, 0, 0.22, 0);
    },
    komeda_register(g) { // レジ
      rbox(g, 1.2, 1.0, 0.6, 0.02, woodD, 0, 0.5, 0);
      box(g, 1.3, 0.05, 0.68, wood, 0, 1.02, 0);
      rbox(g, 0.34, 0.28, 0.26, 0.02, mat("#2c2f36"), -0.28, 1.19, -0.05);
      const t = textTex(["お会計", "¥1,240"], "#12301c", "#b8ffd0", 200, 140, "bold 40px sans-serif");
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.21), mat("#fff", { map: t, e: "#ffffff", ei: 0.4, emap: t })); face.position.set(-0.28, 1.2, 0.085); g.add(face);
      box(g, 0.12, 0.01, 0.16, mat("#f4ead6"), 0.12, 1.05, 0.08);
      box(g, 0.46, 0.16, 0.02, mat("#fff", { map: textTex(["レジ"], RED, "#f4ead6", 220, 70, "bold 46px serif"), e: "#ffffff", ei: 0.25 }), 0.3, 0.78, 0.31);
      hit(g, 1.4, 1.4, 0.8, 0, 0.65, 0);
    },
  };
  add("komeda_booth", "komeda_seat", HX, 0.38, HZ + 0.78, 0);
  add("magazine_rack", "komeda_service", -5.9, 0, 1.6, PI / 2);
  add("komeda_counter", "komeda_service", 4.2, 1.06, -3.9, 0);
  add("komeda_register", "komeda_service", 4.8, 0, 3.9, PI);
  add("blend_coffee", "komeda_food", HX - 0.42, TY, HZ - 0.18, 0);
  add("shiro_noir", "komeda_food", HX + 0.05, TY, HZ - 0.05, 0);
  add("morning_set", "komeda_food", HX - 0.38, TY, HZ + 0.2, 0);
  add("ogura_an", "komeda_food", HX + 0.42, TY, HZ - 0.22, 0);
  add("iced_coffee", "komeda_food", HX + 0.45, TY, HZ + 0.16, 0);
  add("komeda_bell", "komeda_food", HX - 0.02, TY, HZ + 0.3, 0);
  return { rooms, objects, floors, H };
}
