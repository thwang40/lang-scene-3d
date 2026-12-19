// 「家裡」場景：三層透天剖面屋＋2F 陽台＋前院花園＋停車場＋電梯，15 個空間（含 B1 地下室）、82 個可點物品。各物品在 userData.parts 提供動畫用零件。
import * as THREE from "three";
import { TOWN_HOST } from "../data/vocab.js";
import { mat, box, rbox, cyl, sph, tor, cone, halfSphere, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, CHROME = (c = "#d9dee4") => mat(c, { m: 0.9, r: 0.22 });

// ---------- 物品建構器（本地座標：地面為 y=0，正面朝 +z） ----------
const B = {
  door(g) {
    const fr = mat("#5b3a26", WOOD);
    box(g, 0.09, 2.14, 0.16, fr, -0.56, 1.07, 0); box(g, 0.09, 2.14, 0.16, fr, 0.56, 1.07, 0); box(g, 1.21, 0.09, 0.16, fr, 0, 2.15, 0);
    const piv = new THREE.Group(); piv.position.set(-0.5, 0, 0); g.add(piv); g.userData.parts = { pivot: piv };
    const pm = mat("#9b6a43", WOOD);
    box(piv, 1.0, 2.06, 0.05, pm, 0.5, 1.04, 0);
    for (const yy of [0.55, 1.45]) { box(piv, 0.74, 0.62, 0.02, mat("#8a5b37", WOOD), 0.5, yy, 0.03); box(piv, 0.74, 0.62, 0.02, mat("#8a5b37", WOOD), 0.5, yy, -0.03); }
    for (const zz of [0.06, -0.06]) sph(piv, 0.035, mat("#e2b45a", { m: 0.9, r: 0.25 }), 0.88, 1.0, zz);
    box(g, 1.1, 0.02, 0.55, mat("#7a4b3a", { r: 0.95 }), 0, 0.01, -0.45);
  },
  shoes(g) {
    const pair = (x, z, col, sole, ry) => { const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s); (g.userData.parts ||= { pairs: [] }).pairs.push(s);
      for (const dx of [-0.075, 0.075]) { box(s, 0.11, 0.035, 0.29, sole, dx, 0.018, 0); rbox(s, 0.105, 0.1, 0.22, 0.04, col, dx, 0.08, -0.03); sph(s, 0.052, col, dx, 0.06, 0.085, 1, 0.75, 1.1); box(s, 0.06, 0.01, 0.08, mat("#ffffff"), dx, 0.13, 0.02); } };
    pair(-0.16, 0, mat("#d0473a", { r: 0.7 }), mat("#f3f3f0"), 0.1); pair(0.2, 0.05, mat("#6b4026", { r: 0.4 }), mat("#2b1d14"), -0.15);
  },
  shoe_rack(g) {
    box(g, 1.1, 0.86, 0.38, mat("#efe3cf", WOOD), 0, 0.47, 0); box(g, 1.14, 0.035, 0.41, mat("#a8794d", WOOD), 0, 0.915, 0); box(g, 1.08, 0.04, 0.34, mat("#5a4636"), 0, 0.02, 0);
    const doors = []; for (const sgn of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(sgn * 0.54, 0, 0.2); g.add(pv); box(pv, 0.53, 0.78, 0.02, mat("#f7eedd", WOOD), -sgn * 0.265, 0.47, 0); box(pv, 0.025, 0.2, 0.025, CHROME(), -sgn * 0.485, 0.6, 0.02); doors.push({ pv, sgn }); } g.userData.parts = { doors };
    rbox(g, 0.16, 0.04, 0.3, 0.02, mat("#7fa3c9"), -0.32, 0.97, 0.02); rbox(g, 0.16, 0.04, 0.3, 0.02, mat("#7fa3c9"), -0.14, 0.97, 0.02);
  },
  keys(g) {
    const s = new THREE.Group(); s.scale.setScalar(1.7); g.add(s);
    const ring = tor(s, 0.035, 0.006, mat("#c9a34a", { m: 0.9, r: 0.3 }), 0, 0.007, 0); ring.rotation.x = PI / 2;
    const key = (ang, c) => { const k = new THREE.Group(); k.rotation.y = ang; s.add(k); const m = mat(c, { m: 0.9, r: 0.3 });
      const h = cyl(k, 0.026, 0.026, 0.007, m, 0.06, 0.007, 0); box(k, 0.085, 0.007, 0.014, m, 0.125, 0.007, 0); for (const t of [0.11, 0.135, 0.155]) box(k, 0.008, 0.007, 0.02, m, t, 0.007, 0.012); return h; };
    key(0.3, "#cfd5db"); key(-0.5, "#d9a441"); rbox(s, 0.05, 0.012, 0.07, 0.006, mat("#e0524a"), -0.06, 0.008, 0.02);
    hit(g, 0.5, 0.12, 0.4, 0.05, 0.05, 0);
  },
  umbrella(g) {
    cyl(g, 0.15, 0.13, 0.48, mat("#3b4652", { m: 0.6, r: 0.35 }), 0, 0.24, 0, 28, true); cyl(g, 0.13, 0.13, 0.02, mat("#2a323b"), 0, 0.01, 0);
    const one = (x, z, tilt, col) => { const u = new THREE.Group(); u.position.set(x, 0.05, z); u.rotation.z = tilt; g.add(u);
      cyl(u, 0.008, 0.008, 1.0, CHROME("#999"), 0, 0.5, 0, 8); const c = cone(u, 0.065, 0.62, mat(col, { r: 0.8 }), 0, 0.62, 0); c.rotation.x = PI;
      cyl(u, 0.07, 0.07, 0.03, mat(col), 0, 0.76, 0); const h = tor(u, 0.05, 0.012, mat("#6b4026", { r: 0.4 }), 0.05, 1.0, 0, PI); h.rotation.z = PI; return { u, c }; };
    one(-0.04, 0, 0.12, "#2c4f8c"); g.userData.parts = one(0.05, 0.03, -0.1, "#e7b52e");
  },
  mirror(g) {
    rbox(g, 0.6, 1.55, 0.06, 0.02, mat("#b48a50", { m: 0.4, r: 0.35 }), 0, 0.85, 0);
    g.userData.parts = { glass: box(g, 0.5, 1.45, 0.015, mat("#e8f0f7", { m: 1, r: 0.04 }), 0, 0.85, 0.035) };
    box(g, 0.05, 0.05, 0.3, mat("#8a6a3c"), 0, 0.05, -0.12);
  },
  sofa(g) {
    const f = mat("#4d73a8", { r: 0.95 }), f2 = mat("#6b8fc2", { r: 0.95 });
    rbox(g, 2.0, 0.34, 0.86, 0.05, f, 0, 0.27, 0); rbox(g, 2.0, 0.6, 0.22, 0.08, f, 0, 0.6, -0.33);
    for (const x of [-0.95, 0.95]) rbox(g, 0.22, 0.58, 0.88, 0.08, f, x, 0.39, 0);
    for (const x of [-0.42, 0.42]) { rbox(g, 0.82, 0.14, 0.64, 0.06, f2, x, 0.5, 0.07); rbox(g, 0.8, 0.42, 0.14, 0.06, f2, x, 0.76, -0.17); }
    const p = rbox(g, 0.36, 0.34, 0.12, 0.06, mat("#f2c14e", { r: 0.9 }), 0.6, 0.72, -0.05); p.rotation.set(-0.25, -0.3, 0.1);
    for (const x of [-0.9, 0.9]) for (const z of [-0.35, 0.35]) cyl(g, 0.03, 0.025, 0.1, mat("#4a3020"), x, 0.05, z, 10);
  },
  tv(g) {
    const wd = mat("#5c4033", WOOD); box(g, 1.7, 0.46, 0.44, wd, 0, 0.25, 0); box(g, 1.72, 0.03, 0.46, mat("#3d2a20"), 0, 0.49, 0);
    for (const x of [-0.42, 0.42]) box(g, 0.8, 0.36, 0.01, mat("#6e4e3d", WOOD), x, 0.25, 0.225);
    box(g, 0.3, 0.02, 0.18, mat("#222"), 0, 0.515, 0); box(g, 0.05, 0.12, 0.04, mat("#222"), 0, 0.58, -0.02);
    box(g, 1.46, 0.84, 0.05, mat("#111", { r: 0.3, m: 0.3 }), 0, 1.06, 0);
    const scr = canvasTex(512, 288, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5fb4ff"); gr.addColorStop(1, "#cde9ff"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = "#ffd96b"; c.beginPath(); c.arc(400, 70, 34, 0, 7); c.fill(); c.fillStyle = "#4caf6a"; c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(150, 120, 300, h); c.fill(); c.fillStyle = "#3b8f57"; c.beginPath(); c.moveTo(180, h); c.quadraticCurveTo(380, 140, 512, h); c.fill(); });
    g.userData.parts = { screen: box(g, 1.38, 0.76, 0.005, mat("#000", { e: "#ffffff", ei: 0.45, emap: scr, map: scr, r: 0.2 }), 0, 1.06, 0.027), tex: scr };
  },
  table(g) {
    const wd = mat("#b5895a", WOOD);
    rbox(g, 1.2, 0.06, 0.66, 0.02, wd, 0, 0.42, 0); box(g, 1.06, 0.03, 0.52, mat("#9c7248", WOOD), 0, 0.14, 0);
    for (const x of [-0.53, 0.53]) for (const z of [-0.27, 0.27]) box(g, 0.05, 0.4, 0.05, mat("#7a5434"), x, 0.2, z);
    box(g, 0.3, 0.012, 0.22, mat("#f0ede6"), -0.25, 0.457, 0.04).rotation.y = 0.2;
    cyl(g, 0.05, 0.04, 0.16, mat("#e9eef2", { r: 0.2 }), 0.32, 0.53, -0.05); sph(g, 0.06, mat("#e86a8a"), 0.32, 0.66, -0.05); sph(g, 0.045, mat("#f3a03c"), 0.28, 0.63, -0.02);
  },
  chair(g) {
    const wd = mat("#a0623a", WOOD);
    box(g, 0.46, 0.05, 0.46, wd, 0, 0.45, 0); rbox(g, 0.42, 0.05, 0.42, 0.02, mat("#d65f4f", { r: 0.95 }), 0, 0.49, 0.01);
    for (const x of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) box(g, 0.04, 0.45, 0.04, wd, x, 0.225, z);
    for (const x of [-0.2, 0.2]) box(g, 0.04, 0.5, 0.04, wd, x, 0.72, -0.2);
    for (const y of [0.65, 0.8, 0.94]) box(g, 0.4, 0.06, 0.025, wd, 0, y, -0.2);
  },
  clock(g) {
    const s = new THREE.Group(); s.position.y = 1.95; g.add(s);
    const face = cyl(s, 0.27, 0.27, 0.04, mat("#fbfaf5", { r: 0.4 }), 0, 0, 0.02, 48); face.rotation.x = PI / 2;
    tor(s, 0.27, 0.025, mat("#3a2b22", { r: 0.4 }), 0, 0, 0.03);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; const t = box(s, i % 3 ? 0.012 : 0.022, i % 3 ? 0.035 : 0.05, 0.01, mat("#333"), Math.sin(a) * 0.22, Math.cos(a) * 0.22, 0.045); t.rotation.z = -a; }
    const hand = (ang, len, w, c) => { const p = new THREE.Group(); p.position.z = 0.05; p.rotation.z = -ang; s.add(p); box(p, w, len, 0.008, mat(c), 0, len / 2 - 0.02, 0); return p; };
    g.userData.parts = { hour: hand(PI * 2 * (6.5 / 12), 0.13, 0.022, "#222"), min: hand(PI, 0.2, 0.014, "#222") }; sph(s, 0.016, mat("#c0392b"), 0, 0, 0.056);
  },
  window(g) {
    const fr = mat("#f4f1ea", { r: 0.5 });
    const sky = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#6fb7f2"); gr.addColorStop(1, "#d9eefc"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(255,255,255,.9)"; for (const [x, y, r] of [[70, 70, 22], [95, 62, 28], [125, 72, 20], [190, 130, 16], [210, 124, 22]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.fillStyle = "#7fb57c"; c.fillRect(0, 210, w, 46); });
    box(g, 1.3, 1.0, 0.02, mat("#000", { e: "#ffffff", ei: 0.95, emap: sky, map: sky }), 0, 1.45, 0.0);
    box(g, 1.42, 0.07, 0.1, fr, 0, 1.98, 0.03); box(g, 1.42, 0.07, 0.1, fr, 0, 0.92, 0.03); box(g, 0.07, 1.1, 0.1, fr, -0.68, 1.45, 0.03); box(g, 0.07, 1.1, 0.1, fr, 0.68, 1.45, 0.03);
    box(g, 0.04, 1.0, 0.06, fr, 0, 1.45, 0.03); box(g, 1.3, 0.04, 0.06, fr, 0, 1.45, 0.03); box(g, 1.55, 0.05, 0.2, fr, 0, 0.88, 0.08);
    const sash = new THREE.Group(); g.add(sash); box(sash, 0.62, 0.98, 0.015, mat("#cfe8f7", { t: 0.3, r: 0.05 }), 0.33, 1.45, 0.06); box(sash, 0.04, 1.0, 0.05, fr, 0.03, 1.45, 0.06); box(sash, 0.04, 1.0, 0.05, fr, 0.63, 1.45, 0.06); g.userData.parts = { sash };
    for (const x of [-0.85, 0.85]) rbox(g, 0.28, 1.75, 0.08, 0.04, mat("#e8d3a9", { r: 0.95 }), x, 1.2, 0.1);
    cyl(g, 0.015, 0.015, 2.0, CHROME("#b8a07a"), 0, 2.12, 0.1, 8).rotation.z = PI / 2;
  },
  lamp(g) {
    cyl(g, 0.18, 0.2, 0.04, mat("#2c2c2c", { m: 0.6, r: 0.35 }), 0, 0.02, 0); cyl(g, 0.018, 0.018, 1.45, mat("#b89b5e", { m: 0.85, r: 0.3 }), 0, 0.75, 0, 10);
    cyl(g, 0.14, 0.26, 0.32, mat("#fff1d0", { e: "#ffcf7a", ei: 0.55, r: 0.9, side: THREE.DoubleSide }), 0, 1.55, 0, 32, true);
    sph(g, 0.06, mat("#fff", { e: "#ffe2a0", ei: 2 }), 0, 1.5, 0);
    const L = new THREE.PointLight("#ffcf8a", 3.5, 4.5, 1.6); L.position.set(0, 1.5, 0); g.add(L); g.userData.parts = { light: L, shade: g.children[2], bulb: g.children[3] };
  },
  fridge(g) {
    const w = mat("#e9eef2", { m: 0.35, r: 0.3 });
    rbox(g, 0.76, 1.86, 0.68, 0.04, w, 0, 0.93, 0); box(g, 0.74, 0.012, 0.01, mat("#9aa5ae"), 0, 1.26, 0.345);
    box(g, 0.03, 0.3, 0.04, CHROME(), 0.3, 1.45, 0.36); box(g, 0.03, 0.55, 0.04, CHROME(), 0.3, 0.85, 0.36);
    box(g, 0.14, 0.08, 0.01, mat("#1d2a35", { e: "#36c3ff", ei: 0.6 }), -0.18, 1.5, 0.345);
    for (const [x, y, c] of [[-0.2, 0.95, "#e74c3c"], [-0.05, 1.0, "#f1c40f"], [-0.14, 0.8, "#2ecc71"]]) box(g, 0.06, 0.06, 0.015, mat(c), x, y, 0.345);
    box(g, 0.16, 0.2, 0.005, mat("#fffdf3"), -0.1, 0.62, 0.344);
  },
  stove(g) {
    const ss = mat("#c8ced4", { m: 0.75, r: 0.32 });
    box(g, 0.76, 0.88, 0.62, ss, 0, 0.44, 0); box(g, 0.6, 0.38, 0.01, mat("#1b1f24", { r: 0.15, m: 0.4 }), 0, 0.38, 0.311); box(g, 0.5, 0.025, 0.035, CHROME(), 0, 0.64, 0.33);
    for (let i = 0; i < 4; i++) { const k = cyl(g, 0.028, 0.028, 0.03, mat("#222"), -0.24 + i * 0.16, 0.78, 0.32, 16); k.rotation.x = PI / 2; }
    box(g, 0.76, 0.03, 0.62, mat("#15181c", { r: 0.12, m: 0.3 }), 0, 0.895, 0);
    for (const x of [-0.19, 0.19]) { tor(g, 0.09, 0.012, mat("#333", { m: 0.8, r: 0.4 }), x, 0.92, 0.02).rotation.x = PI / 2; cyl(g, 0.05, 0.05, 0.02, mat("#555", { m: 0.8 }), x, 0.92, 0.02, 20);
      for (const a of [0, PI / 2]) { const gr = box(g, 0.26, 0.015, 0.02, mat("#222", { m: 0.7 }), x, 0.935, 0.02); gr.rotation.y = a; } }
    const flames = [0.19, -0.19].map((x) => { const f = tor(g, 0.07, 0.014, mat("#3aa0ff", { e: "#2a7bff", ei: 2.4 }), x, 0.93, 0.02); f.rotation.x = PI / 2; f.visible = false; return f; }); g.userData.parts = { flames };
  },
  sink(g) {
    const cab = mat("#f3efe7", WOOD); box(g, 1.0, 0.86, 0.6, cab, 0, 0.43, 0);
    for (const x of [-0.25, 0.25]) { box(g, 0.48, 0.74, 0.015, mat("#fbf8f2", WOOD), x, 0.42, 0.305); box(g, 0.02, 0.15, 0.02, CHROME(), x + (x < 0 ? 0.18 : -0.18), 0.65, 0.32); }
    box(g, 1.02, 0.04, 0.63, mat("#d9d4cc", { r: 0.35 }), 0, 0.88, 0);
    box(g, 0.62, 0.012, 0.42, mat("#8d969e", { m: 0.85, r: 0.28 }), 0, 0.902, 0.02); for (const [w, d, x, z] of [[0.66, 0.025, 0, -0.2], [0.66, 0.025, 0, 0.24], [0.025, 0.44, -0.32, 0.02], [0.025, 0.44, 0.32, 0.02]]) box(g, w, 0.02, d, CHROME(), x, 0.91, z);
    const fm = CHROME(); cyl(g, 0.022, 0.026, 0.3, fm, 0, 1.05, -0.24, 14); const arc = tor(g, 0.09, 0.016, fm, 0, 1.2, -0.15, PI); arc.rotation.y = PI / 2; cyl(g, 0.018, 0.018, 0.06, fm, 0, 1.17, -0.06, 12);
    box(g, 0.05, 0.05, 0.1, fm, 0.07, 1.1, -0.24);
  },
  cup(g) {
    const s = new THREE.Group(); s.scale.setScalar(1.4); g.add(s);
    cyl(s, 0.045, 0.038, 0.11, mat("#f6f6f6", { r: 0.2 }), 0, 0.055, 0, 24, true); cyl(s, 0.038, 0.038, 0.005, mat("#f6f6f6"), 0, 0.003, 0);
    cyl(s, 0.042, 0.042, 0.004, mat("#7fc8f8", { r: 0.05, t: 0.85 }), 0, 0.09, 0); const h = tor(s, 0.028, 0.007, mat("#f6f6f6"), 0.05, 0.06, 0, PI * 1.2); h.rotation.z = -PI * 0.6;
    box(s, 0.05, 0.03, 0.002, mat("#e74c3c"), 0, 0.06, 0.043);
    hit(g, 0.2, 0.2, 0.2, 0, 0.09, 0);
  },
  plate(g) {
    cyl(g, 0.16, 0.11, 0.025, mat("#fdfdfb", { r: 0.25 }), 0, 0.013, 0, 36); tor(g, 0.15, 0.01, mat("#4a7fc1"), 0, 0.026, 0).rotation.x = PI / 2;
    cyl(g, 0.15, 0.1, 0.02, mat("#fdfdfb", { r: 0.25 }), 0.03, 0.035, 0.02, 36);
    hit(g, 0.38, 0.1, 0.38, 0.01, 0.04, 0.01);
  },
  pot(g) {
    const red = mat("#c0392b", { r: 0.35, m: 0.2 });
    cyl(g, 0.17, 0.16, 0.18, red, 0, 0.09, 0, 32); cyl(g, 0.175, 0.175, 0.02, mat("#ddd", { m: 0.8, r: 0.3 }), 0, 0.19, 0, 32);
    sph(g, 0.03, mat("#222"), 0, 0.22, 0); for (const x of [-0.2, 0.2]) box(g, 0.07, 0.025, 0.06, mat("#222"), x, 0.15, 0);
  },
  apple(g) {
    halfSphere(g, 0.17, mat("#d9c9a6", { r: 0.7, side: THREE.DoubleSide }), 0, 0.17, 0).scale.set(1, 0.7, 1);
    const ap = (x, z, y, c) => { sph(g, 0.065, mat(c, { r: 0.35 }), x, y, z, 1, 0.92, 1); cyl(g, 0.005, 0.005, 0.04, mat("#5a3a1e"), x, y + 0.07, z, 6); sph(g, 0.022, mat("#3c9a3c"), x + 0.022, y + 0.075, z, 1.4, 0.3, 0.8); };
    ap(-0.05, 0.02, 0.13, "#d62828"); ap(0.06, -0.02, 0.13, "#c1121f"); ap(0.0, 0.04, 0.22, "#e63946");
    hit(g, 0.4, 0.35, 0.4, 0, 0.15, 0);
  },
  bed(g) {
    const wd = mat("#8b6142", WOOD);
    box(g, 1.46, 0.28, 2.06, wd, 0, 0.18, 0); box(g, 1.56, 0.95, 0.09, wd, 0, 0.5, -1.03); box(g, 1.56, 0.4, 0.06, wd, 0, 0.25, 1.03);
    rbox(g, 1.38, 0.22, 1.96, 0.06, mat("#f7f5f0", { r: 0.95 }), 0, 0.42, 0);
    rbox(g, 1.42, 0.09, 1.3, 0.04, mat("#5f8f78", { r: 0.95 }), 0, 0.56, 0.34); rbox(g, 1.43, 0.06, 0.18, 0.03, mat("#e9efe9", { r: 0.95 }), 0, 0.58, -0.32);
  },
  pillow(g) { rbox(g, 0.62, 0.15, 0.4, 0.07, mat("#fbf7ef", { r: 0.95 }), 0, 0.075, 0); rbox(g, 0.55, 0.13, 0.36, 0.06, mat("#f0c9a8", { r: 0.95 }), 0.02, 0.16, 0.12).rotation.x = -0.25; },
  desk(g) {
    const wd = mat("#c79a6b", WOOD);
    box(g, 1.2, 0.04, 0.6, wd, 0, 0.74, 0); box(g, 0.04, 0.72, 0.56, wd, -0.58, 0.36, 0); box(g, 0.4, 0.72, 0.56, mat("#e8dccb", WOOD), 0.38, 0.36, 0);
    for (const y of [0.15, 0.39, 0.62]) { box(g, 0.36, 0.2, 0.01, mat("#f2e8da"), 0.38, y, 0.285); box(g, 0.1, 0.015, 0.02, CHROME(), 0.38, y + 0.05, 0.295); }
    cyl(g, 0.035, 0.03, 0.1, mat("#3a6ea5"), -0.45, 0.81, -0.15, 16); for (const [dx, c] of [[-0.01, "#e74c3c"], [0.012, "#f1c40f"]]) cyl(g, 0.005, 0.005, 0.14, mat(c), -0.45 + dx, 0.86, -0.15, 6);
  },
  computer(g) {
    const dk = mat("#1f2328", { r: 0.35, m: 0.4 });
    box(g, 0.22, 0.012, 0.15, dk, 0, 0.006, -0.12); box(g, 0.04, 0.22, 0.03, dk, 0, 0.12, -0.14); box(g, 0.6, 0.36, 0.03, dk, 0, 0.38, -0.12);
    const scr = canvasTex(320, 192, (c, w, h) => { c.fillStyle = "#1e3a5f"; c.fillRect(0, 0, w, h); c.fillStyle = "#2b6cb0"; c.fillRect(0, 0, w, 18); for (let i = 0; i < 4; i++) { c.fillStyle = ["#f6ad55", "#68d391", "#fc8181", "#90cdf4"][i]; c.fillRect(14, 30 + i * 36, 26, 26); }
      c.fillStyle = "#fff"; c.fillRect(70, 34, 220, 130); c.fillStyle = "#cbd5e0"; for (let i = 0; i < 7; i++) c.fillRect(82, 48 + i * 16, 120 + (i * 37) % 80, 6); });
    g.userData.parts = { screen: box(g, 0.56, 0.32, 0.004, mat("#000", { e: "#fff", ei: 0.9, map: scr, emap: scr }), 0, 0.38, -0.104) };
    box(g, 0.44, 0.018, 0.14, mat("#e8eaed"), -0.02, 0.009, 0.1); for (let r = 0; r < 4; r++) box(g, 0.4, 0.004, 0.022, mat("#c4c8ce"), -0.02, 0.02, 0.05 + r * 0.032);
    sph(g, 0.03, mat("#e8eaed"), 0.27, 0.015, 0.12, 0.75, 0.45, 1.1);
  },
  book(g) {
    const bk = (y, w, d, h, c, ry) => { const s = new THREE.Group(); s.position.y = y; s.rotation.y = ry; g.add(s); (g.userData.parts ||= { books: [] }).books.push(s); box(s, w, h, d, mat(c, { r: 0.7 }), 0, h / 2, 0); box(s, w - 0.012, h - 0.012, d + 0.002, mat("#fbf6e9"), 0.008, h / 2, 0); };
    bk(0, 0.24, 0.17, 0.035, "#2e86de", 0); bk(0.035, 0.22, 0.16, 0.03, "#e55039", 0.25); bk(0.065, 0.2, 0.15, 0.04, "#38ada9", -0.15);
    hit(g, 0.34, 0.2, 0.3, 0, 0.08, 0);
  },
  wardrobe(g) {
    const wd = mat("#c9a27a", WOOD);
    box(g, 1.25, 1.95, 0.58, wd, 0, 1.03, 0); box(g, 1.3, 0.06, 0.62, mat("#9c7650"), 0, 2.03, 0); box(g, 1.2, 0.06, 0.55, mat("#5a4636"), 0, 0.03, 0);
    for (const [x, c] of [[-0.35, "#e74c3c"], [-0.1, "#3498db"], [0.15, "#f1c40f"], [0.38, "#2ecc71"]]) box(g, 0.2, 0.7, 0.02, mat(c, { r: 1 }), x, 1.35, 0.28); const doors = []; for (const sgn of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(sgn * 0.61, 0, 0.3); g.add(pv); box(pv, 0.6, 1.86, 0.015, mat("#d8b48c", WOOD), -sgn * 0.3, 1.03, 0); box(pv, 0.02, 0.35, 0.03, CHROME("#b89b5e"), -sgn * 0.56, 1.1, 0.015); doors.push({ pv, sgn }); } g.userData.parts = { doors };
    box(g, 1.2, 0.012, 0.01, mat("#8a6a4a"), 0, 0.35, 0.304);
  },
  toilet(g) {
    const w = mat("#fbfbfb", { r: 0.18 });
    cyl(g, 0.16, 0.12, 0.36, w, 0, 0.18, 0.06, 28).scale.set(1, 1, 1.25); const seat = tor(g, 0.16, 0.035, mat("#f2f2f2", { r: 0.25 }), 0, 0.39, 0.08); seat.rotation.x = PI / 2; seat.scale.set(1, 1.3, 1);
    const lp = new THREE.Group(); lp.position.set(0, 0.42, -0.14); lp.rotation.x = -1.35; g.add(lp); rbox(lp, 0.38, 0.05, 0.46, 0.03, w, 0, 0, 0.24); g.userData.parts = { lid: lp };
    rbox(g, 0.44, 0.4, 0.2, 0.04, w, 0, 0.6, -0.3); rbox(g, 0.46, 0.04, 0.22, 0.02, w, 0, 0.81, -0.3); cyl(g, 0.035, 0.035, 0.02, CHROME(), 0, 0.835, -0.3, 16);
  },
  washbasin(g) {
    box(g, 1.0, 0.78, 0.5, mat("#7b5b43", WOOD), 0, 0.39, 0); for (const x of [-0.25, 0.25]) box(g, 0.47, 0.66, 0.012, mat("#8d6a50", WOOD), x, 0.38, 0.252);
    box(g, 1.04, 0.05, 0.54, mat("#ece8e1", { r: 0.25 }), 0, 0.805, 0);
    const bowl = halfSphere(g, 0.19, mat("#ffffff", { r: 0.15, side: THREE.DoubleSide }), -0.15, 0.9, 0.04); bowl.scale.set(1, 0.5, 0.8); tor(g, 0.19, 0.015, mat("#fff", { r: 0.15 }), -0.15, 0.9, 0.04).rotation.x = PI / 2;
    const fm = CHROME(); cyl(g, 0.018, 0.022, 0.2, fm, -0.15, 0.93, -0.2, 12); box(g, 0.03, 0.03, 0.14, fm, -0.15, 1.02, -0.14);
  },
  shower(g) {
    box(g, 0.95, 0.06, 0.95, mat("#f5f7f8", { r: 0.2 }), 0, 0.03, 0); cyl(g, 0.04, 0.04, 0.01, CHROME(), 0, 0.065, 0, 16);
    const fm = CHROME(); cyl(g, 0.016, 0.016, 2.0, fm, 0.36, 1.06, -0.36, 10); box(g, 0.3, 0.025, 0.025, fm, 0.22, 2.04, -0.36);
    const hd = cyl(g, 0.11, 0.08, 0.04, fm, 0.06, 2.0, -0.32, 28); hd.rotation.x = 0.35; cyl(g, 0.1, 0.1, 0.005, mat("#9aa3ab", { m: 0.6 }), 0.06, 1.975, -0.31, 28).rotation.x = 0.35;
    box(g, 0.14, 0.14, 0.05, fm, 0.36, 1.05, -0.32); cyl(g, 0.03, 0.03, 0.06, mat("#c0392b"), 0.32, 1.05, -0.28, 12).rotation.x = PI / 2;
    box(g, 0.02, 1.85, 0.95, mat("#bfe3f5", { r: 0.05, t: 0.28, m: 0.1 }), -0.47, 0.98, 0);
    for (let i = 0; i < 14; i++) sph(g, 0.012, mat("#9fd8ff", { t: 0.7, e: "#4ab0ff", ei: 0.3 }), 0.06 + Math.sin(i * 2.3) * 0.08, 1.85 - (i % 7) * 0.22, -0.25 + Math.cos(i * 1.7) * 0.06);
  },
  towel(g) { rbox(g, 0.3, 0.07, 0.24, 0.025, mat("#2aa198", { r: 1 }), 0, 0.035, 0); rbox(g, 0.28, 0.06, 0.22, 0.025, mat("#f6f1e6", { r: 1 }), 0.01, 0.1, 0); rbox(g, 0.29, 0.05, 0.23, 0.02, mat("#f39c9c", { r: 1 }), -0.005, 0.155, 0); },
  toothbrush(g) {
    cyl(g, 0.04, 0.035, 0.11, mat("#cdeaf7", { r: 0.05, t: 0.55 }), 0, 0.055, 0, 20, true); cyl(g, 0.035, 0.035, 0.005, mat("#cdeaf7"), 0, 0.003, 0);
    const tb = (ang, c) => { const s = new THREE.Group(); s.rotation.z = ang; g.add(s); box(s, 0.014, 0.2, 0.01, mat(c, { r: 0.3 }), 0, 0.12, 0); box(s, 0.016, 0.035, 0.018, mat("#ffffff"), 0, 0.21, 0.01); };
    tb(0.18, "#2e86de"); tb(-0.2, "#ff6b9a");
    hit(g, 0.22, 0.3, 0.2, 0, 0.13, 0);
  },
  toilet_paper(g) {
    cyl(g, 0.12, 0.13, 0.025, mat("#d4d9de", { m: 0.8, r: 0.3 }), 0, 0.012, 0); cyl(g, 0.014, 0.014, 0.66, CHROME(), 0, 0.34, 0, 10);
    box(g, 0.14, 0.02, 0.02, CHROME(), 0.07, 0.6, 0);
    const r = cyl(g, 0.065, 0.065, 0.11, mat("#ffffff", { r: 0.9 }), 0.13, 0.6, 0, 24); r.rotation.z = PI / 2; const c = cyl(g, 0.022, 0.022, 0.112, mat("#b98b5a"), 0.13, 0.6, 0, 12); c.rotation.z = PI / 2; g.userData.parts = { roll: r };
    cyl(g, 0.065, 0.065, 0.11, mat("#ffffff", { r: 0.9 }), 0, 0.73, 0, 24);
    box(g, 0.1, 0.004, 0.16, mat("#fff"), 0.13, 0.52, 0.06).rotation.x = 0.3;
    hit(g, 0.32, 0.4, 0.2, 0.08, 0.6, 0);
  },
};


// ---------- v2 新物品 ----------
Object.assign(B, {
  fridge(g) {
    const w = mat("#e9eef2", { m: 0.35, r: 0.3 });
    box(g, 0.76, 1.86, 0.62, w, 0, 0.93, -0.03); box(g, 0.68, 1.74, 0.02, mat("#fffbe8", { e: "#fff4c2", ei: 0.9 }), 0, 0.93, 0.285);
    for (const y of [0.55, 0.95, 1.4]) box(g, 0.66, 0.015, 0.3, mat("#dfe9f0", { t: 0.7 }), 0, y, 0.15);
    box(g, 0.1, 0.22, 0.08, mat("#ffffff"), -0.18, 1.07, 0.18); box(g, 0.1, 0.03, 0.08, mat("#2e86de"), -0.18, 1.2, 0.18); sph(g, 0.05, mat("#e74c3c"), 0.12, 1.0, 0.16); box(g, 0.2, 0.08, 0.14, mat("#f6c445"), 0.1, 0.6, 0.15);
    const pv = new THREE.Group(); pv.position.set(0.38, 0, 0.3); g.add(pv);
    rbox(pv, 0.76, 1.86, 0.06, 0.03, w, -0.38, 0.93, 0.03); box(pv, 0.74, 0.012, 0.01, mat("#9aa5ae"), -0.38, 1.26, 0.062);
    box(pv, 0.03, 0.3, 0.04, CHROME(), -0.08, 1.45, 0.08); box(pv, 0.03, 0.55, 0.04, CHROME(), -0.08, 0.85, 0.08);
    box(pv, 0.14, 0.08, 0.01, mat("#1d2a35", { e: "#36c3ff", ei: 0.6 }), -0.56, 1.5, 0.062);
    for (const [x, y, c] of [[-0.58, 0.95, "#e74c3c"], [-0.43, 1.0, "#f1c40f"], [-0.52, 0.8, "#2ecc71"]]) box(pv, 0.06, 0.06, 0.015, mat(c), x, y, 0.065);
    g.userData.parts = { door: pv };
  },
  flower(g) {
    box(g, 2.0, 0.22, 0.8, mat("#8b5a3c", WOOD), 0, 0.11, 0); box(g, 1.9, 0.04, 0.7, mat("#5a3d2b", { r: 1 }), 0, 0.22, 0);
    const heads = []; const cols = ["#ff5d8f", "#ffd23f", "#ff8c42", "#c77dff", "#ff5d5d", "#ffffff"];
    for (let i = 0; i < 12; i++) { const x = -0.8 + (i % 6) * 0.32, z = i < 6 ? -0.15 : 0.17; const f = new THREE.Group(); f.position.set(x + (i < 6 ? 0 : 0.15), 0.22, z); g.add(f);
      cyl(f, 0.008, 0.01, 0.32, mat("#3f9b45"), 0, 0.16, 0, 6); sph(f, 0.035, mat("#3f9b45"), 0.03, 0.12, 0, 1.4, 0.3, 0.7);
      const c = cols[i % cols.length]; for (let k = 0; k < 5; k++) { const a = (k / 5) * PI * 2; sph(f, 0.032, mat(c, { r: 0.6 }), Math.cos(a) * 0.035, 0.34, Math.sin(a) * 0.035, 1, 0.5, 1); } sph(f, 0.022, mat("#ffcc00"), 0, 0.35, 0); heads.push(f); }
    g.userData.parts = { heads };
  },
  tree(g) {
    cyl(g, 0.14, 0.2, 1.7, mat("#7a5230", { r: 0.9 }), 0, 0.85, 0, 12);
    const crown = new THREE.Group(); crown.position.y = 1.7; g.add(crown);
    for (const [x, y, z, r, c] of [[0, 0.6, 0, 0.75, "#3c8d40"], [0.45, 0.35, 0.2, 0.55, "#4aa34f"], [-0.45, 0.4, -0.1, 0.55, "#357a39"], [0.1, 0.95, -0.25, 0.5, "#52b35a"], [-0.2, 0.3, 0.4, 0.45, "#43984a"]]) sph(crown, r, mat(c, { r: 0.9 }), x, y, z);
    for (const [x, y, z] of [[0.5, 0.6, 0.55], [-0.4, 0.9, 0.3], [0.2, 0.2, 0.7]]) sph(crown, 0.07, mat("#e63946"), x, y, z);
    g.userData.parts = { crown };
  },
  mailbox(g) {
    box(g, 0.08, 1.0, 0.08, mat("#5a4636"), 0, 0.5, 0); box(g, 0.42, 0.3, 0.32, mat("#c0392b", { r: 0.4, m: 0.3 }), 0, 1.12, 0);
    cyl(g, 0.21, 0.21, 0.32, mat("#c0392b", { r: 0.4, m: 0.3 }), 0, 1.27, 0, 24).rotation.x = PI / 2;
    const pv = new THREE.Group(); pv.position.set(0, 0.98, 0.165); g.add(pv); box(pv, 0.38, 0.26, 0.02, mat("#a93226", { r: 0.4, m: 0.3 }), 0, 0.13, 0); box(pv, 0.12, 0.02, 0.03, CHROME(), 0, 0.22, 0.02);
    const letter = box(g, 0.24, 0.16, 0.01, mat("#fffdf0"), 0, 1.12, 0.05); letter.rotation.x = -0.2; box(g, 0.04, 0.05, 0.012, mat("#e74c3c"), 0.07, 1.16, 0.06);
    const flag = box(g, 0.03, 0.18, 0.03, mat("#f1c40f"), 0.23, 1.3, 0.05);
    g.userData.parts = { door: pv, letter, flag };
  },
  bicycle(g) {
    const fm = mat("#1f8a70", { m: 0.6, r: 0.35 }), dk = mat("#222");
    const wheel = (z) => { const w = new THREE.Group(); w.position.set(0, 0.33, z); g.add(w); const t = tor(w, 0.3, 0.03, dk, 0, 0, 0); t.rotation.y = PI / 2; for (let i = 0; i < 6; i++) { const s = box(w, 0.01, 0.58, 0.01, CHROME("#bbb"), 0, 0, 0); s.rotation.x = (i / 6) * PI; } cyl(w, 0.04, 0.04, 0.06, CHROME(), 0, 0, 0, 12).rotation.z = PI / 2; return w; };
    const w1 = wheel(-0.52), w2 = wheel(0.52);
    const bar = (z1, y1, z2, y2) => { const l = Math.hypot(z2 - z1, y2 - y1); const b = cyl(g, 0.02, 0.02, l, fm, 0, (y1 + y2) / 2, (z1 + z2) / 2, 8); b.rotation.x = Math.atan2(z2 - z1, y2 - y1); };
    bar(-0.52, 0.33, -0.05, 0.36); bar(-0.05, 0.36, 0.38, 0.75); bar(-0.52, 0.33, -0.15, 0.72); bar(-0.15, 0.72, 0.38, 0.75); bar(0.52, 0.33, 0.4, 0.82); bar(-0.05, 0.36, -0.17, 0.78);
    rbox(g, 0.12, 0.05, 0.22, 0.02, dk, 0, 0.82, -0.18); box(g, 0.5, 0.025, 0.025, dk, 0, 0.9, 0.42); cyl(g, 0.02, 0.02, 0.12, dk, 0, 0.84, 0.41, 8);
    cyl(g, 0.11, 0.11, 0.015, CHROME(), 0.06, 0.36, -0.05, 20).rotation.z = PI / 2; box(g, 0.24, 0.12, 0.18, mat("#e8d3a9", { r: 0.9 }), 0, 0.9, 0.58);
    g.userData.parts = { wheels: [w1, w2] };
  },
  watering_can(g) {
    const s = new THREE.Group(); s.scale.setScalar(1.3); g.add(s); const gm = mat("#2fa36b", { r: 0.4, m: 0.3 });
    cyl(s, 0.12, 0.13, 0.24, gm, 0, 0.12, 0, 24); const sp = cyl(s, 0.015, 0.025, 0.32, gm, 0, 0.2, 0.2, 10); sp.rotation.x = 1.0; cyl(s, 0.045, 0.02, 0.04, mat("#ddd", { m: 0.8 }), 0, 0.3, 0.33, 12).rotation.x = 1.0;
    const h = tor(s, 0.1, 0.015, gm, 0, 0.25, -0.05, PI); h.rotation.y = PI / 2;
    g.userData.parts = { spout: new THREE.Vector3(0, 0.42, 0.45) };
    hit(g, 0.45, 0.5, 0.65, 0, 0.22, 0.1);
  },
  bench(g) {
    const wd = mat("#a0623a", WOOD), ir = mat("#2b2b2b", { m: 0.6, r: 0.4 });
    for (let i = 0; i < 3; i++) box(g, 1.5, 0.04, 0.11, wd, 0, 0.45, -0.14 + i * 0.13);
    for (let i = 0; i < 2; i++) box(g, 1.5, 0.1, 0.03, wd, 0, 0.68 + i * 0.16, -0.24);
    for (const x of [-0.65, 0.65]) { box(g, 0.05, 0.45, 0.05, ir, x, 0.22, 0.12); box(g, 0.05, 0.9, 0.05, ir, x, 0.45, -0.22); box(g, 0.05, 0.05, 0.4, ir, x, 0.62, -0.03); }
  },
  washing_machine(g) {
    rbox(g, 0.62, 0.86, 0.6, 0.04, mat("#f4f6f8", { r: 0.3 }), 0, 0.43, 0); box(g, 0.58, 0.1, 0.02, mat("#dfe5ea"), 0, 0.78, 0.3);
    for (const [x, c] of [[-0.2, "#2ecc71"], [-0.12, "#3498db"]]) cyl(g, 0.02, 0.02, 0.02, mat(c, { e: c, ei: 0.4 }), x, 0.78, 0.31, 10).rotation.x = PI / 2;
    cyl(g, 0.04, 0.04, 0.03, mat("#bbb", { m: 0.7 }), 0.18, 0.78, 0.315, 16).rotation.x = PI / 2;
    tor(g, 0.2, 0.03, mat("#c8ced4", { m: 0.8, r: 0.25 }), 0, 0.4, 0.305);
    const drum = new THREE.Group(); drum.position.set(0, 0.4, 0.29); g.add(drum);
    cyl(drum, 0.19, 0.19, 0.01, mat("#9fd3f0", { t: 0.55, r: 0.05 }), 0, 0, 0.01, 32).rotation.x = PI / 2;
    for (const [x, y, c] of [[-0.07, 0.04, "#e74c3c"], [0.06, -0.05, "#f1c40f"], [0.03, 0.08, "#3498db"]]) box(drum, 0.1, 0.06, 0.01, mat(c), x, y, -0.005);
    g.userData.parts = { drum };
  },
  clothesline(g) {
    const fm = CHROME("#cfd5db");
    for (const x of [-1.4, 1.4]) { cyl(g, 0.03, 0.035, 1.9, fm, x, 0.95, 0, 10); box(g, 0.3, 0.04, 0.3, mat("#777"), x, 0.02, 0); }
    const bar = cyl(g, 0.02, 0.02, 2.9, fm, 0, 1.85, 0, 10); bar.rotation.z = PI / 2;
    const hang = []; const cols = ["#3498db", "#e67e22", "#ffffff", "#e84393", "#2ecc71"];
    for (let i = 0; i < 5; i++) { const h = new THREE.Group(); h.position.set(-1.1 + i * 0.55, 1.85, 0); g.add(h); tor(h, 0.025, 0.006, fm, 0, 0.0, 0);
      box(h, 0.36, 0.42, 0.02, mat(cols[i], { r: 1 }), 0, -0.26, 0); box(h, 0.1, 0.16, 0.02, mat(cols[i], { r: 1 }), -0.2, -0.13, 0).rotation.z = 0.5; box(h, 0.1, 0.16, 0.02, mat(cols[i], { r: 1 }), 0.2, -0.13, 0).rotation.z = -0.5; hang.push(h); }
    g.userData.parts = { hang };
  },
  clothes(g) {
    cyl(g, 0.3, 0.24, 0.32, mat("#d9b26f", { r: 0.95 }), 0, 0.16, 0, 24, true); cyl(g, 0.24, 0.24, 0.01, mat("#c49a55"), 0, 0.01, 0);
    for (const [y, c] of [[0.28, "#5dade2"], [0.33, "#f5b7b1"], [0.38, "#f9e79f"]]) rbox(g, 0.42, 0.05, 0.3, 0.02, mat(c, { r: 1 }), 0, y, 0);
    const shirt = new THREE.Group(); shirt.position.set(0, 0.41, 0); g.add(shirt);
    box(shirt, 0.4, 0.02, 0.32, mat("#e74c3c", { r: 1 }), 0, 0.01, 0); box(shirt, 0.14, 0.02, 0.1, mat("#e74c3c", { r: 1 }), -0.25, 0.01, -0.1).rotation.y = 0.6; box(shirt, 0.14, 0.02, 0.1, mat("#e74c3c", { r: 1 }), 0.25, 0.01, -0.1).rotation.y = -0.6;
    g.userData.parts = { shirt };
  },
  potted_plant(g) {
    cyl(g, 0.2, 0.15, 0.32, mat("#c0603a", { r: 0.8 }), 0, 0.16, 0, 24); cyl(g, 0.19, 0.19, 0.02, mat("#4a3020"), 0, 0.31, 0, 24);
    const leaves = new THREE.Group(); leaves.position.y = 0.32; g.add(leaves);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; const l = sph(leaves, 0.1, mat(i % 2 ? "#3f9b45" : "#2e7d32", { r: 0.8 }), Math.cos(a) * 0.12, 0.25 + (i % 3) * 0.1, Math.sin(a) * 0.12, 0.5, 1.6, 0.25); l.rotation.y = -a; l.rotation.z = 0.4; }
    cyl(leaves, 0.012, 0.015, 0.5, mat("#3f7d3a"), 0, 0.25, 0, 6);
    g.userData.parts = { leaves };
  },
  slippers(g) {
    const pg = new THREE.Group(); g.add(pg); for (const dx of [-0.08, 0.08]) { const s = new THREE.Group(); s.position.x = dx; pg.add(s); rbox(s, 0.11, 0.03, 0.27, 0.012, mat("#5dade2", { r: 0.9 }), 0, 0.015, 0); rbox(s, 0.115, 0.05, 0.1, 0.02, mat("#2e86c1", { r: 0.9 }), 0, 0.05, 0.06); }
    g.userData.parts = { pairs: [pg] };
    hit(g, 0.4, 0.15, 0.4, 0, 0.06, 0);
  },
  balcony_chair(g) {
    const fm = mat("#3d3d3d", { m: 0.6, r: 0.35 }), sm = mat("#f39c12", { r: 0.9 });
    for (const x of [-0.22, 0.22]) for (const z of [-0.2, 0.2]) cyl(g, 0.015, 0.015, 0.44, fm, x, 0.22, z, 8);
    rbox(g, 0.5, 0.05, 0.46, 0.02, sm, 0, 0.45, 0); const back = rbox(g, 0.5, 0.42, 0.04, 0.02, sm, 0, 0.7, -0.24); back.rotation.x = -0.15;
    cyl(g, 0.22, 0.22, 0.03, mat("#ecf0f1", { m: 0.2 }), 0.55, 0.55, 0.1, 24); cyl(g, 0.02, 0.02, 0.55, fm, 0.55, 0.27, 0.1, 8);
    cyl(g, 0.04, 0.035, 0.08, mat("#fff"), 0.55, 0.61, 0.1, 16);
  },
  stairs(g) {
    // 2F → 3F 的樓梯（本地 y=-H 到 0），加上樓梯口欄杆
    const H = g.userData.H || 3.2, n = 16, run = 5.0 / n, rise = H / n, wd = mat("#b98555", WOOD);
    for (let i = 0; i < n; i++) { const st = box(g, run + 0.02, 0.06, 0.8, wd, -i * run, -H + (i + 1) * rise - 0.03, 0); box(g, run, rise, 0.8, mat("#e9e2d6"), -i * run, -H + (i + 0.5) * rise - 0.03, 0); (g.userData.steps ||= []).push(st); }
    const rail = mat("#3d3d3d", { m: 0.6, r: 0.35 });
    for (let i = 0; i <= n; i += 4) cyl(g, 0.02, 0.02, 0.9, rail, -i * run + 0.1, -H + i * rise + 0.45, -0.38, 8);
    const l = Math.hypot(5, H); const hr = cyl(g, 0.025, 0.025, l, mat("#8b5a3c", WOOD), -2.45, -H / 2 + 0.9, -0.38, 8); hr.rotation.z = PI / 2 - Math.atan2(H, 5) ; hr.rotation.z = -(PI / 2 - Math.atan2(H, 5)) * -1; hr.rotation.z = PI / 2 + Math.atan2(H, 5) * -1 + 0; hr.rotation.z = -(PI / 2) + Math.atan2(H, 5) * 1; hr.rotation.z = PI / 2 + Math.atan2(H, 5);
    for (let x = -0.3; x >= -5.6; x -= 0.66) cyl(g, 0.015, 0.015, 0.9, rail, x, 0.45, -0.5, 8);
    const top = cyl(g, 0.025, 0.025, 5.4, mat("#8b5a3c", WOOD), -2.95, 0.92, -0.5, 8); top.rotation.z = PI / 2;
    g.userData.parts = { steps: g.userData.steps };
  },
  air_conditioner(g) {
    const s = new THREE.Group(); s.position.y = 2.25; g.add(s);
    rbox(s, 1.0, 0.3, 0.24, 0.06, mat("#f7f9fa", { r: 0.3 }), 0, 0, 0.12); box(s, 0.9, 0.012, 0.01, mat("#cfd6dc"), 0, 0.06, 0.245);
    box(s, 0.06, 0.03, 0.01, mat("#2ecc71", { e: "#2ecc71", ei: 0.8 }), 0.4, 0.08, 0.245);
    const flap = new THREE.Group(); flap.position.set(0, -0.12, 0.22); s.add(flap); box(flap, 0.86, 0.015, 0.08, mat("#e9eef2"), 0, 0, 0.03);
    g.userData.parts = { flap, out: new THREE.Vector3(0, 2.05, 0.35) };
  },
  fan(g) {
    const wm = mat("#f2f2f2", { r: 0.3 }), bl = mat("#7fb3d5", { t: 0.85, r: 0.2 });
    cyl(g, 0.2, 0.22, 0.05, wm, 0, 0.025, 0, 28); cyl(g, 0.025, 0.025, 1.0, CHROME("#ccc"), 0, 0.53, 0, 10);
    const head = new THREE.Group(); head.position.y = 1.08; g.add(head);
    cyl(head, 0.07, 0.08, 0.16, wm, 0, 0, -0.08, 16).rotation.x = PI / 2;
    const blades = new THREE.Group(); blades.position.z = 0.04; head.add(blades);
    for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.rotation.z = (i / 4) * PI * 2; blades.add(p); sph(p, 0.09, bl, 0, 0.12, 0, 0.6, 1.25, 0.12); }
    sph(blades, 0.035, mat("#5dade2"), 0, 0, 0.01);
    const cage = tor(head, 0.24, 0.006, CHROME("#ddd"), 0, 0, 0.05); for (let i = 0; i < 8; i++) { const b = box(head, 0.004, 0.48, 0.004, CHROME("#ddd"), 0, 0, 0.07); b.rotation.z = (i / 8) * PI; }
    g.userData.parts = { head, blades };
  },
  curtain(g) {
    const sky = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ffb26b"); gr.addColorStop(1, "#ffe7c2"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = "#6d8fb3"; c.fillRect(0, 180, w, 76); c.fillStyle = "#4b6b8f"; for (let i = 0; i < 8; i++) c.fillRect(i * 34, 150 - (i % 3) * 25, 24, 120); });
    box(g, 1.5, 1.2, 0.02, mat("#000", { e: "#fff", ei: 0.9, map: sky, emap: sky }), 0, 1.5, 0);
    const fr = mat("#f4f1ea"); box(g, 1.6, 0.06, 0.08, fr, 0, 2.12, 0.03); box(g, 1.6, 0.06, 0.08, fr, 0, 0.88, 0.03);
    cyl(g, 0.015, 0.015, 2.1, CHROME("#b8a07a"), 0, 2.3, 0.12, 8).rotation.z = PI / 2;
    const L = new THREE.Group(), R = new THREE.Group(); L.position.set(-0.98, 0, 0.12); R.position.set(0.98, 0, 0.12); g.add(L, R);
    for (const [p, sgn] of [[L, 1], [R, -1]]) for (let i = 0; i < 4; i++) rbox(p, 0.2, 2.1, 0.06, 0.03, mat("#7d5ba6", { r: 1 }), sgn * i * 0.06, 1.22, (i % 2) * 0.03);
    g.userData.parts = { L, R };
  },
  suitcase(g) {
    const sm = mat("#2e86de", { r: 0.35, m: 0.2 });
    rbox(g, 0.5, 0.25, 0.7, 0.05, sm, 0, 0.17, 0); for (const x of [-0.2, 0.2]) for (const z of [-0.3, 0.3]) sph(g, 0.03, mat("#222"), x, 0.03, z);
    for (const [y, c] of [[0.31, "#f5b7b1"], [0.34, "#a9dfbf"]]) rbox(g, 0.4, 0.04, 0.55, 0.02, mat(c, { r: 1 }), 0, y, 0);
    const lid = new THREE.Group(); lid.position.set(0, 0.29, -0.35); g.add(lid); rbox(lid, 0.5, 0.12, 0.7, 0.05, mat("#3c96ea", { r: 0.35, m: 0.2 }), 0, 0.04, 0.35); box(lid, 0.18, 0.03, 0.04, mat("#222"), 0, 0.1, 0.71);
    const handle = new THREE.Group(); handle.position.set(0, 0.2, -0.36); g.add(handle); for (const x of [-0.12, 0.12]) box(handle, 0.02, 0.4, 0.02, CHROME(), x, 0, 0); box(handle, 0.26, 0.03, 0.03, mat("#222"), 0, 0.2, 0);
    handle.position.y = -0.0;
    g.userData.parts = { lid, handle };
  },
  guitar(g) {
    const s = new THREE.Group(); s.rotation.x = -0.2; g.add(s); const wd = mat("#d38b3c", { r: 0.4 });
    sph(s, 0.2, wd, 0, 0.32, 0, 1, 1, 0.3); sph(s, 0.16, wd, 0, 0.62, 0, 1, 1, 0.3); cyl(s, 0.06, 0.06, 0.02, mat("#2b1d14"), 0, 0.48, 0.06, 20).rotation.x = PI / 2;
    box(s, 0.07, 0.62, 0.03, mat("#5a3a1e"), 0, 1.05, 0.02); box(s, 0.1, 0.16, 0.03, mat("#2b1d14"), 0, 1.42, 0.02);
    for (let i = 0; i < 6; i++) box(s, 0.004, 1.05, 0.004, mat("#eee", { m: 0.8 }), -0.025 + i * 0.01, 0.92, 0.05);
    box(s, 0.14, 0.03, 0.02, mat("#2b1d14"), 0, 0.28, 0.06);
    g.userData.parts = { body: s };
  },
});

// 物品擺放（樓層本地座標）：[id, room, x, y, z, rotY]

// ---------- v3 新物品：停車場、儲藏室、電梯、小朋友房間、洗衣間、佛廳 ----------
const GLASS = () => mat("#9fc9e8", { t: 0.45, r: 0.05 });
const STEEL = (c = "#c9d0d6") => mat(c, { m: 0.85, r: 0.3 });
Object.assign(B, {
  car(g) {
    const paint = mat("#c0392b", { m: 0.5, r: 0.3 }), tire = mat("#1b1b1b", { r: 0.9 });
    rbox(g, 1.8, 0.55, 4.0, 0.18, paint, 0, 0.6, 0); rbox(g, 1.58, 0.5, 2.1, 0.16, paint, 0, 1.1, -0.25);
    box(g, 1.62, 0.34, 1.8, GLASS(), 0, 1.12, -0.25); box(g, 0.3, 0.12, 0.05, mat("#f2f2f2"), 0, 0.5, 2.01);
    const wheels = []; for (const x of [-0.84, 0.84]) for (const z of [-1.3, 1.3]) { const w = cyl(g, 0.34, 0.34, 0.24, tire, x, 0.34, z, 20); w.rotation.z = PI / 2; cyl(w, 0.17, 0.17, 0.25, STEEL(), 0, 0, 0, 12); wheels.push(w); }
    const lights = [-0.6, 0.6].map((x) => sph(g, 0.11, mat("#fffbe6", { e: "#fff3c4", ei: 0.3 }), x, 0.68, 1.98, 1, 0.6, 0.3));
    const tails = [-0.62, 0.62].map((x) => box(g, 0.28, 0.1, 0.03, mat("#c0161b", { e: "#ff2020", ei: 0.3 }), x, 0.72, -2.01));
    const door = new THREE.Group(); door.position.set(0.93, 0.65, 0.6); g.add(door);
    box(door, 0.05, 0.5, 1.1, paint, 0, 0, -0.55); box(door, 0.04, 0.3, 0.95, GLASS(), -0.08, 0.47, -0.5); box(door, 0.07, 0.04, 0.16, mat("#e8e8e8", { m: 0.8, r: 0.3 }), 0.01, 0.12, -0.95);
    g.userData.parts = { lights, tails, wheels, door };
  },
  scooter(g) {
    const body = mat("#2e86c1", { m: 0.4, r: 0.35 }), tire = mat("#1b1b1b", { r: 0.9 });
    rbox(g, 0.36, 0.3, 1.1, 0.08, body, 0, 0.42, -0.05); rbox(g, 0.34, 0.1, 0.62, 0.04, mat("#222", { r: 0.8 }), 0, 0.78, -0.2); rbox(g, 0.34, 0.25, 0.5, 0.06, body, 0, 0.62, -0.3);
    rbox(g, 0.36, 0.7, 0.12, 0.05, body, 0, 0.75, 0.48); const hb = cyl(g, 0.02, 0.02, 0.6, STEEL("#444"), 0, 1.12, 0.5, 8); hb.rotation.z = PI / 2;
    const light = sph(g, 0.07, mat("#fffbe6", { e: "#fff3c4", ei: 0.3 }), 0, 0.98, 0.56, 1, 0.8, 0.5);
    const wheels = [-0.52, 0.55].map((z) => { const w = cyl(g, 0.21, 0.21, 0.1, tire, 0, 0.21, z, 18); w.rotation.z = PI / 2; return w; });
    g.userData.parts = { light, lights: [light], wheels };
  },
  garage_gate(g) {
    const fr = STEEL("#7f8c8d"); box(g, 0.14, 2.5, 0.14, fr, -2.75, 1.25, 0); box(g, 0.14, 2.5, 0.14, fr, 2.75, 1.25, 0);
    const hs = cyl(g, 0.22, 0.22, 5.62, STEEL("#95a5a6"), 0, 2.48, 0, 20); hs.rotation.z = PI / 2;
    const roll = new THREE.Group(); roll.position.set(0, 2.3, 0); g.add(roll);
    for (let i = 0; i < 11; i++) box(roll, 5.3, 0.19, 0.04, mat(i % 2 ? "#bdc3c7" : "#aab3b9", { m: 0.6, r: 0.4 }), 0, -0.105 - i * 0.205, 0);
    roll.scale.y = 0.06; g.userData.parts = { roll };
  },
  helmet(g) {
    const s = sph(g, 0.16, mat("#f1c40f", { m: 0.3, r: 0.25 }), 0, 0.14, 0, 1, 0.85, 1.12); box(g, 0.24, 0.08, 0.04, mat("#333", { t: 0.8 }), 0, 0.12, 0.17);
    g.userData.parts = { shell: s };
  },
  tire(g) {
    const t = mat("#1b1b1b", { r: 0.9 }); const a = tor(g, 0.24, 0.1, t, 0, 0.1, 0); a.rotation.x = PI / 2; cyl(g, 0.15, 0.15, 0.12, STEEL(), 0, 0.1, 0, 16);
    const top = new THREE.Group(); top.position.y = 0.31; g.add(top); const b = tor(top, 0.24, 0.1, t, 0, 0, 0); b.rotation.x = PI / 2; cyl(top, 0.15, 0.15, 0.12, STEEL(), 0, 0, 0, 16);
    g.userData.parts = { top };
  },
  cardboard_box(g) {
    const k = mat("#c49a6c", { r: 0.95 }); box(g, 0.6, 0.44, 0.46, k, 0, 0.22, 0); box(g, 0.5, 0.36, 0.4, k, 0.62, 0.18, 0.05).rotation.y = 0.2;
    const flaps = [[-0.23, 1], [0.23, -1]].map(([z, s]) => { const p = new THREE.Group(); p.position.set(0, 0.445, z); g.add(p); box(p, 0.6, 0.01, 0.23, mat("#b98b5c", { r: 0.95 }), 0, 0, s * 0.115); p.userData.s = s; return p; });
    box(g, 0.08, 0.012, 0.47, mat("#e9d8a6"), 0, 0.452, 0); g.userData.parts = { flaps };
  },
  vacuum(g) {
    cyl(g, 0.11, 0.12, 0.34, mat("#8e44ad", { r: 0.4 }), 0, 0.3, -0.05, 18); const st = cyl(g, 0.016, 0.016, 1.0, STEEL(), 0, 0.62, 0.05, 8); st.rotation.x = 0.18;
    rbox(g, 0.36, 0.05, 0.13, 0.02, mat("#333", { r: 0.7 }), 0, 0.03, 0.18); tor(g, 0.06, 0.012, mat("#222"), 0, 1.13, 0.14);
  },
  toolbox(g) {
    rbox(g, 0.5, 0.2, 0.25, 0.02, mat("#c0392b", { m: 0.3, r: 0.4 }), 0, 0.1, 0); box(g, 0.2, 0.03, 0.04, STEEL(), 0.05, 0.2, 0); box(g, 0.08, 0.06, 0.02, STEEL("#e5c158"), -0.15, 0.19, 0);
    const lid = new THREE.Group(); lid.position.set(0, 0.205, -0.125); g.add(lid); box(lid, 0.5, 0.05, 0.25, mat("#e74c3c", { m: 0.3, r: 0.4 }), 0, 0.025, 0.125); const h = tor(lid, 0.07, 0.012, STEEL("#333"), 0, 0.07, 0.125, PI); h.rotation.y = 0;
    g.userData.parts = { lid };
  },
  ladder(g) {
    const al = STEEL("#b8c2cc"); const steps = [];
    const fr = new THREE.Group(); fr.rotation.x = -0.17; g.add(fr); const bk = new THREE.Group(); bk.rotation.x = 0.17; g.add(bk);
    for (const x of [-0.22, 0.22]) { box(fr, 0.04, 1.5, 0.05, al, x, 0.75, 0); box(bk, 0.04, 1.5, 0.05, al, x, 0.75, 0); }
    for (const y of [0.38, 0.74, 1.1]) steps.push(box(fr, 0.44, 0.03, 0.1, mat("#f39c12", { r: 0.5 }), 0, y, 0.02));
    box(g, 0.5, 0.05, 0.22, mat("#f39c12", { r: 0.5 }), 0, 1.48, 0); g.userData.parts = { steps };
  },
  broom(g) {
    const s = new THREE.Group(); g.add(s); cyl(s, 0.015, 0.015, 1.2, mat("#a0522d", WOOD), 0, 0.75, 0, 8); box(s, 0.3, 0.06, 0.06, mat("#c0392b"), 0, 0.17, 0); box(s, 0.32, 0.15, 0.05, mat("#e3c26a", { r: 1 }), 0, 0.075, 0);
    s.rotation.x = -0.12; g.userData.parts = { stick: s };
  },
  elevator_car(g) {
    const cab = new THREE.Group(); g.add(cab); const wall = STEEL("#d5dbe0");
    box(cab, 1.4, 0.06, 1.4, mat("#6d6d6d", { r: 0.6 }), 0, 0.04, 0); box(cab, 1.4, 2.3, 0.04, wall, 0, 1.2, -0.68);
    for (const x of [-0.68, 0.68]) box(cab, 0.04, 2.3, 1.4, wall, x, 1.2, 0);
    box(cab, 1.4, 0.05, 1.4, wall, 0, 2.37, 0); const light = box(cab, 0.8, 0.02, 0.8, mat("#fffbe6", { e: "#fff6d8", ei: 0.4 }), 0, 2.33, 0);
    box(cab, 1.2, 0.03, 0.03, STEEL("#888"), 0, 0.95, -0.64); box(cab, 0.9, 1.3, 0.01, mat("#9cc3dd", { m: 0.9, r: 0.05 }), 0, 1.45, -0.655);
    g.userData.parts = { cabin: cab, light };
  },
  elevator_button(g) {
    box(g, 0.13, 0.32, 0.02, STEEL("#aeb6bd"), 0, 1.12, 0.01);
    const btns = [1.19, 1.05].map((y) => { const b = cyl(g, 0.026, 0.026, 0.016, mat("#f5f5f5", { e: "#9ad1ff", ei: 0.15 }), 0, y, 0.026, 16); b.rotation.x = PI / 2; return b; });
    g.userData.parts = { btns };
  },
  bunk_bed(g) {
    const wd = mat("#e0b07a", WOOD); for (const x of [-0.97, 0.97]) for (const z of [-0.47, 0.47]) box(g, 0.07, 1.8, 0.07, wd, x, 0.9, z);
    for (const y of [0.25, 1.2]) box(g, 1.98, 0.08, 1.0, wd, 0, y, 0);
    box(g, 1.88, 0.16, 0.9, mat("#fdfdfd"), 0, 0.37, 0); const top = box(g, 1.88, 0.16, 0.9, mat("#fdfdfd"), 0, 1.32, 0);
    box(g, 1.3, 0.05, 0.92, mat("#5dade2", { r: 1 }), 0.25, 0.47, 0); box(g, 1.3, 0.05, 0.92, mat("#f5b041", { r: 1 }), 0.25, 1.42, 0);
    rbox(g, 0.4, 0.1, 0.6, 0.04, mat("#fff"), -0.7, 0.5, 0); rbox(g, 0.4, 0.1, 0.6, 0.04, mat("#fff"), -0.7, 1.45, 0);
    box(g, 1.2, 0.16, 0.04, wd, -0.3, 1.58, 0.48); const ladder = new THREE.Group(); ladder.position.set(0.72, 0, 0.53); g.add(ladder);
    for (const x of [-0.18, 0.18]) box(ladder, 0.04, 1.6, 0.04, wd, x, 0.8, 0); const rungs = [0.35, 0.7, 1.05, 1.4].map((y) => box(ladder, 0.36, 0.035, 0.05, wd, 0, y, 0));
    g.userData.parts = { top, rungs };
  },
  toys(g) {
    const items = [];
    [["#e74c3c", -0.25, 0], ["#3498db", -0.05, 0.12], ["#f1c40f", 0.15, -0.05]].forEach(([c, x, z]) => items.push(rbox(g, 0.14, 0.14, 0.14, 0.02, mat(c, { r: 0.5 }), x, 0.07, z)));
    items.push(sph(g, 0.1, mat("#2ecc71", { r: 0.4 }), 0.35, 0.1, 0.15)); const car = new THREE.Group(); car.position.set(0.05, 0, -0.25); g.add(car);
    rbox(car, 0.22, 0.08, 0.12, 0.03, mat("#9b59b6"), 0, 0.07, 0); for (const x of [-0.07, 0.07]) for (const z of [-0.06, 0.06]) { const w = cyl(car, 0.03, 0.03, 0.02, mat("#222"), x, 0.03, z, 10); w.rotation.x = PI / 2; }
    items.push(car); g.userData.parts = { items };
  },
  plush_toy(g) {
    const fur = mat("#b9805a", { r: 1 }), lt = mat("#e9c9a6", { r: 1 }), blk = mat("#222");
    sph(g, 0.15, fur, 0, 0.16, 0, 1, 1.1, 0.9); sph(g, 0.09, lt, 0, 0.16, 0.1, 1, 1.1, 0.5); const head = new THREE.Group(); head.position.y = 0.38; g.add(head);
    sph(head, 0.115, fur, 0, 0, 0); sph(head, 0.045, lt, 0, -0.02, 0.1); sph(head, 0.016, blk, 0, -0.005, 0.145); for (const x of [-0.08, 0.08]) { sph(head, 0.042, fur, x, 0.09, 0); sph(head, 0.014, blk, x * 0.55, 0.03, 0.1); }
    const armL = sph(g, 0.05, fur, -0.15, 0.22, 0.03, 0.8, 1.4, 0.8); const armR = new THREE.Group(); armR.position.set(0.14, 0.27, 0.03); g.add(armR); sph(armR, 0.05, fur, 0.02, -0.06, 0, 0.8, 1.4, 0.8);
    for (const x of [-0.08, 0.08]) sph(g, 0.06, fur, x, 0.04, 0.08, 1, 0.7, 1.2); box(g, 0.14, 0.03, 0.02, mat("#e74c3c"), 0, 0.29, 0.1);
    g.userData.parts = { head, armR };
  },
  backpack(g) {
    const c = mat("#e67e22", { r: 0.8 }); rbox(g, 0.34, 0.42, 0.18, 0.06, c, 0, 0.21, 0); rbox(g, 0.26, 0.16, 0.06, 0.03, mat("#d35400", { r: 0.8 }), 0, 0.14, 0.1);
    const flap = new THREE.Group(); flap.position.set(0, 0.42, -0.09); g.add(flap); rbox(flap, 0.34, 0.04, 0.2, 0.02, mat("#d35400", { r: 0.8 }), 0, 0, 0.1);
    for (const x of [-0.1, 0.1]) box(g, 0.04, 0.34, 0.02, mat("#444"), x, 0.25, -0.1); g.userData.parts = { flap };
  },
  globe(g) {
    cyl(g, 0.14, 0.16, 0.03, mat("#6e4b2a", WOOD), 0, 0.015, 0, 24); cyl(g, 0.02, 0.02, 0.3, mat("#c9a14a", { m: 0.8, r: 0.3 }), 0, 0.18, 0, 8);
    const tilt = new THREE.Group(); tilt.position.y = 0.52; tilt.rotation.z = 0.41; g.add(tilt);
    const tex = canvasTex(256, 128, (c, w, h) => { c.fillStyle = "#2f80c9"; c.fillRect(0, 0, w, h); c.fillStyle = "#58b45a"; for (const [x, y, rx, ry] of [[40, 45, 28, 18], [70, 85, 14, 22], [130, 40, 30, 14], [150, 75, 18, 20], [210, 50, 26, 16], [220, 95, 12, 8], [200, 30, 6, 6]]) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); } c.fillStyle = "#f4f6f7"; c.fillRect(0, 0, w, 8); c.fillRect(0, h - 8, w, 8); });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.19, 28, 18), mat("#fff", { map: tex, r: 0.5 })); ball.castShadow = true; tilt.add(ball);
    const ring = tor(tilt, 0.215, 0.01, mat("#c9a14a", { m: 0.8, r: 0.3 }), 0, 0, 0, PI); ring.rotation.z = PI / 2; ring.rotation.y = PI / 2;
    g.userData.parts = { ball };
  },
  dryer(g) {
    rbox(g, 0.62, 0.86, 0.6, 0.04, mat("#e8edf2", { r: 0.3 }), 0, 0.43, 0); box(g, 0.58, 0.1, 0.02, mat("#cfd8df"), 0, 0.78, 0.3);
    cyl(g, 0.02, 0.02, 0.02, mat("#e67e22", { e: "#e67e22", ei: 0.4 }), -0.2, 0.78, 0.31, 10).rotation.x = PI / 2;
    tor(g, 0.2, 0.03, STEEL(), 0, 0.4, 0.305); const drum = new THREE.Group(); drum.position.set(0, 0.4, 0.29); g.add(drum);
    cyl(drum, 0.19, 0.19, 0.01, mat("#3a3f44", { t: 0.7, r: 0.05 }), 0, 0, 0.01, 32).rotation.x = PI / 2;
    for (const [x, y, c] of [[-0.07, 0.04, "#9b59b6"], [0.06, -0.05, "#1abc9c"], [0.03, 0.08, "#ecf0f1"]]) box(drum, 0.1, 0.06, 0.01, mat(c), x, y, -0.005);
    g.userData.parts = { drum };
  },
  detergent(g) {
    rbox(g, 0.16, 0.26, 0.1, 0.03, mat("#2e86de", { r: 0.3 }), 0, 0.13, 0); cyl(g, 0.03, 0.03, 0.05, mat("#f39c12"), 0.04, 0.285, 0, 12); box(g, 0.12, 0.1, 0.005, mat("#fff"), 0, 0.13, 0.052);
  },
  laundry_basket(g) {
    const wk = mat("#d9b779", { r: 0.95, side: THREE.DoubleSide }); cyl(g, 0.26, 0.21, 0.4, wk, 0, 0.2, 0, 24, true); cyl(g, 0.21, 0.21, 0.02, wk, 0, 0.01, 0, 24); tor(g, 0.26, 0.02, mat("#c49a5c"), 0, 0.4, 0).rotation.x = PI / 2;
    const clothes = new THREE.Group(); g.add(clothes); [["#e74c3c", -0.08, 0.3, 0.02], ["#f1c40f", 0.07, 0.32, -0.05], ["#3498db", 0.02, 0.36, 0.08]].forEach(([c, x, y, z]) => sph(clothes, 0.1, mat(c, { r: 1 }), x, y, z, 1.2, 0.5, 1));
    g.userData.parts = { clothes };
  },
  iron(g) {
    const b = new THREE.Group(); g.add(b); rbox(b, 0.12, 0.07, 0.24, 0.03, mat("#16a085", { r: 0.35 }), 0, 0.045, 0); box(b, 0.12, 0.012, 0.24, STEEL(), 0, 0.006, 0);
    const h = tor(b, 0.07, 0.014, mat("#ecf0f1"), 0, 0.09, -0.02, PI); h.rotation.y = PI / 2; g.userData.parts = { body: b };
  },
  altar_table(g) {
    const mh = mat("#6b2318", { r: 0.45 }), gold = mat("#d4a537", { m: 0.85, r: 0.3 });
    box(g, 1.72, 0.06, 0.66, mh, 0, 0.97, 0); box(g, 1.6, 0.92, 0.56, mh, 0, 0.47, -0.02); box(g, 1.3, 0.5, 0.02, gold, 0, 0.58, 0.27);
    box(g, 1.2, 0.05, 0.5, mh, 0, 0.72, 0.62); for (const x of [-0.55, 0.55]) for (const z of [0.42, 0.82]) box(g, 0.05, 0.7, 0.05, mh, x, 0.35, z);
    box(g, 1.8, 1.7, 0.04, mat("#8e1b12", { r: 0.6 }), 0, 1.9, -0.31); const halo = cyl(g, 0.42, 0.42, 0.02, mat("#f7d774", { e: "#ffcf4a", ei: 0.35, m: 0.6, r: 0.3 }), 0, 1.75, -0.28, 40); halo.rotation.x = PI / 2;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2; const p = sph(g, 0.08, gold, Math.cos(a) * 0.14, 1.06, -0.12 + Math.sin(a) * 0.08, 1, 0.45, 0.6); p.rotation.y = -a; }
    sph(g, 0.13, gold, 0, 1.24, -0.12, 1, 1.15, 0.85); sph(g, 0.075, gold, 0, 1.45, -0.12);
    for (const x of [-0.78, 0.78]) { cyl(g, 0.09, 0.09, 0.2, mat("#e8341c", { e: "#ff4a2a", ei: 0.35 }), x, 2.35, -0.15, 16); cyl(g, 0.006, 0.006, 0.12, mat("#d4a537"), x, 2.5, -0.15, 6); }
    g.userData.parts = { halo };
  },
  incense(g) {
    const tips = []; for (const [x, rz] of [[-0.03, 0.12], [0, 0], [0.03, -0.12]]) { const s = new THREE.Group(); s.position.set(x, 0, 0); s.rotation.z = rz; g.add(s); cyl(s, 0.005, 0.005, 0.34, mat("#7b4a2a"), 0, 0.17, 0, 6); cyl(s, 0.006, 0.006, 0.08, mat("#c0392b"), 0, 0.04, 0, 6); tips.push(sph(s, 0.011, mat("#ff7a2a", { e: "#ff5a1a", ei: 1.2 }), 0, 0.345, 0)); }
    g.userData.parts = { tips };
  },
  incense_burner(g) {
    const br = mat("#8a6a2f", { m: 0.85, r: 0.35 }); cyl(g, 0.13, 0.1, 0.12, br, 0, 0.08, 0, 24); tor(g, 0.13, 0.012, br, 0, 0.14, 0).rotation.x = PI / 2; cyl(g, 0.12, 0.12, 0.01, mat("#cfc6b8", { r: 1 }), 0, 0.147, 0, 24);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * PI * 2; cyl(g, 0.015, 0.012, 0.03, br, Math.cos(a) * 0.08, 0.015, Math.sin(a) * 0.08, 8); }
  },
  candle(g) {
    const flames = []; for (const x of [-0.72, 0.72]) { cyl(g, 0.06, 0.07, 0.03, mat("#d4a537", { m: 0.85, r: 0.3 }), x, 0.015, 0, 16); cyl(g, 0.032, 0.032, 0.24, mat("#d81e1e", { r: 0.5 }), x, 0.15, 0, 16); flames.push(sph(g, 0.022, mat("#ffd36a", { e: "#ffb52a", ei: 1.0 }), x, 0.3, 0, 1, 1.8, 1)); }
    g.userData.parts = { flames };
  },
  offering_fruit(g) {
    cyl(g, 0.16, 0.12, 0.03, mat("#d4a537", { m: 0.8, r: 0.3 }), 0, 0.015, 0, 24); const fruits = new THREE.Group(); g.add(fruits); const og = mat("#f39c12", { r: 0.6 });
    for (const [x, y, z] of [[-0.06, 0.07, -0.04], [0.06, 0.07, -0.04], [0, 0.07, 0.07], [0, 0.15, 0]]) sph(fruits, 0.05, og, x, y, z);
    sph(fruits, 0.05, mat("#c0392b", { r: 0.5 }), 0.12, 0.07, 0.06); g.userData.parts = { fruits };
  },
});

// ---------- B1 地下室 ----------
Object.assign(B, {
  dehumidifier(g) {
    rbox(g, 0.4, 0.62, 0.28, 0.05, mat("#f4f6f7", { r: 0.35 }), 0, 0.31, 0); const grille = box(g, 0.3, 0.02, 0.18, mat("#9aa5ad", { m: 0.5 }), 0, 0.625, 0);
    const display = box(g, 0.14, 0.06, 0.01, mat("#103040", { e: "#3fd0ff", ei: 0.3 }), 0, 0.5, 0.142); box(g, 0.3, 0.16, 0.01, mat("#cfe8f3", { t: 0.6 }), 0, 0.16, 0.142);
    g.userData.parts = { display, grille };
  },
  treadmill(g) {
    const dk = mat("#2c3e50", { r: 0.6 }); rbox(g, 0.78, 0.14, 1.8, 0.04, dk, 0, 0.09, 0); box(g, 0.56, 0.02, 1.6, mat("#111", { r: 0.9 }), 0, 0.17, 0);
    const stripes = []; for (let i = 0; i < 8; i++) stripes.push(box(g, 0.54, 0.008, 0.04, mat("#555"), 0, 0.184, -0.75 + i * 0.2));
    for (const x of [-0.36, 0.36]) { const u = box(g, 0.05, 1.15, 0.05, STEEL("#7f8c8d"), x, 0.72, 0.8); u.rotation.x = -0.15; }
    const panel = box(g, 0.7, 0.22, 0.08, mat("#1c2833", { e: "#2ecc71", ei: 0.1 }), 0, 1.28, 0.88); panel.rotation.x = -0.5; box(g, 0.78, 0.04, 0.04, STEEL("#7f8c8d"), 0, 1.12, 0.82);
    g.userData.parts = { stripes, panel };
  },
  projector(g) {
    rbox(g, 0.36, 0.12, 0.28, 0.03, mat("#ecf0f1", { r: 0.4 }), 0, 0.06, 0); const lens = cyl(g, 0.045, 0.05, 0.04, mat("#1b2631", { e: "#9fe8ff", ei: 0.1 }), 0.08, 0.065, 0.15, 18); lens.rotation.x = PI / 2;
    box(g, 0.08, 0.01, 0.12, mat("#bdc3c7"), -0.08, 0.125, 0); g.userData.parts = { lens };
  },
  freezer(g) {
    rbox(g, 0.75, 1.6, 0.68, 0.04, mat("#eef3f7", { r: 0.35 }), 0, 0.8, 0); const inner = box(g, 0.62, 1.4, 0.02, mat("#d6f0ff", { e: "#bfe9ff", ei: 0.05 }), 0, 0.82, 0.32);
    for (const y of [0.45, 0.85, 1.2]) box(g, 0.6, 0.02, 0.5, mat("#cfd8dc", { t: 0.7 }), 0, y, 0.08); [["#f8c471", 0.53], ["#85c1e9", 0.93], ["#f5b7b1", 1.28]].forEach(([c, y]) => box(g, 0.2, 0.12, 0.2, mat(c), -0.12, y, 0.15));
    const door = new THREE.Group(); door.position.set(0.37, 0, 0.35); g.add(door); rbox(door, 0.74, 1.56, 0.06, 0.03, mat("#f7fafc", { r: 0.3 }), -0.37, 0.8, 0.03); box(door, 0.03, 0.5, 0.04, STEEL(), -0.66, 1.0, 0.08);
    g.userData.parts = { door, inner };
  },
  water_heater(g) {
    cyl(g, 0.25, 0.25, 1.2, mat("#fdfefe", { r: 0.3 }), 0, 0.75, 0, 28); cyl(g, 0.26, 0.26, 0.04, STEEL("#aab7b8"), 0, 1.36, 0, 28); cyl(g, 0.26, 0.26, 0.04, STEEL("#aab7b8"), 0, 0.17, 0, 28);
    for (const x of [-0.1, 0.1]) cyl(g, 0.025, 0.025, 1.1, STEEL(x < 0 ? "#c0392b" : "#2e86c1"), x, 1.9, 0, 10); for (const x of [-0.12, 0.12]) cyl(g, 0.03, 0.03, 0.15, STEEL("#7f8c8d"), x, 0.075, 0, 8);
    const display = box(g, 0.16, 0.1, 0.02, mat("#1c2833", { e: "#ff7b2a", ei: 0.25 }), 0, 0.95, 0.25); g.userData.parts = { display };
  },
  flashlight(g) {
    const b = cyl(g, 0.03, 0.03, 0.22, mat("#f1c40f", { r: 0.4 }), 0, 0.035, 0, 16); b.rotation.z = PI / 2; const h = cyl(g, 0.05, 0.035, 0.07, mat("#2c3e50"), 0.14, 0.05, 0, 16); h.rotation.z = PI / 2;
    const lens = cyl(g, 0.045, 0.045, 0.01, mat("#fffbe6", { e: "#fff3c4", ei: 0.2 }), 0.18, 0.05, 0, 16); lens.rotation.z = PI / 2; g.userData.parts = { lens };
  },
  // ---------- v4 新物品：24 個高頻家裡生活物品 ----------
  microwave(g) {
    rbox(g, 0.46, 0.28, 0.32, 0.02, mat("#f5f5f5", { r: 0.3 }), 0, 0.14, 0);
    const pv = new THREE.Group(); pv.position.set(-0.21, 0.14, 0.16);
    box(pv, 0.32, 0.22, 0.02, mat("#2c3e50", { r: 0.25 }), 0.16, 0, 0);
    box(pv, 0.24, 0.15, 0.024, mat("#1b2631", { r: 0.1, e: "#ffd27d", ei: 0.05 }), 0.15, 0, 0.002);
    box(pv, 0.018, 0.14, 0.022, STEEL("#d0d5da"), 0.29, 0, 0.018);
    g.add(pv);
    const panel = box(g, 0.09, 0.22, 0.015, mat("#2c3e50"), 0.17, 0.14, 0.16);
    const disp = box(g, 0.065, 0.04, 0.018, mat("#111", { e: "#4dff88", ei: 0.35 }), 0.17, 0.20, 0.164);
    for (let i = 0; i < 3; i++) box(g, 0.018, 0.018, 0.018, mat("#d5dbdb"), 0.15 + i * 0.022, 0.13, 0.164);
    const light = box(g, 0.26, 0.16, 0.22, mat("#ffe599", { e: "#ffb74d", ei: 0 }), -0.04, 0.14, 0.02);
    g.userData.parts = { door: pv, disp, light, panel };
  },
  rice_cooker(g) {
    cyl(g, 0.135, 0.145, 0.19, mat("#f7f9fa", { r: 0.3 }), 0, 0.095, 0, 24);
    cyl(g, 0.138, 0.138, 0.025, STEEL("#c8d0d8"), 0, 0.185, 0, 24);
    const lid = new THREE.Group(); lid.position.set(0, 0.195, -0.12);
    cyl(lid, 0.13, 0.138, 0.035, mat("#eef2f5", { r: 0.25 }), 0, 0.018, 0.12, 24);
    cyl(lid, 0.025, 0.025, 0.018, mat("#566573"), 0, 0.04, 0.10, 12);
    g.add(lid);
    box(g, 0.09, 0.05, 0.02, mat("#2c3e50"), 0, 0.09, 0.138);
    const led = cyl(g, 0.01, 0.01, 0.01, mat("#e74c3c", { e: "#ff5252", ei: 0.6 }), 0.02, 0.09, 0.149, 10);
    led.rotation.x = PI / 2;
    g.userData.parts = { lid, led };
  },
  kettle(g) {
    cyl(g, 0.08, 0.105, 0.20, STEEL("#dfe6ec"), 0, 0.10, 0, 20);
    cyl(g, 0.085, 0.085, 0.02, mat("#2c3e50"), 0, 0.01, 0, 20);
    cyl(g, 0.075, 0.08, 0.025, mat("#34495e"), 0, 0.21, 0, 20);
    box(g, 0.025, 0.14, 0.06, mat("#2c3e50"), -0.105, 0.11, 0);
    const spout = box(g, 0.05, 0.035, 0.03, STEEL("#cfd8df"), 0.095, 0.165, 0); spout.rotation.z = 0.45;
    g.userData.parts = { body: g };
  },
  bowl(g) {
    const b = halfSphere(g, 0.095, mat("#f8f9fa", { r: 0.2, side: THREE.DoubleSide }), 0, 0.088, 0); b.rotation.x = PI;
    cyl(g, 0.045, 0.05, 0.016, mat("#dce4ec"), 0, 0.008, 0, 16);
    cyl(g, 0.082, 0.082, 0.022, mat("#fffdf5", { r: 0.95 }), 0, 0.072, 0, 16);
    g.userData.parts = { bowl: b };
  },
  chopsticks(g) {
    box(g, 0.035, 0.012, 0.014, mat("#5dade2", { r: 0.3 }), 0.06, 0.006, 0);
    for (const dz of [-0.012, 0.012]) {
      const c = cyl(g, 0.003, 0.005, 0.22, mat("#8b5a2b", WOOD), 0, 0.015, dz, 8);
      c.rotation.z = PI / 2;
    }
    g.userData.parts = { body: g };
  },
  knife(g) {
    box(g, 0.18, 0.008, 0.048, STEEL("#dde4ea"), 0.05, 0.008, 0);
    rbox(g, 0.10, 0.018, 0.026, 0.005, mat("#2c3e50", WOOD), -0.09, 0.012, 0);
    g.userData.parts = { body: g };
  },
  cutting_board(g) {
    rbox(g, 0.36, 0.022, 0.24, 0.006, mat("#d4a373", WOOD), 0, 0.011, 0);
    cyl(g, 0.014, 0.014, 0.024, mat("#8d6e63"), -0.145, 0.011, -0.08, 12);
    for (const x of [-0.03, 0.03]) cyl(g, 0.022, 0.022, 0.012, mat("#e67e22"), x, 0.028, 0.01, 12);
    g.userData.parts = { board: g };
  },
  remote(g) {
    rbox(g, 0.055, 0.018, 0.19, 0.005, mat("#222831", { r: 0.4 }), 0, 0.009, 0);
    cyl(g, 0.008, 0.008, 0.006, mat("#e74c3c", { e: "#e74c3c", ei: 0.4 }), -0.014, 0.019, -0.068, 10);
    for (let r = 0; r < 4; r++) for (let c = -1; c <= 1; c++) box(g, 0.01, 0.005, 0.01, mat("#95a5a6"), c * 0.014, 0.019, -0.03 + r * 0.024);
    g.userData.parts = { body: g };
  },
  trash_can(g) {
    cyl(g, 0.16, 0.13, 0.38, mat("#5d6d7e", { r: 0.5 }), 0, 0.19, 0, 20);
    const lid = new THREE.Group(); lid.position.set(0, 0.38, -0.15);
    cyl(lid, 0.165, 0.165, 0.025, mat("#34495e", { r: 0.45 }), 0, 0.012, 0.15, 20);
    g.add(lid);
    g.userData.parts = { lid };
  },
  tissue_box(g) {
    rbox(g, 0.22, 0.095, 0.12, 0.01, mat("#f7dc6f", { r: 0.7 }), 0, 0.048, 0);
    box(g, 0.09, 0.004, 0.028, mat("#566573"), 0, 0.096, 0);
    const t = box(g, 0.075, 0.065, 0.012, mat("#ffffff", { r: 0.95 }), 0, 0.125, 0); t.rotation.z = 0.15;
    g.userData.parts = { tissue: t };
  },
  rug(g) {
    rbox(g, 3.0, 0.02, 2.2, 0.01, mat("#c8553d", { r: 1 }), 0, 0.016, 0);
    rbox(g, 2.6, 0.022, 1.8, 0.01, mat("#e8c07d", { r: 1 }), 0, 0.022, 0);
    g.userData.parts = { body: g };
  },
  outlet(g) {
    rbox(g, 0.12, 0.18, 0.022, 0.004, mat("#f8f9fa", { r: 0.3 }), 0, 0, 0.011);
    for (const dy of [-0.04, 0.04]) {
      box(g, 0.055, 0.042, 0.008, mat("#e5e8e8"), 0, dy, 0.022);
      for (const dx of [-0.012, 0.012]) box(g, 0.006, 0.018, 0.01, mat("#222"), dx, dy, 0.024);
    }
    g.userData.parts = { body: g };
  },
  hair_dryer(g) {
    const barrel = cyl(g, 0.036, 0.042, 0.17, mat("#f1948a", { r: 0.3 }), 0, 0.045, 0, 16); barrel.rotation.z = PI / 2;
    const nozzle = cyl(g, 0.034, 0.036, 0.03, mat("#2c3e50"), 0.095, 0.045, 0, 16); nozzle.rotation.z = PI / 2;
    const handle = cyl(g, 0.018, 0.022, 0.12, mat("#f5b7b1", { r: 0.35 }), -0.04, 0.025, 0.05, 12); handle.rotation.x = PI / 2;
    g.userData.parts = { barrel, nozzle, handle };
  },
  shampoo(g) {
    box(g, 0.24, 0.02, 0.12, STEEL("#cfd8df"), 0, 0, 0.06);
    cyl(g, 0.036, 0.04, 0.17, mat("#3498db", { r: 0.3 }), 0, 0.095, 0.06, 16);
    cyl(g, 0.012, 0.014, 0.04, mat("#ffffff"), 0, 0.195, 0.06, 12);
    box(g, 0.045, 0.012, 0.014, mat("#ffffff"), 0.018, 0.212, 0.06);
    g.userData.parts = { body: g };
  },
  soap(g) {
    rbox(g, 0.11, 0.014, 0.08, 0.004, mat("#d6eaf8", { r: 0.25 }), 0, 0.007, 0);
    rbox(g, 0.082, 0.026, 0.055, 0.01, mat("#fadbd8", { r: 0.45 }), 0, 0.024, 0);
    g.userData.parts = { body: g };
  },
  scale(g) {
    rbox(g, 0.34, 0.032, 0.34, 0.01, mat("#f8f9fa", { r: 0.2 }), 0, 0.016, 0);
    const disp = box(g, 0.12, 0.006, 0.055, mat("#1b2631", { e: "#5dade2", ei: 0.45 }), 0, 0.033, -0.095);
    g.userData.parts = { disp };
  },
  blanket(g) {
    rbox(g, 1.36, 0.14, 0.65, 0.05, mat("#f5cba7", { r: 0.95 }), 0, 0.07, 0);
    rbox(g, 1.36, 0.04, 0.12, 0.02, mat("#e59866", { r: 0.95 }), 0, 0.13, -0.24);
    g.userData.parts = { body: g };
  },
  alarm_clock(g) {
    const body = cyl(g, 0.062, 0.062, 0.045, mat("#e74c3c", { r: 0.35 }), 0, 0.075, 0, 20); body.rotation.x = PI / 2;
    const face = cyl(g, 0.052, 0.052, 0.008, mat("#ffffff"), 0, 0.075, 0.023, 20); face.rotation.x = PI / 2;
    for (const s of [-1, 1]) {
      sph(g, 0.024, STEEL("#f1c40f"), s * 0.048, 0.138, 0);
      cyl(g, 0.008, 0.01, 0.024, STEEL("#f1c40f"), s * 0.035, 0.012, 0, 8);
    }
    g.userData.parts = { body: g };
  },
  smartphone(g) {
    rbox(g, 0.078, 0.01, 0.155, 0.004, mat("#1c2833", { r: 0.2 }), 0, 0.005, 0);
    const scr = box(g, 0.068, 0.004, 0.135, mat("#2e86c1", { e: "#5dade2", ei: 0.55 }), 0, 0.011, 0);
    g.userData.parts = { screen: scr };
  },
  glasses(g) {
    const fr = mat("#2c3e50", { r: 0.3 });
    for (const s of [-1, 1]) {
      box(g, 0.052, 0.032, 0.008, fr, s * 0.036, 0.016, 0.04);
      box(g, 0.042, 0.022, 0.004, mat("#d6eaf8", { t: 0.45, r: 0.05 }), s * 0.036, 0.016, 0.04);
      box(g, 0.006, 0.006, 0.12, fr, s * 0.062, 0.022, -0.02);
    }
    box(g, 0.022, 0.006, 0.008, fr, 0, 0.02, 0.04);
    g.userData.parts = { body: g };
  },
  mop(g) {
    cyl(g, 0.014, 0.014, 1.32, mat("#5dade2", { r: 0.4 }), 0, 0.72, 0, 10);
    rbox(g, 0.28, 0.04, 0.11, 0.015, mat("#ecf0f1", { r: 0.95 }), 0, 0.03, 0);
    cyl(g, 0.14, 0.11, 0.24, mat("#3498db", { r: 0.4 }), 0.26, 0.12, 0.06, 16);
    cyl(g, 0.125, 0.125, 0.01, mat("#85c1e9", { t: 0.7 }), 0.26, 0.20, 0.06, 16);
    g.userData.parts = { body: g };
  },
  rag(g) {
    rbox(g, 0.22, 0.025, 0.18, 0.008, mat("#f4d03f", { r: 0.95 }), 0, 0.013, 0);
    rbox(g, 0.20, 0.02, 0.16, 0.006, mat("#f7dc6f", { r: 0.95 }), 0, 0.032, 0);
    g.userData.parts = { body: g };
  },
  scissors(g) {
    const bl = STEEL("#d5dbdb");
    const b1 = box(g, 0.12, 0.005, 0.014, bl, 0.04, 0.006, -0.006); b1.rotation.y = 0.12;
    const b2 = box(g, 0.12, 0.005, 0.014, bl, 0.04, 0.008, 0.006); b2.rotation.y = -0.12;
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 16), mat("#e74c3c", { r: 0.4 }));
      h.rotation.x = PI / 2; h.position.set(-0.045, 0.008, s * 0.024); g.add(h);
    }
    g.userData.parts = { b1, b2 };
  },
  doorbell(g) {
    rbox(g, 0.10, 0.16, 0.028, 0.006, mat("#2c3e50", { r: 0.3 }), 0, 0, 0.014);
    box(g, 0.072, 0.055, 0.01, mat("#1b2631", { e: "#5dade2", ei: 0.35 }), 0, 0.032, 0.028);
    const btn = cyl(g, 0.016, 0.016, 0.012, mat("#f1c40f", { e: "#f1c40f", ei: 0.4 }), 0, -0.038, 0.03, 14);
    btn.rotation.x = PI / 2;
    g.userData.parts = { btn };
  },
  // ---------- v5 新物品：路上 (10) ＋ 鄰居 (6) ----------
  traffic_light(g) {
    cyl(g, 0.08, 0.10, 4.2, STEEL("#566573"), 0, 2.1, 0, 14);
    box(g, 1.5, 0.10, 0.10, STEEL("#566573"), -0.7, 4.05, 0);
    rbox(g, 0.36, 0.96, 0.28, 0.04, mat("#2c3e50", { r: 0.4 }), -1.35, 3.85, 0);
    const red = sph(g, 0.10, mat("#e74c3c", { e: "#ff3b30", ei: 1.2 }), -1.35, 4.12, 0.13);
    const yellow = sph(g, 0.10, mat("#f1c40f", { e: "#ffd60a", ei: 0.15 }), -1.35, 3.85, 0.13);
    const green = sph(g, 0.10, mat("#2ecc71", { e: "#34c759", ei: 0.15 }), -1.35, 3.58, 0.13);
    g.userData.parts = { red, yellow, green };
  },
  crosswalk(g) {
    for (let i = -3; i <= 3; i++) box(g, 2.2, 0.025, 0.48, mat("#f8f9fa", { r: 0.85 }), 0, 0.015, i * 0.95);
    g.userData.parts = { body: g };
  },
  sidewalk(g) {
    rbox(g, 3.2, 0.06, 1.9, 0.02, mat("#d5d2c8", { r: 0.9 }), 0, 0.03, 0);
    for (const x of [-1.2, 0, 1.2]) box(g, 0.9, 0.015, 0.32, mat("#f4d03f", { r: 0.8 }), x, 0.065, 0.65);
    g.userData.parts = { body: g };
  },
  street_lamp(g) {
    cyl(g, 0.07, 0.10, 4.3, STEEL("#34495e"), 0, 2.15, 0, 14);
    box(g, 0.85, 0.07, 0.07, STEEL("#34495e"), 0.38, 4.25, 0);
    const bulb = sph(g, 0.18, mat("#fff6cc", { e: "#ffdf7e", ei: 0.7 }), 0.76, 4.10, 0);
    g.userData.parts = { bulb };
  },
  bus_stop(g) {
    // 站牌 + 候車亭 + 長椅
    cyl(g, 0.05, 0.05, 2.3, STEEL("#5d6d7e"), -1.1, 1.15, 0, 12);
    cyl(g, 0.28, 0.28, 0.05, mat("#2e86c1", { r: 0.3 }), -1.1, 2.35, 0, 20).rotation.x = PI / 2;
    box(g, 0.32, 0.42, 0.04, mat("#ffffff"), -1.1, 1.55, 0.04);
    for (const x of [-0.55, 0.85]) box(g, 0.08, 2.25, 0.08, STEEL("#5d6d7e"), x, 1.12, -0.45);
    box(g, 1.65, 0.08, 0.95, mat("#5dade2", { t: 0.5, r: 0.15 }), 0.15, 2.25, -0.1);
    box(g, 1.4, 0.9, 0.04, mat("#d6eaf8", { t: 0.35, r: 0.1 }), 0.15, 1.35, -0.45);
    rbox(g, 1.25, 0.07, 0.36, 0.02, mat("#b5895a", WOOD), 0.15, 0.46, -0.15);
    for (const x of [-0.35, 0.65]) box(g, 0.06, 0.44, 0.3, STEEL("#444"), x, 0.22, -0.15);
    g.userData.parts = { body: g };
  },
  vending_machine(g) {
    rbox(g, 1.0, 1.85, 0.62, 0.04, mat("#e74c3c", { r: 0.3 }), 0, 0.925, 0);
    box(g, 0.84, 0.95, 0.03, mat("#eaf6ff", { e: "#ffffff", ei: 0.35 }), 0, 1.28, 0.31);
    const cols = ["#2ecc71", "#3498db", "#f1c40f", "#e67e22", "#e74c3c", "#9b59b6"];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) cyl(g, 0.038, 0.038, 0.12, mat(cols[(r + c) % 6]), -0.3 + c * 0.12, 1.56 - r * 0.28, 0.33, 10);
    box(g, 0.68, 0.24, 0.06, mat("#1c2833"), 0, 0.32, 0.30);
    const can = cyl(g, 0.04, 0.04, 0.12, mat("#3498db"), 0, 0.30, 0.35, 12); can.visible = false;
    g.userData.parts = { can };
  },
  garbage_truck(g) {
    // 黃色垃圾車（車頭朝 +z）
    rbox(g, 1.75, 1.35, 1.35, 0.12, mat("#f1c40f", { r: 0.35 }), 0, 1.05, 1.35);
    box(g, 1.52, 0.58, 0.08, mat("#a9cce3", { r: 0.1, m: 0.3 }), 0, 1.32, 2.02);
    rbox(g, 1.85, 1.65, 2.75, 0.1, mat("#f7dc6f", { r: 0.4 }), 0, 1.22, -0.72);
    box(g, 1.87, 0.28, 2.6, mat("#2e86c1"), 0, 1.25, -0.72);
    for (const x of [-0.9, 0.9]) for (const z of [-1.45, 1.3]) cyl(g, 0.42, 0.42, 0.24, mat("#222"), x, 0.42, z, 18).rotation.z = PI / 2;
    g.userData.parts = { body: g };
  },
  delivery_van(g) {
    // 白色宅配車（車頭朝 +z）
    rbox(g, 1.7, 1.28, 1.25, 0.12, mat("#f8f9fa", { r: 0.3 }), 0, 0.98, 1.3);
    box(g, 1.48, 0.54, 0.08, mat("#a9cce3", { r: 0.1, m: 0.3 }), 0, 1.25, 1.92);
    rbox(g, 1.78, 1.72, 2.65, 0.08, mat("#ffffff", { r: 0.35 }), 0, 1.22, -0.68);
    box(g, 1.80, 0.35, 2.5, mat("#27ae60"), 0, 1.15, -0.68);
    for (const x of [-0.88, 0.88]) for (const z of [-1.35, 1.25]) cyl(g, 0.38, 0.38, 0.22, mat("#222"), x, 0.38, z, 18).rotation.z = PI / 2;
    g.userData.parts = { body: g };
  },
  convenience_store(g) {
    // 轉角超商（正面朝 +z，擺放時 rotY=PI 朝向馬路）
    box(g, 8.2, 3.4, 6.4, mat("#f8f9fa", { r: 0.6 }), 0, 1.7, 0);
    // 招牌色帶（綠白橘超商風）
    box(g, 8.35, 0.26, 6.55, mat("#e67e22"), 0, 3.35, 0);
    box(g, 8.35, 0.22, 6.55, mat("#2ecc71"), 0, 3.08, 0);
    box(g, 8.35, 0.18, 6.55, mat("#e74c3c"), 0, 2.86, 0);
    // 看板
    const signTex = canvasTex(256, 64, (c, w, hh) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, hh); c.fillStyle = "#1e8449"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("24H MART", w / 2, hh / 2 + 2); });
    box(g, 3.2, 0.72, 0.12, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.45 }), 0, 3.85, 3.28);
    // 落地玻璃與自動門
    box(g, 6.8, 2.35, 0.08, mat("#d6f0ff", { t: 0.42, e: "#fff7e0", ei: 0.25 }), 0, 1.25, 3.2);
    const doorL = box(g, 0.9, 2.2, 0.1, mat("#aed6f1", { t: 0.5 }), -0.45, 1.15, 3.23);
    const doorR = box(g, 0.9, 2.2, 0.1, mat("#aed6f1", { t: 0.5 }), 0.45, 1.15, 3.23);
    doorL.userData.x0 = -0.45; doorR.userData.x0 = 0.45;
    g.userData.parts = { doorL, doorR };
  },
  intersection(g) {
    // v6 完整十字路口（中心 = 主幹道 × 南北支道 x[16,21]）：四面斑馬線＋停止線＋車道箭頭＋號誌＋行人號誌＋路名牌
    const W = mat("#f8f9fa", { r: 0.85 }), Y = mat("#f4c430", { r: 0.8 }), TAC = mat("#f2c230", { r: 0.9 });
    const pole = STEEL("#4f5b66"), caseM = mat("#2c3e50", { r: 0.4 });
    const box0 = (w, hh, d, m, x, y, z, ry = 0) => { const b = box(g, w, hh, d, m, x, y, z); b.rotation.y = ry; return b; };
    // 四面斑馬線：東西兩側跨越主幹道（直條沿 z）、南北兩側跨越支道（直條沿 x）
    for (const x of [-5.7, 5.7]) for (let i = -3; i <= 3; i++) box(g, 2.4, 0.025, 0.5, W, x, 0.012, i * 1.05);
    for (const z of [-5.0, 5.0]) for (let i = -2; i <= 2; i++) box(g, 0.46, 0.025, 2.2, W, i * 0.92, 0.012, z);
    // 停止線（各入口車道，斑馬線外側）
    box(g, 0.3, 0.022, 3.6, W, -7.35, 0.011, 1.9); box(g, 0.3, 0.022, 3.6, W, 7.35, 0.011, -1.9);
    box(g, 2.3, 0.022, 0.3, W, -1.15, 0.011, -6.55); box(g, 2.3, 0.022, 0.3, W, 1.15, 0.011, 6.55);
    // 中央黃線延伸到停止線
    box(g, 3.0, 0.02, 0.12, Y, -9.2, 0.01, 0); box(g, 3.0, 0.02, 0.12, Y, 9.2, 0.01, 0);
    box(g, 0.12, 0.02, 3.0, Y, 0, 0.01, -8.4); box(g, 0.12, 0.02, 0.1 + 3.0, Y, 0, 0.01, 8.4);
    // 車道箭頭：直行＋右轉／左轉（shaft + 三角形箭頭 + 轉彎分支）
    // 車道箭頭：直行＋轉彎，合併成單一平面造型（shaft 沿 +v 前進方向，turn 分支往側邊）
    const arrowGeo = (turn) => {
      if (!turn) return [[-0.11, -0.95], [0.11, -0.95], [0.11, 0.25], [0.38, 0.25], [0, 0.9], [-0.38, 0.25], [-0.11, 0.25]];
      const P = [[-0.11, -0.95], [0.11, -0.95], [0.11, -0.32], [0.5, -0.32], [0.5, -0.55], [0.95, -0.2], [0.5, 0.15], [0.5, -0.08],
        [0.11, -0.08], [0.11, 0.25], [0.38, 0.25], [0, 0.9], [-0.38, 0.25], [-0.11, 0.25]];
      return turn > 0 ? P : P.map(([u, v]) => [-u, v]).reverse();
    };
    const arrow = (x, z, dir, turn) => {
      const s = new THREE.Shape(); arrowGeo(turn).forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v))); s.closePath();
      const gg = new THREE.ShapeGeometry(s); gg.rotateX(PI / 2);
      const m = new THREE.Mesh(gg, mat("#f8f9fa", { r: 0.85, side: THREE.DoubleSide })); m.position.set(x, 0.013, z); m.rotation.y = dir; g.add(m);
    };
    arrow(-9.4, 1.9, -PI / 2, 1);   // 由東往西車道（主幹道南側）
    arrow(9.4, -1.9, PI / 2, 1);    // 由西往東車道（主幹道北側）
    arrow(-1.15, -8.4, 0, -1);      // 由北往南
    arrow(1.15, 8.4, PI, -1);       // 由南往北
    // 路口四角黃色導盲磚
    for (const [x, z, ry] of [[-2.95, -4.45, 0], [2.95, -4.45, 0], [-2.95, 4.45, 0], [2.95, 4.45, 0]]) {
      for (let i = -2; i <= 2; i++) box(g, 0.16, 0.03, 0.55, TAC, x + i * 0.22, 0.012, z);
    }
    for (const [x, z] of [[-3.05, -4.5], [3.05, -4.5], [-3.05, 4.5], [3.05, 4.5]]) for (let i = -2; i <= 2; i++) box(g, 0.5, 0.03, 0.16, TAC, x, 0.013, z + i * 0.22);
    // 號誌：車輛號誌（橫桿）＋行人號誌
    const veh = (x, z, armDx, face) => {
      cyl(g, 0.07, 0.09, 4.4, pole, x, 2.2, z, 12);
      box(g, Math.abs(armDx) + 0.1, 0.09, 0.09, pole, x + armDx / 2, 4.25, z);
      const hx = x + armDx; const hg = rbox(g, 1.0, 0.36, 0.26, 0.04, caseM, hx, 4.05, z);
      const cols = face > 0 ? [["#e74c3c", "#ff3b30", 0.25], ["#f1c40f", "#ffd60a", 0.2], ["#2ecc71", "#34c759", 1.4]] : [["#2ecc71", "#34c759", 1.4], ["#f1c40f", "#ffd60a", 0.2], ["#e74c3c", "#ff3b30", 0.25]];
      cols.forEach(([c, e, ei], i) => sph(g, 0.11, mat(c, { e, ei }), hx - 0.32 + i * 0.32, 4.05, z + face * 0.13));
      return hg;
    };
    const ped = (x, z, face) => { // face: +1 朝 +z, -1 朝 -z（行人號誌面向斑馬線）
      box(g, 0.3, 0.62, 0.2, caseM, x, 2.75, z);
      box(g, 0.2, 0.22, 0.02, mat("#e74c3c", { e: "#ff4d4f", ei: face > 0 ? 0.2 : 1.3 }), x, 2.9, z + face * 0.105);
      box(g, 0.2, 0.22, 0.02, mat("#2ecc71", { e: "#34c759", ei: face > 0 ? 1.4 : 0.2 }), x, 2.6, z + face * 0.105);
    };
    veh(-3.3, -4.6, 2.6, 1);   // 西北角：橫桿伸向東，號誌面朝南（給由北來？）→ 面朝 +z
    veh(3.3, 4.6, -2.6, -1);   // 東南角：面朝 -z
    ped(-3.3, -4.45, 1);
    ped(3.3, 4.45, -1);
    // 行人號誌改為面向東西向斑馬線：另立兩支朝 ±x
    for (const [x, z, f] of [[-3.05, 4.6, -1], [3.05, -4.6, 1]]) {
      box(g, 0.2, 0.62, 0.3, caseM, x, 2.75, z);
      box(g, 0.02, 0.22, 0.2, mat("#2ecc71", { e: "#34c759", ei: 1.4 }), x + f * 0.105, 2.6, z);
      box(g, 0.02, 0.22, 0.2, mat("#e74c3c", { e: "#ff4d4f", ei: 0.2 }), x + f * 0.105, 2.9, z);
    }
    // 西南角：路名方向指示牌（藍／綠）
    cyl(g, 0.06, 0.07, 3.3, pole, -3.4, 1.65, 4.7, 12);
    const nm = (txt, bg) => canvasTex(256, 64, (c, w, hh) => { c.fillStyle = bg; c.fillRect(0, 0, w, hh); c.strokeStyle = "#fff"; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, hh - 8); c.fillStyle = "#fff"; c.font = "bold 38px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, hh / 2 + 1); });
    box(g, 1.5, 0.36, 0.06, mat("#fff", { map: nm("さくら通り", "#2e86c1") }), -3.4, 3.05, 4.7);
    const s2 = box(g, 0.06, 0.36, 1.3, mat("#fff", { map: nm("みどり通り", "#27ae60") }), -3.4, 2.62, 4.7);
    g.userData.parts = { body: g };
  },
  left_neighbor(g) {
    // 左鄰居家（奶油牆＋赤陶屋頂＋前院草坪）
    box(g, 8.2, 5.2, 7.6, mat("#f6ead7", { r: 0.8 }), 0, 2.6, 0);
    const r1 = box(g, 8.6, 0.25, 4.4, mat("#c05a3e", { r: 0.75 }), 0, 5.75, -1.9); r1.rotation.x = -0.32; const r2 = box(g, 8.6, 0.25, 4.4, mat("#c05a3e", { r: 0.75 }), 0, 5.75, 1.9); r2.rotation.x = 0.32; box(g, 8.3, 0.9, 0.4, mat("#c05a3e", { r: 0.75 }), 0, 5.95, 0);
    box(g, 1.25, 2.2, 0.1, mat("#7e4f2d", WOOD), 0, 1.1, 3.82);
    for (const x of [-2.4, 2.4]) for (const y of [1.6, 3.9]) box(g, 1.35, 1.1, 0.08, mat("#cde7f7", { e: "#fff4d2", ei: 0.2 }), x, y, 3.82);
    box(g, 8.4, 0.2, 4.4, mat("#68aa60", { r: 1 }), 0, -0.1, 6.2);
    box(g, 1.4, 0.04, 4.4, mat("#d2ccc0"), 0, 0.02, 6.2);
    g.userData.parts = { body: g };
  },
  right_neighbor(g) {
    // 右鄰居家（鼠尾草藍灰牆＋深板岩屋頂＋前院）
    box(g, 7.8, 5.0, 7.6, mat("#dce6e2", { r: 0.8 }), 0, 2.5, 0);
    const r1 = box(g, 8.2, 0.25, 4.4, mat("#4a5d6e", { r: 0.75 }), 0, 5.55, -1.9); r1.rotation.x = -0.32; const r2 = box(g, 8.2, 0.25, 4.4, mat("#4a5d6e", { r: 0.75 }), 0, 5.55, 1.9); r2.rotation.x = 0.32; box(g, 7.9, 0.9, 0.4, mat("#4a5d6e", { r: 0.75 }), 0, 5.75, 0);
    box(g, 1.25, 2.2, 0.1, mat("#4e342e", WOOD), 0, 1.1, 3.82);
    for (const x of [-2.2, 2.2]) for (const y of [1.6, 3.8]) box(g, 1.3, 1.05, 0.08, mat("#cde7f7", { e: "#fff4d2", ei: 0.2 }), x, y, 3.82);
    box(g, 8.0, 0.2, 4.4, mat("#62a35c", { r: 1 }), 0, -0.1, 6.2);
    box(g, 1.4, 0.04, 4.4, mat("#d2ccc0"), 0, 0.02, 6.2);
    g.userData.parts = { body: g };
  },
  across_neighbor(g) {
    // 對面鄰居家（暖黃色牆＋磚紅屋頂，正面朝 +z，擺放 rotY=PI 朝向我家）
    box(g, 9.2, 5.0, 7.2, mat("#f9e7b8", { r: 0.8 }), 0, 2.5, 0);
    const r1 = box(g, 9.6, 0.25, 4.2, mat("#a94438", { r: 0.75 }), 0, 5.55, -1.8); r1.rotation.x = -0.32; const r2 = box(g, 9.6, 0.25, 4.2, mat("#a94438", { r: 0.75 }), 0, 5.55, 1.8); r2.rotation.x = 0.32; box(g, 9.3, 0.9, 0.4, mat("#a94438", { r: 0.75 }), 0, 5.75, 0);
    box(g, 1.3, 2.2, 0.1, mat("#6d4c41", WOOD), 0, 1.1, 3.62);
    for (const x of [-2.7, 2.7]) for (const y of [1.6, 3.8]) box(g, 1.45, 1.05, 0.08, mat("#cde7f7", { e: "#fff4d2", ei: 0.2 }), x, y, 3.62);
    box(g, 9.4, 0.2, 3.4, mat("#68aa60", { r: 1 }), 0, -0.1, 5.4);
    box(g, 1.5, 0.04, 3.4, mat("#d2ccc0"), 0, 0.02, 5.4);
    g.userData.parts = { body: g };
  },
  neighbor_dog(g) {
    // 可愛柴犬小狗（正面朝 +z）
    const fur = mat("#d99148", { r: 0.9 }), belly = mat("#f6e7d0", { r: 0.9 });
    rbox(g, 0.34, 0.30, 0.62, 0.08, fur, 0, 0.34, 0);
    rbox(g, 0.26, 0.12, 0.45, 0.04, belly, 0, 0.22, 0.03);
    const head = new THREE.Group(); head.position.set(0, 0.54, 0.30);
    rbox(head, 0.30, 0.28, 0.28, 0.08, fur, 0, 0, 0);
    rbox(head, 0.16, 0.12, 0.14, 0.04, belly, 0, -0.04, 0.14);
    sph(head, 0.03, mat("#222"), 0, -0.01, 0.22);
    for (const s of [-1, 1]) {
      sph(head, 0.024, mat("#1a1a1a"), s * 0.075, 0.04, 0.13);
      cone(head, 0.055, 0.11, fur, s * 0.10, 0.17, -0.02, 4);
    }
    g.add(head);
    for (const x of [-0.11, 0.11]) for (const z of [-0.20, 0.20]) cyl(g, 0.045, 0.04, 0.24, fur, x, 0.12, z, 10);
    const tail = new THREE.Group(); tail.position.set(0, 0.44, -0.30);
    const tm = cyl(tail, 0.035, 0.045, 0.26, fur, 0, 0.10, -0.06, 10); tm.rotation.x = -0.5;
    g.add(tail);
    g.userData.parts = { head, tail };
  },
  trash_station(g) {
    // 社區垃圾分類站（鐵架＋藍網＋三色分類桶＋垃圾袋）
    box(g, 2.2, 0.08, 1.1, mat("#bdc3c7", { r: 0.9 }), 0, 0.04, 0);
    box(g, 2.1, 0.9, 0.04, mat("#5dade2", { t: 0.55 }), 0, 0.52, -0.5);
    for (const [x, col] of [[-0.65, "#2ecc71"], [0, "#3498db"], [0.65, "#e67e22"]]) {
      rbox(g, 0.48, 0.68, 0.46, 0.04, mat(col, { r: 0.5 }), x, 0.42, -0.05);
      rbox(g, 0.52, 0.08, 0.50, 0.02, mat("#2c3e50"), x, 0.78, -0.05);
    }
    sph(g, 0.22, mat("#ecf0f1", { r: 0.7 }), 0.25, 0.26, 0.32);
    g.userData.parts = { body: g };
  },
  supermarket(g) {
    // 動態品牌超市（可自動開屋頂的透視室內空間；JA: LAWSON / ID: Indomaret / EN: SUPERMARKET）
    const W = 8.2, H0 = 3.2, D = 6.4, t = 0.16;
    const wallM = mat("#f8f9fa", { r: 0.65 }), floorM = mat("#f3efe6", { r: 0.9 });
    box(g, W, 0.12, D, floorM, 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    for (const x of [-W / 2 + 0.45, W / 2 - 0.45]) box(g, 0.9, H0, t, wallM, x, H0 / 2, D / 2 - t / 2);
    box(g, W, 0.72, 0.22, wallM, 0, H0 - 0.36, D / 2 - 0.08);
    // 正面招牌色帶（掛在正面簷口，開屋頂時一樣看得到品牌）
    const sTop = box(g, W + 0.18, 0.24, 0.28, mat("#0068b7"), 0, H0 + 0.12, D / 2 - 0.02);
    const sMid = box(g, W + 0.18, 0.18, 0.28, mat("#ffffff"), 0, H0 - 0.09, D / 2 - 0.02);
    const sBot = box(g, W + 0.18, 0.16, 0.28, mat("#e60012"), 0, H0 - 0.26, D / 2 - 0.02);
    const mkSign = (bg, fg, title, sub, bar) => canvasTex(320, 88, (c, w, hh) => {
      c.fillStyle = bg; c.fillRect(0, 0, w, hh);
      if (bar) { c.fillStyle = bar; c.fillRect(0, hh - 14, w, 14); }
      c.strokeStyle = "#ffffff"; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, hh - 8);
      c.fillStyle = fg; c.font = "bold 40px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(title, w / 2, sub ? hh / 2 - 8 : hh / 2 + 1);
      if (sub) { c.font = "bold 16px sans-serif"; c.fillText(sub, w / 2, hh - 22); }
    });
    const brands = {
      ja: { tex: mkSign("#0068b7", "#ffffff", "LAWSON", "STATION", "#e60012"), c: ["#0068b7", "#ffffff", "#e60012"] },
      id: { tex: mkSign("#0054a6", "#ffffff", "Indomaret", null, "#ffd200"), c: ["#ed1c24", "#0054a6", "#ffd200"] },
      en: { tex: mkSign("#1b8a4b", "#ffffff", "SUPERMARKET", "FRESH MART", "#f39c12"), c: ["#1b8a4b", "#ffffff", "#f39c12"] },
    };
    const signM = mat("#ffffff", { map: brands.ja.tex, emap: brands.ja.tex, e: "#ffffff", ei: 0.45 });
    const signMesh = box(g, 4.4, 0.96, 0.16, signM, 0, H0 + 0.72, D / 2 + 0.04);
    box(g, 6.4, 2.35, 0.06, mat("#d6f0ff", { t: 0.35, e: "#fff7e0", ei: 0.18 }), 0, 1.25, D / 2 - 0.08);
    const doorL = box(g, 0.9, 2.2, 0.08, mat("#aed6f1", { t: 0.45 }), -0.45, 1.15, D / 2 - 0.04);
    const doorR = box(g, 0.9, 2.2, 0.08, mat("#aed6f1", { t: 0.45 }), 0.45, 1.15, D / 2 - 0.04);
    doorL.userData.x0 = -0.45; doorR.userData.x0 = 0.45;
    const roof = new THREE.Group(); g.add(roof);
    const rTop = box(roof, W + 0.18, 0.24, D + 0.14, mat("#0068b7"), 0, H0 + 0.12, 0);
    g.userData.roofGroup = roof;
    g.userData.setBrand = (lang) => {
      const b = brands[lang] || brands.en;
      signMesh.material.map = b.tex; signMesh.material.emissiveMap = b.tex; signMesh.material.needsUpdate = true;
      [sTop, sMid, sBot].forEach((m, i) => { m.material.color.set(b.c[i]); if (m.userData.base) m.userData.base.set(b.c[i]); });
      rTop.material.color.set(b.c[0]); if (rTop.userData.base) rTop.userData.base.set(b.c[0]);
    };
    g.userData.parts = { doorL, doorR };
  },
  cafe(g) {
    const W = 6.0, H0 = 3.1, D = 5.2, t = 0.15;
    const wallM = mat("#f5e6d3", { r: 0.78 });
    box(g, W, 0.12, D, mat("#d7b899", { r: 0.88 }), 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    box(g, W, 0.75, t, wallM, 0, H0 - 0.375, D / 2 - t / 2);
    const awnTex = canvasTex(128, 64, (c, w, hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#fdf2e9" : "#8d4925"; c.fillRect(i * 16, 0, 16, hh); } });
    const awn = box(g, 5.4, 0.12, 1.1, mat("#fff", { map: awnTex }), 0, 2.45, 3.0); awn.rotation.x = 0.28;
    const signTex = canvasTex(256, 64, (c, w, hh) => { c.fillStyle = "#4e342e"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ffe0b2"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CAFE", w / 2, hh / 2 + 2); });
    box(g, 2.8, 0.66, 0.12, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.4 }), 0, 3.65, 2.66);
    box(g, 4.6, 2.0, 0.06, mat("#ffecc7", { t: 0.35, e: "#ffdf9e", ei: 0.2 }), 0, 1.15, 2.54);
    for (const x of [-1.5, 1.4]) { cyl(g, 0.5, 0.5, 0.06, mat("#8d6e63", WOOD), x, 0.72, 1.2, 16); cyl(g, 0.05, 0.06, 0.68, STEEL("#444"), x, 0.36, 1.2, 10); }
    const roof = new THREE.Group(); g.add(roof);
    box(roof, W + 0.2, 0.3, D + 0.2, mat("#5d4037", { r: 0.7 }), 0, H0 + 0.15, 0);
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },
  bakery(g) {
    const W = 5.6, H0 = 3.1, D = 5.2, t = 0.15;
    const wallM = mat("#fdf3dc", { r: 0.8 });
    box(g, W, 0.12, D, mat("#f3e5c8", { r: 0.9 }), 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    box(g, W, 0.75, t, wallM, 0, H0 - 0.375, D / 2 - t / 2);
    const awnTex = canvasTex(128, 64, (c, w, hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#fff8e7" : "#d35400"; c.fillRect(i * 16, 0, 16, hh); } });
    const awn = box(g, 5.0, 0.12, 1.05, mat("#fff", { map: awnTex }), 0, 2.45, 2.98); awn.rotation.x = 0.28;
    const signTex = canvasTex(256, 64, (c, w, hh) => { c.fillStyle = "#b9770e"; c.fillRect(0, 0, w, hh); c.fillStyle = "#fff8e7"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BAKERY", w / 2, hh / 2 + 2); });
    box(g, 2.8, 0.66, 0.12, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.4 }), 0, 3.65, 2.66);
    box(g, 4.0, 1.9, 0.06, mat("#fff2cc", { t: 0.35 }), 0, 1.15, 2.54);
    const roof = new THREE.Group(); g.add(roof);
    box(roof, W + 0.2, 0.38, D + 0.2, mat("#b9770e", { r: 0.7 }), 0, H0 + 0.19, 0);
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },
  clinic(g) {
    const W = 6.4, H0 = 3.5, D = 6.0, t = 0.16;
    const wallM = mat("#f8fafc", { r: 0.65 });
    box(g, W, 0.12, D, mat("#eaf2f8", { r: 0.85 }), 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    box(g, W, 0.9, t, wallM, 0, H0 - 0.45, D / 2 - t / 2);
    const signTex = canvasTex(256, 72, (c, w, hh) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, hh); c.fillStyle = "#e74c3c"; c.fillRect(22, 16, 12, 40); c.fillRect(8, 30, 40, 12); c.fillStyle = "#1b4f72"; c.font = "bold 36px sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("CLINIC", 64, hh / 2 + 2); });
    box(g, 3.4, 0.82, 0.14, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.45 }), 0, H0 + 0.55, D / 2 + 0.04);
    box(g, 4.4, 2.25, 0.06, mat("#d6f0ff", { t: 0.35 }), 0, 1.15, D / 2 - 0.06);
    box(g, 3.0, 0.14, 1.0, mat("#5dade2"), 0, 2.45, D / 2 + 0.45);
    const roof = new THREE.Group(); g.add(roof);
    box(roof, W + 0.2, 0.3, D + 0.2, mat("#d6eaf8", { r: 0.6 }), 0, H0 + 0.15, 0);
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },
  pharmacy(g) {
    const W = 5.2, H0 = 3.2, D = 5.6, t = 0.15;
    const wallM = mat("#f4fbf7", { r: 0.7 });
    box(g, W, 0.12, D, mat("#e8f8f0", { r: 0.85 }), 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    box(g, W, 0.8, t, wallM, 0, H0 - 0.4, D / 2 - t / 2);
    const signTex = canvasTex(256, 72, (c, w, hh) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, hh); c.fillStyle = "#27ae60"; c.fillRect(20, 16, 12, 40); c.fillRect(6, 30, 40, 12); c.fillStyle = "#196f3d"; c.font = "bold 30px sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText("PHARMACY", 58, hh / 2 + 2); });
    box(g, 3.2, 0.76, 0.14, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.45 }), 0, H0 + 0.55, D / 2 + 0.04);
    box(g, 3.8, 2.1, 0.06, mat("#d5f5e3", { t: 0.35 }), 0, 1.15, D / 2 - 0.06);
    const roof = new THREE.Group(); g.add(roof);
    box(roof, W + 0.2, 0.32, D + 0.2, mat("#27ae60", { r: 0.55 }), 0, H0 + 0.16, 0);
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },
  station(g) {
    const W = 9.2, H0 = 3.2, D = 5.2, t = 0.16;
    const wallM = mat("#edf2f7", { r: 0.7 });
    box(g, W, 0.12, D, mat("#e2e8f0", { r: 0.85 }), 0, 0.06, 0.4);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0.4);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0.4);
    box(g, W, 0.78, t, wallM, 0, H0 - 0.39, 3.0 - t / 2);
    const signTex = canvasTex(320, 72, (c, w, hh) => { c.fillStyle = "#1a5276"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ffffff"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("駅  STATION", w / 2, hh / 2 + 2); });
    box(g, 4.2, 0.84, 0.16, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.45 }), 0, 3.45, 3.1);
    box(g, 5.2, 0.14, 1.2, mat("#5d6d7e"), 0, 2.55, 3.55);
    box(g, 11.4, 0.42, 2.0, mat("#bdc3c7", { r: 0.9 }), 0, 0.21, -3.2);
    box(g, 11.4, 0.03, 0.24, mat("#f4d03f"), 0, 0.43, -4.0);
    for (const z of [-4.6, -5.3]) box(g, 13.0, 0.08, 0.1, STEEL("#555"), 0, 0.04, z);
    const roof = new THREE.Group(); g.add(roof);
    const r1 = box(roof, 9.6, 0.26, 3.4, mat("#2c3e50", { r: 0.65 }), 0, 3.85, -0.8); r1.rotation.x = -0.32;
    const r2 = box(roof, 9.6, 0.26, 3.4, mat("#2c3e50", { r: 0.65 }), 0, 3.85, 1.6); r2.rotation.x = 0.32;
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },
  park(g) {
    box(g, 9.2, 0.18, 8.4, mat("#6ab04c", { r: 0.95 }), 0, -0.05, 0);
    box(g, 1.6, 0.04, 8.4, mat("#d5cfc3", { r: 0.9 }), 0, 0.05, 0);
    box(g, 9.2, 0.04, 1.6, mat("#d5cfc3", { r: 0.9 }), 0, 0.05, 0);
    for (const [x, z, s] of [[3.2, -2.6, 1.05], [-3.4, -3.1, 0.85], [3.3, 3.2, 0.9]]) {
      cyl(g, 0.16 * s, 0.22 * s, 1.5 * s, mat("#7e5109", WOOD), x, 0.75 * s, z, 10);
      sph(g, 0.95 * s, mat("#27ae60", { r: 0.9 }), x, 2.0 * s, z);
    }
    box(g, 1.9, 0.1, 0.55, mat("#a0522d", WOOD), 1.8, 0.52, -0.1);
    box(g, 1.9, 0.45, 0.08, mat("#a0522d", WOOD), 1.8, 0.82, -0.35);
    g.userData.parts = { body: g };
  },
  post_office(g) {
    const W = 5.8, H0 = 3.2, D = 5.0, t = 0.15;
    const wallM = mat("#fef9ef", { r: 0.78 });
    box(g, W, 0.12, D, mat("#f5efe2", { r: 0.9 }), 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    box(g, W, 0.78, t, wallM, 0, H0 - 0.39, D / 2 - t / 2);
    const signTex = canvasTex(256, 72, (c, w, hh) => { c.fillStyle = "#e74c3c"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ffffff"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("〒 POST", w / 2, hh / 2 + 2); });
    box(g, 3.0, 0.76, 0.14, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.45 }), 0, H0 + 0.55, D / 2 + 0.04);
    box(g, 4.0, 2.1, 0.06, mat("#d6eaf8", { t: 0.35 }), 0, 1.15, D / 2 - 0.06);
    const roof = new THREE.Group(); g.add(roof);
    box(roof, W + 0.2, 0.34, D + 0.2, mat("#e74c3c", { r: 0.6 }), 0, H0 + 0.17, 0);
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },
  bank_atm(g) {
    const W = 5.4, H0 = 3.4, D = 5.0, t = 0.15;
    const wallM = mat("#eef3f8", { r: 0.65 });
    box(g, W, 0.12, D, mat("#e5ecf4", { r: 0.85 }), 0, 0.06, 0);
    box(g, W, H0, t, wallM, 0, H0 / 2, -D / 2 + t / 2);
    box(g, t, H0, D, wallM, -W / 2 + t / 2, H0 / 2, 0);
    box(g, t, H0, D, wallM, W / 2 - t / 2, H0 / 2, 0);
    box(g, W, 0.82, t, wallM, 0, H0 - 0.41, D / 2 - t / 2);
    const signTex = canvasTex(256, 72, (c, w, hh) => { c.fillStyle = "#1f4e78"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ffffff"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BANK · ATM", w / 2, hh / 2 + 2); });
    box(g, 3.4, 0.78, 0.14, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.45 }), 0, H0 + 0.55, D / 2 + 0.04);
    box(g, 3.8, 2.2, 0.06, mat("#cde5f7", { t: 0.35 }), -0.4, 1.15, D / 2 - 0.06);
    const roof = new THREE.Group(); g.add(roof);
    box(roof, W + 0.2, 0.36, D + 0.2, mat("#1f4e78", { r: 0.55 }), 0, H0 + 0.18, 0);
    g.userData.roofGroup = roof;
    g.userData.parts = { body: g };
  },

  // ---- 29 個街區室內與設施 3D 物件 ----
  shopping_basket(g) {
    for (let i = 0; i < 3; i++) rbox(g, 0.62, 0.24, 0.44, 0.04, mat("#2e86c1", { r: 0.5 }), 0, 0.24 + i * 0.16, 0);
    box(g, 0.58, 0.05, 0.05, mat("#f4d03f"), 0, 0.72, 0.16);
    hit(g, 0.9, 0.9, 0.8, 0, 0.45, 0);
    g.userData.parts = { body: g };
  },
  cash_register(g) {
    box(g, 1.65, 0.9, 0.75, mat("#ecf0f1", { r: 0.6 }), 0, 0.45, 0);
    box(g, 1.7, 0.06, 0.8, mat("#34495e", { r: 0.5 }), 0, 0.92, 0);
    rbox(g, 0.48, 0.38, 0.32, 0.03, mat("#2c3e50", { r: 0.4 }), -0.15, 1.14, 0);
    box(g, 0.36, 0.22, 0.03, mat("#85c1e9", { e: "#5dade2", ei: 0.7 }), -0.15, 1.18, 0.16);
    g.userData.parts = { body: g };
  },
  bento(g) {
    box(g, 1.7, 1.25, 0.7, mat("#f4f6f7", { r: 0.6 }), 0, 0.625, 0);
    for (const [x, c1, c2] of [[-0.42, "#e74c3c", "#f9e79f"], [0.0, "#e67e22", "#abebc6"], [0.42, "#c0392b", "#f7dc6f"]]) {
      rbox(g, 0.36, 0.1, 0.28, 0.02, mat("#2c3e50"), x, 1.31, 0.05);
      box(g, 0.14, 0.04, 0.2, mat(c1), x - 0.08, 1.37, 0.05);
      box(g, 0.14, 0.04, 0.2, mat(c2), x + 0.08, 1.37, 0.05);
    }
    g.userData.parts = { body: g };
  },
  onigiri(g) {
    box(g, 1.5, 1.15, 0.7, mat("#fdfefe", { r: 0.6 }), 0, 0.575, 0);
    for (const x of [-0.38, 0, 0.38]) {
      cone(g, 0.16, 0.26, mat("#ffffff", { r: 0.85 }), x, 1.3, 0.05);
      box(g, 0.18, 0.12, 0.18, mat("#1e272e", { r: 0.9 }), x, 1.23, 0.05);
    }
    g.userData.parts = { body: g };
  },
  drink_cooler(g) {
    box(g, 4.6, 2.2, 0.75, mat("#d6eaf8", { r: 0.35 }), 0, 1.1, 0);
    const door = box(g, 4.3, 1.85, 0.05, mat("#aed6f1", { t: 0.42, e: "#e8f8ff", ei: 0.35 }), 0, 1.15, 0.38);
    const cols = ["#2ecc71", "#e74c3c", "#f39c12", "#3498db", "#9b59b6", "#1abc9c"];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) cyl(g, 0.09, 0.09, 0.34, mat(cols[(i + r) % 6]), -1.75 + i * 0.7, 0.55 + r * 0.56, 0.12, 10);
    g.userData.parts = { door };
  },
  receipt(g) {
    rbox(g, 0.28, 0.2, 0.26, 0.03, mat("#2c3e50"), 0, 0.1, 0);
    const paper = box(g, 0.16, 0.38, 0.02, mat("#ffffff", { e: "#f8f9fa", ei: 0.2 }), 0, 0.35, 0.02); paper.rotation.x = 0.22;
    hit(g, 0.65, 0.7, 0.65, 0, 0.3, 0);
    g.userData.parts = { paper };
  },
  coffee(g) {
    cyl(g, 0.13, 0.1, 0.22, mat("#ffffff", { r: 0.3 }), 0, 0.12, 0, 14);
    cyl(g, 0.11, 0.11, 0.02, mat("#4e342e"), 0, 0.22, 0, 14);
    cyl(g, 0.18, 0.18, 0.02, mat("#ecf0f1"), 0, 0.01, 0, 14);
    hit(g, 0.65, 0.6, 0.65, 0, 0.2, 0);
    g.userData.parts = { body: g };
  },
  menu(g) {
    const p1 = box(g, 0.3, 0.42, 0.03, mat("#6e2c00", WOOD), -0.14, 0.22, 0); p1.rotation.y = 0.35;
    const p2 = box(g, 0.3, 0.42, 0.03, mat("#fef5e7"), 0.14, 0.22, 0); p2.rotation.y = -0.35;
    hit(g, 0.75, 0.65, 0.65, 0, 0.25, 0);
    g.userData.parts = { body: g };
  },
  cafe_counter(g) {
    box(g, 3.6, 0.98, 0.85, mat("#7e5109", WOOD), 0, 0.49, 0);
    box(g, 3.7, 0.08, 0.92, mat("#f5e6d3"), 0, 1.0, 0);
    rbox(g, 0.65, 0.52, 0.48, 0.04, STEEL("#7f8c8d"), -0.9, 1.3, 0);
    rbox(g, 0.85, 0.45, 0.48, 0.04, mat("#d6f0ff", { t: 0.48 }), 0.75, 1.26, 0.05);
    g.userData.parts = { body: g };
  },
  bread(g) {
    box(g, 1.8, 1.4, 0.75, mat("#b9770e", WOOD), 0, 0.7, 0);
    for (const y of [0.85, 1.45]) for (const x of [-0.55, 0, 0.55]) sph(g, 0.2, mat("#e59866", { r: 0.85 }), x, y, 0.12, 1.25, 0.65, 0.9);
    g.userData.parts = { body: g };
  },
  cake(g) {
    box(g, 1.7, 0.9, 0.85, mat("#fdf2e9", { r: 0.6 }), 0, 0.45, 0);
    box(g, 1.65, 0.7, 0.8, mat("#d6f0ff", { t: 0.42 }), 0, 1.25, 0);
    cyl(g, 0.28, 0.28, 0.24, mat("#fff5f5"), -0.38, 1.08, 0, 16);
    sph(g, 0.08, mat("#e74c3c"), -0.38, 1.24, 0);
    cyl(g, 0.26, 0.26, 0.24, mat("#5d4037"), 0.38, 1.08, 0, 16);
    g.userData.parts = { body: g };
  },
  doctor(g) {
    box(g, 1.6, 0.78, 0.8, mat("#f8f9fa", { r: 0.6 }), 0, 0.39, 0.45);
    cyl(g, 0.2, 0.24, 0.72, mat("#ffffff", { r: 0.6 }), 0, 0.92, -0.1, 12);
    sph(g, 0.21, mat("#f5cba7", { r: 0.75 }), 0, 1.48, -0.1);
    tor(g, 0.18, 0.025, mat("#2c3e50"), 0, 1.22, -0.02, PI);
    hit(g, 1.6, 1.8, 1.5, 0, 0.9, 0.2);
    g.userData.parts = { body: g };
  },
  thermometer(g) {
    box(g, 0.9, 0.8, 0.65, mat("#ebf5fb", { r: 0.5 }), 0, 0.4, 0);
    rbox(g, 0.52, 0.08, 0.14, 0.03, mat("#ffffff"), 0, 0.86, 0);
    box(g, 0.18, 0.04, 0.08, mat("#85c1e9", { e: "#5dade2", ei: 0.7 }), -0.04, 0.91, 0);
    box(g, 0.12, 0.05, 0.06, STEEL("#bfc9ca"), 0.28, 0.86, 0);
    hit(g, 0.95, 1.0, 0.8, 0, 0.5, 0);
    g.userData.parts = { body: g };
  },
  reception_desk(g) {
    box(g, 2.2, 1.05, 0.78, mat("#d6eaf8", { r: 0.55 }), 0, 0.525, 0);
    box(g, 2.26, 0.08, 0.86, mat("#ffffff"), 0, 1.08, 0);
    rbox(g, 0.5, 0.36, 0.06, 0.02, mat("#2c3e50"), 0.3, 1.3, 0);
    g.userData.parts = { body: g };
  },
  medicine(g) {
    box(g, 2.2, 1.6, 0.65, mat("#f4fbf7", { r: 0.6 }), 0, 0.8, 0);
    const cols = ["#27ae60", "#e74c3c", "#3498db", "#f39c12"];
    for (let i = 0; i < 4; i++) {
      cyl(g, 0.11, 0.11, 0.28, mat(cols[i]), -0.75 + i * 0.5, 1.75, 0.08, 12);
      cyl(g, 0.09, 0.09, 0.06, mat("#ffffff"), -0.75 + i * 0.5, 1.92, 0.08, 12);
    }
    g.userData.parts = { body: g };
  },
  mask(g) {
    box(g, 1.0, 0.9, 0.65, mat("#e8f8f5", { r: 0.6 }), 0, 0.45, 0);
    rbox(g, 0.55, 0.26, 0.32, 0.03, mat("#5dade2"), 0, 1.04, 0);
    box(g, 0.38, 0.2, 0.03, mat("#d6f0ff", { e: "#eaf6ff", ei: 0.25 }), 0, 1.24, 0);
    hit(g, 1.0, 1.3, 0.8, 0, 0.65, 0);
    g.userData.parts = { body: g };
  },
  ticket_machine(g) {
    rbox(g, 1.15, 1.95, 0.65, 0.06, mat("#2e86c1", { r: 0.4 }), 0, 0.975, 0);
    box(g, 0.72, 0.52, 0.04, mat("#d6f5ff", { e: "#76d7ea", ei: 0.8 }), 0, 1.35, 0.33);
    box(g, 0.6, 0.18, 0.06, STEEL("#bdc3c7"), 0, 0.82, 0.34);
    g.userData.parts = { body: g };
  },
  ticket_gate(g) {
    for (const x of [-0.72, 0.72]) {
      rbox(g, 0.28, 0.95, 1.25, 0.04, STEEL("#7f8c8d"), x, 0.475, 0);
      box(g, 0.22, 0.04, 0.28, mat("#3498db", { e: "#5dade2", ei: 0.85 }), x, 0.97, 0.36);
    }
    const flapL = box(g, 0.48, 0.45, 0.05, mat("#e74c3c", { t: 0.7 }), -0.34, 0.58, 0);
    const flapR = box(g, 0.48, 0.45, 0.05, mat("#e74c3c", { t: 0.7 }), 0.34, 0.58, 0);
    flapL.userData.x0 = -0.34; flapR.userData.x0 = 0.34;
    g.userData.parts = { flapL, flapR };
  },
  platform(g) {
    const signTex = canvasTex(256, 64, (c, w, hh) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, hh); c.fillStyle = "#27ae60"; c.fillRect(0, hh - 16, w, 16); c.fillStyle = "#1c2833"; c.font = "bold 30px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1  PLATFORM", w / 2, 24); });
    cyl(g, 0.05, 0.05, 2.1, STEEL("#5d6d7e"), -1.4, 1.45, 0, 10);
    cyl(g, 0.05, 0.05, 2.1, STEEL("#5d6d7e"), 1.4, 1.45, 0, 10);
    box(g, 3.1, 0.68, 0.1, mat("#fff", { map: signTex, emap: signTex, e: "#fff", ei: 0.35 }), 0, 2.35, 0);
    box(g, 2.2, 0.45, 0.5, mat("#5d6d7e"), 0, 0.65, 0.35);
    g.userData.parts = { body: g };
  },
  train(g) {
    rbox(g, 11.4, 2.4, 1.85, 0.18, mat("#ecf0f1", { r: 0.3, m: 0.35 }), 0, 1.55, 0);
    box(g, 11.46, 0.38, 1.9, mat("#2e86c1", { r: 0.4 }), 0, 1.25, 0);
    for (let i = -4; i <= 4; i++) box(g, 0.85, 0.72, 1.92, mat("#34495e", { e: "#aed6f1", ei: 0.25 }), i * 1.15, 1.88, 0);
    for (const x of [-5.72, 5.72]) sph(g, 0.14, mat("#f9e79f", { e: "#fff3a0", ei: 1.0 }), x, 1.1, 0.45);
    g.userData.parts = { body: g };
  },
  train_ticket(g) {
    box(g, 0.75, 0.85, 0.55, mat("#d6eaf8", { r: 0.5 }), 0, 0.425, 0);
    const tk = box(g, 0.48, 0.04, 0.28, mat("#85c1e9", { e: "#d6f0ff", ei: 0.3 }), 0, 0.88, 0);
    box(g, 0.44, 0.045, 0.06, mat("#1b4f72"), 0, 0.885, 0.08);
    hit(g, 0.9, 1.1, 0.8, 0, 0.55, 0);
    g.userData.parts = { tk };
  },
  slide(g) {
    box(g, 0.95, 1.65, 0.95, mat("#f39c12", { r: 0.5 }), -0.7, 0.85, 0);
    const chute = box(g, 0.72, 0.1, 2.2, mat("#e74c3c", { r: 0.35 }), 0.65, 0.88, 0); chute.rotation.z = -0.58;
    box(g, 0.1, 1.7, 0.85, mat("#d35400"), -1.25, 0.85, 0);
    g.userData.parts = { body: g };
  },
  swing(g) {
    const p = STEEL("#5dade2");
    for (const x of [-1.25, 1.25]) {
      const l1 = cyl(g, 0.06, 0.06, 2.4, p, x, 1.15, -0.45, 10); l1.rotation.x = 0.22;
      const l2 = cyl(g, 0.06, 0.06, 2.4, p, x, 1.15, 0.45, 10); l2.rotation.x = -0.22;
    }
    cyl(g, 0.06, 0.06, 2.65, p, 0, 2.28, 0, 10).rotation.z = PI / 2;
    const seats = new THREE.Group(); seats.position.set(0, 2.25, 0); g.add(seats);
    for (const x of [-0.52, 0.52]) {
      for (const dx of [-0.2, 0.2]) cyl(seats, 0.015, 0.015, 1.55, STEEL("#aaa"), x + dx, -0.78, 0, 6);
      box(seats, 0.52, 0.07, 0.28, mat("#f4d03f"), x, -1.55, 0);
    }
    g.userData.parts = { seats };
  },
  fountain(g) {
    cyl(g, 1.25, 1.35, 0.38, mat("#d5d8dc", { r: 0.8 }), 0, 0.22, 0, 20);
    cyl(g, 1.08, 1.08, 0.1, mat("#5dade2", { t: 0.72, e: "#85c1e9", ei: 0.35 }), 0, 0.38, 0, 20);
    cyl(g, 0.2, 0.26, 0.95, mat("#ccd1d1", { r: 0.75 }), 0, 0.78, 0, 14);
    cyl(g, 0.55, 0.28, 0.22, mat("#d5d8dc", { r: 0.8 }), 0, 1.18, 0, 16);
    sph(g, 0.22, mat("#aed6f1", { t: 0.65, e: "#d6f5ff", ei: 0.5 }), 0, 1.55, 0, 0.8, 1.4, 0.8);
    g.userData.parts = { body: g };
  },
  postbox(g) {
    cyl(g, 0.14, 0.16, 0.95, STEEL("#444"), 0, 0.475, 0, 12);
    rbox(g, 0.56, 0.72, 0.46, 0.06, mat("#e74c3c", { r: 0.38 }), 0, 1.25, 0);
    box(g, 0.34, 0.06, 0.04, mat("#1c2833"), 0, 1.42, 0.23);
    g.userData.parts = { body: g };
  },
  parcel(g) {
    box(g, 1.7, 0.9, 0.78, mat("#f5cba7", { r: 0.7 }), 0, 0.45, 0);
    rbox(g, 0.58, 0.44, 0.48, 0.02, mat("#c49a6c", { r: 0.9 }), -0.25, 1.12, 0);
    box(g, 0.6, 0.06, 0.12, mat("#f4d03f"), -0.25, 1.35, 0);
    rbox(g, 0.38, 0.32, 0.34, 0.02, mat("#b98755", { r: 0.9 }), 0.38, 1.06, 0.05);
    g.userData.parts = { body: g };
  },
  envelope(g) {
    box(g, 1.2, 0.85, 0.65, mat("#fef9ef", { r: 0.7 }), 0, 0.425, 0);
    box(g, 0.52, 0.04, 0.34, mat("#ffffff", { e: "#f8f9fa", ei: 0.15 }), 0, 0.88, 0);
    box(g, 0.1, 0.045, 0.12, mat("#e74c3c"), 0.17, 0.885, -0.08);
    hit(g, 1.2, 1.1, 0.8, 0, 0.55, 0);
    g.userData.parts = { body: g };
  },
  atm(g) {
    rbox(g, 1.05, 1.95, 0.68, 0.06, mat("#1f618d", { r: 0.38 }), 0, 0.975, 0);
    box(g, 0.68, 0.48, 0.04, mat("#d6f5ff", { e: "#85d8ff", ei: 0.85 }), 0, 1.35, 0.35);
    box(g, 0.56, 0.16, 0.06, STEEL("#bdc3c7"), 0, 0.88, 0.36);
    g.userData.parts = { body: g };
  },
  cash(g) {
    box(g, 1.5, 0.9, 0.72, mat("#eaf2f8", { r: 0.6 }), 0, 0.45, 0);
    for (let i = 0; i < 4; i++) box(g, 0.44, 0.03, 0.22, mat("#27ae60", { r: 0.75 }), -0.1, 0.92 + i * 0.035, 0);
    box(g, 0.1, 0.16, 0.23, mat("#f9e79f"), -0.1, 0.98, 0);
    cyl(g, 0.1, 0.1, 0.08, mat("#f1c40f", { m: 0.7, r: 0.3 }), 0.35, 0.94, 0.04, 14);
    hit(g, 1.5, 1.2, 0.85, 0, 0.6, 0);
    g.userData.parts = { body: g };
  },
  laundry(g) {
    // 洗衣店（白藍條紋遮陽棚＋滾筒洗衣機櫥窗）
    box(g, 5.2, 3.4, 5.0, mat("#f5f9fc", { r: 0.72 }), 0, 1.7, 0);
    box(g, 5.4, 0.35, 5.2, mat("#3498db", { r: 0.55 }), 0, 3.55, 0);
    const awnTex = canvasTex(128, 64, (c, w, hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#ffffff" : "#3498db"; c.fillRect(i * 16, 0, 16, hh); } });
    const awn = box(g, 4.6, 0.14, 1.0, mat("#fff", { map: awnTex }), 0, 2.4, 2.95); awn.rotation.x = 0.28;
    const signTex = canvasTex(256, 64, (c, w, hh) => { c.fillStyle = "#2980b9"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ffffff"; c.font = "bold 34px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LAUNDRY", w / 2, hh / 2 + 2); });
    box(g, 2.9, 0.72, 0.14, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.4 }), 0, 3.95, 2.56);
    box(g, 3.8, 2.0, 0.08, mat("#d6f0ff", { t: 0.45 }), 0, 1.15, 2.52);
    // 兩台滾筒洗衣機窗意象
    for (const x of [-0.9, 0.3]) { const c = cyl(g, 0.34, 0.34, 0.06, STEEL("#85c1e9"), x, 0.9, 2.42, 16); c.rotation.x = PI / 2; }
    g.userData.parts = { body: g };
  },
  hair_salon(g) {
    // 理髮店／美容院（暖粉白時尚外觀＋紅白藍旋轉柱＋SALON招牌）
    box(g, 5.2, 3.4, 5.0, mat("#fdf2f5", { r: 0.75 }), 0, 1.7, 0);
    box(g, 5.4, 0.35, 5.2, mat("#c0392b", { r: 0.6 }), 0, 3.55, 0);
    const signTex = canvasTex(256, 64, (c, w, hh) => { c.fillStyle = "#922b21"; c.fillRect(0, 0, w, hh); c.fillStyle = "#fdebd0"; c.font = "bold 36px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SALON", w / 2, hh / 2 + 2); });
    box(g, 2.8, 0.72, 0.14, mat("#fff", { map: signTex, emap: signTex, e: "#ffffff", ei: 0.4 }), 0, 3.95, 2.56);
    box(g, 3.6, 2.05, 0.08, mat("#fde8ef", { t: 0.42, e: "#fff0f5", ei: 0.25 }), -0.3, 1.15, 2.52);
    // 紅白藍理髮柱
    const barbTex = canvasTex(64, 128, (c, w, hh) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, hh); for (let i = -2; i < 8; i++) { c.fillStyle = i % 2 ? "#e74c3c" : "#2e86c1"; c.beginPath(); c.moveTo(0, i * 24); c.lineTo(w, i * 24 + 18); c.lineTo(w, i * 24 + 30); c.lineTo(0, i * 24 + 12); c.fill(); } });
    cyl(g, 0.14, 0.14, 1.25, mat("#fff", { map: barbTex, e: "#fff", ei: 0.2 }), 2.05, 1.5, 2.75, 14);
    g.userData.parts = { body: g };
  },
  street_parking(g) {
    // 路邊停車格白線＋P 停車標誌
    box(g, 4.6, 0.022, 0.10, mat("#f8f9fa"), 0, 0.015, -1.1);
    box(g, 4.6, 0.022, 0.10, mat("#f8f9fa"), 0, 0.015, 1.1);
    for (const x of [-2.3, 2.3]) box(g, 0.10, 0.022, 2.2, mat("#f8f9fa"), x, 0.015, 0);
    cyl(g, 0.05, 0.05, 2.4, STEEL("#5d6d7e"), -2.4, 1.2, 1.35, 10);
    const pTex = canvasTex(64, 64, (c, w, hh) => { c.fillStyle = "#2e86c1"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ffffff"; c.font = "bold 46px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("P", w / 2, hh / 2 + 2); });
    box(g, 0.52, 0.52, 0.05, mat("#fff", { map: pTex }), -2.4, 2.25, 1.35);
    g.userData.parts = { body: g };
  },
});

const PLACE = [
  ["flower", "garden", -3.0, 0, 6.6, 0], ["tree", "garden", -5.4, 0, 8.4, 0], ["mailbox", "garden", 2.6, 0, 9.5, 0], ["bicycle", "garden", 4.7, 0, 6.6, PI / 2 - 0.3], ["watering_can", "garden", -1.4, 0, 6.4, -0.6], ["bench", "garden", 4.6, 0, 8.9, PI],
  ["door", "entrance", 1.0, 0, 5.0, 0], ["shoes", "entrance", 0.3, 0, 4.25, 0], ["shoe_rack", "entrance", -0.78, 0, 3.4, PI / 2], ["keys", "entrance", -0.72, 0.935, 3.15, 0.4], ["umbrella", "entrance", 2.55, 0, 4.45, 0], ["mirror", "entrance", 2.9, 0, 3.4, -PI / 2],
  ["sofa", "living", -3.1, 0, -0.75, PI], ["tv", "living", -3.1, 0, -4.6, 0], ["table", "living", -3.1, 0, -2.5, 0], ["chair", "living", -5.2, 0, -2.4, PI / 2], ["clock", "living", -0.9, 0, -4.93, 0], ["window", "living", -6.93, 0, -2.4, PI / 2], ["lamp", "living", -6.4, 0, -4.4, 0],
  ["fridge", "kitchen", 1.6, 0, -4.55, 0], ["stove", "kitchen", 3.25, 0, -4.6, 0], ["sink", "kitchen", 5.0, 0, -4.6, 0], ["cup", "kitchen", 4.45, 0.76, -1.55, 0], ["plate", "kitchen", 3.65, 0.76, -1.75, 0], ["pot", "kitchen", 3.06, 0.93, -4.58, 0], ["apple", "kitchen", 4.15, 0.76, -2.15, 0],
  ["toilet", "bathroom", 6.55, 0, 2.35, -PI / 2], ["washbasin", "bathroom", 4.3, 0, 1.33, 0], ["shower", "bathroom", 6.45, 0, 4.45, 0], ["towel", "bathroom", 4.66, 0.83, 1.32, 0.1], ["toothbrush", "bathroom", 3.92, 0.83, 1.15, 0], ["toilet_paper", "bathroom", 6.62, 0, 3.05, -PI / 2],
  ["bed", "master_bedroom", -5.95, 0, -2.0, PI / 2], ["pillow", "master_bedroom", -6.55, 0.53, -2.0, PI / 2], ["desk", "master_bedroom", -0.45, 0, -4.0, -PI / 2], ["computer", "master_bedroom", -0.53, 0.76, -3.9, -PI / 2], ["book", "master_bedroom", -0.45, 0.76, -4.5, -0.3], ["wardrobe", "master_bedroom", -3.4, 0, -4.6, 0],
  ["clothesline", "balcony", 9.15, 0, 0.6, PI / 2], ["clothes", "balcony", 8.1, 0, 1.2, 0], ["potted_plant", "balcony", 9.35, 0, 3.05, 0], ["slippers", "balcony", 7.45, 0, 2.3, PI / 2], ["balcony_chair", "balcony", 8.2, 0, -0.7, PI / 2],
  ["stairs", "third_floor", -1.4, 0, 4.5, 0], ["air_conditioner", "third_floor", -3.0, 0, -4.9, 0], ["fan", "third_floor", -0.8, 0, -2.6, -0.5], ["curtain", "third_floor", -6.92, 0, -1.2, PI / 2], ["suitcase", "third_floor", 1.6, 0, -3.4, -0.4], ["guitar", "third_floor", -4.9, 0.02, -4.75, 0],
  ["car", "parking", 10.6, 0, 6.6, 0], ["scooter", "parking", 8.5, 0, 7.4, 0], ["garage_gate", "parking", 10.6, 0, 10.25, 0], ["helmet", "parking", 8.5, 0.84, 7.22, 0], ["tire", "parking", 12.9, 0, 4.6, 0],
  ["cardboard_box", "storage", -5.3, 0, 1.55, 0.2], ["vacuum", "storage", -4.55, 0, 3.45, 0.3], ["toolbox", "storage", -5.9, 0, 3.55, 0], ["ladder", "storage", -5.35, 0, 2.6, PI / 2], ["broom", "storage", -4.35, 0, 1.35, 0],
  ["elevator_car", "elevator", -2.4, 0, 2.4, 0], ["elevator_button", "elevator", -1.74, 0, 3.235, 0],
  ["bunk_bed", "kids_room", 5.85, 0, -4.42, 0], ["toys", "kids_room", 2.6, 0.036, -2.3, 0.3], ["plush_toy", "kids_room", 4.3, 0, -4.5, 0.4], ["backpack", "kids_room", 3.0, 0, -0.95, 0], ["globe", "kids_room", 1.0, 0, -4.3, 0],
  ["washing_machine", "laundry", 6.6, 0, 0.25, -PI / 2], ["dryer", "laundry", 6.6, 0, 1.0, -PI / 2], ["detergent", "laundry", 6.6, 0.86, 0.25, -PI / 2], ["laundry_basket", "laundry", 5.6, 0, 0.5, 0], ["iron", "laundry", 4.8, 0.87, 3.2, PI / 2],
  ["dehumidifier", "basement", -6.3, 0, -4.4, 0], ["treadmill", "basement", -4.2, 0, -3.4, 0], ["projector", "basement", 1.5, 0.47, -0.5, PI], ["freezer", "basement", 5.6, 0, -4.5, 0], ["water_heater", "basement", 6.55, 0, -1.6, -PI / 2], ["flashlight", "basement", -1.5, 0.82, -4.5, 0.3],
  ["altar_table", "altar_room", 5.0, 0, -4.55, 0], ["incense_burner", "altar_room", 5.0, 1.0, -4.35, 0], ["incense", "altar_room", 5.0, 1.1, -4.35, 0], ["candle", "altar_room", 5.0, 1.0, -4.45, 0], ["offering_fruit", "altar_room", 4.6, 1.0, -4.3, 0],
  // v4：24 個高頻家裡生活物品
  ["microwave", "kitchen", 5.82, 0.90, -4.64, 0], ["rice_cooker", "kitchen", 6.42, 0.90, -4.58, 0], ["kettle", "kitchen", 3.72, 0.90, -4.72, 0.35],
  ["cutting_board", "kitchen", 4.08, 0.90, -4.48, 0], ["knife", "kitchen", 4.35, 0.90, -4.50, -0.25], ["bowl", "kitchen", 3.92, 0.76, -1.48, 0], ["chopsticks", "kitchen", 3.74, 0.76, -1.42, 0.25],
  ["remote", "living", -2.62, 0.45, -2.35, -0.3], ["tissue_box", "living", -3.42, 0.45, -2.55, 0.15], ["rug", "living", -3.1, 0, -2.3, 0], ["trash_can", "living", -1.55, 0, -4.45, 0], ["outlet", "living", -1.85, 0.42, -4.93, 0],
  ["soap", "bathroom", 3.96, 0.83, 1.46, 0.2], ["hair_dryer", "bathroom", 4.64, 0.83, 1.48, -0.5], ["shampoo", "bathroom", 6.68, 0.95, 4.10, -PI / 2], ["scale", "bathroom", 3.55, 0, 2.55, 0.15],
  ["blanket", "master_bedroom", -5.25, 0.56, -2.0, PI / 2], ["alarm_clock", "master_bedroom", -6.72, 0.512, -3.38, 0.45], ["smartphone", "master_bedroom", -6.62, 0.512, -3.18, 0.25], ["glasses", "master_bedroom", -0.58, 0.76, -3.45, -0.5],
  ["mop", "storage", -4.35, 0, 1.95, -0.15], ["rag", "storage", -6.55, 0.79, 2.45, 0.15], ["scissors", "storage", -6.55, 1.24, 1.78, 0.3],
  ["doorbell", "entrance", 2.92, 1.05, 4.28, -PI / 2],
  // v5：路上 (10) ＋ 鄰居 (6)
  ["sidewalk", "street", 1.5, 0, 11.5, 0], ["street_lamp", "street", -5.5, 0, 11.9, 0], ["vending_machine", "street", 5.8, 0, 11.15, 0],
  ["bus_stop", "street", -11.0, 0, 11.8, 0], ["traffic_light", "street", 14.8, 0, 12.2, 0], ["crosswalk", "street", 12.8, 0, 16.6, 0],
  ["intersection", "street", 18.5, 0, 16.6, 0], ["garbage_truck", "street", -4.0, 0, 14.8, PI / 2], ["delivery_van", "street", 5.5, 0, 18.4, -PI / 2],
  ["convenience_store", "street", 10.2, 0, 26.8, PI],
  ["left_neighbor", "neighbors", -13.2, 0, 1.5, 0], ["right_neighbor", "neighbors", 27.6, 0, 1.5, 0], ["across_neighbor", "neighbors", -1.0, 0, 27.0, PI],
  ["neighbor_dog", "neighbors", -9.9, 0, 8.6, 0.35], ["trash_station", "neighbors", -8.6, 0, 11.35, 0], ["street_parking", "neighbors", -12.5, 0, 19.3, 0],
  ["park", "town", 28.2, 0, 27.6, 0], ["supermarket", "town", 38.6, 0, 26.8, PI], ["clinic", "town", 47.2, 0, 26.8, PI], ["pharmacy", "town", 53.8, 0, 26.8, PI],
  ["cafe", "town", 36.0, 0, 6.4, 0], ["bakery", "town", 42.6, 0, 6.4, 0], ["station", "town", 51.6, 0, 5.2, 0],
  ["post_office", "town", 26.8, 0, 36.2, -PI / 2], ["bank_atm", "town", 26.8, 0, 42.4, -PI / 2],
  ["laundry", "town", 10.4, 0, 34.4, PI / 2], ["hair_salon", "town", 10.4, 0, 40.4, PI / 2],
  ["drink_cooler", "town", 38.6, 0, 29.25, PI], ["bento", "town", 40.0, 0, 27.1, PI], ["onigiri", "town", 37.6, 0, 27.1, PI],
  ["shopping_basket", "town", 41.2, 0, 25.2, PI], ["cash_register", "town", 36.3, 0, 25.4, PI / 2], ["receipt", "town", 36.3, 0.94, 24.55, PI],
  ["cafe_counter", "town", 35.8, 0, 4.7, 0], ["coffee", "town", 37.4, 0.75, 7.6, 0], ["menu", "town", 34.5, 0.75, 7.6, 0],
  ["bread", "town", 41.4, 0, 5.4, 0], ["cake", "town", 43.9, 0, 6.4, 0],
  ["reception_desk", "town", 48.5, 0, 25.3, PI], ["doctor", "town", 46.0, 0, 28.0, PI], ["thermometer", "town", 48.4, 0, 28.1, PI],
  ["medicine", "town", 54.6, 0, 27.8, PI], ["mask", "town", 52.6, 0, 25.8, PI],
  ["ticket_machine", "town", 48.5, 0, 5.5, 0], ["ticket_gate", "town", 51.8, 0, 6.2, 0], ["train_ticket", "town", 49.9, 0, 6.7, 0],
  ["platform", "town", 51.6, 0, 2.0, 0], ["train", "town", 51.6, 0, 0.25, 0],
  ["slide", "town", 26.0, 0, 29.6, 0], ["swing", "town", 25.6, 0, 25.5, 0], ["fountain", "town", 30.8, 0, 29.6, 0],
  ["postbox", "town", 23.8, 0, 38.2, -PI / 2], ["parcel", "town", 27.2, 0, 35.1, -PI / 2], ["envelope", "town", 26.8, 0, 37.3, -PI / 2],
  ["atm", "town", 24.4, 0, 44.0, -PI / 2], ["cash", "town", 27.2, 0, 41.8, -PI / 2],
];

function flight(p, H, mat2) { const n = 16, run = 5.0 / n, rise = H / n; for (let i = 0; i < n; i++) { box(p, run + 0.02, 0.06, 0.8, mat("#b98555", WOOD), -1.4 - i * run, (i + 1) * rise - 0.03, 4.5); box(p, run, rise, 0.8, mat("#e9e2d6"), -1.4 - i * run, (i + 0.5) * rise - 0.03, 4.5); }
  const hr = cyl(p, 0.025, 0.025, Math.hypot(5, H), mat("#8b5a3c", WOOD), -3.85, H / 2 + 0.9, 4.12, 8); hr.rotation.z = PI / 2 + Math.atan2(H, 5); }

export function buildHome(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  for (const f of category.floors) { const g = new THREE.Group(); g.name = "floor-" + f.id; g.position.y = f.level * H; root.add(g); floors[f.id] = g; }
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; floors[r.floor].add(rooms[r.id]); }
  const base = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.36, 10.8), mat("#2a2f3a", { r: 0.8 })); base.position.y = -0.28; base.receiveShadow = true; floors.G.add(base);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(68, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -3.78; ground.receiveShadow = true; root.add(ground);
  // 前院草地、步道、圍籬
  const G = rooms.garden;
  { const lawn = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.36, 5.0), mat("#fff", { map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = "#5fa55a"; c.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { c.fillStyle = Math.random() < 0.5 ? "#6cb766" : "#4f9449"; c.fillRect(Math.random() * w, Math.random() * h, 2, 3); } }, [5, 2]), r: 1 })); lawn.position.set(0, -0.2, 7.9); lawn.receiveShadow = true; G.add(lawn);
    for (let i = 0; i < 7; i++) { const s = rbox(G, 0.9, 0.04, 0.5, 0.05, mat("#c9c3b6", { r: 0.9 }), 1.0 + (i % 2 ? 0.08 : -0.08), 0.0, 5.5 + i * 0.66); s.receiveShadow = true; }
    const fm = mat("#f4efe6", WOOD); for (let x = -7.2; x <= 7.2; x += 0.4) { if (x > 0.3 && x < 1.7) continue; box(G, 0.08, 0.6, 0.05, fm, x, 0.3, 10.15); } box(G, 6.9, 0.06, 0.04, fm, -3.45 + 0.05, 0.455, 10.15); box(G, 5.4, 0.06, 0.04, fm, 4.5, 0.455, 10.15);
    for (const [x, z, r] of [[-6.5, 6.0, 0.35], [6.5, 9.5, 0.4], [-1.9, 9.6, 0.3], [6.6, 5.9, 0.32]]) sph(G, r, mat("#3c8d40", { r: 0.9 }), x, r * 0.8, z); }
  // 地板
  const floorMat = {
    entrance: () => mat("#fff", { map: tileTex("#9a9a94", "#8d8d86", "#6e6e68", 6, [2, 2]), r: 0.85 }),
    living: () => mat("#fff", { map: woodTex("#b98555", [2.4, 1.8]), r: 0.55 }),
    kitchen: () => mat("#fff", { map: tileTex("#efe6d6", "#c9b79c", "#b9ab95", 8, [2, 2], true), r: 0.4 }),
    master_bedroom: () => mat("#fff", { map: woodTex("#c89a6a", [2.2, 1.4]), r: 0.6 }),
    kids_room: () => mat("#fff", { map: woodTex("#e3c08d", [2.2, 1.4]), r: 0.6 }),
    laundry: () => mat("#fff", { map: tileTex("#dfe9ee", "#cbdbe3", "#9fb3bd", 8, [1.4, 1.8]), r: 0.35 }),
    storage: () => mat("#fff", { map: tileTex("#a7a9ab", "#9a9c9e", "#7c7e80", 6, [1, 1]), r: 0.85 }),
    altar_room: () => mat("#fff", { map: woodTex("#7a3b22", [1.6, 2]), r: 0.5 }),
    basement: () => mat("#fff", { map: tileTex("#8fa39a", "#86998f", "#6f8178", 5, [3, 2]), r: 0.6 }),
    bathroom: () => mat("#fff", { map: tileTex("#e9f2f6", "#d6e7ef", "#a9bcc6", 10, [1.4, 1.4]), r: 0.3 }),
    balcony: () => mat("#fff", { map: tileTex("#c9a27a", "#b48c62", "#8a6a4a", 6, [1, 2]), r: 0.7 }),
    third_floor: () => mat("#fff", { map: woodTex("#a8754a", [2.6, 2]), r: 0.55 }),
  };
  for (const r of category.rooms) { if (!floorMat[r.id]) continue; const [x0, z0, x1, z1] = r.bounds; const th = r.id === "balcony" ? 0.2 : 0.1; const f = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, th, z1 - z0), floorMat[r.id]()); f.position.set((x0 + x1) / 2, -th / 2 + (["master_bedroom", "kids_room", "laundry", "storage", "third_floor", "altar_room", "basement"].includes(r.id) ? 0.012 : 0), (z0 + z1) / 2); f.receiveShadow = true; f.castShadow = r.id === "balcony"; rooms[r.id].add(f); }
  // 樓板（留樓梯口 x[-7,-1] z[4,5]）
  const slab = (fg, x0, z0, x1, z1, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.22, z1 - z0), c); m.position.set((x0 + x1) / 2, -0.11, (z0 + z1) / 2); m.receiveShadow = m.castShadow = true; fg.add(m); };
  const hall = () => mat("#fff", { map: woodTex("#d2b48c", [3, 2]), r: 0.6 });
  for (const [fl, xr, c] of [["2F", 7, hall], ["3F", 3, () => mat("#ddd")]]) { const f = floors[fl]; slab(f, -7, -5, xr, 1.55, c()); slab(f, -7, 1.55, -3.25, 3.25, c()); slab(f, -1.55, 1.55, xr, 3.25, c()); slab(f, -7, 3.25, xr, 4, c()); slab(f, -1, 4, xr, 5, c()); }
  slab(floors["3F"], 3, -5, 7, 5, mat("#8d939b", { r: 0.9 })); // 2F 屋頂平台
  slab(floors["1F"], -7, 1, -1, 5, hall()); // 1F 樓梯間
  { const con = () => mat("#9ea3a8", { r: 0.95 }); slab(floors.B1, -7.4, -5.4, 7.4, 5.4, con()); }
  // 牆：[floor, x0,z0,x1,z1,h,room|null]
  const wallM = (h) => mat(h > 2 ? "#ece6dc" : "#f3eee6", { r: 0.9 }); const capM = mat("#c9b8a0", { r: 0.7 });
  const W = [
    ["1F", -7, -5, 1, -5, 2.6, "living"], ["1F", 1, -5, 7, -5, 2.6, "kitchen"], ["1F", -7, -5, -7, 1, 2.6, "living"], ["1F", -7, 1, -7, 5, 2.6, null],
    ["1F", -7, 5, -1, 5, 0.45, null], ["1F", -1, 5, 0.4, 5, 0.45, "entrance"], ["1F", 1.6, 5, 3, 5, 0.45, "entrance"], ["1F", 3, 5, 7, 5, 0.45, "bathroom"],
    ["1F", 7, -5, 7, 1, 0.45, "kitchen"], ["1F", 7, 1, 7, 5, 0.45, "bathroom"],
    ["1F", -7, 1, -2.4, 1, 1.25, "living"], ["1F", 1, 1, 3, 1, 1.25, "entrance"], ["1F", 3, 1, 7, 1, 1.25, "bathroom"],
    ["1F", 1, -5, 1, -3.4, 1.25, "kitchen"], ["1F", -1, 1, -1, 1.2, 1.25, "entrance"], ["1F", -1, 2.1, -1, 3.95, 1.25, "entrance"], ["1F", 3, 1, 3, 1.2, 1.25, "bathroom"], ["1F", 3, 2.1, 3, 5, 1.25, "bathroom"],
    ["2F", -7, -5, 7, -5, 2.6, null], ["2F", -7, -5, -7, 5, 2.6, null], ["2F", -7, 5, 7, 5, 0.45, null], ["2F", 7, -5, 7, -2.5, 0.45, null], ["2F", 7, 3.5, 7, 5, 0.45, null],
    ["2F", 0, -5, 0, -3.4, 1.25, "master_bedroom"], ["2F", 0, -2.4, 0, 1, 1.25, "master_bedroom"], ["2F", -7, 1, -1.6, 1, 1.25, "master_bedroom"], ["2F", -0.6, 1, 0, 1, 1.25, "master_bedroom"],
    ["2F", 0, -0.5, 1, -0.5, 1.25, "kids_room"], ["2F", 2, -0.5, 3.5, -0.5, 1.25, "kids_room"], ["2F", 3.5, -0.5, 7, -0.5, 1.25, "laundry"],
    ["2F", 3.5, -0.5, 3.5, 1.4, 1.25, "laundry"], ["2F", 3.5, 2.4, 3.5, 4, 1.25, "laundry"], ["2F", 3.5, 4, 7, 4, 1.25, "laundry"], ["2F", -7, 4, -1.2, 4, 0.9, null],
    ["1F", -4, 1, -4, 2, 1.25, "storage"], ["1F", -4, 3, -4, 4, 1.25, "storage"], ["1F", -7, 4, -4, 4, 1.25, "storage"],
    ["B1", -7, -5, 7, -5, 2.6, "basement"], ["B1", -7, -5, -7, 5, 2.6, "basement"], ["B1", 7, -5, 7, 5, 0.6, "basement"], ["B1", -7, 5, 7, 5, 0.45, "basement"],
    ["3F", -7, -5, 3, -5, 2.6, "third_floor"], ["3F", -7, -5, -7, 5, 2.6, "third_floor"], ["3F", -7, 5, 3, 5, 0.45, "third_floor"], ["3F", 3, -5, 3, -1.1, 1.25, "altar_room"], ["3F", 3, -0.1, 3, 1, 1.25, "altar_room"], ["3F", 3, 1, 3, 5, 0.6, "third_floor"],
    ["3F", 3, -5, 7, -5, 2.6, "altar_room"], ["3F", 7, -5, 7, 1, 0.45, "altar_room"], ["3F", 3, 1, 7, 1, 0.9, "altar_room"], ["3F", 3, 5, 7, 5, 0.45, null], ["3F", 7, 1, 7, 5, 0.45, null],
  ];
  for (const [fl, x0, z0, x1, z1, h, rid] of W) { const t = 0.12, w = Math.abs(x1 - x0) || t, d = Math.abs(z1 - z0) || t;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w + (z0 === z1 ? t : 0), h, d + (x0 === x1 ? t : 0)), wallM(h)); m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; (rid ? rooms[rid] : floors[fl]).add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(m.geometry.parameters.width + 0.02, 0.03, m.geometry.parameters.depth + 0.02), capM.clone()); c.position.set(m.position.x, h + 0.015, m.position.z); (rid ? rooms[rid] : floors[fl]).add(c); }
  // 外牆樓層帶（讓 2F/3F 看起來是一棟）
  for (const fl of ["2F", "3F"]) box(floors[fl], 14.24, 0.22, 0.12, mat("#b9a68c"), 0, -0.11, 5.06);
  // 樓梯 1F→2F（不可點的場景）
  flight(floors["1F"], H);
  // 陽台：欄杆＋落地窗
  const BA = rooms.balcony; const rail = mat("#3d3d3d", { m: 0.6, r: 0.35 }), glass = mat("#bfe3f5", { t: 0.3, r: 0.05 });
  box(BA, 0.04, 0.95, 6.0, glass, 9.78, 0.5, 0.5); box(BA, 0.06, 0.05, 6.0, rail, 9.78, 1.0, 0.5); for (const z of [-2.48, 3.48]) { box(BA, 2.8, 0.95, 0.04, glass, 8.4, 0.5, z); box(BA, 2.8, 0.05, 0.06, rail, 8.4, 1.0, z); }
  box(BA, 0.06, 2.3, 0.06, rail, 7.0, 1.15, -2.5); box(BA, 0.06, 2.3, 0.06, rail, 7.0, 1.15, 3.5); box(BA, 0.08, 0.08, 6.0, rail, 7.0, 2.3, 0.5);
  box(BA, 0.03, 2.2, 2.9, mat("#cfe8f7", { t: 0.3, r: 0.05 }), 7.0, 1.1, -1.0); box(BA, 0.03, 2.2, 2.9, mat("#cfe8f7", { t: 0.3, r: 0.05 }), 7.05, 1.1, 1.6);
  // 場景家具（不可點）
  const deco = (rid, fn) => { const g = new THREE.Group(); fn(g); rooms[rid].add(g); return g; };
  deco("living", (g) => {
    cyl(g, 0.18, 0.14, 0.38, mat("#f2efe9"), -0.5, 0.19, -0.5); for (let i = 0; i < 7; i++) sph(g, 0.16, mat(i % 2 ? "#3f8f4f" : "#2f7a42", { r: 0.9 }), -0.5 + Math.sin(i) * 0.12, 0.55 + (i % 3) * 0.14, -0.5 + Math.cos(i * 1.7) * 0.12); });
  deco("kitchen", (g) => { const top = mat("#d9d4cc", { r: 0.35 });
    box(g, 0.85, 0.86, 0.6, mat("#f3efe7", WOOD), 4.05, 0.43, -4.6); box(g, 0.87, 0.04, 0.63, top, 4.05, 0.88, -4.6); box(g, 1.2, 0.86, 0.6, mat("#f3efe7", WOOD), 6.1, 0.43, -4.6); box(g, 1.22, 0.04, 0.63, top, 6.1, 0.88, -4.6);
    for (const x of [4.05, 5.0, 6.1]) box(g, x === 6.1 ? 1.15 : 0.82, 0.6, 0.35, mat("#e2d6c4", WOOD), x, 2.0, -4.78);
    box(g, 0.8, 0.12, 0.5, mat("#bfc6cc", { m: 0.7, r: 0.3 }), 3.25, 1.82, -4.7); box(g, 0.3, 0.6, 0.25, mat("#bfc6cc", { m: 0.7, r: 0.3 }), 3.25, 2.18, -4.82);
    cyl(g, 0.55, 0.55, 0.04, mat("#d6b38a", WOOD), 4.05, 0.74, -1.85, 40); cyl(g, 0.06, 0.12, 0.72, mat("#7a5434"), 4.05, 0.36, -1.85, 16);
    for (const [x, z] of [[3.25, -1.3], [4.85, -2.4]]) { cyl(g, 0.18, 0.18, 0.05, mat("#3d6b8f"), x, 0.62, z); for (const a of [0, 1, 2, 3]) cyl(g, 0.015, 0.015, 0.6, mat("#2b2b2b", { m: 0.6 }), x + Math.cos(a * PI / 2 + 0.8) * 0.13, 0.3, z + Math.sin(a * PI / 2 + 0.8) * 0.13, 6); } });
  deco("master_bedroom", (g) => { rbox(g, 2.4, 0.02, 1.6, 0.01, mat("#9fb7d4", { r: 1 }), -3.6, 0.036, -1.8);
    cyl(g, 0.24, 0.24, 0.05, mat("#333"), -1.1, 0.45, -4.0); rbox(g, 0.42, 0.42, 0.06, 0.03, mat("#333"), -1.33, 0.72, -4.0).rotation.y = PI / 2; cyl(g, 0.025, 0.025, 0.4, mat("#888", { m: 0.8 }), -1.1, 0.22, -4.0, 8); cyl(g, 0.22, 0.22, 0.03, mat("#222"), -1.1, 0.027, -4.0);
    box(g, 0.45, 0.5, 0.42, mat("#e8dccb", WOOD), -6.7, 0.262, -3.3); });
  deco("entrance", (g) => { box(g, 3.9, 0.08, 0.9, mat("#b98555", WOOD), 1.0, 0.04, 1.5); box(g, 1.0, 0.015, 0.6, mat("#8c3b2e", { r: 1 }), 1.0, 0.01, 3.9); });
  deco("bathroom", (g) => { rbox(g, 0.7, 0.02, 0.45, 0.01, mat("#7cb7d8", { r: 1 }), 4.3, 0.012, 2.0); });
  deco("third_floor", (g) => { rbox(g, 3.2, 0.02, 2.2, 0.01, mat("#e8c07d", { r: 1 }), -3.2, 0.034, -1.8);
    const so = mat("#6c5b7b", { r: 0.95 }); rbox(g, 2.0, 0.36, 0.8, 0.06, so, -3.6, 0.22, 0.4); rbox(g, 2.0, 0.5, 0.2, 0.06, so, -3.6, 0.55, 0.75); rbox(g, 0.4, 0.3, 0.12, 0.05, mat("#f8b195", { r: 0.9 }), -4.1, 0.55, 0.55);
    box(g, 0.4, 2.0, 1.4, mat("#8b6142", WOOD), 2.7, 1.0, -2.0); for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) box(g, 0.25, 0.3, 0.06, mat(["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6", "#e67e22"][(i + s) % 6]), 2.55, 0.3 + s * 0.48, -2.55 + i * 0.2); });
  // v3：儲藏室層架、小朋友房間、洗衣間、佛廳、停車場
  let projScreen; deco("basement", (g) => { projScreen = box(g, 2.8, 1.6, 0.03, mat("#f7f9f9", { r: 0.6 }), 1.5, 1.55, -4.915); box(g, 2.9, 0.06, 0.06, mat("#222"), 1.5, 2.38, -4.91);
    const so = mat("#34495e", { r: 0.9 }); rbox(g, 2.0, 0.38, 0.8, 0.06, so, 1.5, 0.21, 1.1); rbox(g, 2.0, 0.5, 0.2, 0.06, so, 1.5, 0.55, 1.45); box(g, 0.6, 0.45, 0.45, mat("#6e4b2a", WOOD), 1.5, 0.237, -0.5);
    box(g, 1.2, 0.05, 0.5, mat("#8b6142", WOOD), -1.6, 0.795, -4.6); for (const x of [-2.15, -1.05]) box(g, 0.05, 0.78, 0.45, mat("#5d4037", WOOD), x, 0.401, -4.6);
    for (const [x, z] of [[-6.6, 0.0], [-6.6, 1.0]]) { box(g, 0.5, 0.42, 0.5, mat("#c49a6c", { r: 0.95 }), x, 0.222, z); } });
  deco("storage", (g) => { const st = mat("#8a9299", { m: 0.6, r: 0.4 }); for (const z of [1.45, 3.55]) for (const x of [-6.92, -6.44]) box(g, 0.04, 1.85, 0.04, st, x, 0.937, z);
    for (const y of [0.32, 0.77, 1.22, 1.67]) box(g, 0.5, 0.03, 2.14, st, -6.68, y, 2.5);
    [["#e74c3c", 1.9, 0.34], ["#3498db", 2.6, 0.34], ["#c49a6c", 3.2, 0.79], ["#2ecc71", 1.8, 0.79], ["#c49a6c", 2.4, 1.24], ["#f1c40f", 3.1, 1.24], ["#9b59b6", 2.0, 1.69]].forEach(([c, z, y]) => box(g, 0.4, 0.28, 0.42, mat(c, { r: 0.8 }), -6.68, y + 0.155, z)); });
  deco("kids_room", (g) => { cyl(g, 1.0, 1.0, 0.02, mat("#f8c471", { r: 1 }), 2.6, 0.026, -2.3, 40); cyl(g, 0.6, 0.6, 0.02, mat("#82e0aa", { r: 1 }), 2.6, 0.034, -2.3, 40);
    box(g, 0.9, 0.04, 0.5, mat("#f5f5f5", WOOD), 2.3, 0.6, -4.6); for (const x of [1.9, 2.7]) box(g, 0.04, 0.58, 0.46, mat("#f5f5f5", WOOD), x, 0.3, -4.6);
    box(g, 0.6, 0.45, 0.02, mat("#ffffff", { map: canvasTex(128, 96, (c, w, h) => { c.fillStyle = "#fffdf5"; c.fillRect(0, 0, w, h); c.fillStyle = "#f1948a"; c.beginPath(); c.arc(30, 30, 16, 0, 7); c.fill(); c.fillStyle = "#5dade2"; c.fillRect(56, 50, 50, 30); c.fillStyle = "#f7dc6f"; c.beginPath(); c.moveTo(20, 85); c.lineTo(45, 55); c.lineTo(70, 85); c.fill(); }) }), 2.3, 1.5, -4.92); });
  deco("laundry", (g) => { box(g, 0.38, 0.6, 1.4, mat("#f4f1ea", WOOD), 6.76, 1.95, 0.62); box(g, 1.2, 0.03, 0.36, mat("#7fb3d5", { r: 0.9 }), 4.8, 0.85, 3.2);
    for (const x of [4.5, 5.1]) { const l = box(g, 0.03, 0.9, 0.03, STEEL("#888"), x, 0.42, 3.2); l.rotation.z = x < 5 ? 0.35 : -0.35; } });
  deco("altar_room", (g) => { rbox(g, 1.6, 0.02, 1.0, 0.01, mat("#b03a2e", { r: 1 }), 5.0, 0.034, -2.9); for (const x of [4.6, 5.4]) rbox(g, 0.4, 0.08, 0.4, 0.04, mat("#d4a537", { r: 0.9 }), x, 0.08, -2.9);
    box(g, 0.1, 0.25, 0.1, mat("#ecf0f1", { r: 0.3 }), 5.45, 1.125, -4.4); for (let i = 0; i < 5; i++) sph(g, 0.04, mat(i % 2 ? "#f5b7b1" : "#f9e79f"), 5.45 + Math.cos(i) * 0.05, 1.3 + (i % 2) * 0.04, -4.4 + Math.sin(i) * 0.05); });
  { const PK = rooms.parking; const pad = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.3, 6.8), mat("#fff", { map: tileTex("#6b6f74", "#63676c", "#55595d", 4, [2, 2]), r: 0.95 })); pad.position.set(10.6, -0.18, 7.0); pad.receiveShadow = true; PK.add(pad);
    const line = mat("#f4f4f4", { r: 0.8 }); for (const x of [8.0, 9.4, 11.9, 13.2]) box(PK, 0.08, 0.022, 5.4, line, x, -0.029, 6.8); box(PK, 5.3, 0.022, 0.08, line, 10.6, -0.029, 4.15);
    const post = STEEL("#566573"); for (const x of [7.8, 13.4]) for (const z of [4.0, 9.6]) box(PK, 0.1, 2.5, 0.1, post, x, 1.25, z);
    box(PK, 6.0, 0.06, 6.2, mat("#aed6f1", { t: 0.35, r: 0.1 }), 10.6, 2.53, 6.8); for (const z of [4.0, 9.6]) box(PK, 5.7, 0.08, 0.08, post, 10.6, 2.46, z); }
  // v5 社區道路與人行道網路（無縫接軌前院與停車場）
  { const ST = rooms.street;
    const roadM = mat("#3d434a", { r: 0.92 }), walkM = mat("#cdc8be", { r: 0.88 }), curbM = mat("#e5e2dc", { r: 0.85 }), yellowM = mat("#f4c430", { r: 0.8 });
    // 主幹道（東西向 z[12.6, 20.6]）＋ v6 完整十字路口：南北向支道 x[16.0, 21.0] 貫穿主幹道，北至 z=-8、南至 z=34
    const mainRd = box(ST, 83, 0.24, 8.0, roadM, 16.5, -0.14, 16.6); mainRd.receiveShadow = true;
    const crossRd = box(ST, 5.0, 0.24, 55.0, roadM, 18.5, -0.14, 19.0); crossRd.receiveShadow = true;
    // 前側人行道 z[10.4, 12.6]（在南北支道處斷開）與 對面人行道 z[20.6, 22.8]
    box(ST, 39.0, 0.28, 2.2, walkM, -3.5, -0.14, 11.5);
    box(ST, 37.0, 0.28, 2.2, walkM, 39.5, -0.14, 11.5);
    box(ST, 34.5, 0.28, 2.2, walkM, -1.25, -0.14, 21.7);
    box(ST, 37.0, 0.28, 2.2, walkM, 39.5, -0.14, 21.7);
    // 南北支道兩側人行道 x[13.8, 16.0] / x[21.0, 23.2]（路口四角另外做圓角人行道）
    for (const x of [14.9, 22.1]) { box(ST, 2.2, 0.28, 20.6, walkM, x, -0.14, 0.1); box(ST, 2.2, 0.28, 23.7, walkM, x, -0.14, 34.65); }
    // 路口四角的圓角人行道（四分之一圓）
    for (const [cx, cz, a0] of [[16.0, 12.6, PI], [21.0, 12.6, -PI / 2], [16.0, 20.6, PI / 2], [21.0, 20.6, 0]]) {
      const q = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.28, 20, 1, false, a0, PI / 2), walkM); q.position.set(cx, -0.14, cz); q.receiveShadow = true; ST.add(q);
    }
    // 路緣石
    box(ST, 39.0, 0.08, 0.14, curbM, -3.5, 0.01, 12.55);
    box(ST, 37.0, 0.08, 0.14, curbM, 39.5, 0.01, 12.55);
    box(ST, 34.5, 0.08, 0.14, curbM, -1.25, 0.01, 20.65);
    box(ST, 37.0, 0.08, 0.14, curbM, 39.5, 0.01, 20.65);
    // 雙線道中央黃色虛線
    for (let x = -20; x <= 11; x += 2.6) box(ST, 1.4, 0.02, 0.12, yellowM, x, -0.01, 16.6);
    for (let x = 26.2; x <= 56.5; x += 2.6) box(ST, 1.4, 0.02, 0.12, yellowM, x, -0.01, 16.6);
    // 南北支道中央黃色虛線（北側 z[-8, 7.4]、南側 z[25.8, 45.5]；路口前停止線之後不畫）
    for (let z = -7.2; z <= 6.8; z += 2.6) box(ST, 0.12, 0.02, 1.4, yellowM, 18.5, -0.01, z);
    for (let z = 26.4; z <= 45.2; z += 2.6) box(ST, 0.12, 0.02, 1.4, yellowM, 18.5, -0.01, z);
    // 商業街區地面鋪裝（超商／東南街區／東北商店街／南北向店家）
    box(ST, 10.0, 0.22, 22.8, walkM, 10.2, -0.13, 34.1);
    box(ST, 35.0, 0.22, 10.4, walkM, 40.5, -0.13, 27.6);
    box(ST, 26.0, 0.22, 12.2, walkM, 45.0, -0.13, 4.4);
    box(ST, 8.8, 0.22, 13.8, walkM, 27.2, -0.13, 39.6);
  }
  // 電梯井（每層一段：玻璃井道、不鏽鋼門、樓層顯示、叫車按鈕）
  const elevDoors = {};
  for (const [fl, n] of [["B1", "B1"], ["1F", "1"], ["2F", "2"], ["3F", "3"]]) { const f = floors[fl]; const h = fl === "3F" ? 2.8 : fl === "B1" ? 2.7 : H - 0.22; const post = STEEL("#5d6d7e"), gl = mat("#cfe6f5", { t: 0.28, r: 0.05 }), st = STEEL("#c3cbd2");
    for (const x of [-3.16, -1.64]) for (const z of [1.64, 3.16]) box(f, 0.08, h, 0.08, post, x, h / 2, z);
    box(f, 1.44, h, 0.03, gl, -2.4, h / 2, 1.64); for (const x of [-3.16, -1.64]) box(f, 0.03, h, 1.44, gl, x, h / 2, 2.4);
    for (const x of [-3.06, -1.74]) box(f, 0.28, h, 0.06, st, x, h / 2, 3.2); box(f, 1.04, h - 2.3, 0.06, st, -2.4, 2.3 + (h - 2.3) / 2, 3.2);
    const tex = canvasTex(64, 32, (c, w, hh) => { c.fillStyle = "#101418"; c.fillRect(0, 0, w, hh); c.fillStyle = "#ff8a3d"; c.font = "bold 26px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("▲" + n, w / 2, hh / 2 + 1); });
    box(f, 0.3, 0.14, 0.02, mat("#fff", { map: tex, emap: tex, e: "#ffffff", ei: 0.9 }), -2.4, 2.48, 3.245);
    const L = box(f, 0.52, 2.3, 0.03, STEEL("#dfe4e8"), -2.66, 1.15, 3.255), R = box(f, 0.52, 2.3, 0.03, STEEL("#dfe4e8"), -2.14, 1.15, 3.255); L.userData.x0 = L.position.x; R.userData.x0 = R.position.x; elevDoors[fl] = [L, R];
    if (fl !== "1F") { box(f, 0.13, 0.32, 0.02, STEEL("#aeb6bd"), -1.74, 1.12, 3.245); for (const y of [1.19, 1.05]) { const b = cyl(f, 0.026, 0.026, 0.016, mat("#f5f5f5", { e: "#9ad1ff", ei: 0.15 }), -1.74, y, 3.261, 16); b.rotation.x = PI / 2; } }
    if (fl === "3F") box(f, 1.7, 0.1, 1.7, post, -2.4, h + 0.05, 2.4); }
  // 物品
  const objects = {};
  for (const [id, rid, x, y, z, ry] of PLACE) { const g = new THREE.Group(); g.userData.H = H; B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; if (TOWN_HOST[id]) g.userData.host = TOWN_HOST[id]; rooms[rid].add(g); objects[id] = g; }
  objects.elevator_car.userData.parts.doors = elevDoors; objects.projector.userData.parts.screen = projScreen; objects.projector.userData.parts.beamLen = 4.15; objects.elevator_car.userData.parts.H = H;
  return { rooms, objects, floors, H };
}
