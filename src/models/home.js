// 「家裡」場景：切開屋頂的單層平面圖，5 個房間＋32 個可點物品。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, halfSphere, hit, canvasTex, woodTex, tileTex } from "./kit.js";
const PI = Math.PI;
const WOOD = { r: 0.55 }, CHROME = (c = "#d9dee4") => mat(c, { m: 0.9, r: 0.22 });

// ---------- 物品建構器（本地座標：地面為 y=0，正面朝 +z） ----------
const B = {
  door(g) {
    const fr = mat("#5b3a26", WOOD);
    box(g, 0.09, 2.14, 0.16, fr, -0.56, 1.07, 0); box(g, 0.09, 2.14, 0.16, fr, 0.56, 1.07, 0); box(g, 1.21, 0.09, 0.16, fr, 0, 2.15, 0);
    const piv = new THREE.Group(); piv.position.set(-0.5, 0, 0); piv.rotation.y = 0.55; g.add(piv);
    const pm = mat("#9b6a43", WOOD);
    box(piv, 1.0, 2.06, 0.05, pm, 0.5, 1.04, 0);
    for (const yy of [0.55, 1.45]) { box(piv, 0.74, 0.62, 0.02, mat("#8a5b37", WOOD), 0.5, yy, 0.03); box(piv, 0.74, 0.62, 0.02, mat("#8a5b37", WOOD), 0.5, yy, -0.03); }
    for (const zz of [0.06, -0.06]) sph(piv, 0.035, mat("#e2b45a", { m: 0.9, r: 0.25 }), 0.88, 1.0, zz);
    box(g, 1.1, 0.02, 0.55, mat("#7a4b3a", { r: 0.95 }), 0, 0.01, -0.45);
  },
  shoes(g) {
    const pair = (x, z, col, sole, ry) => { const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s);
      for (const dx of [-0.075, 0.075]) { box(s, 0.11, 0.035, 0.29, sole, dx, 0.018, 0); rbox(s, 0.105, 0.1, 0.22, 0.04, col, dx, 0.08, -0.03); sph(s, 0.052, col, dx, 0.06, 0.085, 1, 0.75, 1.1); box(s, 0.06, 0.01, 0.08, mat("#ffffff"), dx, 0.13, 0.02); } };
    pair(-0.16, 0, mat("#d0473a", { r: 0.7 }), mat("#f3f3f0"), 0.1); pair(0.2, 0.05, mat("#6b4026", { r: 0.4 }), mat("#2b1d14"), -0.15);
  },
  shoe_rack(g) {
    box(g, 1.1, 0.86, 0.38, mat("#efe3cf", WOOD), 0, 0.47, 0); box(g, 1.14, 0.035, 0.41, mat("#a8794d", WOOD), 0, 0.915, 0); box(g, 1.08, 0.04, 0.34, mat("#5a4636"), 0, 0.02, 0);
    for (const x of [-0.275, 0.275]) { box(g, 0.53, 0.78, 0.02, mat("#f7eedd", WOOD), x, 0.47, 0.2); box(g, 0.025, 0.2, 0.025, CHROME(), x + (x < 0 ? 0.22 : -0.22), 0.6, 0.22); }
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
      cyl(u, 0.07, 0.07, 0.03, mat(col), 0, 0.76, 0); const h = tor(u, 0.05, 0.012, mat("#6b4026", { r: 0.4 }), 0.05, 1.0, 0, PI); h.rotation.z = PI; };
    one(-0.04, 0, 0.12, "#2c4f8c"); one(0.05, 0.03, -0.1, "#e7b52e");
  },
  mirror(g) {
    rbox(g, 0.6, 1.55, 0.06, 0.02, mat("#b48a50", { m: 0.4, r: 0.35 }), 0, 0.85, 0);
    box(g, 0.5, 1.45, 0.015, mat("#e8f0f7", { m: 1, r: 0.04 }), 0, 0.85, 0.035);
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
    box(g, 1.38, 0.76, 0.005, mat("#000", { e: "#ffffff", ei: 0.9, emap: scr, map: scr, r: 0.2 }), 0, 1.06, 0.027);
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
    const hand = (ang, len, w, c) => { const p = new THREE.Group(); p.position.z = 0.05; p.rotation.z = -ang; s.add(p); box(p, w, len, 0.008, mat(c), 0, len / 2 - 0.02, 0); };
    hand(PI * 2 * (6.5 / 12), 0.13, 0.022, "#222"); hand(PI, 0.2, 0.014, "#222"); sph(s, 0.016, mat("#c0392b"), 0, 0, 0.056);
  },
  window(g) {
    const fr = mat("#f4f1ea", { r: 0.5 });
    const sky = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#6fb7f2"); gr.addColorStop(1, "#d9eefc"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(255,255,255,.9)"; for (const [x, y, r] of [[70, 70, 22], [95, 62, 28], [125, 72, 20], [190, 130, 16], [210, 124, 22]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.fillStyle = "#7fb57c"; c.fillRect(0, 210, w, 46); });
    box(g, 1.3, 1.0, 0.02, mat("#000", { e: "#ffffff", ei: 0.95, emap: sky, map: sky }), 0, 1.45, 0.0);
    box(g, 1.42, 0.07, 0.1, fr, 0, 1.98, 0.03); box(g, 1.42, 0.07, 0.1, fr, 0, 0.92, 0.03); box(g, 0.07, 1.1, 0.1, fr, -0.68, 1.45, 0.03); box(g, 0.07, 1.1, 0.1, fr, 0.68, 1.45, 0.03);
    box(g, 0.04, 1.0, 0.06, fr, 0, 1.45, 0.03); box(g, 1.3, 0.04, 0.06, fr, 0, 1.45, 0.03); box(g, 1.55, 0.05, 0.2, fr, 0, 0.88, 0.08);
    for (const x of [-0.85, 0.85]) rbox(g, 0.28, 1.75, 0.08, 0.04, mat("#e8d3a9", { r: 0.95 }), x, 1.2, 0.1);
    cyl(g, 0.015, 0.015, 2.0, CHROME("#b8a07a"), 0, 2.12, 0.1, 8).rotation.z = PI / 2;
  },
  lamp(g) {
    cyl(g, 0.18, 0.2, 0.04, mat("#2c2c2c", { m: 0.6, r: 0.35 }), 0, 0.02, 0); cyl(g, 0.018, 0.018, 1.45, mat("#b89b5e", { m: 0.85, r: 0.3 }), 0, 0.75, 0, 10);
    cyl(g, 0.14, 0.26, 0.32, mat("#fff1d0", { e: "#ffcf7a", ei: 0.55, r: 0.9, side: THREE.DoubleSide }), 0, 1.55, 0, 32, true);
    sph(g, 0.06, mat("#fff", { e: "#ffe2a0", ei: 2 }), 0, 1.5, 0);
    const L = new THREE.PointLight("#ffcf8a", 3.5, 4.5, 1.6); L.position.set(0, 1.5, 0); g.add(L);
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
    tor(g, 0.065, 0.01, mat("#3aa0ff", { e: "#2a7bff", ei: 2.2 }), 0.19, 0.925, 0.02).rotation.x = PI / 2;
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
    box(g, 0.56, 0.32, 0.004, mat("#000", { e: "#fff", ei: 0.9, map: scr, emap: scr }), 0, 0.38, -0.104);
    box(g, 0.44, 0.018, 0.14, mat("#e8eaed"), -0.02, 0.009, 0.1); for (let r = 0; r < 4; r++) box(g, 0.4, 0.004, 0.022, mat("#c4c8ce"), -0.02, 0.02, 0.05 + r * 0.032);
    sph(g, 0.03, mat("#e8eaed"), 0.27, 0.015, 0.12, 0.75, 0.45, 1.1);
  },
  book(g) {
    const bk = (y, w, d, h, c, ry) => { const s = new THREE.Group(); s.position.y = y; s.rotation.y = ry; g.add(s); box(s, w, h, d, mat(c, { r: 0.7 }), 0, h / 2, 0); box(s, w - 0.012, h - 0.012, d + 0.002, mat("#fbf6e9"), 0.008, h / 2, 0); };
    bk(0, 0.24, 0.17, 0.035, "#2e86de", 0); bk(0.035, 0.22, 0.16, 0.03, "#e55039", 0.25); bk(0.065, 0.2, 0.15, 0.04, "#38ada9", -0.15);
    hit(g, 0.34, 0.2, 0.3, 0, 0.08, 0);
  },
  wardrobe(g) {
    const wd = mat("#c9a27a", WOOD);
    box(g, 1.25, 1.95, 0.58, wd, 0, 1.03, 0); box(g, 1.3, 0.06, 0.62, mat("#9c7650"), 0, 2.03, 0); box(g, 1.2, 0.06, 0.55, mat("#5a4636"), 0, 0.03, 0);
    for (const x of [-0.31, 0.31]) { box(g, 0.6, 1.86, 0.015, mat("#d8b48c", WOOD), x, 1.03, 0.295); box(g, 0.02, 0.35, 0.03, CHROME("#b89b5e"), x + (x < 0 ? 0.26 : -0.26), 1.1, 0.31); }
    box(g, 1.2, 0.012, 0.01, mat("#8a6a4a"), 0, 0.35, 0.304);
  },
  toilet(g) {
    const w = mat("#fbfbfb", { r: 0.18 });
    cyl(g, 0.16, 0.12, 0.36, w, 0, 0.18, 0.06, 28).scale.set(1, 1, 1.25); const seat = tor(g, 0.16, 0.035, mat("#f2f2f2", { r: 0.25 }), 0, 0.39, 0.08); seat.rotation.x = PI / 2; seat.scale.set(1, 1.3, 1);
    rbox(g, 0.38, 0.06, 0.48, 0.03, w, 0, 0.62, -0.17).rotation.x = -1.35;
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
    const r = cyl(g, 0.065, 0.065, 0.11, mat("#ffffff", { r: 0.9 }), 0.13, 0.6, 0, 24); r.rotation.z = PI / 2; const c = cyl(g, 0.022, 0.022, 0.112, mat("#b98b5a"), 0.13, 0.6, 0, 12); c.rotation.z = PI / 2;
    cyl(g, 0.065, 0.065, 0.11, mat("#ffffff", { r: 0.9 }), 0, 0.73, 0, 24);
    box(g, 0.1, 0.004, 0.16, mat("#fff"), 0.13, 0.52, 0.06).rotation.x = 0.3;
    hit(g, 0.32, 0.4, 0.2, 0.08, 0.6, 0);
  },
};

// 物品擺放：[id, x, y, z, rotY]
const PLACE = [
  ["door", 1.0, 0, 5.0, 0], ["shoes", 0.3, 0, 4.25, 0], ["shoe_rack", -0.78, 0, 3.4, PI / 2], ["keys", -0.72, 0.935, 3.15, 0.4], ["umbrella", 2.55, 0, 4.45, 0], ["mirror", 2.9, 0, 3.4, -PI / 2],
  ["sofa", -3.1, 0, -0.75, PI], ["tv", -3.1, 0, -4.6, 0], ["table", -3.1, 0, -2.5, 0], ["chair", -5.2, 0, -2.4, PI / 2], ["clock", -0.9, 0, -4.93, 0], ["window", -6.93, 0, -2.4, PI / 2], ["lamp", -6.4, 0, -4.4, 0],
  ["fridge", 1.6, 0, -4.55, 0], ["stove", 3.25, 0, -4.6, 0], ["sink", 5.0, 0, -4.6, 0], ["cup", 4.45, 0.76, -1.55, 0], ["plate", 3.65, 0.76, -1.75, 0], ["pot", 3.06, 0.93, -4.58, 0], ["apple", 4.15, 0.76, -2.15, 0],
  ["bed", -5.95, 0, 2.6, PI / 2], ["pillow", -6.55, 0.53, 2.6, PI / 2], ["desk", -1.42, 0, 3.6, -PI / 2], ["computer", -1.5, 0.76, 3.7, -PI / 2], ["book", -1.45, 0.76, 3.15, -0.3], ["wardrobe", -3.6, 0, 1.4, 0],
  ["toilet", 6.55, 0, 2.35, -PI / 2], ["washbasin", 4.3, 0, 1.33, 0], ["shower", 6.45, 0, 4.45, 0], ["towel", 4.66, 0.83, 1.32, 0.1], ["toothbrush", 3.92, 0.83, 1.15, 0], ["toilet_paper", 6.62, 0, 3.05, -PI / 2],
];

export function buildHome(root, category) {
  const rooms = {}; for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; root.add(rooms[r.id]); }
  // 底座
  const base = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.36, 10.8), mat("#2a2f3a", { r: 0.8 })); base.position.y = -0.28; base.receiveShadow = true; root.add(base);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.46; ground.receiveShadow = true; root.add(ground);
  // 地板
  const floorMat = {
    entrance: () => mat("#fff", { map: tileTex("#9a9a94", "#8d8d86", "#6e6e68", 6, [2, 2]), r: 0.85 }),
    living: () => mat("#fff", { map: woodTex("#b98555", [2.4, 1.8]), r: 0.55 }),
    kitchen: () => mat("#fff", { map: tileTex("#efe6d6", "#c9b79c", "#b9ab95", 8, [2, 2], true), r: 0.4 }),
    bedroom: () => mat("#fff", { map: woodTex("#c89a6a", [1.8, 1.3]), r: 0.6 }),
    bathroom: () => mat("#fff", { map: tileTex("#e9f2f6", "#d6e7ef", "#a9bcc6", 10, [1.4, 1.4]), r: 0.3 }),
  };
  for (const r of category.rooms) { const [x0, z0, x1, z1] = r.bounds; const f = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.1, z1 - z0), floorMat[r.id]()); f.position.set((x0 + x1) / 2, -0.05, (z0 + z1) / 2); f.receiveShadow = true; rooms[r.id].add(f); }
  // 牆：[x0,z0,x1,z1,h,room]
  const wallM = (h) => mat(h > 2 ? "#ece6dc" : "#f3eee6", { r: 0.9 }); const capM = mat("#c9b8a0", { r: 0.7 });
  const walls = [
    [-7, -5, 1, -5, 2.6, "living"], [1, -5, 7, -5, 2.6, "kitchen"], [-7, -5, -7, 1, 2.6, "living"], [-7, 1, -7, 5, 2.6, "bedroom"],
    [-7, 5, -1, 5, 0.45, "bedroom"], [-1, 5, 0.4, 5, 0.45, "entrance"], [1.6, 5, 3, 5, 0.45, "entrance"], [3, 5, 7, 5, 0.45, "bathroom"],
    [7, -5, 7, 1, 0.45, "kitchen"], [7, 1, 7, 5, 0.45, "bathroom"],
    [-7, 1, -2.4, 1, 1.25, "bedroom"], [-1.6, 1, -1, 1, 1.25, "bedroom"], [1, 1, 3, 1, 1.25, "entrance"], [3, 1, 7, 1, 1.25, "bathroom"],
    [1, -5, 1, -3.4, 1.25, "kitchen"], [-1, 1, -1, 1.2, 1.25, "bedroom"], [-1, 2.1, -1, 5, 1.25, "bedroom"], [3, 1, 3, 1.2, 1.25, "bathroom"], [3, 2.1, 3, 5, 1.25, "bathroom"],
  ];
  for (const [x0, z0, x1, z1, h, rid] of walls) { const t = 0.12, w = Math.abs(x1 - x0) || t, d = Math.abs(z1 - z0) || t;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w + (z0 === z1 ? t : 0), h, d + (x0 === x1 ? t : 0)), wallM(h)); m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; rooms[rid].add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(m.geometry.parameters.width + 0.02, 0.03, m.geometry.parameters.depth + 0.02), capM.clone()); c.position.set(m.position.x, h + 0.015, m.position.z); rooms[rid].add(c); }
  // 場景家具（不可點）
  const deco = (rid, fn) => { const g = new THREE.Group(); fn(g); rooms[rid].add(g); return g; };
  deco("living", (g) => { rbox(g, 3.0, 0.02, 2.2, 0.01, mat("#c8553d", { r: 1 }), -3.1, 0.012, -2.3); rbox(g, 2.6, 0.022, 1.8, 0.01, mat("#e8c07d", { r: 1 }), -3.1, 0.014, -2.3);
    cyl(g, 0.18, 0.14, 0.38, mat("#f2efe9"), -0.5, 0.19, -0.5); for (let i = 0; i < 7; i++) sph(g, 0.16, mat(i % 2 ? "#3f8f4f" : "#2f7a42", { r: 0.9 }), -0.5 + Math.sin(i) * 0.12, 0.55 + (i % 3) * 0.14, -0.5 + Math.cos(i * 1.7) * 0.12); });
  deco("kitchen", (g) => { const top = mat("#d9d4cc", { r: 0.35 });
    box(g, 0.85, 0.86, 0.6, mat("#f3efe7", WOOD), 4.05, 0.43, -4.6); box(g, 0.87, 0.04, 0.63, top, 4.05, 0.88, -4.6); box(g, 1.2, 0.86, 0.6, mat("#f3efe7", WOOD), 6.1, 0.43, -4.6); box(g, 1.22, 0.04, 0.63, top, 6.1, 0.88, -4.6);
    for (const x of [4.05, 5.0, 6.1]) box(g, x === 6.1 ? 1.15 : 0.82, 0.6, 0.35, mat("#e2d6c4", WOOD), x, 2.0, -4.78);
    box(g, 0.8, 0.12, 0.5, mat("#bfc6cc", { m: 0.7, r: 0.3 }), 3.25, 1.82, -4.7); box(g, 0.3, 0.6, 0.25, mat("#bfc6cc", { m: 0.7, r: 0.3 }), 3.25, 2.18, -4.82);
    box(g, 2.6, 0.12, 0.004, mat("#9ec4d6"), 5.1, 1.3, -4.93);
    cyl(g, 0.55, 0.55, 0.04, mat("#d6b38a", WOOD), 4.05, 0.74, -1.85, 40); cyl(g, 0.06, 0.12, 0.72, mat("#7a5434"), 4.05, 0.36, -1.85, 16);
    for (const [x, z] of [[3.25, -1.3], [4.85, -2.4]]) { cyl(g, 0.18, 0.18, 0.05, mat("#3d6b8f"), x, 0.62, z); for (const a of [0, 1, 2, 3]) cyl(g, 0.015, 0.015, 0.6, mat("#2b2b2b", { m: 0.6 }), x + Math.cos(a * PI / 2 + 0.8) * 0.13, 0.3, z + Math.sin(a * PI / 2 + 0.8) * 0.13, 6); } });
  deco("bedroom", (g) => { rbox(g, 2.0, 0.02, 1.4, 0.01, mat("#9fb7d4", { r: 1 }), -3.9, 0.012, 3.4);
    cyl(g, 0.24, 0.24, 0.05, mat("#333"), -2.15, 0.45, 3.6); rbox(g, 0.42, 0.42, 0.06, 0.03, mat("#333"), -2.38, 0.72, 3.6).rotation.y = PI / 2; cyl(g, 0.025, 0.025, 0.4, mat("#888", { m: 0.8 }), -2.15, 0.22, 3.6, 8); cyl(g, 0.22, 0.22, 0.03, mat("#222"), -2.15, 0.03, 3.6);
    box(g, 0.45, 0.5, 0.42, mat("#e8dccb", WOOD), -6.7, 0.25, 1.4); });
  deco("entrance", (g) => { box(g, 3.9, 0.08, 0.9, mat("#b98555", WOOD), 1.0, 0.04, 1.5); box(g, 1.0, 0.015, 0.6, mat("#8c3b2e", { r: 1 }), 1.0, 0.01, 3.9); });
  deco("bathroom", (g) => { rbox(g, 0.7, 0.02, 0.45, 0.01, mat("#7cb7d8", { r: 1 }), 4.3, 0.012, 2.0); });
  // 物品
  const objects = {};
  for (const [id, x, y, z, ry] of PLACE) { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; const o = category.rooms.find((r) => { const [a, b, c, d] = r.bounds; return x >= a && x <= c && z >= b && z <= d; });
    const rid = { door: "entrance", window: "living", clock: "living" }[id] || o.id; g.userData = { objId: id, room: rid }; rooms[rid].add(g); objects[id] = g; }
  return { rooms, objects };
}
