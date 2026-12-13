// 「家裡」場景：三層透天剖面屋＋2F 陽台＋前院花園，8 個空間、50 個可點物品。各物品在 userData.parts 提供動畫用零件。
import * as THREE from "three";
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
const PLACE = [
  ["flower", "garden", -3.0, 0, 6.6, 0], ["tree", "garden", -5.4, 0, 8.4, 0], ["mailbox", "garden", 2.6, 0, 9.5, 0], ["bicycle", "garden", 4.7, 0, 6.6, PI / 2 - 0.3], ["watering_can", "garden", -1.4, 0, 6.4, -0.6], ["bench", "garden", 4.6, 0, 8.9, PI],
  ["door", "entrance", 1.0, 0, 5.0, 0], ["shoes", "entrance", 0.3, 0, 4.25, 0], ["shoe_rack", "entrance", -0.78, 0, 3.4, PI / 2], ["keys", "entrance", -0.72, 0.935, 3.15, 0.4], ["umbrella", "entrance", 2.55, 0, 4.45, 0], ["mirror", "entrance", 2.9, 0, 3.4, -PI / 2],
  ["sofa", "living", -3.1, 0, -0.75, PI], ["tv", "living", -3.1, 0, -4.6, 0], ["table", "living", -3.1, 0, -2.5, 0], ["chair", "living", -5.2, 0, -2.4, PI / 2], ["clock", "living", -0.9, 0, -4.93, 0], ["window", "living", -6.93, 0, -2.4, PI / 2], ["lamp", "living", -6.4, 0, -4.4, 0],
  ["fridge", "kitchen", 1.6, 0, -4.55, 0], ["stove", "kitchen", 3.25, 0, -4.6, 0], ["sink", "kitchen", 5.0, 0, -4.6, 0], ["cup", "kitchen", 4.45, 0.76, -1.55, 0], ["plate", "kitchen", 3.65, 0.76, -1.75, 0], ["pot", "kitchen", 3.06, 0.93, -4.58, 0], ["apple", "kitchen", 4.15, 0.76, -2.15, 0],
  ["toilet", "bathroom", 6.55, 0, 2.35, -PI / 2], ["washbasin", "bathroom", 4.3, 0, 1.33, 0], ["shower", "bathroom", 6.45, 0, 4.45, 0], ["towel", "bathroom", 4.66, 0.83, 1.32, 0.1], ["toothbrush", "bathroom", 3.92, 0.83, 1.15, 0], ["toilet_paper", "bathroom", 6.62, 0, 3.05, -PI / 2],
  ["bed", "bedroom", -5.95, 0, 2.6, PI / 2], ["pillow", "bedroom", -6.55, 0.53, 2.6, PI / 2], ["desk", "bedroom", 0.55, 0, 1.6, -PI / 2], ["computer", "bedroom", 0.47, 0.76, 1.7, -PI / 2], ["book", "bedroom", 0.55, 0.76, 1.1, -0.3], ["wardrobe", "bedroom", -3.4, 0, -0.65, 0],
  ["washing_machine", "balcony", 7.5, 0, -1.9, PI / 2], ["clothesline", "balcony", 9.15, 0, 0.6, PI / 2], ["clothes", "balcony", 8.1, 0, 1.2, 0], ["potted_plant", "balcony", 9.35, 0, 3.05, 0], ["slippers", "balcony", 7.45, 0, 2.3, PI / 2], ["balcony_chair", "balcony", 8.2, 0, -0.7, PI / 2],
  ["stairs", "third_floor", -1.4, 0, 4.5, 0], ["air_conditioner", "third_floor", -3.0, 0, -4.9, 0], ["fan", "third_floor", -0.8, 0, -2.6, -0.5], ["curtain", "third_floor", -6.92, 0, -1.2, PI / 2], ["suitcase", "third_floor", 1.6, 0, -3.4, -0.4], ["guitar", "third_floor", -4.9, 0.02, -4.75, 0],
];

function flight(p, H, mat2) { const n = 16, run = 5.0 / n, rise = H / n; for (let i = 0; i < n; i++) { box(p, run + 0.02, 0.06, 0.8, mat("#b98555", WOOD), -1.4 - i * run, (i + 1) * rise - 0.03, 4.5); box(p, run, rise, 0.8, mat("#e9e2d6"), -1.4 - i * run, (i + 0.5) * rise - 0.03, 4.5); }
  const hr = cyl(p, 0.025, 0.025, Math.hypot(5, H), mat("#8b5a3c", WOOD), -3.85, H / 2 + 0.9, 4.12, 8); hr.rotation.z = PI / 2 + Math.atan2(H, 5); }

export function buildHome(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  for (const f of category.floors) { const g = new THREE.Group(); g.name = "floor-" + f.id; g.position.y = f.level * H; root.add(g); floors[f.id] = g; }
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; floors[r.floor].add(rooms[r.id]); }
  const base = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.36, 10.8), mat("#2a2f3a", { r: 0.8 })); base.position.y = -0.28; base.receiveShadow = true; root.add(base);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(34, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.46; ground.receiveShadow = true; root.add(ground);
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
    bedroom: () => mat("#fff", { map: woodTex("#c89a6a", [2.2, 1.4]), r: 0.6 }),
    bathroom: () => mat("#fff", { map: tileTex("#e9f2f6", "#d6e7ef", "#a9bcc6", 10, [1.4, 1.4]), r: 0.3 }),
    balcony: () => mat("#fff", { map: tileTex("#c9a27a", "#b48c62", "#8a6a4a", 6, [1, 2]), r: 0.7 }),
    third_floor: () => mat("#fff", { map: woodTex("#a8754a", [2.6, 2]), r: 0.55 }),
  };
  for (const r of category.rooms) { if (!floorMat[r.id]) continue; const [x0, z0, x1, z1] = r.bounds; const th = r.id === "balcony" ? 0.2 : 0.1; const f = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, th, z1 - z0), floorMat[r.id]()); f.position.set((x0 + x1) / 2, -th / 2 + (["bedroom", "third_floor"].includes(r.id) ? 0.012 : 0), (z0 + z1) / 2); f.receiveShadow = true; f.castShadow = r.id === "balcony"; rooms[r.id].add(f); }
  // 樓板（留樓梯口 x[-7,-1] z[4,5]）
  const slab = (fg, x0, z0, x1, z1, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.22, z1 - z0), c); m.position.set((x0 + x1) / 2, -0.11, (z0 + z1) / 2); m.receiveShadow = m.castShadow = true; fg.add(m); };
  const hall = () => mat("#fff", { map: woodTex("#d2b48c", [3, 2]), r: 0.6 });
  slab(floors["2F"], -7, -5, 7, 4, hall()); slab(floors["2F"], -1, 4, 7, 5, hall()); slab(floors["3F"], -7, -5, 3, 4, mat("#ddd")); slab(floors["3F"], -1, 4, 3, 5, mat("#ddd"));
  slab(floors["3F"], 3, -5, 7, 5, mat("#8d939b", { r: 0.9 })); // 2F 屋頂平台
  slab(floors["1F"], -7, 1, -1, 5, hall()); // 1F 樓梯間
  // 牆：[floor, x0,z0,x1,z1,h,room|null]
  const wallM = (h) => mat(h > 2 ? "#ece6dc" : "#f3eee6", { r: 0.9 }); const capM = mat("#c9b8a0", { r: 0.7 });
  const W = [
    ["1F", -7, -5, 1, -5, 2.6, "living"], ["1F", 1, -5, 7, -5, 2.6, "kitchen"], ["1F", -7, -5, -7, 1, 2.6, "living"], ["1F", -7, 1, -7, 5, 2.6, null],
    ["1F", -7, 5, -1, 5, 0.45, null], ["1F", -1, 5, 0.4, 5, 0.45, "entrance"], ["1F", 1.6, 5, 3, 5, 0.45, "entrance"], ["1F", 3, 5, 7, 5, 0.45, "bathroom"],
    ["1F", 7, -5, 7, 1, 0.45, "kitchen"], ["1F", 7, 1, 7, 5, 0.45, "bathroom"],
    ["1F", -7, 1, -2.4, 1, 1.25, "living"], ["1F", 1, 1, 3, 1, 1.25, "entrance"], ["1F", 3, 1, 7, 1, 1.25, "bathroom"],
    ["1F", 1, -5, 1, -3.4, 1.25, "kitchen"], ["1F", -1, 1, -1, 1.2, 1.25, "entrance"], ["1F", -1, 2.1, -1, 3.95, 1.25, "entrance"], ["1F", 3, 1, 3, 1.2, 1.25, "bathroom"], ["1F", 3, 2.1, 3, 5, 1.25, "bathroom"],
    ["2F", -7, -5, 7, -5, 2.6, null], ["2F", -7, -5, -7, 5, 2.6, null], ["2F", -7, 5, 7, 5, 0.45, null], ["2F", 7, -5, 7, -2.5, 0.45, null], ["2F", 7, 3.5, 7, 5, 0.45, null],
    ["2F", -7, -1, -4.4, -1, 1.25, "bedroom"], ["2F", -2.4, -1, 1, -1, 1.25, "bedroom"], ["2F", 1, -1, 1, 0.4, 1.25, "bedroom"], ["2F", 1, 2.6, 1, 4, 1.25, "bedroom"], ["2F", -7, 4, -1.2, 4, 0.9, "bedroom"],
    ["3F", -7, -5, 3, -5, 2.6, "third_floor"], ["3F", -7, -5, -7, 5, 2.6, "third_floor"], ["3F", -7, 5, 3, 5, 0.45, "third_floor"], ["3F", 3, -5, 3, 5, 0.6, "third_floor"],
  ];
  for (const [fl, x0, z0, x1, z1, h, rid] of W) { const t = 0.12, w = Math.abs(x1 - x0) || t, d = Math.abs(z1 - z0) || t;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w + (z0 === z1 ? t : 0), h, d + (x0 === x1 ? t : 0)), wallM(h)); m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; (rid ? rooms[rid] : floors[fl]).add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(m.geometry.parameters.width + 0.02, 0.03, m.geometry.parameters.depth + 0.02), capM.clone()); c.position.set(m.position.x, h + 0.015, m.position.z); (rid ? rooms[rid] : floors[fl]).add(c); }
  // 外牆樓層帶（讓 2F/3F 看起來是一棟）
  for (const fl of ["2F", "3F"]) box(floors[fl], fl === "2F" ? 14.24 : 10.24, 0.22, 0.12, mat("#b9a68c"), fl === "2F" ? 0 : -2, -0.11, 5.06);
  // 樓梯 1F→2F（不可點的場景）
  flight(floors["1F"], H);
  // 陽台：欄杆＋落地窗
  const BA = rooms.balcony; const rail = mat("#3d3d3d", { m: 0.6, r: 0.35 }), glass = mat("#bfe3f5", { t: 0.3, r: 0.05 });
  box(BA, 0.04, 0.95, 6.0, glass, 9.78, 0.5, 0.5); box(BA, 0.06, 0.05, 6.0, rail, 9.78, 1.0, 0.5); for (const z of [-2.48, 3.48]) { box(BA, 2.8, 0.95, 0.04, glass, 8.4, 0.5, z); box(BA, 2.8, 0.05, 0.06, rail, 8.4, 1.0, z); }
  box(BA, 0.06, 2.3, 0.06, rail, 7.0, 1.15, -2.5); box(BA, 0.06, 2.3, 0.06, rail, 7.0, 1.15, 3.5); box(BA, 0.08, 0.08, 6.0, rail, 7.0, 2.3, 0.5);
  box(BA, 0.03, 2.2, 2.9, mat("#cfe8f7", { t: 0.3, r: 0.05 }), 7.0, 1.1, -1.0); box(BA, 0.03, 2.2, 2.9, mat("#cfe8f7", { t: 0.3, r: 0.05 }), 7.05, 1.1, 1.6);
  // 場景家具（不可點）
  const deco = (rid, fn) => { const g = new THREE.Group(); fn(g); rooms[rid].add(g); return g; };
  deco("living", (g) => { rbox(g, 3.0, 0.02, 2.2, 0.01, mat("#c8553d", { r: 1 }), -3.1, 0.016, -2.3); rbox(g, 2.6, 0.022, 1.8, 0.01, mat("#e8c07d", { r: 1 }), -3.1, 0.022, -2.3);
    cyl(g, 0.18, 0.14, 0.38, mat("#f2efe9"), -0.5, 0.19, -0.5); for (let i = 0; i < 7; i++) sph(g, 0.16, mat(i % 2 ? "#3f8f4f" : "#2f7a42", { r: 0.9 }), -0.5 + Math.sin(i) * 0.12, 0.55 + (i % 3) * 0.14, -0.5 + Math.cos(i * 1.7) * 0.12); });
  deco("kitchen", (g) => { const top = mat("#d9d4cc", { r: 0.35 });
    box(g, 0.85, 0.86, 0.6, mat("#f3efe7", WOOD), 4.05, 0.43, -4.6); box(g, 0.87, 0.04, 0.63, top, 4.05, 0.88, -4.6); box(g, 1.2, 0.86, 0.6, mat("#f3efe7", WOOD), 6.1, 0.43, -4.6); box(g, 1.22, 0.04, 0.63, top, 6.1, 0.88, -4.6);
    for (const x of [4.05, 5.0, 6.1]) box(g, x === 6.1 ? 1.15 : 0.82, 0.6, 0.35, mat("#e2d6c4", WOOD), x, 2.0, -4.78);
    box(g, 0.8, 0.12, 0.5, mat("#bfc6cc", { m: 0.7, r: 0.3 }), 3.25, 1.82, -4.7); box(g, 0.3, 0.6, 0.25, mat("#bfc6cc", { m: 0.7, r: 0.3 }), 3.25, 2.18, -4.82);
    cyl(g, 0.55, 0.55, 0.04, mat("#d6b38a", WOOD), 4.05, 0.74, -1.85, 40); cyl(g, 0.06, 0.12, 0.72, mat("#7a5434"), 4.05, 0.36, -1.85, 16);
    for (const [x, z] of [[3.25, -1.3], [4.85, -2.4]]) { cyl(g, 0.18, 0.18, 0.05, mat("#3d6b8f"), x, 0.62, z); for (const a of [0, 1, 2, 3]) cyl(g, 0.015, 0.015, 0.6, mat("#2b2b2b", { m: 0.6 }), x + Math.cos(a * PI / 2 + 0.8) * 0.13, 0.3, z + Math.sin(a * PI / 2 + 0.8) * 0.13, 6); } });
  deco("bedroom", (g) => { rbox(g, 2.4, 0.02, 1.6, 0.01, mat("#9fb7d4", { r: 1 }), -3.2, 0.028, 1.8);
    cyl(g, 0.24, 0.24, 0.05, mat("#333"), -0.1, 0.45, 1.6); rbox(g, 0.42, 0.42, 0.06, 0.03, mat("#333"), -0.33, 0.72, 1.6).rotation.y = PI / 2; cyl(g, 0.025, 0.025, 0.4, mat("#888", { m: 0.8 }), -0.1, 0.22, 1.6, 8); cyl(g, 0.22, 0.22, 0.03, mat("#222"), -0.1, 0.03, 1.6);
    box(g, 0.45, 0.5, 0.42, mat("#e8dccb", WOOD), -6.7, 0.25, 1.4); });
  deco("entrance", (g) => { box(g, 3.9, 0.08, 0.9, mat("#b98555", WOOD), 1.0, 0.04, 1.5); box(g, 1.0, 0.015, 0.6, mat("#8c3b2e", { r: 1 }), 1.0, 0.01, 3.9); });
  deco("bathroom", (g) => { rbox(g, 0.7, 0.02, 0.45, 0.01, mat("#7cb7d8", { r: 1 }), 4.3, 0.012, 2.0); });
  deco("third_floor", (g) => { rbox(g, 3.2, 0.02, 2.2, 0.01, mat("#e8c07d", { r: 1 }), -3.2, 0.034, -1.8);
    const so = mat("#6c5b7b", { r: 0.95 }); rbox(g, 2.0, 0.36, 0.8, 0.06, so, -3.6, 0.22, 0.4); rbox(g, 2.0, 0.5, 0.2, 0.06, so, -3.6, 0.55, 0.75); rbox(g, 0.4, 0.3, 0.12, 0.05, mat("#f8b195", { r: 0.9 }), -4.1, 0.55, 0.55);
    box(g, 0.4, 2.0, 1.4, mat("#8b6142", WOOD), 2.7, 1.0, -2.0); for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) box(g, 0.25, 0.3, 0.06, mat(["#e74c3c", "#3498db", "#f1c40f", "#2ecc71", "#9b59b6", "#e67e22"][(i + s) % 6]), 2.55, 0.3 + s * 0.48, -2.55 + i * 0.2); });
  // 物品
  const objects = {};
  for (const [id, rid, x, y, z, ry] of PLACE) { const g = new THREE.Group(); g.userData.H = H; B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); objects[id] = g; }
  return { rooms, objects, floors, H };
}
