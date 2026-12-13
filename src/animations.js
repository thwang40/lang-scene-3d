// 3D 動作動畫引擎：點短句時在對應物品上演出動作（約 2.8 秒後自動復原）。
// 每個短句在 vocab.js 有 anim 鍵；物品零件來自 models/home.js 的 userData.parts。
import * as THREE from "three";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const ss = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const hold = (t, a = 0.3, b = 0.82) => (t < a ? ss(t / a) : t < b ? 1 : 1 - ss((t - b) / (1 - b)));
const lerp = (a, b, k) => a + (b - a) * k;
const sphereGeo = new THREE.SphereGeometry(1, 10, 8), boxGeo = new THREE.BoxGeometry(1, 1, 1);
const texCache = {};
function charTex(ch, color) { const k = ch + color; if (texCache[k]) return texCache[k]; const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); g.font = "bold 96px 'Segoe UI Symbol','Noto Sans JP',sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 8; g.strokeStyle = "rgba(10,20,40,.55)"; g.strokeText(ch, 64, 70); g.fillStyle = color; g.fillText(ch, 64, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (texCache[k] = t); }
let barsTex = null;
function bars() { if (barsTex) return barsTex; const c = document.createElement("canvas"); c.width = 256; c.height = 144; const g = c.getContext("2d"); ["#ffffff", "#ffe600", "#00e5ff", "#00e676", "#ff3df5", "#ff1744", "#2962ff"].forEach((col, i) => { g.fillStyle = col; g.fillRect(i * (256 / 7), 0, 256 / 7 + 1, 104); }); g.fillStyle = "#111"; g.fillRect(0, 104, 256, 40); g.fillStyle = "#fff"; g.font = "bold 26px sans-serif"; g.fillText("ON AIR ▶", 70, 132); barsTex = new THREE.CanvasTexture(c); barsTex.colorSpace = THREE.SRGBColorSpace; return barsTex; }
const SPOUT = { sink: V(0, 1.13, -0.07), washbasin: V(-0.15, 1.0, -0.08) };

export function createAnimator(scene, objects) {
  const live = new Map(), parts = [];
  const tmpQ = new THREE.Quaternion();
  const at = (g, x, y, z) => g.localToWorld(V(x, y, z));
  const wdir = (g, x, y, z) => V(x, y, z).applyQuaternion(g.getWorldQuaternion(tmpQ));
  function spawn(pos, o = {}) {
    if (parts.length > 400) return;
    let m;
    if (o.ch) { m = new THREE.Sprite(new THREE.SpriteMaterial({ map: charTex(o.ch, o.color || "#fff"), transparent: true, depthWrite: false })); }
    else { m = new THREE.Mesh(o.box ? boxGeo : sphereGeo, new THREE.MeshBasicMaterial({ color: o.color || "#7fd3ff", transparent: true, opacity: o.opacity ?? 0.85, depthWrite: false })); }
    const s = o.size || 0.03; m.scale.set(s * (o.sx || 1), s * (o.sy || 1), s * (o.sz || 1)); m.position.copy(pos); scene.add(m);
    parts.push({ m, vel: o.vel ? o.vel.clone() : V(), g: o.gravity || 0, life: o.life || 1.2, age: 0, grow: o.grow || 0, base: s, op: o.opacity ?? 0.9, fn: o.fn, o });
  }
  const rnd = (a) => (Math.random() - 0.5) * a;
  function glow(target, color, ei) { target.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.userData.animE = new THREE.Color(color); m.userData.animEI = ei; } }); }
  function unglow(target) { target.traverse((m) => { delete m.userData.animE; delete m.userData.animEI; }); }
  function snap(gs) { const out = []; for (const g of gs) g.traverse((o) => out.push([o, o.position.clone(), o.rotation.clone(), o.scale.clone(), o.visible])); return out; }
  function restore(s) { for (const [o, p, r, sc, v] of s) { o.position.copy(p); o.rotation.copy(r); o.scale.copy(sc); o.visible = v; } }
  function feet(g, base, dz) { // 簡化的腳＋腳踝＋褲管
    const f = new THREE.Group(); f.position.copy(base); g.add(f); const skin = new THREE.MeshStandardMaterial({ color: "#f1c7a5", roughness: 0.7, transparent: true }), pant = new THREE.MeshStandardMaterial({ color: "#34495e", roughness: 0.9, transparent: true });
    for (const dx of [-0.075, 0.075]) { const ft = new THREE.Mesh(boxGeo, skin); ft.scale.set(0.085, 0.06, 0.22); ft.position.set(dx, 0.05, 0.0); f.add(ft); const toe = new THREE.Mesh(sphereGeo, skin); toe.scale.set(0.045, 0.032, 0.05); toe.position.set(dx, 0.05, 0.1); f.add(toe);
      const an = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.22, 12), skin); an.position.set(dx, 0.17, -0.07); f.add(an); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.3, 12), pant); pl.position.set(dx, 0.42, -0.07); f.add(pl); }
    f.userData.mats = [skin, pant]; return f; }
  const setOp = (f, o) => f.userData.mats.forEach((m) => (m.opacity = o));
  const sparkles = (g, n = 2, col = "#ffe27a", y = 0.6) => { if (Math.random() < n * 0.08) spawn(at(g, rnd(0.6), y + Math.random() * 0.3, rnd(0.6)), { ch: "✦", color: col, size: 0.12, vel: V(0, 0.35, 0), life: 1.0, grow: 0.05 }); };
  const objFeet = (g, P) => ({ base: P.pairs && P.pairs[0] ? V(P.pairs[0].position.x, 0, P.pairs[0].position.z) : V(0, 0, 0) });

  // ---- 動畫表：fn(ctx) → { touch?, dur?, start?(), update(t, dt), end?() }
  const A = {
    open_door: ({ P }) => ({ update: (t) => { P.pivot.rotation.y = 1.31 * hold(t, 0.35, 0.8); } }),
    close_door: ({ g, P }) => ({ update: (t) => { P.pivot.rotation.y = t < 0.25 ? 1.31 * ss(t / 0.25) : t < 0.55 ? 1.31 * (1 - ss((t - 0.25) / 0.3)) : 0; g.position.x = g.userData.bx + (t > 0.55 && t < 0.68 ? Math.sin(t * 160) * 0.01 : 0); } }),
    take_off_shoes: ({ g, P }) => { const b = objFeet(g, P).base; let f; return { start: () => { f = feet(g, b.clone().add(V(0, 0.0, 0))); },
      update: (t) => { const up = ss((t - 0.2) / 0.3), back = ss((t - 0.3) / 0.35); f.position.set(b.x, 0.36 * up - 0.02 * (1 - up), b.z - 0.5 * back); setOp(f, t < 0.7 ? 1 : 1 - ss((t - 0.7) / 0.15));
        P.pairs.forEach((s, i) => { const k = ss((t - 0.45) / 0.3); s.rotation.y = lerp(s.userData.r0 ?? (s.userData.r0 = s.rotation.y), 0, k); }); if (t > 0.5 && t < 0.8) sparkles(g, 1, "#fff6c0", 0.15); },
      end: () => { g.remove(f); } }; },
    put_on_shoes: ({ g, P }) => { const b = objFeet(g, P).base; let f; const pair = P.pairs[0]; return { start: () => { f = feet(g, V(b.x, 0.4, b.z - 0.5)); setOp(f, 0); },
      update: (t) => { setOp(f, ss(t / 0.15)); const d = ss((t - 0.12) / 0.35); const fw = ss((t - 0.55) / 0.3) * 0.38; f.position.set(b.x, lerp(0.4, -0.02, d) + (t > 0.55 && t < 0.85 ? Math.abs(Math.sin(t * 30)) * 0.04 : 0), lerp(b.z - 0.5, b.z, d) + fw);
        pair.position.z = (pair.userData.z0 ?? (pair.userData.z0 = pair.position.z)) + fw; pair.position.y = f.position.y + 0.02 > 0 ? Math.max(0, f.position.y + 0.02) * (t > 0.5 ? 1 : 0) : 0; },
      end: () => { g.remove(f); delete pair.userData.z0; } }; },
    put_on_slippers: (c) => A.put_on_shoes(c),
    take_off_slippers: (c) => A.take_off_shoes(c),
    open_fridge: ({ g, P }) => ({ update: (t) => { P.door.rotation.y = 1.7 * hold(t, 0.3, 0.8); if (t > 0.25 && t < 0.8 && Math.random() < 0.5) spawn(at(g, rnd(0.5), 0.4 + Math.random() * 1.2, 0.45), { color: "#e8f8ff", size: 0.04, vel: wdir(g, rnd(0.1), -0.15, 0.4), life: 1.2, opacity: 0.5, grow: 0.08 }); } }),
    tv_on: ({ g, P }) => { const m = P.screen.material; return { update: (t) => { const useBars = t > 0.08 && t < 0.5; m.map = m.emissiveMap = useBars ? bars() : P.tex; m.needsUpdate = true; P.screen.userData.animE = new THREE.Color("#ffffff"); P.screen.userData.animEI = t < 0.08 ? 2.2 * (t / 0.08) : 0.9 + 0.5 * hold(t) + 0.15 * Math.sin(t * 60); if (Math.random() < 0.15) sparkles(g, 2, "#9fe8ff", 1.2); }, end: () => { m.map = m.emissiveMap = P.tex; m.needsUpdate = true; } }; },
    lamp_on: ({ P }) => ({ update: (t) => { const k = hold(t, 0.15, 0.85); P.light.intensity = 3.5 + 11 * k; P.shade.userData.animE = new THREE.Color("#ffd27a"); P.shade.userData.animEI = 0.55 + 2.2 * k; P.bulb.userData.animE = new THREE.Color("#fff0c0"); P.bulb.userData.animEI = 2 + 5 * k; }, end: () => { P.light.intensity = 3.5; } }),
    lamp_off: ({ P }) => ({ update: (t) => { const k = hold(t, 0.15, 0.85); P.light.intensity = 3.5 * (1 - k); P.shade.userData.animE = new THREE.Color("#ffcf7a"); P.shade.userData.animEI = 0.55 * (1 - k); P.bulb.userData.animE = new THREE.Color("#ffe2a0"); P.bulb.userData.animEI = 2 * (1 - k); }, end: () => { P.light.intensity = 3.5; } }),
    open_window: ({ g, P }) => ({ update: (t) => { P.sash.position.x = -0.6 * hold(t, 0.3, 0.85); if (t > 0.25 && t < 0.85 && Math.random() < 0.45) spawn(at(g, rnd(0.5) - 0.3, 1.1 + Math.random() * 0.7, 0.1), { color: "#ffffff", size: 0.025, sx: 1, sy: 0.4, sz: 6, vel: wdir(g, 0, 0, 1.4), life: 1.4, opacity: 0.45, fn: (p) => (p.m.position.y += Math.sin(p.age * 8) * 0.004) }); } }),
    close_window: ({ P }) => ({ update: (t) => { P.sash.position.x = t < 0.2 ? -0.6 * ss(t / 0.2) : -0.6 * (1 - ss((t - 0.25) / 0.35)); } }),
    stove_on: ({ g, P }) => { const pot = objects.pot; return { touch: pot ? [pot] : [], update: (t) => { const on = t > 0.1 && t < 0.88; P.flames.forEach((f, i) => { f.visible = on; f.scale.setScalar(1 + 0.15 * Math.sin(t * 70 + i)); }); if (on && Math.random() < 0.6) spawn(at(g, 0.19 + rnd(0.1), 0.95, 0.02 + rnd(0.1)), { color: "#4aa8ff", size: 0.02, vel: V(0, 0.4, 0), life: 0.35, opacity: 0.8 });
      if (pot && t > 0.3 && Math.random() < 0.5) spawn(at(pot, rnd(0.15), 0.26, rnd(0.15)), { color: "#ffffff", size: 0.05, vel: V(rnd(0.1), 0.45, rnd(0.1)), life: 1.6, opacity: 0.45, grow: 0.12 }); } }; },
    cook: ({ g }) => { const st = objects.stove; const inner = st ? A.stove_on({ g: st, P: st.userData.parts }) : null; return { touch: st ? [st] : [], update: (t, dt) => { inner?.update(t, dt); g.children.forEach((c, i) => { if (i >= 2 && i <= 2) c.position.y = (c.userData.y0 ?? (c.userData.y0 = c.position.y)) + (t > 0.4 ? Math.abs(Math.sin(t * 40)) * 0.015 : 0); }); if (Math.random() < 0.5) spawn(at(g, rnd(0.15), 0.26, rnd(0.15)), { color: "#ffffff", size: 0.05, vel: V(rnd(0.1), 0.5, rnd(0.1)), life: 1.6, opacity: 0.5, grow: 0.12 }); }, end: () => g.children.forEach((c) => delete c.userData.y0) }; },
    water_tap: ({ g, id }) => { const sp = SPOUT[id] || V(0, 1.0, 0); return { update: (t) => { if (t > 0.1 && t < 0.85) for (let i = 0; i < 2; i++) spawn(at(g, sp.x + rnd(0.02), sp.y, sp.z + rnd(0.02)), { color: "#6cc7ff", size: 0.014, sy: 1.8, vel: V(rnd(0.1), -0.6, rnd(0.1)), gravity: 4, life: 0.4, opacity: 0.9 }); if (t > 0.2 && Math.random() < 0.15) sparkles(g, 3, "#bfefff", 0.95); } }; },
    shower_on: ({ g }) => ({ update: (t) => { if (t > 0.08 && t < 0.88) for (let i = 0; i < 4; i++) spawn(at(g, 0.06 + rnd(0.16), 1.92, -0.3 + rnd(0.16)), { color: "#7fd3ff", size: 0.012, sy: 2.2, vel: wdir(g, rnd(0.3), -1.2, 0.35 + rnd(0.3)), gravity: 5, life: 0.65, opacity: 0.85 }); if (Math.random() < 0.3) spawn(at(g, rnd(0.6), 0.5 + Math.random(), rnd(0.6)), { color: "#ffffff", size: 0.06, vel: V(0, 0.25, 0), life: 1.5, opacity: 0.25, grow: 0.15 }); } }),
    toilet_lid: ({ P }) => ({ update: (t) => { P.lid.rotation.x = -1.35 * (1 - hold(t, 0.3, 0.75)); } }),
    flush: ({ g }) => ({ update: (t) => { if (t > 0.1 && t < 0.8) for (let i = 0; i < 2; i++) { const a0 = Math.random() * 6.28; spawn(at(g, 0, 0.36, 0.08), { color: i ? "#4fb3ff" : "#bfe9ff", size: 0.02, life: 0.9, opacity: 0.9, fn: (p) => { const a = a0 + p.age * 9, r = 0.13 * (1 - p.age / 0.9); p.m.position.copy(at(g, Math.cos(a) * r, 0.37 - p.age * 0.12, 0.08 + Math.sin(a) * r * 1.25)); } }); } } }),
    open_umbrella: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.3, 0.82), o = ss((t - 0.25) / 0.25) * (t < 0.82 ? 1 : 1 - ss((t - 0.82) / 0.18)); P.u.position.y = (P.u.userData.y0 ?? (P.u.userData.y0 = P.u.position.y)) + 0.8 * k; P.u.position.z = 0.03 + 0.35 * k; P.u.rotation.z = P.u.userData.rz0 ?? (P.u.userData.rz0 = P.u.rotation.z); P.u.rotation.z *= 1 - k;
      P.c.scale.set(1 + 6.5 * o, 1 - 0.6 * o, 1 + 6.5 * o); P.c.position.y = 0.62 + 0.25 * o; if (o > 0.5) for (let i = 0; i < 2; i++) spawn(at(g, rnd(1.4), 2.6, 0.35 + rnd(1.4)), { color: "#8fd0ff", size: 0.01, sy: 3, vel: V(0, -3, 0), life: 0.8, opacity: 0.7 }); }, end: () => { delete P.u.userData.y0; delete P.u.userData.rz0; } }),
    wash_clothes: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.15, 0.85); P.drum.rotation.z += dt * 18 * k; g.position.x = g.userData.bx + Math.sin(t * 140) * 0.006 * k; g.position.z = g.userData.bz + Math.cos(t * 120) * 0.005 * k; if (Math.random() < 0.6 * k) spawn(at(g, rnd(0.3), 0.4 + rnd(0.3), 0.35), { color: "#ffffff", size: 0.03 + Math.random() * 0.03, vel: wdir(g, rnd(0.2), 0.5, 0.2), life: 1.3, opacity: 0.6 }); } }),
    hang_clothes: ({ g, P, id }) => { if (id === "clothes") { return { update: (t) => { const k = hold(t, 0.35, 0.82); P.shirt.position.y = 0.41 + 1.1 * k; P.shirt.rotation.x = -1.45 * k; P.shirt.rotation.z = Math.sin(t * 9) * 0.15 * k; } }; }
      return { update: (t) => { P.hang.forEach((h, i) => { const d = ss((t - i * 0.08) / 0.35); h.position.y = 1.85 - 0.9 * (1 - d) * (t < 0.82 ? 1 : 0); h.rotation.x = Math.sin(t * 8 + i) * 0.2 * d; }); } }; },
    dry_clothes: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.2, 0.85); P.hang.forEach((h, i) => { h.rotation.x = Math.sin(t * 10 + i * 0.7) * 0.45 * k; }); if (Math.random() < 0.3 * k) spawn(at(g, -1.6, 1.4 + Math.random() * 0.4, rnd(0.6)), { color: "#ffffff", size: 0.02, sx: 6, sy: 0.4, vel: wdir(g, 1.6, 0, 0), life: 1.8, opacity: 0.4 }); if (Math.random() < 0.15) spawn(at(g, rnd(2), 2.4, rnd(0.5)), { ch: "☀", color: "#ffd84a", size: 0.18, vel: V(0, 0.2, 0), life: 1.2 }); } }),
    fold_clothes: ({ P }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); P.shirt.scale.set(1 - 0.45 * k, 1 + 2 * k, 1 - 0.3 * Math.sin(t * Math.PI)); P.shirt.position.y = 0.41 + Math.sin(t * Math.PI) * 0.25; } }),
    water_flowers: ({ g, id }) => { const can = objects.watering_can, fl = objects.flower; return { touch: [can, fl], start: () => { can.rotation.order = "YXZ"; },
      update: (t) => { const k = hold(t, 0.3, 0.85); const tgt = V(-2.25, 0.62, 6.45); can.position.lerpVectors(can.userData.b0 ?? (can.userData.b0 = can.position.clone()), tgt, k); can.rotation.x = -0.75 * ss((t - 0.28) / 0.15) * (t < 0.82 ? 1 : 0);
        if (t > 0.38 && t < 0.82) for (let i = 0; i < 3; i++) spawn(at(can, 0, 0.42, 0.46), { color: "#6cc7ff", size: 0.014, sy: 1.6, vel: V(rnd(0.4) - 0.2, -0.3, rnd(0.4)), gravity: 4.5, life: 0.6, opacity: 0.9 });
        fl.userData.parts.heads.forEach((h, i) => { const p = ss((t - 0.45 - (i % 6) * 0.03) / 0.25); h.scale.y = 1 + 0.25 * p * (1 - ss((t - 0.85) / 0.15)); h.rotation.z = Math.sin(t * 10 + i) * 0.12 * p; }); if (t > 0.6) sparkles(fl, 3, "#ffe27a", 0.5); },
      end: () => { delete can.userData.b0; } }; },
    flower_bloom: ({ g, P }) => ({ update: (t) => { P.heads.forEach((h, i) => { const p = Math.sin(Math.min(1, Math.max(0, (t - i * 0.03) / 0.6)) * Math.PI); h.scale.setScalar(1 + 0.35 * p); h.rotation.z = Math.sin(t * 8 + i) * 0.1; }); sparkles(g, 4, "#ffb3d1", 0.5); } }),
    tree_sway: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.2, 0.85); P.crown.rotation.z = Math.sin(t * 10) * 0.08 * k; P.crown.rotation.x = Math.cos(t * 8) * 0.05 * k; if (Math.random() < 0.35 * k) spawn(at(g, rnd(1.4), 2.4, rnd(1.4)), { color: Math.random() < 0.5 ? "#4aa34f" : "#9ccc65", size: 0.03, sx: 1.4, sy: 0.3, vel: V(0.3, -0.5, rnd(0.3)), life: 2, opacity: 0.9, fn: (p) => (p.m.rotation.z += 0.2) }); } }),
    open_mailbox: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.3, 0.82); P.door.rotation.x = 1.45 * k; P.letter.position.y = 1.12 + 0.28 * ss((t - 0.3) / 0.25) * (t < 0.82 ? 1 : 0); P.letter.position.z = 0.05 + 0.12 * k; P.flag.rotation.z = -1.4 * k; if (t > 0.45 && t < 0.8) sparkles(g, 2, "#fff6c0", 1.3); } }),
    ride_bike: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.25, 0.8); P.wheels.forEach((w) => (w.rotation.x += dt * 14 * (k + 0.2))); const f = V(0, 0, 1).applyQuaternion(g.quaternion); g.position.set(g.userData.bx + f.x * 0.9 * k, g.userData.by, g.userData.bz + f.z * 0.9 * k); } }),
    fill_can: ({ g }) => ({ update: (t) => { if (t > 0.1 && t < 0.75) for (let i = 0; i < 2; i++) spawn(at(g, rnd(0.05), 0.75, rnd(0.05)), { color: "#6cc7ff", size: 0.014, sy: 1.8, vel: V(0, -1, 0), gravity: 3, life: 0.3 }); g.position.y = g.userData.by + Math.abs(Math.sin(t * 20)) * 0.02 * (t > 0.75 ? 1 : 0); } }),
    sit: ({ g }) => ({ update: (t) => { const s = t < 0.3 ? 0 : Math.sin(((t - 0.3) / 0.7) * Math.PI * 3) * Math.exp(-(t - 0.3) * 3); g.scale.set(1 + 0.04 * s, 1 - 0.12 * Math.abs(s), 1 + 0.04 * s); if (t > 0.25 && t < 0.4) sparkles(g, 3, "#ffffff", 0.6); } }),
    bounce: ({ g }) => ({ update: (t) => { g.position.y = g.userData.by + Math.abs(Math.sin(t * Math.PI * 3)) * 0.12 * (1 - t); } }),
    wiggle: ({ g }) => ({ update: (t) => { g.rotation.y = g.userData.bry + Math.sin(t * 25) * 0.12 * (1 - t); } }),
    sparkle: ({ g }) => ({ update: (t) => { g.position.y = g.userData.by + Math.sin(t * Math.PI) * 0.05; sparkles(g, 5, "#ffe27a", 0.5); } }),
    put_down: ({ g }) => ({ update: (t) => { g.position.y = g.userData.by + (t < 0.5 ? 0.25 * ss(t / 0.25) * (1 - ss((t - 0.25) / 0.25)) : 0); g.scale.y = t > 0.48 && t < 0.62 ? 0.9 : 1; } }),
    lift: ({ g }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); g.position.y = g.userData.by + 0.32 * k; g.rotation.y = g.userData.bry + 6.283 * ss((t - 0.2) / 0.6); sparkles(g, 1, "#ffffff", 0.4); } }),
    drink: ({ g }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); g.position.y = g.userData.by + 0.4 * k; g.rotation.z = -1.0 * ss((t - 0.3) / 0.2) * (t < 0.8 ? 1 : 0); } }),
    heavy_lift: ({ g }) => ({ update: (t) => { const k = hold(t, 0.4, 0.75); g.position.y = g.userData.by + 0.14 * k; g.position.x = g.userData.bx + Math.sin(t * 90) * 0.01 * k; } }),
    eat: ({ g }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); g.position.y = g.userData.by + 0.3 * k; g.rotation.y = g.userData.bry + t * 4; if (t > 0.4 && t < 0.8 && Math.random() < 0.2) spawn(at(g, rnd(0.3), 0.5, rnd(0.3)), { ch: "♥", color: "#ff5d7a", size: 0.12, vel: V(0, 0.4, 0), life: 1 }); } }),
    clock_tick: ({ g, P }) => ({ update: (t, dt) => { P.min.rotation.z -= dt * 9; P.hour.rotation.z -= dt * 0.75; g.position.y = g.userData.by + Math.sin(t * 60) * 0.004; } }),
    keys_jingle: ({ g }) => ({ update: (t) => { const k = hold(t, 0.2, 0.8); g.position.y = g.userData.by + 0.25 * k; g.rotation.z = Math.sin(t * 45) * 0.35 * k; sparkles(g, 3, "#ffe27a", 0.25); } }),
    use_keys: ({ g }) => ({ update: (t) => { const k = hold(t, 0.25, 0.8); g.position.y = g.userData.by + 0.3 * k; g.rotation.x = -1.4 * k; g.rotation.y = g.userData.bry + 1.6 * ss((t - 0.35) / 0.3) * (t < 0.8 ? 1 : 0); if (t > 0.6 && t < 0.7) sparkles(g, 6, "#ffe27a", 0.3); } }),
    mirror_shimmer: ({ g, P }) => ({ update: (t) => { P.glass.userData.animE = new THREE.Color("#ffffff"); P.glass.userData.animEI = 0.8 * Math.sin(t * Math.PI) * (0.6 + 0.4 * Math.sin(t * 30)); sparkles(g, 4, "#e0f4ff", 0.8); } }),
    open_cabinet: ({ g, P }) => ({ update: (t) => { (P.doors || []).forEach(({ pv, sgn }) => (pv.rotation.y = sgn * 1.45 * hold(t, 0.3, 0.8))); if (P.door) P.door.rotation.x = 1.4 * hold(t); } }),
    study: ({ g }) => ({ update: (t) => { if (Math.random() < 0.18) spawn(at(g, rnd(0.6), 0.95, rnd(0.3)), { ch: ["✎", "あ", "A", "✦"][Math.floor(Math.random() * 4)], color: "#9fe8ff", size: 0.14, vel: V(0, 0.45, 0), life: 1.2 }); } }),
    type: ({ g, P }) => ({ update: (t) => { P.screen.userData.animE = new THREE.Color("#ffffff"); P.screen.userData.animEI = 0.9 + 0.8 * hold(t) + 0.2 * Math.sin(t * 50); if (Math.random() < 0.5) spawn(at(g, rnd(0.35), 0.03, 0.1 + rnd(0.1)), { color: "#58d6ff", size: 0.012, box: true, vel: V(0, 0.4, 0), life: 0.6 }); if (Math.random() < 0.08) spawn(at(g, rnd(0.3), 0.6, -0.1), { ch: "✉", color: "#ffffff", size: 0.13, vel: V(0, 0.35, 0), life: 1.2 }); } }),
    read: ({ g, P }) => { const b = P.books[2]; return { update: (t) => { const k = hold(t, 0.3, 0.8); b.position.y = (b.userData.y0 ?? (b.userData.y0 = b.position.y)) + 0.25 * k; b.rotation.x = -0.9 * k; if (t > 0.35 && Math.random() < 0.12) spawn(at(g, rnd(0.3), 0.45, rnd(0.2)), { ch: "★", color: "#ffd84a", size: 0.1, vel: V(0, 0.35, 0), life: 1 }); }, end: () => delete b.userData.y0 }; },
    sleep: ({ g, id }) => ({ update: (t) => { g.scale.y = 1 - 0.12 * hold(t, 0.2, 0.85); if (Math.random() < 0.09) spawn(at(g, id === "bed" ? 0 : 0, 0.5, id === "bed" ? -0.7 : 0), { ch: "Z", color: "#bcd7ff", size: 0.12 + Math.random() * 0.1, vel: V(0.15, 0.4, 0), life: 1.6, grow: 0.08 }); } }),
    wake: ({ g }) => ({ update: (t) => { g.position.y = g.userData.by + Math.abs(Math.sin(t * Math.PI * 2)) * 0.06 * (1 - t); if (Math.random() < 0.12) spawn(at(g, rnd(1), 1.0, rnd(1)), { ch: "☀", color: "#ffd84a", size: 0.2, vel: V(0, 0.3, 0), life: 1.2 }); } }),
    towel_wave: ({ g }) => ({ update: (t) => { const k = hold(t, 0.2, 0.8); g.position.y = g.userData.by + 0.25 * k; g.rotation.z = Math.sin(t * 22) * 0.4 * k; } }),
    brush_teeth: ({ g }) => ({ update: (t) => { const k = hold(t, 0.2, 0.85); g.position.y = g.userData.by + 0.18 * k; g.position.x = g.userData.bx + Math.sin(t * 55) * 0.05 * k; if (Math.random() < 0.5 * k) spawn(at(g, rnd(0.1), 0.35, rnd(0.1)), { color: "#ffffff", size: 0.02 + Math.random() * 0.02, vel: V(rnd(0.3), 0.25, rnd(0.3)), life: 0.8, opacity: 0.85 }); } }),
    tp_roll: ({ g, P }) => ({ update: (t, dt) => { P.roll.rotation.x += dt * 16 * hold(t, 0.1, 0.8); if (Math.random() < 0.35) spawn(at(g, 0.13, 0.52, 0.1), { color: "#ffffff", size: 0.02, sx: 3, sy: 0.3, sz: 2, vel: V(0, -0.4, 0.2), life: 0.8, opacity: 0.95 }); } }),
    water_plant: ({ g, P }) => ({ update: (t) => { if (t > 0.1 && t < 0.7) for (let i = 0; i < 2; i++) spawn(at(g, rnd(0.3), 1.2, rnd(0.3)), { color: "#6cc7ff", size: 0.013, sy: 1.8, vel: V(0, -1, 0), gravity: 3, life: 0.45 }); P.leaves.scale.y = 1 + 0.15 * ss((t - 0.5) / 0.2) * (1 - ss((t - 0.85) / 0.15)); } }),
    plant_grow: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.45, 0.82); P.leaves.scale.setScalar(1 + 0.45 * k); sparkles(g, 3, "#b9f6ca", 0.8); } }),
    climb_stairs: ({ g, P }) => ({ update: (t) => { P.steps.forEach((s, i) => { const d = Math.abs(t * 1.2 - i / P.steps.length); s.userData.animE = new THREE.Color("#ffc35a"); s.userData.animEI = Math.max(0, 1 - d * 8) * 1.4; }); const i = Math.min(P.steps.length - 1, Math.floor(t * P.steps.length)); if (Math.random() < 0.25) spawn(P.steps[i].getWorldPosition(V()).add(V(0, 0.15, rnd(0.4))), { ch: "👣", color: "#fff", size: 0.16, vel: V(0, 0.3, 0), life: 0.8 }); } }),
    descend_stairs: (c) => { const a = A.climb_stairs(c); return { update: (t, dt) => a.update(1 - t, dt) }; },
    ac_on: ({ g, P }) => ({ update: (t) => { P.flap.rotation.x = 0.8 * hold(t, 0.2, 0.85); if (t > 0.2 && t < 0.88) for (let i = 0; i < 2; i++) spawn(at(g, rnd(0.8), 2.1, 0.32), { color: "#7ff7ff", size: 0.02, sx: 4, sy: 0.4, vel: wdir(g, rnd(0.1), -0.7, 0.9), life: 1.4, opacity: 0.55, fn: (p) => (p.m.position.x += Math.sin(p.age * 9) * 0.003) }); if (Math.random() < 0.06) spawn(at(g, rnd(0.8), 1.7, 0.7), { ch: "❄", color: "#c8f6ff", size: 0.14, vel: wdir(g, 0, -0.4, 0.6), life: 1.4 }); } }),
    fan_on: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.12, 0.88); P.blades.rotation.z += dt * 30 * k; P.head.rotation.y = Math.sin(t * 7) * 0.7 * k; if (Math.random() < 0.35 * k) spawn(at(g, rnd(0.3), 1.08 + rnd(0.3), 0.3), { color: "#ffffff", size: 0.02, sx: 0.4, sy: 0.4, sz: 5, vel: wdir(g, Math.sin(t * 7) * 0.8, 0, 1.4), life: 1.1, opacity: 0.45 }); } }),
    open_curtain: ({ P }) => ({ update: (t) => { const c = 0.55 * (1 - hold(t, 0.12, 0.88)) * (t < 0.12 ? 1 : 1) ; const o = t < 0.15 ? 0.55 : 0.55 * (1 - ss((t - 0.15) / 0.35)); const v = t > 0.88 ? 0 : o; P.L.position.x = -0.98 + v; P.R.position.x = 0.98 - v; P.L.scale.x = P.R.scale.x = 1 + v; } }),
    close_curtain: ({ P }) => ({ update: (t) => { const v = 0.55 * hold(t, 0.35, 0.85); P.L.position.x = -0.98 + v; P.R.position.x = 0.98 - v; P.L.scale.x = P.R.scale.x = 1 + v; } }),
    open_suitcase: ({ g, P }) => ({ update: (t) => { P.lid.rotation.x = -1.75 * hold(t, 0.3, 0.8); if (t > 0.3 && t < 0.8 && Math.random() < 0.15) spawn(at(g, rnd(0.3), 0.45, rnd(0.3)), { ch: "👕", color: "#fff", size: 0.15, vel: V(0, -0.15, 0), life: 0.8 }); } }),
    suitcase_roll: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.25, 0.8); P.handle.position.y = 0.45 * k; g.rotation.x = -0.25 * k; const f = V(0, 0, 1).applyQuaternion(g.quaternion); g.position.set(g.userData.bx + f.x * 0.5 * ss((t - 0.3) / 0.4) * (t < 0.8 ? 1 : 0), g.userData.by, g.userData.bz + f.z * 0.5 * ss((t - 0.3) / 0.4) * (t < 0.8 ? 1 : 0)); if (Math.random() < 0.1) spawn(at(g, 0, 0.9, 0), { ch: "✈", color: "#9fe8ff", size: 0.16, vel: V(0.3, 0.3, 0), life: 1.2 }); } }),
    play_guitar: ({ g, P }) => ({ update: (t) => { P.body.rotation.z = Math.sin(t * 12) * 0.08; P.body.rotation.x = -0.2 - 0.1 * hold(t); if (Math.random() < 0.18) spawn(at(g, rnd(0.3), 0.9, 0.2), { ch: Math.random() < 0.5 ? "♪" : "♫", color: ["#ffd84a", "#ff8ad8", "#7fe3ff"][Math.floor(Math.random() * 3)], size: 0.16, vel: V(rnd(0.3), 0.5, 0.1), life: 1.5, grow: 0.05 }); } }),
  };

  function play(id, key) {
    const g = objects[id]; if (!g) return 0; stop(id);
    const fn = A[key] || A.bounce; const ud = g.userData; ud.bx = g.position.x; ud.by = g.position.y; ud.bz = g.position.z; ud.bry = g.rotation.y;
    const inst = fn({ g, P: ud.parts || {}, id, objects }); const touched = [g, ...(inst.touch || []).filter(Boolean)]; const s = snap(touched);
    inst.start?.(); const dur = (inst.dur || 2.8) * 1000; live.set(id, { inst, s, touched, t0: performance.now(), dur, key });
    return dur;
  }
  function finish(id) { const L = live.get(id); if (!L) return; try { L.inst.end?.(); } catch {} restore(L.s); L.touched.forEach(unglow); live.delete(id); }
  function stop(id) { if (id) finish(id); else [...live.keys()].forEach(finish); }
  let last = performance.now();
  function update(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    for (const [id, L] of live) { const t = Math.min(1, (now - L.t0) / L.dur); try { L.inst.update(t, dt); } catch (e) { console.warn("anim", L.key, e); finish(id); continue; } if (t >= 1) finish(id); }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.age += dt; if (p.age >= p.life) { scene.remove(p.m); p.m.material.dispose(); parts.splice(i, 1); continue; }
      p.vel.y -= p.g * dt; p.m.position.addScaledVector(p.vel, dt); p.fn?.(p); const k = p.age / p.life; p.m.material.opacity = p.op * (k > 0.65 ? 1 - (k - 0.65) / 0.35 : 1); if (p.grow) p.m.scale.multiplyScalar(1 + p.grow * dt * 10); }
  }
  const isPlaying = (id) => (id ? live.has(id) : live.size > 0);
  return { play, stop, update, isPlaying, keys: Object.keys(A), get particleCount() { return parts.length; } };
}
