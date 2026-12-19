// 3D 動作動畫引擎：點短句時在對應物品上演出動作（約 2.8 秒後自動復原）。
// 每個短句在 vocab.js 有 anim 鍵；物品零件來自 models/home.js 的 userData.parts。
import * as THREE from "three";
import { createActor } from "./models/actor.js";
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


  // 安全帽：半透明騎士頭肩剪影＋安全帽弧線軌跡。on=true 戴上、false 脫下。
  function helmetAnim({ g }, on) {
    let rider, mats = [], ring, ringMat;
    const S = () => V(g.userData.bx, g.userData.by, g.userData.bz), H = 0.86, W = () => V(g.userData.bx, g.userData.by + H - 0.14, g.userData.bz - 0.2);
    const setRider = (o) => mats.forEach((m) => (m.opacity = o));
    const place = (v, tilt) => { g.position.copy(v); g.rotation.x = tilt; };
    return {
      dur: 4.4,
      start: () => {
        const parent = g.parent, b = S(); rider = new THREE.Group(); rider.position.set(b.x, b.y + H, b.z - 0.2); parent.add(rider);
        const mk = (geo, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.MeshBasicMaterial({ color: "#8fd3ff", transparent: true, opacity: 0, depthWrite: false }); mats.push(m); const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); rider.add(o); return o; };
        mk(sphereGeo, 0, 0, 0, 0.135, 0.15, 0.14);
        mk(new THREE.CylinderGeometry(0.045, 0.055, 0.12, 12), 0, -0.17, 0);
        mk(sphereGeo, 0, -0.31, 0, 0.3, 0.1, 0.14);
        mk(new THREE.CylinderGeometry(0.2, 0.26, 0.3, 14), 0, -0.5, 0);
        ringMat = new THREE.MeshBasicMaterial({ color: "#35e07a", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
        const rg = new THREE.RingGeometry(0.2, 0.235, 40); rg.rotateX(-Math.PI / 2); ring = new THREE.Mesh(rg, ringMat); ring.position.set(0, -0.06, 0); rider.add(ring);
      },
      update: (t) => {
        const s0 = S(), w = W(), top = w.clone().add(V(0, 0.14, 0));
        const fadeIn = ss(t / 0.1), fadeOut = t > 0.86 ? 1 - ss((t - 0.86) / 0.14) : 1; setRider(0.34 * fadeIn * fadeOut);
        if (on) {
          if (t < 0.12) place(s0, 0);
          else if (t < 0.58) { const e = ss((t - 0.12) / 0.46); const p = s0.clone().lerp(top, e); p.y += 0.3 * Math.sin(Math.PI * e); p.x += 0.12 * Math.sin(Math.PI * e); place(p, -0.55 * Math.sin(Math.PI * e)); }
          else if (t < 0.7) { const e = ss((t - 0.58) / 0.12); const p = top.clone().lerp(w, e); p.y -= 0.025 * Math.sin(Math.PI * e); place(p, 0); }
          else if (t < 0.86) place(w, 0);
          else { const e = ss((t - 0.86) / 0.14); place(w.clone().lerp(s0, e), 0); }
          const r = t > 0.66 && t < 0.9 ? (t - 0.66) / 0.24 : -1; ringMat.opacity = r >= 0 ? 0.85 * (1 - r) : 0; if (r >= 0) ring.scale.setScalar(1 + 1.3 * r);
          const lock = t > 0.66 && t < 0.86 ? 1 - Math.abs((t - 0.76) / 0.1) : 0; if (lock > 0) { g.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.userData.animE = new THREE.Color("#35e07a"); m.userData.animEI = 1.4 * lock; } }); } else g.traverse((m) => { if (m.isMesh) { delete m.userData.animE; delete m.userData.animEI; } });
          if (t > 0.68 && t < 0.8 && Math.random() < 0.3) spawn(at(g, rnd(0.3), 0.9, rnd(0.3) - 0.2), { ch: "✔", color: "#35e07a", size: 0.14, vel: V(0, 0.35, 0), life: 0.8, grow: 0.04 });
        } else {
          const lift = w.clone().add(V(0, 0.26, 0.04));
          if (t < 0.14) place(w, 0);
          else if (t < 0.36) { const e = ss((t - 0.14) / 0.22); place(w.clone().lerp(lift, e), 0.5 * Math.sin(Math.PI * Math.min(1, e * 0.9))); }
          else if (t < 0.8) { const e = ss((t - 0.36) / 0.44); const p = lift.clone().lerp(s0, e); p.x += 0.14 * Math.sin(Math.PI * e); place(p, 0.35 * (1 - e)); }
          else place(s0, 0);
          if (t > 0.78 && t < 0.92 && Math.random() < 0.25) spawn(at(g, rnd(0.3), 0.3, rnd(0.3)), { ch: "✦", color: "#fff27a", size: 0.12, vel: V(0, 0.3, 0), life: 0.8, grow: 0.04 });
        }
      },
      end: () => { if (rider) { rider.parent?.remove(rider); rider.traverse((o) => { if (o.isMesh && o.geometry !== sphereGeo) o.geometry.dispose?.(); if (o.material) o.material.dispose(); }); } g.traverse((m) => { if (m.isMesh) { delete m.userData.animE; delete m.userData.animEI; } }); },
    };
  }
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
    cook: ({ g }) => { const st = objects.stove; const inner = st ? RAW.stove_on({ g: st, P: st.userData.parts }) : null; return { touch: st ? [st] : [], update: (t, dt) => { inner?.update(t, dt); g.children.forEach((c, i) => { if (i >= 2 && i <= 2) c.position.y = (c.userData.y0 ?? (c.userData.y0 = c.position.y)) + (t > 0.4 ? Math.abs(Math.sin(t * 40)) * 0.015 : 0); }); if (Math.random() < 0.5) spawn(at(g, rnd(0.15), 0.26, rnd(0.15)), { color: "#ffffff", size: 0.05, vel: V(rnd(0.1), 0.5, rnd(0.1)), life: 1.6, opacity: 0.5, grow: 0.12 }); }, end: () => g.children.forEach((c) => delete c.userData.y0) }; },
    water_tap: ({ g, id }) => { const sp = SPOUT[id] || V(0, 1.0, 0); return { update: (t) => { if (t > 0.1 && t < 0.85) for (let i = 0; i < 2; i++) spawn(at(g, sp.x + rnd(0.02), sp.y, sp.z + rnd(0.02)), { color: "#6cc7ff", size: 0.014, sy: 1.8, vel: V(rnd(0.1), -0.6, rnd(0.1)), gravity: 4, life: 0.4, opacity: 0.9 }); if (t > 0.2 && Math.random() < 0.15) sparkles(g, 3, "#bfefff", 0.95); } }; },
    shower_on: ({ g }) => ({ update: (t) => { if (t > 0.08 && t < 0.88) for (let i = 0; i < 4; i++) spawn(at(g, 0.06 + rnd(0.16), 1.92, -0.3 + rnd(0.16)), { color: "#7fd3ff", size: 0.012, sy: 2.2, vel: wdir(g, rnd(0.3), -1.2, 0.35 + rnd(0.3)), gravity: 5, life: 0.65, opacity: 0.85 }); if (Math.random() < 0.3) spawn(at(g, rnd(0.6), 0.5 + Math.random(), rnd(0.6)), { color: "#ffffff", size: 0.06, vel: V(0, 0.25, 0), life: 1.5, opacity: 0.25, grow: 0.15 }); } }),
    toilet_lid: ({ P }) => ({ update: (t) => { P.lid.rotation.x = -1.35 * (1 - hold(t, 0.3, 0.75)); } }),
    flush: ({ g }) => ({ update: (t) => { if (t > 0.1 && t < 0.8) for (let i = 0; i < 2; i++) { const a0 = Math.random() * 6.28; spawn(at(g, 0, 0.36, 0.08), { color: i ? "#4fb3ff" : "#bfe9ff", size: 0.02, life: 0.9, opacity: 0.9, fn: (p) => { const a = a0 + p.age * 9, r = 0.13 * (1 - p.age / 0.9); p.m.position.copy(at(g, Math.cos(a) * r, 0.37 - p.age * 0.12, 0.08 + Math.sin(a) * r * 1.25)); } }); } } }),
    take_umbrella: ({ g, P }) => {
      const actor = createActor(), pivot = new THREE.Group();
      actor.rightHand.add(pivot);
      let held = false;
      const pin = (a) => { P.u.rotation.set(0, 0, a); P.u.position.set(-0.04 * Math.cos(a) + 0.96 * Math.sin(a), -0.04 * Math.sin(a) - 0.96 * Math.cos(a), 0); };
      return {
        dur: 3.6,
        start: () => { scene.add(actor.group); actor.group.position.copy(at(g, -0.95, 0, -1.05)); actor.group.rotation.y = 0.65; },
        update: (t) => {
          actor.resetPose();
          if (t < 0.28) {
            const k = ss(t / 0.28);
            actor.group.position.copy(at(g, lerp(-0.95, -0.42, k), 0, lerp(-1.05, -0.32, k)));
            actor.group.rotation.y = lerp(0.65, 0.95, k);
            actor.setWalk(t * 24, 1 - ss((t - 0.22) / 0.06));
          } else if (t < 0.52) {
            actor.group.position.copy(at(g, -0.42, 0, -0.32));
            actor.group.rotation.y = 0.95;
            const reach = t < 0.40 ? ss((t - 0.28) / 0.12) : 1 - ss((t - 0.40) / 0.12);
            actor.torso.rotation.x = 0.12 * reach;
            actor.rightArm.rotation.x = lerp(-0.35, -1.15, reach);
            actor.rightElbow.rotation.x = lerp(-0.55, -0.25, reach);
            if (t >= 0.39 && !held) { held = true; pivot.add(P.u); pin(0); }
            if (held) {
              const lift = ss((t - 0.39) / 0.13);
              pivot.rotation.set(-(actor.torso.rotation.x + actor.rightArm.rotation.x + actor.rightElbow.rotation.x) + 0.25 * lift, 0, 0);
            }
          } else {
            const k = ss((t - 0.52) / 0.40);
            actor.group.position.copy(at(g, lerp(-0.42, -1.02, k), 0, lerp(-0.32, -0.18, k)));
            const turn = ss((t - 0.52) / 0.16);
            actor.group.rotation.y = lerp(0.95, -1.05, turn);
            actor.setWalk((t - 0.52) * 26, t < 0.90 ? 1 : 1 - ss((t - 0.90) / 0.10), { lockRightArm: true });
            actor.rightArm.rotation.x = -0.52 + Math.sin((t - 0.52) * 14) * 0.06;
            actor.rightArm.rotation.z = 0.12;
            actor.rightElbow.rotation.x = -0.68;
            if (!held) { held = true; pivot.add(P.u); pin(0); }
            pivot.rotation.set(-(actor.torso.rotation.x + actor.rightArm.rotation.x + actor.rightElbow.rotation.x) + 0.32, 0, -0.12);
          }
        },
        end: () => { if (P.u.parent !== g) g.add(P.u); actor.dispose(); },
      };
    },
    open_umbrella: ({ g, P }) => {
      const actor = createActor(), pivot = new THREE.Group();
      actor.rightHand.add(pivot);
      const pin = (a) => { P.u.rotation.set(0, 0, a); P.u.position.set(-0.04 * Math.cos(a) + 0.82 * Math.sin(a), -0.04 * Math.sin(a) - 0.82 * Math.cos(a), 0); };
      return {
        dur: 3.6,
        start: () => {
          scene.add(actor.group);
          actor.group.position.copy(at(g, -0.62, 0, 0.02));
          actor.group.rotation.y = 0.35;
          pivot.add(P.u);
          pin(Math.PI);
        },
        update: (t) => {
          actor.resetPose();
          const raise = ss(t / 0.26);
          const open = ss((t - 0.24) / 0.24);
          const pushL = t < 0.52 ? ss((t - 0.12) / 0.14) * (1 - ss((t - 0.38) / 0.14)) : 0;
          actor.rightArm.rotation.x = lerp(-0.35, -0.92, raise);
          actor.rightArm.rotation.z = lerp(0, -0.22, raise);
          actor.rightElbow.rotation.x = lerp(-0.35, -0.65, raise);
          actor.leftArm.rotation.x = -0.95 * pushL;
          actor.leftArm.rotation.z = 0.26 * pushL;
          actor.leftElbow.rotation.x = -0.75 * pushL;
          actor.head.rotation.x = -0.08 * open;
          actor.body.position.y = Math.sin(t * Math.PI * 3) * 0.01 * open;
          pivot.rotation.set(-(actor.rightArm.rotation.x + actor.rightElbow.rotation.x), 0, -actor.rightArm.rotation.z);
          P.c.scale.set(1 + 7.5 * open, 1 - 0.56 * open, 1 + 7.5 * open);
          P.c.position.y = 0.62 - 0.38 * open;
          if (open > 0.38 && t < 0.94) {
            for (let i = 0; i < 5; i++) spawn(at(g, -0.62 + rnd(1.5), 2.15, 0.02 + rnd(1.4)), { color: "#6ec5ff", size: 0.014, sy: 3.6, vel: V(0, -3.0, 0), life: 0.75, opacity: 0.88 });
          }
        },
        end: () => { if (P.u.parent !== g) g.add(P.u); actor.dispose(); },
      };
    },
    close_umbrella: ({ g, P }) => {
      const actor = createActor(), pivot = new THREE.Group();
      actor.rightHand.add(pivot);
      let docked = false;
      const pin = (a) => { P.u.rotation.set(0, 0, a); P.u.position.set(-0.04 * Math.cos(a) + 0.92 * Math.sin(a), -0.04 * Math.sin(a) - 0.92 * Math.cos(a), 0); };
      return {
        dur: 3.6,
        start: () => {
          scene.add(actor.group);
          actor.group.position.copy(at(g, -0.62, 0, -0.18));
          actor.group.rotation.y = 0.36;
          pivot.add(P.u);
          pin(Math.PI);
        },
        update: (t) => {
          actor.resetPose();
          const open = 1 - ss((t - 0.16) / 0.28);
          P.c.scale.set(1 + 7.5 * open, 1 - 0.58 * open, 1 + 7.5 * open);
          P.c.position.y = 0.62 - 0.38 * open;
          if (t < 0.22) {
            for (let i = 0; i < 3; i++) spawn(at(g, -0.62 + rnd(1.4), 2.15, -0.18 + rnd(1.4)), { color: "#6ec5ff", size: 0.013, sy: 3.2, vel: V(0, -3.2, 0), life: 0.65, opacity: 0.75 });
          }
          if (t < 0.48) {
            actor.group.position.copy(at(g, -0.62, 0, -0.18));
            actor.group.rotation.y = 0.36;
            const lower = ss((t - 0.28) / 0.20);
            const pullL = ss((t - 0.12) / 0.10) * (1 - ss((t - 0.34) / 0.12));
            actor.rightArm.rotation.x = lerp(-1.20, -0.72, lower);
            actor.rightArm.rotation.z = lerp(-0.22, 0, lower);
            actor.rightElbow.rotation.x = lerp(-0.78, -0.45, lower);
            actor.leftArm.rotation.x = -1.15 * pullL;
            actor.leftArm.rotation.z = 0.26 * pullL;
            actor.leftElbow.rotation.x = -0.82 * pullL;
            pin(lerp(Math.PI, 0, lower));
            pivot.rotation.set(-(actor.rightArm.rotation.x + actor.rightElbow.rotation.x), 0, -actor.rightArm.rotation.z);
          } else {
            const step = ss((t - 0.48) / 0.26);
            actor.group.position.copy(at(g, lerp(-0.62, -0.40, step), 0, lerp(-0.18, -0.30, step)));
            actor.group.rotation.y = lerp(0.36, 0.92, step);
            actor.setWalk((t - 0.48) * 20, step * (1 - step) * 3.2, { lockRightArm: true });
            const place = t < 0.78 ? ss((t - 0.56) / 0.22) : 1 - ss((t - 0.78) / 0.18);
            actor.torso.rotation.x = 0.12 * place;
            actor.rightArm.rotation.x = lerp(-0.40, -1.08, place);
            actor.rightElbow.rotation.x = lerp(-0.42, -0.22, place);
            if (t >= 0.78 && !docked) {
              docked = true;
              g.add(P.u);
              P.u.position.set(0.05, 0.05, 0.03);
              P.u.rotation.set(0, 0, -0.1);
            }
            if (!docked) {
              pin(0);
              pivot.rotation.set(-(actor.torso.rotation.x + actor.rightArm.rotation.x + actor.rightElbow.rotation.x), 0, 0);
            }
          }
        },
        end: () => { if (P.u.parent !== g) g.add(P.u); actor.dispose(); },
      };
    },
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
    descend_stairs: (c) => { const a = RAW.climb_stairs(c); return { update: (t, dt) => a.update(1 - t, dt) }; },
    ac_on: ({ g, P }) => ({ update: (t) => { P.flap.rotation.x = 0.8 * hold(t, 0.2, 0.85); if (t > 0.2 && t < 0.88) for (let i = 0; i < 2; i++) spawn(at(g, rnd(0.8), 2.1, 0.32), { color: "#7ff7ff", size: 0.02, sx: 4, sy: 0.4, vel: wdir(g, rnd(0.1), -0.7, 0.9), life: 1.4, opacity: 0.55, fn: (p) => (p.m.position.x += Math.sin(p.age * 9) * 0.003) }); if (Math.random() < 0.06) spawn(at(g, rnd(0.8), 1.7, 0.7), { ch: "❄", color: "#c8f6ff", size: 0.14, vel: wdir(g, 0, -0.4, 0.6), life: 1.4 }); } }),
    fan_on: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.12, 0.88); P.blades.rotation.z += dt * 30 * k; P.head.rotation.y = Math.sin(t * 7) * 0.7 * k; if (Math.random() < 0.35 * k) spawn(at(g, rnd(0.3), 1.08 + rnd(0.3), 0.3), { color: "#ffffff", size: 0.02, sx: 0.4, sy: 0.4, sz: 5, vel: wdir(g, Math.sin(t * 7) * 0.8, 0, 1.4), life: 1.1, opacity: 0.45 }); } }),
    open_curtain: ({ P }) => ({ update: (t) => { const c = 0.55 * (1 - hold(t, 0.12, 0.88)) * (t < 0.12 ? 1 : 1) ; const o = t < 0.15 ? 0.55 : 0.55 * (1 - ss((t - 0.15) / 0.35)); const v = t > 0.88 ? 0 : o; P.L.position.x = -0.98 + v; P.R.position.x = 0.98 - v; P.L.scale.x = P.R.scale.x = 1 + v; } }),
    close_curtain: ({ P }) => ({ update: (t) => { const v = 0.55 * hold(t, 0.35, 0.85); P.L.position.x = -0.98 + v; P.R.position.x = 0.98 - v; P.L.scale.x = P.R.scale.x = 1 + v; } }),
    open_suitcase: ({ g, P }) => ({ update: (t) => { P.lid.rotation.x = -1.75 * hold(t, 0.3, 0.8); if (t > 0.3 && t < 0.8 && Math.random() < 0.15) spawn(at(g, rnd(0.3), 0.45, rnd(0.3)), { ch: "👕", color: "#fff", size: 0.15, vel: V(0, -0.15, 0), life: 0.8 }); } }),
    suitcase_roll: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.25, 0.8); P.handle.position.y = 0.45 * k; g.rotation.x = -0.25 * k; const f = V(0, 0, 1).applyQuaternion(g.quaternion); g.position.set(g.userData.bx + f.x * 0.5 * ss((t - 0.3) / 0.4) * (t < 0.8 ? 1 : 0), g.userData.by, g.userData.bz + f.z * 0.5 * ss((t - 0.3) / 0.4) * (t < 0.8 ? 1 : 0)); if (Math.random() < 0.1) spawn(at(g, 0, 0.9, 0), { ch: "✈", color: "#9fe8ff", size: 0.16, vel: V(0.3, 0.3, 0), life: 1.2 }); } }),
    play_guitar: ({ g, P }) => ({ update: (t) => { P.body.rotation.z = Math.sin(t * 12) * 0.08; P.body.rotation.x = -0.2 - 0.1 * hold(t); if (Math.random() < 0.18) spawn(at(g, rnd(0.3), 0.9, 0.2), { ch: Math.random() < 0.5 ? "♪" : "♫", color: ["#ffd84a", "#ff8ad8", "#7fe3ff"][Math.floor(Math.random() * 3)], size: 0.16, vel: V(rnd(0.3), 0.5, 0.1), life: 1.5, grow: 0.05 }); } }),

    // ---- v3 ----
    car_drive: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.12, 0.88); P.lights.forEach((l) => { l.userData.animE = new THREE.Color("#fff3b0"); l.userData.animEI = 3 * k; }); const f = V(0, 0, 1).applyQuaternion(g.quaternion); const d = 0.7 * ss((t - 0.2) / 0.4) * (t < 0.8 ? 1 : 1 - ss((t - 0.8) / 0.2)); g.position.set(g.userData.bx + f.x * d, g.userData.by, g.userData.bz + f.z * d); P.wheels.forEach((w) => (w.rotation.x += dt * 8 * k)); if (Math.random() < 0.35 * k) spawn(at(g, 0.5, 0.25, -2.1), { color: "#cfd6dc", size: 0.06, vel: wdir(g, rnd(0.1), 0.25, -0.5), life: 1.0, opacity: 0.5, grow: 0.12 }); } }),
    car_park: ({ g, P }) => ({ update: (t, dt) => { const blink = Math.sin(t * 30) > 0 ? 1 : 0; P.tails.forEach((l) => { l.userData.animE = new THREE.Color("#ff3030"); l.userData.animEI = 2.5 * blink * (t < 0.9 ? 1 : 0); }); P.lights.forEach((l) => { l.userData.animE = new THREE.Color("#ffb347"); l.userData.animEI = 2 * blink * (t < 0.9 ? 1 : 0); }); const f = V(0, 0, 1).applyQuaternion(g.quaternion); const d = -0.5 * Math.sin(Math.PI * ss(t / 0.8)); g.position.set(g.userData.bx + f.x * d, g.userData.by, g.userData.bz + f.z * d); P.wheels.forEach((w) => (w.rotation.x -= dt * 5 * (t < 0.8 ? 1 : 0))); } }),
    car_exit: ({ g, P }) => ({ dur: 3.2, update: (t) => { const k = hold(t, 0.2, 0.72); P.door.rotation.y = -1.05 * k; P.door.traverse((m) => { if (m.isMesh) { m.userData.animE = new THREE.Color("#8fd0ff"); m.userData.animEI = 0.9 * k; } }); const b = t > 0.38 && t < 0.62 ? Math.sin(Math.PI * (t - 0.38) / 0.24) : 0; g.position.y = g.userData.by + 0.06 * b; if (t > 0.35 && t < 0.78 && Math.random() < 0.3) spawn(at(g, 1.6 + Math.random() * 0.5, 0.05, 0.1 - (t - 0.35) * 1.2), { ch: "👣", color: "#fff", size: 0.2, vel: wdir(g, 0.25, 0.1, 0), life: 0.9, grow: 0.02 }); if (t > 0.35 && t < 0.7 && Math.random() < 0.25) spawn(at(g, 1.3, 0.9, 0), { ch: "✦", color: "#9ad1ff", size: 0.13, vel: V(0, 0.4, 0), life: 0.9, grow: 0.05 }); } }),
    car_forward: ({ g, P }) => ({ dur: 3.4, update: (t, dt) => { const k = hold(t, 0.12, 0.88); P.lights.forEach((l) => { l.userData.animE = new THREE.Color("#fff3c4"); l.userData.animEI = 3.4 * k; }); const m = t < 0.42 ? ss(t / 0.42) : t < 0.58 ? 1 : 1 - ss((t - 0.58) / 0.36); const d = 0.9 * m; const f = V(0, 0, 1).applyQuaternion(g.quaternion); g.position.set(g.userData.bx + f.x * d, g.userData.by, g.userData.bz + f.z * d); const mv = t < 0.42 ? 1 : t > 0.58 && t < 0.94 ? -1 : 0; P.wheels.forEach((w) => (w.rotation.x += dt * 4 * mv)); if (mv !== 0 && Math.random() < 0.25) spawn(at(g, rnd(1.2), 0.25, -2.0), { color: "#cfd6dc", size: 0.05, vel: wdir(g, rnd(0.1), 0.2, -0.3), life: 0.8, opacity: 0.4, grow: 0.12 }); if (t < 0.5 && Math.random() < 0.08) spawn(at(g, rnd(0.6), 1.7, 2.2), { ch: "▸", color: "#fff", size: 0.16, vel: wdir(g, 0, 0.1, 0.4), life: 0.8, grow: 0.02 }); } }),
    car_back: ({ g, P }) => ({ dur: 3.6, update: (t, dt) => { const k = hold(t, 0.12, 0.88); P.tails.forEach((l) => { l.userData.animE = new THREE.Color("#ffffff"); l.userData.animEI = 3.2 * k; }); const m = t < 0.45 ? ss(t / 0.45) : t < 0.58 ? 1 : 1 - ss((t - 0.58) / 0.35); const d = -0.85 * m; const f = V(0, 0, 1).applyQuaternion(g.quaternion); g.position.set(g.userData.bx + f.x * d, g.userData.by, g.userData.bz + f.z * d); const mv = t < 0.45 ? 1 : t > 0.58 && t < 0.93 ? -1 : 0; P.wheels.forEach((w) => (w.rotation.x -= dt * 4 * mv)); if (mv !== 0 && Math.random() < 0.3) spawn(at(g, rnd(1.2), 0.25, -2.1), { color: "#cfd6dc", size: 0.06, vel: wdir(g, rnd(0.1), 0.2, -0.3), life: 0.9, opacity: 0.45, grow: 0.12 }); if (t < 0.5 && Math.random() < 0.08) spawn(at(g, rnd(0.6), 1.7, -2.2), { ch: "◂", color: "#fff", size: 0.16, vel: wdir(g, 0, 0.1, -0.4), life: 0.8, grow: 0.02 }); } }),
    car_pull: ({ g, P }) => { let fw, rt; return { dur: 3.8, start: () => { fw = V(0, 0, 1).applyQuaternion(g.quaternion); rt = V(1, 0, 0).applyQuaternion(g.quaternion); },
      update: (t, dt) => { const sig = t < 0.55 ? (Math.sin(t * 38) > 0 ? 1 : 0) : 0; const amber = new THREE.Color("#ffb020"); const brake = t >= 0.55 && t < 0.93 ? 1 : 0; P.lights.forEach((l, i) => { l.userData.animE = amber; l.userData.animEI = i === 1 ? 3.2 * sig : 0.2; }); P.tails.forEach((l, i) => { if (brake) { l.userData.animE = new THREE.Color("#ff2020"); l.userData.animEI = 4; } else { l.userData.animE = amber; l.userData.animEI = i === 1 ? 3.2 * sig : 0.2; } });
        const m = ss(t / 0.5); const yaw = 0.2 * Math.sin(Math.PI * Math.min(1, t / 0.5)); const sx = 0.8 * m, sf = 0.7 * m * (t < 0.5 ? 1 : 1); g.position.set(g.userData.bx + rt.x * sx + fw.x * sf, g.userData.by, g.userData.bz + rt.z * sx + fw.z * sf); g.rotation.y = g.userData.bry + yaw; const nose = t > 0.5 && t < 0.65 ? Math.sin(Math.PI * (t - 0.5) / 0.15) : 0; g.rotation.x = 0.025 * nose; P.wheels.forEach((w) => (w.rotation.x += dt * 5 * (t < 0.5 ? 1 : 0))); if (t > 0.5 && t < 0.62 && Math.random() < 0.5) spawn(at(g, rnd(1.4), 0.2, 1.3), { color: "#d7dce0", size: 0.05, vel: wdir(g, rnd(0.2), 0.15, 0.2), life: 0.8, opacity: 0.45, grow: 0.12 }); } }; },
    scooter_ride: (c) => RAW.car_drive({ ...c, P: { ...c.P, lights: c.P.lights } }),
    scooter_lock: ({ g, P }) => ({ update: (t) => { const b = (t < 0.3 && Math.sin(t * 40) > 0) || (t > 0.4 && t < 0.6) ? 1 : 0; P.light.userData.animE = new THREE.Color("#ffb347"); P.light.userData.animEI = 3 * b; g.rotation.y = g.userData.bry + Math.sin(t * 50) * 0.02 * (t < 0.3 ? 1 : 0); sparkles(g, 2, "#fff6c0", 0.9); } }),
    gate_open: ({ g, P }) => ({ update: (t) => { const k = t < 0.12 ? 0 : ss((t - 0.12) / 0.6); P.roll.scale.y = Math.max(0.06, 1 - 0.94 * k); if (t > 0.1 && t < 0.75 && Math.random() < 0.3) spawn(at(g, rnd(5), 2.3, 0.2), { ch: "✦", color: "#d6eaf8", size: 0.12, vel: V(0, 0.3, 0), life: 0.8 }); } }),
    gate_stuck: ({ g, P }) => ({ dur: 4.2, update: (t) => { const R = P.roll; const up = ss(t / 0.35), back = t > 0.82 ? ss((t - 0.82) / 0.18) : 0; const jam = t > 0.35 && t < 0.82; const sh = jam ? Math.sin(t * 90) * 0.012 + Math.sin(t * 37) * 0.006 : 0; R.scale.y = Math.max(0.06, (1 - 0.5 * up) * (1 - back) + 0.06 * back + sh * 3); R.position.x = jam ? Math.sin(t * 120) * 0.03 : 0; const warn = jam ? (Math.sin(t * 22) > 0 ? 1 : 0.15) : 0; glow(R, "#ff8a1f", 1.8 * warn); if (jam && Math.random() < 0.25) spawn(at(g, rnd(4.6), 1.55, 0.15), { ch: "⚡", color: "#ffd24a", size: 0.16, vel: V(rnd(0.3), -0.3, 0), life: 0.6 }); if (t > 0.4 && t < 0.78 && Math.random() < 0.12) spawn(at(g, rnd(1), 3.0, 0.3), { ch: "⚠", color: "#ff5a3c", size: 0.3, vel: V(0, 0.25, 0), life: 1.0, grow: 0.04 }); } }),
    gate_remote: ({ g, P }) => ({ dur: 3.8, update: (t) => { const R = P.roll; const pulse = t < 0.3 ? Math.sin(t / 0.3 * Math.PI) : 0; if (t < 0.3 && Math.random() < 0.5) spawn(at(g, rnd(0.4), 1.1 + t * 3, 3.6 - t * 8), { ch: "◉", color: "#7fe8ff", size: 0.14 + 0.1 * t, vel: wdir(g, 0, 0.2, -2.2), life: 0.7, grow: 0.06 }); const k = t < 0.28 ? 0 : ss((t - 0.28) / 0.5); R.scale.y = Math.max(0.06, 1 - 0.94 * k); glow(R, "#7fe8ff", 1.2 * pulse + 0.5 * (k > 0 && k < 1 ? 1 : 0)); if (t > 0.3 && t < 0.8 && Math.random() < 0.3) spawn(at(g, rnd(5), 2.3, 0.2), { ch: "✦", color: "#d6eaf8", size: 0.12, vel: V(0, 0.3, 0), life: 0.8 }); } }),
    gate_close: ({ g, P }) => ({ update: (t) => { P.roll.scale.y = 0.06 + 0.94 * hold(t, 0.45, 0.85); } }),
    helmet_put_on: (c) => helmetAnim(c, true),
    helmet_take_off: (c) => helmetAnim(c, false),
    helmet_on: ({ g }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); g.position.y = g.userData.by + 0.55 * k; g.rotation.y = g.userData.bry + Math.PI * 2 * ss(t / 0.8); sparkles(g, 2, "#fff27a", 0.3); } }),
    tire_pump: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.5, 0.85); P.top.scale.set(1 + 0.12 * k, 1 + 0.25 * k, 1 + 0.12 * k); if (t < 0.6 && Math.random() < 0.5) spawn(at(g, 0.35, 0.32, 0), { color: "#ffffff", size: 0.02, sx: 3, vel: V(-0.6, 0.1, rnd(0.2)), life: 0.5, opacity: 0.7 }); } }),
    tire_roll: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.35, 0.75); P.top.position.set(-0.5 * k, 0.31 - 0.07 * k, 0.4 * k); P.top.rotation.x = -Math.PI / 2 * k; P.top.rotation.y = 6 * k; } }),
    box_open: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); P.flaps.forEach((f) => (f.rotation.x = -f.userData.s * 2.1 * k)); if (k > 0.8) sparkles(g, 3, "#ffe27a", 0.5); } }),
    vacuum_run: ({ g }) => ({ update: (t) => { const k = hold(t, 0.1, 0.9); const f = V(0, 0, 1).applyQuaternion(g.quaternion); const d = Math.sin(t * Math.PI * 6) * 0.35 * k; g.position.set(g.userData.bx + f.x * d, g.userData.by, g.userData.bz + f.z * d); if (Math.random() < 0.6 * k) { const p = at(g, rnd(0.4), 0.02, 0.4 + Math.random() * 0.3); spawn(p, { color: "#b9a07a", size: 0.018, vel: at(g, 0, 0.05, 0.18).sub(p).multiplyScalar(2.5), life: 0.4 }); } } }),
    toolbox_open: ({ g, P }) => ({ update: (t) => { P.lid.rotation.x = -1.7 * hold(t, 0.3, 0.8); if (t > 0.3 && t < 0.8) sparkles(g, 3, "#dfe6ec", 0.3); } }),
    hammer: ({ g, P }) => ({ update: (t) => { P.lid.rotation.x = -1.2 * hold(t, 0.2, 0.85); g.position.y = g.userData.by + Math.abs(Math.sin(t * 28)) * 0.03 * (t > 0.3 && t < 0.8 ? 1 : 0); if (t > 0.3 && t < 0.8 && Math.random() < 0.25) spawn(at(g, rnd(0.4), 0.5, rnd(0.3)), { ch: "✦", color: "#ffd84a", size: 0.16, vel: V(rnd(0.5), 0.5, rnd(0.5)), life: 0.6 }); } }),
    ladder_climb: ({ g, P }) => ({ update: (t) => { P.steps.forEach((s, i) => { const d = Math.abs(t * 1.3 - (i + 0.5) / P.steps.length); s.userData.animE = new THREE.Color("#ffc35a"); s.userData.animEI = Math.max(0, 1 - d * 5) * 1.6; }); if (t > 0.65 && Math.random() < 0.25) spawn(at(g, 0, 1.8 + Math.random() * 0.2, 0), { ch: "☀", color: "#fff27a", size: 0.2, vel: V(0, 0.2, 0), life: 0.8 }); } }),
    ladder_down: ({ g, P }) => ({ update: (t) => { P.steps.forEach((s, i) => { const d = Math.abs((1 - t) * 1.3 - 0.15 - (i + 0.5) / P.steps.length); s.userData.animE = new THREE.Color("#ffc35a"); s.userData.animEI = Math.max(0, 1 - d * 5) * 1.6; }); if (t > 0.65 && Math.random() < 0.25) spawn(at(g, 0, 0.2 + Math.random() * 0.2, 0), { ch: "☀", color: "#fff27a", size: 0.2, vel: V(0, 0.2, 0), life: 0.8 }); } }),
    sweep: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.1, 0.9); P.stick.rotation.z = Math.sin(t * Math.PI * 7) * 0.45 * k; if (Math.random() < 0.5 * k) spawn(at(g, rnd(0.4), 0.03, 0.1 + rnd(0.2)), { color: "#c8b28a", size: 0.02, vel: V(rnd(0.6), 0.25, rnd(0.6)), gravity: 0.6, life: 0.6 }); } }),
    elevator_ride: ({ g, P }) => { const D = P.doors, H = P.H || 3.2, all = Object.values(D).flat(); const open = (fl, k) => { const [L, R] = D[fl]; L.position.x = L.userData.x0 - 0.46 * k; R.position.x = R.userData.x0 + 0.46 * k; };
      return { dur: 4.4, touch: all, update: (t) => { open("1F", t < 0.12 ? ss(t / 0.12) : t < 0.22 ? 1 - ss((t - 0.12) / 0.1) : 0); const up = ss((t - 0.25) / 0.45); P.cabin.position.y = 2 * H * up; P.light.userData.animE = new THREE.Color("#fff6d8"); P.light.userData.animEI = 0.6 + 2.2 * hold(t, 0.2, 0.9);
        open("2F", 0); open("3F", t > 0.72 && t < 0.86 ? ss((t - 0.72) / 0.08) : t >= 0.86 ? 1 - ss((t - 0.86) / 0.1) : 0); if (t > 0.25 && t < 0.7 && Math.random() < 0.3) spawn(at(g, rnd(1.2), 2 * H * up + 0.3 + Math.random() * 2, rnd(1.2)), { ch: "▲", color: "#ff8a3d", size: 0.14, vel: V(0, 0.6, 0), life: 0.6 }); } }; },
    elevator_call: ({ g, P, objects }) => { const E = objects.elevator_car.userData.parts; const [L, R] = E.doors["1F"];
      return { touch: [L, R, objects.elevator_car], update: (t) => { P.btns.forEach((b) => { b.userData.animE = new THREE.Color("#4fc3ff"); b.userData.animEI = 2.5 * hold(t, 0.05, 0.9); }); const k = t < 0.25 ? 0 : hold((t - 0.25) / 0.75, 0.3, 0.8); L.position.x = L.userData.x0 - 0.46 * k; R.position.x = R.userData.x0 + 0.46 * k; E.light.userData.animE = new THREE.Color("#fff6d8"); E.light.userData.animEI = 0.5 + 2 * k; if (t < 0.25) sparkles(g, 3, "#9ad1ff", 1.1); } }; },
    bunk_climb: ({ g, P }) => ({ update: (t) => { P.rungs.forEach((s, i) => { const d = Math.abs(t * 1.3 - (i + 0.5) / P.rungs.length); s.userData.animE = new THREE.Color("#ffc35a"); s.userData.animEI = Math.max(0, 1 - d * 5) * 1.6; }); if (t > 0.7) { P.top.position.y = 1.32 + Math.abs(Math.sin(t * 30)) * 0.04; sparkles(g, 2, "#bcd7ff", 1.6); } } }),
    toys_hop: ({ g, P }) => ({ update: (t) => { P.items.forEach((m, i) => { m.position.y = (m.userData.y0 ?? (m.userData.y0 = m.position.y)) + Math.abs(Math.sin(t * 14 + i * 1.3)) * 0.18 * hold(t, 0.1, 0.85); m.rotation.y = t * 6 * (i % 2 ? 1 : -1); }); if (Math.random() < 0.15) spawn(at(g, rnd(0.6), 0.4, rnd(0.6)), { ch: "★", color: ["#ffd84a", "#ff6b8a", "#58d6ff"][Math.floor(Math.random() * 3)], size: 0.14, vel: V(0, 0.4, 0), life: 0.9 }); }, end: () => P.items.forEach((m) => delete m.userData.y0) }),
    toys_tidy: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.4, 0.8); P.items.forEach((m, i) => { const o = m.userData.o0 ?? (m.userData.o0 = m.position.clone()); m.position.set(lerp(o.x, 0, k), o.y + Math.sin(k * Math.PI) * 0.2 + i * 0.13 * k, lerp(o.z, 0, k)); }); if (k > 0.9) sparkles(g, 3, "#b9f6ca", 0.6); }, end: () => P.items.forEach((m) => delete m.userData.o0) }),
    plush_hug: ({ g }) => ({ update: (t) => { const s = 1 - 0.15 * Math.abs(Math.sin(t * 12)) * hold(t, 0.1, 0.85); g.scale.set(s, 1 + (1 - s) * 0.5, s); if (Math.random() < 0.18) spawn(at(g, rnd(0.3), 0.5, rnd(0.2)), { ch: "♥", color: "#ff6b8a", size: 0.13, vel: V(0, 0.4, 0), life: 1.0 }); } }),
    plush_wave: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.15, 0.85); P.armR.rotation.z = (2.2 + Math.sin(t * 30) * 0.5) * k; P.head.rotation.z = Math.sin(t * 10) * 0.2 * k; if (Math.random() < 0.12) spawn(at(g, rnd(0.3), 0.55, 0.1), { ch: "♥", color: "#ff8fab", size: 0.12, vel: V(0, 0.35, 0), life: 1.0 }); } }),
    backpack_pack: ({ g, P }) => ({ update: (t) => { P.flap.rotation.x = -1.9 * hold(t, 0.2, 0.75); if (t > 0.2 && t < 0.7 && Math.random() < 0.25) spawn(at(g, rnd(0.15), 0.9, 0), { color: ["#3498db", "#e74c3c", "#2ecc71"][Math.floor(Math.random() * 3)], box: true, size: 0.08, sx: 1.4, sy: 0.25, sz: 1.8, vel: V(0, -0.9, 0), life: 0.55 }); } }),
    globe_spin: ({ g, P }) => ({ update: (t, dt) => { P.ball.rotation.y += dt * 14 * hold(t, 0.1, 0.8); if (Math.random() < 0.2) spawn(at(g, rnd(0.5), 0.6 + rnd(0.3), rnd(0.5)), { ch: "✦", color: "#9fe8ff", size: 0.12, vel: V(0, 0.3, 0), life: 0.8 }); } }),
    dryer_spin: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.12, 0.85); P.drum.rotation.z += dt * 18 * k; g.position.x = g.userData.bx + Math.sin(t * 90) * 0.006 * k; if (Math.random() < 0.4 * k) spawn(at(g, rnd(0.4), 0.9, -0.2), { color: "#ffd8a8", size: 0.05, vel: V(0, 0.5, 0), life: 1.0, opacity: 0.45, grow: 0.12 }); } }),
    pour_detergent: ({ g }) => ({ update: (t) => { const k = hold(t, 0.3, 0.8); g.position.y = g.userData.by + 0.2 * k; g.rotation.z = 1.6 * k; if (k > 0.8) for (let i = 0; i < 2; i++) spawn(at(g, 0.02, 0.32, 0), { color: "#4aa3ff", size: 0.014, sy: 2, vel: V(0, -0.6, 0), gravity: 2, life: 0.35 }); } }),
    basket_fill: ({ g, P }) => ({ update: (t) => { if (t < 0.7 && Math.random() < 0.25) spawn(at(g, rnd(0.2), 1.0, rnd(0.2)), { color: ["#e74c3c", "#f1c40f", "#3498db", "#ecf0f1"][Math.floor(Math.random() * 4)], size: 0.08, sx: 1.4, sy: 0.4, vel: V(0, -1.0, 0), gravity: 1, life: 0.6 }); P.clothes.position.y = 0.06 * hold(t, 0.4, 0.85); g.position.y = g.userData.by + Math.abs(Math.sin(t * 20)) * 0.015 * (t < 0.8 ? 1 : 0); } }),
    iron_glide: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.1, 0.9); P.body.position.z = Math.sin(t * Math.PI * 6) * 0.3 * k; if (Math.random() < 0.45 * k) spawn(at(g, rnd(0.1), 0.1, P.body.position.z), { color: "#ffffff", size: 0.03, vel: V(rnd(0.1), 0.45, rnd(0.1)), life: 0.9, opacity: 0.55, grow: 0.15 }); } }),
    pray: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.2, 0.85); if (P.halo) { P.halo.userData.animE = new THREE.Color("#ffd75a"); P.halo.userData.animEI = 0.4 + 1.8 * k * (0.8 + 0.2 * Math.sin(t * 20)); } if (Math.random() < 0.2 * k) spawn(at(g, rnd(1.2), 1.2 + Math.random() * 0.8, 0.3), { ch: "✦", color: "#ffe27a", size: 0.13, vel: V(0, 0.25, 0), life: 1.1 }); } }),
    incense_smoke: ({ g, P, objects }) => { const src = objects.incense, tips = src.userData.parts.tips; return { touch: [src], update: (t) => { const k = hold(t, 0.1, 0.9); tips.forEach((m) => { m.userData.animE = new THREE.Color("#ff6a1a"); m.userData.animEI = 1.5 + 2 * k * (0.7 + 0.3 * Math.sin(t * 40)); });
      if (Math.random() < 0.7 * k) { const tp = tips[Math.floor(Math.random() * 3)]; const p = tp.getWorldPosition(V()); const ph = Math.random() * 6; spawn(p, { color: "#e8e4dc", size: 0.025, vel: V(0, 0.32, 0), life: 2.2, opacity: 0.55, grow: 0.07, fn: (q) => { q.m.position.x += Math.sin(q.age * 3 + ph) * 0.003; } }); } } }; },
    candle_flicker: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.1, 0.9); P.flames.forEach((f, i) => { const fl = 1 + 0.25 * Math.sin(t * 60 + i * 2) * k + 0.6 * k; f.scale.set(fl, 1.8 * fl, fl); f.userData.animE = new THREE.Color("#ffb52a"); f.userData.animEI = 1.2 + 2.5 * k; }); if (Math.random() < 0.1 * k) spawn(P.flames[Math.floor(Math.random() * 2)].getWorldPosition(V()).add(V(0, 0.05, 0)), { color: "#ffcf6a", size: 0.012, vel: V(rnd(0.05), 0.3, 0), life: 0.5 }); } }),
    candle_out: ({ g, P }) => ({ update: (t) => { const off = t > 0.3 && t < 0.88; P.flames.forEach((f) => { f.visible = !off; f.scale.setScalar(t < 0.3 ? 1 - t * 1.5 : 1); }); if (off && Math.random() < 0.5) spawn(P.flames[Math.floor(Math.random() * 2)].getWorldPosition(V()), { color: "#bdbdbd", size: 0.015, vel: V(rnd(0.05), 0.28, 0), life: 1.2, opacity: 0.5, grow: 0.08 }); } }),
    fruit_offer: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.3, 0.75); P.fruits.position.y = 0.25 * Math.sin(Math.PI * Math.min(1, t / 0.75)); glow(P.fruits, "#ffd75a", 0.6 * k); sparkles(g, 3, "#ffe27a", 0.3); }, end: () => unglow(P.fruits) }),

    // ---- B1 ----
    dehumid_on: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.12, 0.88); P.display.userData.animE = new THREE.Color("#3fd0ff"); P.display.userData.animEI = 0.5 + 2.2 * k; g.position.x = g.userData.bx + Math.sin(t * 120) * 0.004 * k; if (Math.random() < 0.5 * k) spawn(at(g, rnd(0.2), 0.66, rnd(0.1)), { color: "#bfe9ff", size: 0.03, vel: V(rnd(0.15), 0.45, rnd(0.15)), life: 1.1, opacity: 0.45, grow: 0.1 }); if (Math.random() < 0.15 * k) spawn(at(g, rnd(0.6), 0.3 + Math.random() * 0.6, 0.3 + Math.random() * 0.4), { color: "#5dade2", size: 0.015, sy: 1.6, vel: at(g, 0, 0.4, 0).sub(at(g, 0, 0, 0)).add(V(0, 0.2, 0)), life: 0.8 }); } }),
    treadmill_run: ({ g, P }) => ({ update: (t, dt) => { const k = hold(t, 0.1, 0.9); P.stripes.forEach((s) => { s.position.z -= dt * 2.4 * k; if (s.position.z < -0.8) s.position.z += 1.6; }); P.panel.userData.animE = new THREE.Color("#2ecc71"); P.panel.userData.animEI = 0.4 + 1.5 * k; g.position.y = g.userData.by + Math.abs(Math.sin(t * 40)) * 0.006 * k; if (Math.random() < 0.12 * k) spawn(at(g, rnd(0.3), 1.4, 0), { ch: "♪", color: "#9fe8ff", size: 0.12, vel: V(0, 0.4, 0), life: 0.8 }); } }),
    projector_on: ({ g, P }) => { const scr = P.screen; let beam, m0, e0; return { start: () => { const L = P.beamLen || 4.3; const geo = new THREE.CylinderGeometry(0.03, 0.95, L, 24, 1, true); geo.rotateX(-Math.PI / 2); beam = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: "#fff6d0", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); beam.position.set(0.08, 0.065, 0.17 + L / 2); g.add(beam); if (scr) { m0 = scr.material.map; e0 = scr.material.emissiveMap; } },
      update: (t) => { const k = hold(t, 0.15, 0.88); beam.material.opacity = 0.22 * k; P.lens.userData.animE = new THREE.Color("#ffffff"); P.lens.userData.animEI = 3 * k; if (scr) { const on = k > 0.3; scr.material.map = scr.material.emissiveMap = on ? bars() : m0; scr.material.needsUpdate = true; scr.userData.animE = new THREE.Color("#ffffff"); scr.userData.animEI = on ? 1.1 * k : 0; } },
      end: () => { g.remove(beam); beam.geometry.dispose(); if (scr) { scr.material.map = m0; scr.material.emissiveMap = e0; scr.material.needsUpdate = true; delete scr.userData.animE; delete scr.userData.animEI; } } }; },
    freezer_open: ({ g, P }) => ({ update: (t) => { P.door.rotation.y = 1.7 * hold(t, 0.3, 0.8); const k = hold(t, 0.3, 0.8); P.inner.userData.animE = new THREE.Color("#bfe9ff"); P.inner.userData.animEI = 1.4 * k; if (t > 0.25 && t < 0.8 && Math.random() < 0.6) spawn(at(g, rnd(0.5), 0.3 + Math.random() * 1.2, 0.45), { color: Math.random() < 0.5 ? "#e8f8ff" : "#bfe9ff", size: 0.035, vel: wdir(g, rnd(0.1), -0.2, 0.4), life: 1.2, opacity: 0.55, grow: 0.08 }); if (k > 0.5 && Math.random() < 0.12) spawn(at(g, rnd(0.6), 1.3, 0.5), { ch: "❄", color: "#d6f0ff", size: 0.12, vel: V(0, 0.2, 0), life: 1.0 }); } }),
    heater_on: ({ g, P }) => ({ update: (t) => { const k = hold(t, 0.12, 0.88); P.display.userData.animE = new THREE.Color("#ff7b2a"); P.display.userData.animEI = 0.6 + 2.5 * k * (0.85 + 0.15 * Math.sin(t * 30)); if (Math.random() < 0.35 * k) spawn(at(g, rnd(0.3), 1.45 + Math.random() * 0.2, rnd(0.3)), { color: "#ffb38a", size: 0.03, vel: V(rnd(0.1), 0.4, rnd(0.1)), life: 0.9, opacity: 0.4, grow: 0.1 }); if (Math.random() < 0.12 * k) spawn(at(g, 0, 1.0, 0.35), { ch: "♨", color: "#ff8a5c", size: 0.14, vel: V(0, 0.35, 0), life: 1.0 }); } }),
    flashlight_on: ({ g, P }) => { let beam; return { start: () => { const geo = new THREE.CylinderGeometry(0.035, 0.55, 2.2, 24, 1, true); geo.rotateZ(Math.PI / 2); beam = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: "#fff3b0", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); beam.position.set(0.19 + 1.1, 0.05, 0); g.add(beam); },
      update: (t) => { const k = t < 0.1 ? 0 : hold(t, 0.15, 0.88); beam.material.opacity = 0.3 * k; P.lens.userData.animE = new THREE.Color("#fff6c0"); P.lens.userData.animEI = 4 * k; g.rotation.y = g.userData.bry + Math.sin(t * 6) * 0.35 * k; }, end: () => { g.remove(beam); beam.geometry.dispose(); } }; },
  };


  // ---------- 全站 3D 小人角色演出層（floorAt 自動對齊各樓層地板，end() 保證 dispose 不殘留） ----------
  function floorAt(g, dx = 0, dz = 0, dy = 0, follow = false) {
    const bx = follow ? g.position.x : g.userData.bx;
    const bz = follow ? g.position.z : g.userData.bz;
    const ry = follow ? g.rotation.y : g.userData.bry;
    const c = Math.cos(ry), s = Math.sin(ry);
    const local = V(bx + dx * c + dz * s, dy, bz - dx * s + dz * c);
    return g.parent ? g.parent.localToWorld(local) : local;
  }

  function wrapActor(baseFn, specFn) {
    return (ctx) => {
      const base = baseFn(ctx) || {};
      const sp = specFn(ctx) || {};
      const actor = createActor({ scale: sp.scale ?? 0.88, ...(sp.opts || {}) });
      actor.group.userData.isActor = true;
      const place = (dx = 0, dz = 0.7, yaw = Math.PI, dy = 0, follow = false) => {
        actor.group.position.copy(floorAt(ctx.g, dx, dz, dy, follow));
        actor.group.rotation.y = (follow ? ctx.g.rotation.y : ctx.g.userData.bry) + yaw;
      };
      return {
        dur: sp.dur ?? base.dur ?? 3.0,
        touch: base.touch,
        start: () => {
          base.start?.();
          scene.add(actor.group);
          place(sp.dx ?? 0, sp.dz ?? 0.7, sp.yaw ?? Math.PI, sp.dy ?? 0, sp.follow);
          sp.start?.(actor, place);
        },
        update: (t, dt) => {
          base.update?.(t, dt);
          actor.resetPose();
          if (sp.follow) place(sp.dx ?? 0, sp.dz ?? 0.7, sp.yaw ?? Math.PI, sp.dy ?? 0, true);
          sp.update?.(actor, t, dt, place);
        },
        end: () => {
          try { sp.end?.(actor); } catch {}
          try { base.end?.(); } catch {}
          actor.dispose();
        },
      };
    };
  }

  // 新增：連貫四步動作所需的關門／關機／收好／擦拭／整理等動畫
  A.close_fridge = ({ P }) => ({ update: (t) => { if (P.door) P.door.rotation.y = 1.7 * (1 - ss(t / 0.65)); } });
  A.fridge_take = ({ g, P }) => ({ update: (t) => { if (P.door) P.door.rotation.y = 1.7 * hold(t, 0.25, 0.82); if (t > 0.25 && t < 0.8) sparkles(g, 2, "#bfefff", 1.1); } });
  A.tv_off = ({ P }) => ({ update: (t) => { if (P.screen) { P.screen.userData.animE = new THREE.Color("#111"); P.screen.userData.animEI = 0; } } });
  A.stove_off = ({ g }) => ({ update: (t) => { if (t < 0.35) spawn(at(g, 0, 1.0, 0), { color: "#dcdcdc", size: 0.04, vel: V(0, 0.4, 0), life: 0.7, opacity: 0.45 }); } });
  A.ac_off = ({ P }) => ({ update: (t) => { if (P.flap) P.flap.rotation.x = 0.8 * (1 - ss(t / 0.65)); } });
  A.fan_off = ({ P }) => ({ update: (t, dt) => { if (P.blades) P.blades.rotation.z += dt * 16 * Math.max(0, 1 - t * 1.4); } });
  A.projector_off = ({ P }) => ({ update: () => { if (P.screen) { P.screen.userData.animE = new THREE.Color("#222"); P.screen.userData.animEI = 0; } } });
  A.freezer_close = ({ P }) => ({ update: (t) => { if (P.door) P.door.rotation.y = 1.7 * (1 - ss(t / 0.65)); } });
  A.flashlight_off = ({ P }) => ({ update: () => { if (P.lens) { P.lens.userData.animE = new THREE.Color("#111"); P.lens.userData.animEI = 0; } } });
  A.dryer_off = ({ P }) => ({ update: (t, dt) => { if (P.drum) P.drum.rotation.z += dt * 10 * Math.max(0, 1 - t * 1.4); } });
  A.dehumid_off = ({ P }) => ({ update: () => { if (P.display) { P.display.userData.animE = new THREE.Color("#103040"); P.display.userData.animEI = 0; } } });
  A.heater_off = ({ P }) => ({ update: () => { if (P.display) { P.display.userData.animE = new THREE.Color("#103040"); P.display.userData.animEI = 0; } } });
  A.make_bed = ({ g }) => ({ update: (t) => { if (t > 0.2 && t < 0.88) sparkles(g, 3, "#fff4b8", 0.7); } });
  A.sit_stand = () => ({ update: () => {} });
  A.wipe_clean = ({ g }) => ({ update: (t) => { if (t > 0.15 && t < 0.88) sparkles(g, 4, "#bfefff", 0.75); } });
  A.put_away = ({ g }) => ({ update: (t) => { const k = hold(t, 0.25, 0.8); g.position.y = g.userData.by + 0.08 * Math.sin(k * Math.PI); } });
  A.dry_umbrella = ({ g }) => ({ update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#8fd0ff", 0.85); } });
  A.turn_off_tap = () => ({ update: () => {} });
  A.check_look = () => ({ update: () => {} });
  A.close_cabinet = ({ P }) => ({ update: (t) => { (P.doors || []).forEach(({ pv, sgn }) => (pv.rotation.y = sgn * 1.45 * (1 - ss(t / 0.65)))); } });
  A.close_box = ({ P }) => ({ update: (t) => { (P.flaps || []).forEach((f) => (f.rotation.x = -f.userData.dir * 1.8 * (1 - ss(t / 0.65)))); } });
  A.close_suitcase = ({ P }) => ({ update: (t) => { if (P.lid) P.lid.rotation.x = -1.75 * (1 - ss(t / 0.65)); } });
  A.close_toolbox = ({ P }) => ({ update: (t) => { if (P.lid) P.lid.rotation.x = -1.7 * (1 - ss(t / 0.65)); } });
  A.close_mailbox = ({ P }) => ({ update: (t) => { if (P.door) P.door.rotation.x = 1.45 * (1 - ss(t / 0.65)); } });
  A.park_bike = () => ({ update: () => {} });
  A.lock_door = () => ({ update: () => {} });

    // v4 新增：24 個家裡物品專用 3D 動畫
  A.microwave_open = ({ P }) => ({ update: (t) => { if (P.door) P.door.rotation.y = -1.6 * hold(t, 0.2, 0.8); } });
  A.microwave_heat = ({ g, P }) => ({ update: (t) => { if (P.light) { P.light.userData.animE = new THREE.Color("#ffb74d"); P.light.userData.animEI = t < 0.85 ? 1.1 : 0; } if (t > 0.2 && t < 0.85) sparkles(g, 3, "#ffd27d", 0.25); } });
  A.cook_rice = ({ g, P }) => ({ update: (t) => { if (P.lid) P.lid.rotation.x = -1.1 * hold(t, 0.15, 0.55); if (t > 0.3 && t < 0.9) spawn(at(g, 0, 0.25, 0), { color: "#ffffff", size: 0.04, vel: V(0, 0.45, 0), life: 0.7, opacity: 0.55 }); } });
  A.boil_kettle = ({ g }) => ({ update: (t) => { if (t > 0.2 && t < 0.9) spawn(at(g, 0.08, 0.24, 0), { color: "#ffffff", size: 0.04, vel: V(0.08, 0.5, 0), life: 0.65, opacity: 0.6 }); } });
  A.chop_board = ({ g }) => ({ update: (t) => { if (t > 0.15 && t < 0.88) sparkles(g, 2, "#f5b041", 0.15); } });
  A.use_remote = ({ g }) => ({ update: (t) => { const k = hold(t, 0.2, 0.8); g.position.y = g.userData.by + 0.12 * k; if (t > 0.25 && t < 0.8) sparkles(g, 2, "#ff6b6b", 0.2); } });
  A.toss_trash = ({ g, P }) => ({ update: (t) => { if (P.lid) P.lid.rotation.x = -1.2 * hold(t, 0.2, 0.75); if (t > 0.25 && t < 0.6) spawn(at(g, 0, 0.55, 0), { color: "#ecf0f1", size: 0.05, vel: V(0, -0.5, 0), life: 0.45, opacity: 0.9 }); } });
  A.pull_tissue = ({ P }) => ({ update: (t) => { if (P.tissue) P.tissue.position.y = 0.125 + 0.12 * Math.sin(hold(t, 0.15, 0.85) * Math.PI); } });
  A.plug_outlet = ({ g }) => ({ update: (t) => { if (t > 0.25 && t < 0.8) sparkles(g, 3, "#f7dc6f", 0.18); } });
  A.blow_dry = ({ g }) => ({ update: (t) => { if (t > 0.15 && t < 0.88) spawn(at(g, 0, 0.2, 0), { color: "#aed6f1", size: 0.04, vel: V(0.4, 0.1, 0.3), life: 0.45, opacity: 0.5 }); } });
  A.wash_soap = ({ g }) => ({ update: (t) => { if (t > 0.15 && t < 0.88) spawn(at(g, 0, 0.1, 0), { color: "#d6eaf8", size: 0.035, vel: V((Math.random() - 0.5) * 0.2, 0.35, (Math.random() - 0.5) * 0.2), life: 0.6, opacity: 0.75 }); } });
  A.step_scale = ({ P }) => ({ update: (t) => { if (P.disp) { P.disp.userData.animE = new THREE.Color("#4dff88"); P.disp.userData.animEI = t > 0.2 && t < 0.85 ? 1.2 : 0.45; } } });
  A.ring_alarm = ({ g }) => ({ update: (t) => { g.rotation.z = t < 0.85 ? Math.sin(t * 55) * 0.18 : 0; if (t < 0.85) sparkles(g, 2, "#f1c40f", 0.2); } });
  A.use_phone = ({ g, P }) => ({ update: (t) => { if (P.screen) { P.screen.userData.animE = new THREE.Color("#85c1e9"); P.screen.userData.animEI = t < 0.85 ? 1.3 : 0.55; } const k = hold(t, 0.2, 0.8); g.position.y = g.userData.by + 0.12 * k; } });
  A.wear_glasses = ({ g }) => ({ update: (t) => { const k = hold(t, 0.2, 0.8); g.position.y = g.userData.by + 0.14 * k; } });
  A.mop_floor = ({ g }) => ({ update: (t) => { g.position.x = g.userData.bx + Math.sin(t * 14) * 0.16; g.rotation.z = Math.sin(t * 14) * 0.15; } });
  A.cut_scissors = ({ P }) => ({ update: (t) => { const s = Math.abs(Math.sin(t * 18)) * 0.35; if (P.b1) P.b1.rotation.y = 0.08 + s; if (P.b2) P.b2.rotation.y = -0.08 - s; } });
  A.ring_doorbell = ({ g, P }) => ({ update: (t) => { if (P.btn) { P.btn.userData.animE = new THREE.Color("#ffeb3b"); P.btn.userData.animEI = t > 0.2 && t < 0.85 ? 1.6 : 0.4; } if (t > 0.2 && t < 0.85) sparkles(g, 3, "#f7dc6f", 0.22); } });

    // v5 新增：街道與鄰居 3D 動畫（含雙人鄰居互動與柴犬搖尾）
  A.traffic_signal = ({ P }) => ({ update: (t) => {
    if (P.red) P.red.userData.animEI = t < 0.45 ? 1.8 : 0.1;
    if (P.yellow) P.yellow.userData.animEI = t >= 0.45 && t < 0.65 ? 1.8 : 0.1;
    if (P.green) P.green.userData.animEI = t >= 0.65 ? 1.9 : 0.1;
  } });
  A.cross_road = () => ({ update: () => {} });
  A.walk_sidewalk = () => ({ update: () => {} });
  A.lamp_glow = ({ g, P }) => ({ update: (t) => { if (P.bulb) { P.bulb.userData.animE = new THREE.Color("#ffdf7e"); P.bulb.userData.animEI = t < 0.88 ? 2.2 : 0.7; } if (t > 0.2 && t < 0.85) sparkles(g, 3, "#ffeaa7", 4.1); } });
  A.wait_bus = () => ({ update: () => {} });
  A.buy_vending = ({ g, P }) => ({ update: (t) => { if (P.can) { P.can.visible = t > 0.35 && t < 0.92; P.can.position.y = 0.30 + Math.sin(Math.max(0, t - 0.35) * 6) * 0.08; } if (t > 0.35 && t < 0.8) sparkles(g, 3, "#5dade2", 1.1); } });
  A.garbage_run = ({ g }) => ({ update: (t) => { g.position.x = g.userData.bx + Math.sin(t * Math.PI) * 1.4; if (t > 0.2 && t < 0.85) sparkles(g, 2, "#f1c40f", 1.5); } });
  A.delivery_arrive = ({ g }) => ({ update: (t) => { g.position.x = g.userData.bx - Math.sin(t * Math.PI) * 1.3; if (t > 0.25 && t < 0.85) sparkles(g, 2, "#2ecc71", 1.4); } });
  A.visit_konbini = ({ P }) => ({ update: (t) => { const k = hold(t, 0.2, 0.8); if (P.doorL) P.doorL.position.x = P.doorL.userData.x0 - 0.75 * k; if (P.doorR) P.doorR.position.x = P.doorR.userData.x0 + 0.75 * k; } });
  A.give_directions = () => ({ update: () => {} });
  A.pet_dog = ({ g, P }) => ({ update: (t) => { if (P.tail) P.tail.rotation.y = Math.sin(t * 28) * 0.65; if (P.head) P.head.rotation.z = Math.sin(t * 10) * 0.14; if (t > 0.2 && t < 0.85) sparkles(g, 3, "#f7dc6f", 0.65); } });
  A.sort_trash = ({ g }) => ({ update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 3, "#5dade2", 0.85); } });
  A.park_street = () => ({ update: () => {} });
  // 雙人鄰居互動（本尊青綠色衣服 ＋ 鄰居珊瑚紅／海軍藍／琥珀橘衣服，結束自動 dispose 雙人！）
  const twoPersonNeighbor = (neighborOpts, frontZ) => ({ g }) => {
    const me = createActor({ shirtColor: "#3d8b85" });
    const nb = createActor(neighborOpts);
    const pMe = floorAt(g, -0.55, frontZ, 0);
    const pNb = floorAt(g, 0.55, frontZ, 0);
    me.group.position.copy(pMe); me.group.rotation.y = Math.PI / 2;
    nb.group.position.copy(pNb); nb.group.rotation.y = -Math.PI / 2;
    scene.add(me.group); scene.add(nb.group);
    return {
      update: (t) => {
        const k = hold(t, 0.12, 0.88);
        me.resetPose(); nb.resetPose();
        me.setReach("R", (1.6 + Math.sin(t * 16) * 0.35) * k, 0.55 * k);
        nb.setReach("R", (1.6 + Math.cos(t * 16) * 0.35) * k, 0.55 * k);
        me.torso.rotation.x = 0.16 * Math.sin(t * Math.PI * 2) * k;
        nb.torso.rotation.x = 0.16 * Math.sin(t * Math.PI * 2) * k;
        if (t > 0.2 && t < 0.85) sparkles(g, 2, "#ffeaa7", 1.5);
      },
      end: () => { me.dispose(); nb.dispose(); },
    };
  };
  A.greet_left = twoPersonNeighbor({ shirtColor: "#e06c50", pantsColor: "#4a4e69", hairColor: "#4a3222" }, 6.2);
  A.greet_right = twoPersonNeighbor({ shirtColor: "#4b7399", pantsColor: "#3d405b", hairColor: "#2b2118" }, 6.2);
  A.greet_across = twoPersonNeighbor({ shirtColor: "#d99b38", pantsColor: "#495057", hairColor: "#5c4033" }, -5.4);

    // 新增：清理佛壇／香爐灰

  // v7 街區店家動畫（超市自動門＋提袋、咖啡廳、麵包店、診所、藥局、車站、公園、郵局、銀行 ATM、洗衣店、理髮店）

  // v8 街區室內與公園／車站物件動畫
  A.use_basket = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.8) sparkles(g, 2, "#85c1e9", 0.9); } });
  A.pay_counter = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.25 && t < 0.8) sparkles(g, 2, "#ffeaa7", 1.1); } });
  A.pick_shelf = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.8) sparkles(g, 2, "#f9e79f", 1.1); } });
  A.open_cooler = ({ P }) => ({ dur: 3.0, touch: [P.door], update: (t) => { if (P.door) P.door.position.z = 0.38 + 0.16 * hold(t, 0.25, 0.78); } });
  A.take_item = ({ g }) => ({ dur: 2.6, update: (t) => { if (t > 0.2 && t < 0.8) sparkles(g, 2, "#aed6f1", 0.8); } });
  A.sip_table = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.8) sparkles(g, 2, "#f5cba7", 0.8); } });
  A.read_item = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.8) sparkles(g, 2, "#fdebd0", 0.8); } });
  A.talk_person = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#d6eaf8", 1.2); } });
  A.use_kiosk = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.25 && t < 0.8) sparkles(g, 3, "#85c1e9", 1.1); } });
  A.pass_gate = ({ P }) => ({ dur: 2.8, touch: [P.flapL, P.flapR], update: (t) => { const k = hold(t, 0.25, 0.78); if (P.flapL) P.flapL.position.x = P.flapL.userData.x0 - 0.28 * k; if (P.flapR) P.flapR.position.x = P.flapR.userData.x0 + 0.28 * k; } });
  A.wait_here = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#f9e79f", 1.2); } });
  A.train_move = ({ g }) => ({ dur: 3.2, update: (t) => { g.position.x = g.userData.bx + Math.sin(t * Math.PI) * 1.4; } });
  A.play_slide = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 3, "#f7dc6f", 1.2); } });
  A.play_swing = ({ P }) => ({ dur: 3.2, touch: [P.seats], update: (t) => { if (P.seats) P.seats.rotation.x = Math.sin(t * Math.PI * 4) * 0.45 * hold(t, 0.1, 0.9); } });
  A.fountain_spray = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.1 && t < 0.9) sparkles(g, 5, "#85d8ff", 1.3); } });
  A.shop_supermarket = ({ P }) => ({ dur: 3.0, touch: [P.doorL, P.doorR], update: (t) => { const k = hold(t, 0.25, 0.78); if (P.doorL) P.doorL.position.x = P.doorL.userData.x0 - 0.6 * k; if (P.doorR) P.doorR.position.x = P.doorR.userData.x0 + 0.6 * k; } });
  A.carry_bag = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#ffeaa7", 2.0); } });
  A.visit_cafe = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#f5cba7", 2.0); } });
  A.sip_cafe = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#d7bde2", 1.8); } });
  A.visit_bakery = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 3, "#f9e79f", 2.0); } });
  A.visit_clinic = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#aed6f1", 2.2); } });
  A.visit_pharmacy = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#a9dfbf", 2.0); } });
  A.tap_station = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.3 && t < 0.75) sparkles(g, 3, "#85c1e9", 2.0); } });
  A.wait_station = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#aed6f1", 2.2); } });
  A.stroll_park = ({ g }) => ({ dur: 3.2, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 3, "#abebc6", 2.2); } });
  A.sit_park = ({ g }) => ({ dur: 3.0, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#f9e79f", 1.8); } });
  A.mail_post = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.25 && t < 0.8) sparkles(g, 3, "#f5b7b1", 2.0); } });
  A.use_atm = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.25 && t < 0.8) sparkles(g, 3, "#85c1e9", 2.0); } });
  A.visit_laundry = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 2, "#aed6f1", 2.0); } });
  A.visit_salon = ({ g }) => ({ dur: 2.8, update: (t) => { if (t > 0.2 && t < 0.85) sparkles(g, 3, "#f5b7b1", 2.0); } });
  A.clean_altar = ({ g }) => ({
    update: (t) => { if (t > 0.15 && t < 0.88) sparkles(g, 5, "#fff4b8", 1.05); },
  });

  // 取代舊版半透明浮腳（shoes/slippers）與半透明剪影（helmet）為真實 3D 小人
  const shoeActor = (on) => ({ g, P, id }) => {
    const isSlip = id === "slippers";
    const actor = createActor(); actor.group.userData.isActor = true;
    const dx = 0, dz = isSlip ? 0.52 : -0.45, yaw = isSlip ? Math.PI : 0;
    const pair = P.pairs && P.pairs[0];
    return {
      dur: 3.0,
      start: () => { scene.add(actor.group); actor.group.position.copy(floorAt(g, dx, dz, 0)); actor.group.rotation.y = g.userData.bry + yaw; },
      update: (t) => {
        actor.resetPose();
        const k = hold(t, 0.25, 0.8);
        const step = on ? ss(t / 0.45) : 1 - ss((t - 0.35) / 0.4);
        actor.group.position.copy(floorAt(g, dx, lerp(dz, isSlip ? 0.1 : -0.1, step * 0.75), 0));
        actor.setCrouch(0.55 * k);
        actor.setBothReach(1.25 * k, 0.35 * k, 0.15);
        actor.rightLeg.rotation.x -= Math.sin(t * Math.PI * 2) * 0.35;
        if (pair) pair.position.z = (pair.userData.z0 ?? (pair.userData.z0 = pair.position.z)) + (on ? 0.08 : -0.08) * k;
      },
      end: () => { if (pair) delete pair.userData.z0; actor.dispose(); },
    };
  };
  A.put_on_shoes = shoeActor(true);
  A.take_off_shoes = shoeActor(false);
  A.put_on_slippers = shoeActor(true);
  A.take_off_slippers = shoeActor(false);

  const helmetActor = (on) => ({ g }) => {
    const actor = createActor(); actor.group.userData.isActor = true;
    return {
      dur: 3.4,
      start: () => { scene.add(actor.group); actor.group.position.copy(floorAt(g, -0.58, -0.12, 0)); actor.group.rotation.y = g.userData.bry + 0.35; },
      update: (t) => {
        actor.resetPose();
        const p = on ? hold(t, 0.45, 0.82) : (t < 0.22 ? 1 : 1 - ss((t - 0.22) / 0.45));
        const reach = hold(t, 0.2, 0.82);
        actor.setBothReach(1.75 * reach, 0.85 * reach, 0.32);
        actor.head.rotation.x = -0.1 * reach;
        const headW = floorAt(g, -0.58, -0.12, 1.32);
        const startW = floorAt(g, 0, 0, g.userData.by);
        const cur = startW.clone().lerp(headW, p);
        cur.y += Math.sin(Math.PI * p) * 0.22;
        if (g.parent) g.position.copy(g.parent.worldToLocal(cur));
      },
      end: () => { actor.dispose(); },
    };
  };
  A.helmet_put_on = helmetActor(true);
  A.helmet_take_off = helmetActor(false);

  // 為其餘所有「人會做的動作」加上 3D 小人演出（保留原本所有物品動畫與粒子效果）
  const ACTOR_SPECS = {
    // 1F 玄關
    open_door: () => ({ dx: 0.12, dz: -0.78, yaw: 0, update: (a, t, _, pl) => { const k = hold(t, 0.3, 0.8); pl(0.12, lerp(-0.85, -0.58, k), 0); a.setReach("R", 1.15 * k, 0.35 * k); a.torso.rotation.x = 0.08 * k; } }),
    close_door: () => ({ dx: 0.12, dz: -0.78, yaw: 0, update: (a, t) => { const k = hold(t, 0.25, 0.78); a.setReach("R", 1.15 * k, 0.35 * k); a.torso.rotation.x = 0.1 * k; } }),
    open_cabinet: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setBothReach(1.1 * k, 0.35 * k, 0.22 * k); a.torso.rotation.x = 0.1 * k; } }),
    keys_jingle: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setReach("R", 1.15 * k, 0.45 * k); a.head.rotation.y = Math.sin(t * 10) * 0.35 * k; } }),
    use_keys: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.22, 0.82); a.setReach("R", 1.2 * k, 0.35 * k); a.rightHand.rotation.z = Math.sin(t * 14) * 0.4 * k; } }),
    mirror_shimmer: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setScrub(t * 16, "R", k); a.head.rotation.y = Math.sin(t * 5) * 0.15 * k; } }),

    // 1F 客廳
    sit: ({ id }) => ({
      dx: 0, dz: id === "sofa" ? 0.08 : 0.04, dy: id === "sofa" ? 0.14 : 0.04, yaw: 0,
      update: (a, t) => { const k = hold(t, 0.18, 0.88); a.setSit(k, 0.06 * k); a.head.rotation.x = Math.sin(t * 5) * 0.06 * k; },
    }),
    tv_on: () => ({ dx: 0, dz: 1.25, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.1 * k, 0.5 * k); a.head.rotation.x = -0.05 * k; } }),
    lamp_on: () => ({ dx: 0.52, dz: 0.32, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.35 * k, 0.3 * k); } }),
    lamp_off: () => ({ dx: 0.52, dz: 0.32, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.35 * k, 0.3 * k); } }),
    open_window: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.85); a.setBothReach(1.35 * k, 0.35 * k, 0.25 * k); } }),
    close_window: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.22, 0.82); a.setBothReach(1.35 * k, 0.35 * k, -0.15 * k); } }),
    put_down: () => ({ dx: 0, dz: 0.78, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.78); a.torso.rotation.x = 0.22 * k; a.setBothReach(1.0 * k, 0.35 * k, 0.12); } }),

    // 1F 廚房
    open_fridge: () => ({ dx: 0.12, dz: 0.84, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setReach("R", 1.15 * k, 0.35 * k, -0.25 * k); a.torso.rotation.x = 0.1 * k; } }),
    stove_on: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setReach("R", 1.05 * k, 0.4 * k); } }),
    cook: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.12, 0.88); a.setScrub(t * 14, "R", k); a.setReach("L", 0.9 * k, 0.45 * k, 0.15); } }),
    water_tap: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.torso.rotation.x = 0.16 * k; a.setScrub(t * 16, "R", k); a.setScrub(t * 16 + 1.5, "L", k); } }),
    drink: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setReach("R", 1.65 * k, 1.1 * k, -0.2); a.head.rotation.x = -0.22 * k; } }),
    eat: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.22, 0.82); a.setReach("R", 1.55 * k, 1.05 * k, -0.2); a.head.rotation.x = Math.sin(t * 18) * 0.08 * k; } }),
    lift: ({ id }) => {
      const back = id === "backpack";
      const dz = back ? -0.62 : id === "pillow" ? 0.85 : 0.62;
      const yaw = back ? 0 : Math.PI;
      return { dx: 0, dz, yaw, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setBothReach(1.15 * k, 0.4 * k, 0.14); a.torso.rotation.x = 0.12 * k; } };
    },
    heavy_lift: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.3, 0.78); a.setCrouch(0.45 * (1 - k * 0.5)); a.setBothReach(1.05 * k + 0.4, 0.55 * k, 0.16); } }),

    // 1F 浴室
    shower_on: () => ({ dx: 0.05, dz: -0.12, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.12, 0.88); a.setScrub(t * 14, "R", k); a.setScrub(t * 14 + 2, "L", k); a.rightArm.rotation.x -= 0.55 * k; a.leftArm.rotation.x -= 0.55 * k; a.head.rotation.x = -0.12 * k; } }),
    flush: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.78); a.setReach("R", 1.05 * k, 0.35 * k); a.torso.rotation.x = 0.1 * k; } }),
    brush_teeth: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("R", 1.55 * k, 1.25 * k, -0.22); a.rightArm.rotation.z += Math.sin(t * 28) * 0.14 * k; } }),
    towel_wave: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setScrub(t * 18, "R", k); a.setScrub(t * 18 + 3, "L", k); } }),

    // 2F 主臥／兒童房
    sleep: ({ id }) => id === "bunk_bed"
      ? { dx: 0.62, dz: 0, dy: 1.44, yaw: Math.PI / 2, update: (a, t) => a.setLie(Math.sin(t * 6)) }
      : { dx: 0, dz: 0.62, dy: 0.58, yaw: 0, update: (a, t) => a.setLie(Math.sin(t * 6)) },
    wake: () => ({
      dx: 0, dz: 0.55, dy: 0.58, yaw: 0,
      update: (a, t) => {
        const up = ss(t / 0.45);
        if (up < 0.5) { a.setLie(0); a.body.rotation.x = lerp(-Math.PI / 2, 0, up * 2); }
        else { const st = ss((t - 0.35) / 0.4); a.setSit(0.85, 0); a.setBothReach(2.4 * st, 0.2 * st, -0.35 * st); a.head.rotation.x = -0.18 * st; }
      },
    }),
    study: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { a.setSit(0.88, 0.16); a.setScrub(t * 14, "R", 0.7); } }),
    type: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { a.setSit(0.88, 0.12); a.setReach("L", 0.95 + Math.sin(t * 24) * 0.08, 0.75, 0.12); a.setReach("R", 0.95 - Math.sin(t * 24) * 0.08, 0.75, 0.12); } }),
    read: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { a.setSit(0.88, 0.14); a.setBothReach(1.05, 0.75, 0.2); a.head.rotation.x = 0.22; } }),
    bunk_climb: () => ({ dx: 0.65, dz: 0.62, yaw: Math.PI, update: (a, t, _, pl) => { const k = hold(t, 0.4, 0.8); pl(0.65, 0.62, Math.PI, 0.85 * k); a.setClimb(t * 18, 1); } }),
    toys_hop: () => ({ dx: 0, dz: 0.58, yaw: Math.PI, update: (a, t) => { a.setCrouch(0.85); a.setScrub(t * 14, "R", 0.85); a.setScrub(t * 14 + 2, "L", 0.85); } }),
    toys_tidy: () => ({ dx: 0, dz: 0.58, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.85); a.setCrouch(0.85 * k); a.setBothReach(1.15 * k, 0.4 * k, 0.18); } }),
    plush_hug: () => ({ dx: 0, dz: 0.56, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.85); a.setCrouch(0.65 * k); a.setBothReach(1.15 * k, 0.85 * k, 0.35 * k); } }),
    plush_wave: () => ({ dx: 0, dz: 0.58, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("R", 2.2 * k, 0.35 * k, -0.35 + Math.sin(t * 18) * 0.25 * k); } }),
    backpack_pack: () => ({ dx: 0, dz: -0.62, yaw: 0, update: (a, t) => { const k = hold(t, 0.2, 0.85); a.setCrouch(0.75 * k); a.setBothReach(1.1 * k, 0.45 * k, 0.15); } }),
    globe_spin: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.15 * k, 0.4 * k, Math.sin(t * 12) * 0.18 * k); a.head.rotation.x = 0.12 * k; } }),

    // 2F 陽台／洗衣間
    hang_clothes: ({ id }) => ({
      dx: 0, dz: id === "clothesline" ? -0.65 : 0.62, yaw: id === "clothesline" ? 0 : Math.PI,
      update: (a, t) => { const k = hold(t, 0.25, 0.85); a.setBothReach(2.15 * k, 0.3 * k, 0.12); a.head.rotation.x = -0.15 * k; },
    }),
    fold_clothes: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.85); a.torso.rotation.x = 0.24 * k; a.setBothReach(1.05 * k, 0.55 * k, 0.22 * Math.sin(t * 12)); } }),
    water_plant: () => ({ dx: -0.62, dz: -0.15, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.torso.rotation.x = 0.16 * k; a.setReach("R", 1.2 * k, 0.35 * k); } }),
    wash_clothes: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setBothReach(1.05 * k, 0.35 * k, 0.15); a.torso.rotation.x = 0.12 * k; } }),
    dryer_spin: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setReach("R", 1.1 * k, 0.35 * k); } }),
    pour_detergent: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setReach("R", 1.35 * k, 0.45 * k, -0.18); } }),
    basket_fill: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.torso.rotation.x = 0.22 * k; a.setBothReach(1.05 * k + Math.sin(t * 14) * 0.2 * k, 0.45 * k, 0.15); } }),
    iron_glide: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.12, 0.88); a.torso.rotation.x = 0.14 * k; a.setScrub(t * 14, "R", k); } }),

    // G 花園／停車場
    water_flowers: () => ({ dx: 0.62, dz: 0.35, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.torso.rotation.x = 0.18 * k; a.setReach("R", 1.15 * k, 0.3 * k); } }),
    fill_can: () => ({ dx: 0.58, dz: 0.25, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setCrouch(0.5 * k); a.setBothReach(1.05 * k, 0.35 * k, 0.14); } }),
    open_mailbox: () => ({ dx: -0.58, dz: -0.15, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.25, 0.85); a.setReach("R", 1.25 * k, 0.35 * k); } }),
    ride_bike: () => ({
      dx: 0, dz: -0.10, dy: 0.34, yaw: 0, follow: true,
      update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setSit(0.95, 0.22); a.setBothReach(1.15, 0.25, -0.05); a.leftLeg.rotation.x += Math.sin(t * 22) * 0.45 * k; a.rightLeg.rotation.x -= Math.sin(t * 22) * 0.45 * k; },
    }),
    scooter_ride: () => ({
      dx: 0, dz: -0.18, dy: 0.38, yaw: 0, follow: true,
      update: (a) => { a.setSit(1, 0.12); a.setBothReach(1.18, 0.3, -0.08); },
    }),
    scooter_lock: () => ({ dx: -0.58, dz: 0.15, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", 1.15 * k, 0.35 * k); } }),
    car_drive: () => ({ dx: 0.35, dz: -0.15, dy: 0.32, yaw: 0, follow: true, update: (a) => { a.setSit(1, 0.08); a.setBothReach(1.1, 0.45, 0.08); } }),
    car_park: () => ({ dx: 0.35, dz: -0.15, dy: 0.32, yaw: 0, follow: true, update: (a) => { a.setSit(1, 0.08); a.setBothReach(1.1, 0.45, 0.08); } }),
    car_forward: () => ({ dx: 0.35, dz: -0.15, dy: 0.32, yaw: 0, follow: true, update: (a) => { a.setSit(1, 0.08); a.setBothReach(1.1, 0.45, 0.08); } }),
    car_back: () => ({ dx: 0.35, dz: -0.15, dy: 0.32, yaw: 0, follow: true, update: (a) => { a.setSit(1, 0.08); a.setBothReach(1.1, 0.45, 0.08); a.head.rotation.y = 0.45; } }),
    car_pull: () => ({ dx: 0.35, dz: -0.15, dy: 0.32, yaw: 0, follow: true, update: (a) => { a.setSit(1, 0.08); a.setBothReach(1.1, 0.45, 0.08); } }),
    car_exit: () => ({
      dx: 1.0, dz: 0.1, yaw: Math.PI / 2,
      update: (a, t, _, pl) => { const k = ss((t - 0.18) / 0.65); pl(lerp(0.85, 1.55, k), lerp(0.1, 0.45, k), Math.PI / 2); a.setWalk(t * 22, t > 0.18 && t < 0.85 ? 1 : 0); },
    }),
    gate_open: () => ({ dx: -0.65, dz: -0.95, yaw: 0, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.25 * k, 0.4 * k); } }),
    gate_close: () => ({ dx: -0.65, dz: -0.95, yaw: 0, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.25 * k, 0.4 * k); } }),
    gate_remote: () => ({ dx: -0.65, dz: -0.95, yaw: 0, update: (a, t) => { const k = hold(t, 0.12, 0.85); a.setReach("R", 1.35 * k, 0.35 * k); } }),
    tire_pump: () => ({ dx: -0.65, dz: 0.15, yaw: Math.PI / 2, update: (a, t) => { const p = Math.sin(t * Math.PI * 8); a.torso.rotation.x = 0.25 + p * 0.12; a.setBothReach(1.0 + p * 0.3, 0.45, 0.15); } }),
    tire_roll: () => ({ dx: -0.65, dz: 0.15, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.2, 0.8); a.setCrouch(0.55 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.15); } }),

    // 1F 儲藏室／電梯
    box_open: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setCrouch(0.65 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.22 * k); } }),
    vacuum_run: () => ({ dx: 0, dz: -0.58, yaw: 0, follow: true, update: (a, t) => { const k = hold(t, 0.1, 0.9); a.setWalk(t * 16, 0.6 * k, { lockRightArm: true }); a.setReach("R", 1.05 * k, 0.35 * k); a.torso.rotation.x = 0.12 * k; } }),
    toolbox_open: () => ({ dx: 0, dz: -0.65, yaw: 0, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setCrouch(0.75 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.18); } }),
    hammer: () => ({ dx: 0, dz: -0.65, yaw: 0, update: (a, t) => { a.setCrouch(0.55); a.setReach("R", 1.35 + Math.sin(t * 24) * 0.55, 0.55); } }),
    ladder_climb: () => ({ dx: 0, dz: 0.40, yaw: Math.PI, update: (a, t, _, pl) => { const k = hold(t, 0.4, 0.82); pl(0, 0.40, Math.PI, 0.72 * k); a.setClimb(t * 18, 1); } }),
    ladder_down: () => ({ dx: 0, dz: 0.40, yaw: Math.PI, update: (a, t, _, pl) => { const k = 1 - ss(t / 0.82); pl(0, 0.40, Math.PI, 0.72 * k); a.setClimb((1 - t) * 18, 1); } }),
    sweep: () => ({ dx: 0, dz: 0.55, yaw: Math.PI, update: (a, t) => { a.setSweep(t * Math.PI * 7, hold(t, 0.1, 0.9)); } }),
    elevator_call: () => ({ dx: 0, dz: 0.48, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.75); a.setReach("R", 1.25 * k, 0.25 * k); } }),
    elevator_ride: ({ P }) => ({
      dx: 0, dz: 0.95, yaw: Math.PI,
      update: (a, t, _, pl) => {
        const cabY = P.cab ? P.cab.position.y : 0;
        const enter = ss(t / 0.22);
        pl(0, lerp(0.95, 0, enter), enter < 0.9 ? Math.PI : 0, cabY + 0.06);
        a.setWalk(t * 22, enter < 0.95 ? 1 - enter * 0.5 : 0);
      },
    }),

    // B1 地下室
    treadmill_run: () => ({ dx: 0, dz: -0.05, dy: 0.19, yaw: 0, update: (a, t) => { a.setRun(t * 28, hold(t, 0.08, 0.92)); } }),
    dehumid_on: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.0 * k, 0.35 * k); a.torso.rotation.x = 0.15 * k; } }),
    heater_on: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.2 * k, 0.3 * k); } }),
    projector_on: () => ({ dx: -0.62, dz: 0.10, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.05 * k, 0.35 * k); } }),
    freezer_open: () => ({ dx: 0.10, dz: 0.80, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setReach("R", 1.15 * k, 0.35 * k, -0.25 * k); a.torso.rotation.x = 0.1 * k; } }),
    flashlight_on: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("R", 1.2 * k, 0.35 * k, Math.sin(t * 6) * 0.25 * k); } }),

    // 3F 書房／佛廳
    climb_stairs: () => ({ dx: -0.25, dz: 0, dy: -3.0, yaw: -Math.PI / 2, update: (a, t, _, pl) => { const k = ss(t / 0.92); pl(lerp(-0.25, -4.65, k), 0, -Math.PI / 2, lerp(-3.0, 0, k)); a.setWalk(t * 28, 1); } }),
    descend_stairs: () => ({ dx: -4.65, dz: 0, dy: 0, yaw: Math.PI / 2, update: (a, t, _, pl) => { const k = ss(t / 0.92); pl(lerp(-4.65, -0.25, k), 0, Math.PI / 2, lerp(0, -3.0, k)); a.setWalk(t * 28, 1); } }),
    ac_on: () => ({ dx: 0, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setReach("R", 1.65 * k, 0.3 * k); a.head.rotation.x = -0.22 * k; } }),
    fan_on: () => ({ dx: 0, dz: 0.78, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.1 * k, 0.35 * k); } }),
    open_curtain: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setBothReach(1.35 * k, 0.3 * k, -0.35 * k); } }),
    close_curtain: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.85); a.setBothReach(1.35 * k, 0.3 * k, 0.28 * k); } }),
    open_suitcase: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setCrouch(0.7 * k); a.setBothReach(1.1 * k, 0.4 * k, 0.16); } }),
    suitcase_roll: () => ({ dx: 0.42, dz: 0.12, yaw: 0, follow: true, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.setWalk(t * 20, k, { lockRightArm: true }); a.setReach("R", -0.35 * k, 0.25 * k, 0.15); } }),
    play_guitar: () => ({ dx: 0, dz: 0.45, yaw: 0, update: (a, t) => { const k = hold(t, 0.12, 0.88); a.setReach("L", 1.05 * k, 0.75 * k, 0.2); a.setScrub(t * 20, "R", k); a.head.rotation.z = Math.sin(t * 8) * 0.1 * k; } }),
    pray: () => ({ dx: 0, dz: 1.18, yaw: Math.PI, update: (a, t) => { a.setPray(hold(t, 0.22, 0.82)); } }),
    clean_altar: () => ({ dx: 0, dz: 1.18, yaw: Math.PI, update: (a, t) => { a.setScrub(t * 15, "R", hold(t, 0.15, 0.88)); } }),
    incense_smoke: () => ({ dx: 0, dz: 1.18, yaw: Math.PI, update: (a, t) => { a.setPray(hold(t, 0.2, 0.85)); } }),
    candle_flicker: () => ({ dx: 0, dz: 1.18, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", 1.25 * k, 0.35 * k); a.torso.rotation.x = 0.12 * k; } }),
    candle_out: () => ({ dx: 0, dz: 1.18, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.8); a.torso.rotation.x = 0.24 * k; a.head.rotation.x = 0.1 * k; } }),
    fruit_offer: () => ({ dx: 0, dz: 1.18, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.22, 0.82); a.setBothReach(1.18 * k, 0.4 * k, 0.16); a.torso.rotation.x = 0.14 * k; } }),
    // 新增 26 個連貫動作的小人演出
    close_fridge: () => ({ dx: 0.25, dz: 0.98, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setReach("R", 1.15 * k, 0.35 * k, 0.2 * k); } }),
    fridge_take: () => ({ dx: 0.25, dz: 0.98, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.25, 0.82); a.setBothReach(1.15 * k, 0.45 * k, 0.15); a.torso.rotation.x = 0.12 * k; } }),
    tv_off: () => ({ dx: 0, dz: 1.25, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.78); a.setReach("R", 1.1 * k, 0.45 * k); } }),
    stove_off: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.78); a.setReach("R", 1.05 * k, 0.35 * k); } }),
    ac_off: () => ({ dx: 0, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.78); a.setReach("R", 1.6 * k, 0.3 * k); a.head.rotation.x = -0.2 * k; } }),
    fan_off: () => ({ dx: 0, dz: 0.78, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.78); a.setReach("R", 1.1 * k, 0.35 * k); } }),
    projector_off: () => ({ dx: -0.62, dz: 0.10, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.78); a.setReach("R", 1.05 * k, 0.35 * k); } }),
    freezer_close: () => ({ dx: 0.10, dz: 0.80, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setReach("R", 1.15 * k, 0.35 * k, 0.2 * k); } }),
    flashlight_off: () => ({ dx: 0, dz: 0.62, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.78); a.setReach("R", 1.1 * k, 0.35 * k); } }),
    dryer_off: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.78); a.setBothReach(1.1 * k, 0.4 * k, 0.15); } }),
    dehumid_off: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.78); a.setReach("R", 1.0 * k, 0.35 * k); } }),
    heater_off: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.78); a.setReach("R", 1.2 * k, 0.3 * k); } }),
    make_bed: () => ({ dx: 0, dz: 1.05, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.torso.rotation.x = 0.25 * k; a.setScrub(t * 12, "R", k); a.setScrub(t * 12 + 2, "L", k); } }),
    sit_stand: ({ id }) => ({
      dx: 0, dz: id === "treadmill" ? -0.55 : id === "sofa" ? 0.18 : 0.15, dy: id === "sofa" ? 0.12 : 0.02, yaw: 0,
      update: (a, t, _, pl) => { const k = ss(t / 0.65); a.setSit(1 - k, 0.08 * (1 - k)); pl(0, lerp(id === "treadmill" ? -0.05 : 0.12, 0.68, k), 0, lerp(id === "sofa" ? 0.12 : 0.02, 0, k)); if (k > 0.6) a.setWalk(t * 18, (k - 0.6) * 2); },
    }),
    wipe_clean: ({ id }) => {
      const safe = id === "potted_plant" ? { dx: -0.62, dz: -0.15, yaw: Math.PI / 2 }
        : id === "clothesline" ? { dx: 0, dz: -0.65, yaw: 0 }
        : id === "shoes" ? { dx: 0, dz: -0.48, yaw: 0 }
        : id === "tire" || id === "scooter" ? { dx: -0.62, dz: 0.15, yaw: Math.PI / 2 }
        : { dx: 0, dz: 0.68, yaw: Math.PI };
      return { ...safe, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.torso.rotation.x = 0.14 * k; a.setScrub(t * 16, "R", k); } };
    },
    put_away: ({ id }) => {
      const safe = id === "backpack" || id === "toolbox" ? { dx: 0, dz: -0.62, yaw: 0 }
        : id === "shoes" ? { dx: 0, dz: -0.48, yaw: 0 }
        : id === "potted_plant" ? { dx: -0.62, dz: -0.15, yaw: Math.PI / 2 }
        : id === "helmet" ? { dx: -0.58, dz: -0.12, yaw: Math.PI / 2 }
        : { dx: 0, dz: 0.68, yaw: Math.PI };
      return { ...safe, update: (a, t) => { const k = hold(t, 0.22, 0.82); a.torso.rotation.x = 0.18 * k; a.setBothReach(1.12 * k, 0.4 * k, 0.16); } };
    },
    dry_umbrella: () => ({ dx: -0.52, dz: -0.30, yaw: 0.95, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setReach("R", 1.15 * k, 0.35 * k); a.torso.rotation.x = 0.12 * k; } }),
    turn_off_tap: ({ id }) => ({ dx: id === "shower" ? 0.05 : 0, dz: id === "shower" ? -0.15 : 0.68, yaw: id === "shower" ? -Math.PI / 2 : Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.78); a.setReach("R", 1.15 * k, 0.35 * k); } }),
    check_look: ({ id }) => {
      const safe = id === "tire" ? { dx: -0.65, dz: 0.15, yaw: Math.PI / 2 }
        : id === "candle" ? { dx: 0, dz: 1.18, yaw: Math.PI }
        : { dx: 0, dz: 0.72, yaw: Math.PI };
      return { ...safe, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.torso.rotation.x = 0.15 * k; a.head.rotation.y = Math.sin(t * 9) * 0.28 * k; a.setReach("R", 0.55 * k, 0.45 * k); } };
    },
    close_cabinet: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setBothReach(1.1 * k, 0.35 * k, -0.15 * k); } }),
    close_box: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setCrouch(0.6 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.15); } }),
    close_suitcase: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setCrouch(0.65 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.15); } }),
    close_toolbox: () => ({ dx: 0, dz: -0.65, yaw: 0, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setCrouch(0.7 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.15); } }),
    close_mailbox: () => ({ dx: -0.58, dz: -0.15, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.2, 0.78); a.setReach("R", 1.2 * k, 0.35 * k); } }),
    park_bike: () => ({ dx: -0.58, dz: 0.15, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setBothReach(1.05 * k, 0.35 * k, 0.15); } }),
    lock_door: () => ({ dx: 0.12, dz: -0.78, yaw: 0, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setReach("R", 1.18 * k, 0.35 * k); } }),
    // v4 新增 18 個 3D 小人演出
    microwave_open: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.8); a.setReach("R", 1.15 * k, 0.4 * k, -0.2 * k); } }),
    microwave_heat: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.82); a.setReach("R", 1.15 * k, 0.35 * k); a.head.rotation.x = 0.1 * k; } }),
    cook_rice: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setBothReach(1.1 * k, 0.4 * k, 0.15); } }),
    boil_kettle: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", 1.15 * k, 0.4 * k); } }),
    chop_board: () => ({ dx: 0, dz: 0.72, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("L", 1.0 * k, 0.35 * k); a.setReach("R", (1.0 + Math.sin(t * 26) * 0.25) * k, 0.4 * k); } }),
    use_remote: () => ({ dx: 0, dz: 0.78, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.25 * k, 0.3 * k); } }),
    toss_trash: () => ({ dx: 0, dz: 0.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.8); a.torso.rotation.x = 0.18 * k; a.setReach("R", 1.15 * k, 0.45 * k); } }),
    pull_tissue: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", (1.05 + Math.sin(t * 10) * 0.25) * k, 0.4 * k); } }),
    plug_outlet: () => ({ dx: 0, dz: 0.68, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setCrouch(0.55 * k); a.setBothReach(1.1 * k, 0.35 * k, 0.1); } }),
    blow_dry: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("R", 2.1 * k, 0.85 * k, -0.35 * k); a.head.rotation.y = Math.sin(t * 12) * 0.22 * k; } }),
    wash_soap: ({ id }) => ({ dx: id === "shampoo" ? -0.58 : 0, dz: id === "shampoo" ? 0.12 : 0.75, yaw: id === "shampoo" ? Math.PI / 2 : Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setScrub(t * 16, "R", k); a.setScrub(t * 16 + 2.2, "L", k); } }),
    step_scale: () => ({ dx: 0, dz: 0, dy: 0.035, yaw: 0, update: (a, t) => { const k = hold(t, 0.18, 0.85); a.head.rotation.x = 0.45 * k; } }),
    ring_alarm: () => ({ dx: 0.68, dz: 0.12, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", 1.15 * k, 0.45 * k); } }),
    use_phone: () => ({ dx: 0.68, dz: 0.15, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setBothReach(1.25 * k, 0.65 * k, 0.25); a.head.rotation.x = 0.25 * k; } }),
    wear_glasses: () => ({ dx: -0.68, dz: 0.10, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setBothReach(2.15 * k, 0.9 * k, 0.25); } }),
    mop_floor: () => ({ dx: -0.65, dz: 0.10, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setSweep(t * 14, k); } }),
    cut_scissors: () => ({ dx: 0.68, dz: 0.10, yaw: -Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("L", 1.05 * k, 0.4 * k); a.setReach("R", (1.05 + Math.sin(t * 22) * 0.15) * k, 0.45 * k); } }),
    ring_doorbell: () => ({ dx: -0.65, dz: 0, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.2, 0.82); a.setReach("R", 1.25 * k, 0.3 * k); } }),
    // v5 新增街道與鄰居 3D 小人演出
    traffic_signal: () => ({ dx: -0.95, dz: 0.35, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.x = -0.35 * k; a.setReach("R", 1.2 * k, 0.3 * k); } }),
    cross_road: () => ({ dx: 0, dz: -3.2, yaw: 0, update: (a, t, _, pl) => { pl(0, lerp(-3.2, 3.2, ss(t)), 0); a.setWalk(t * 22, 1); } }),
    walk_sidewalk: () => ({ dx: -1.4, dz: 0, yaw: Math.PI / 2, update: (a, t, _, pl) => { pl(lerp(-1.4, 1.4, ss(t)), 0, 0); a.setWalk(t * 20, 1); } }),
    lamp_glow: () => ({ dx: 0.8, dz: 0.5, yaw: -Math.PI * 0.7, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.x = -0.45 * k; a.setReach("R", 1.4 * k, 0.3 * k); } }),
    wait_bus: () => ({ dx: 0.15, dz: 0.45, yaw: 0, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.y = Math.sin(t * 8) * 0.35 * k; a.setReach("R", 0.9 * k, 0.4 * k); } }),
    buy_vending: () => ({ dx: 0, dz: 0.88, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.25 * k, 0.35 * k); } }),
    garbage_run: () => ({ dx: 0, dz: -1.65, yaw: 0, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setBothReach(1.15 * k, 0.45 * k, 0.15); } }),
    delivery_arrive: () => ({ dx: 0, dz: 1.65, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setBothReach(1.15 * k, 0.5 * k, 0.18); } }),
    visit_konbini: () => ({ dx: 0, dz: -4.4, yaw: 0, update: (a, t, _, pl) => { pl(0, lerp(-4.8, -3.5, ss(t)), 0); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    give_directions: () => ({ dx: 2.3, dz: -2.2, yaw: -Math.PI * 0.75, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setReach("R", 1.55 * k, 0.25 * k, Math.sin(t * 6) * 0.35 * k); } }),
    pet_dog: () => ({ dx: 0.55, dz: 0.35, yaw: -Math.PI * 0.65, update: (a, t) => { const k = hold(t, 0.15, 0.88); a.setCrouch(0.75 * k); a.setScrub(t * 14, "R", k); } }),
    sort_trash: () => ({ dx: 0, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.torso.rotation.x = 0.2 * k; a.setBothReach(1.1 * k, 0.4 * k, 0.15); } }),
    park_street: () => ({ dx: 0, dz: 1.55, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.y = Math.sin(t * 9) * 0.35 * k; a.setReach("R", 1.1 * k, 0.3 * k); } }),
    // v7 街區店家
    shop_supermarket: () => ({ dx: 0, dz: 4.5, yaw: Math.PI, update: (a, t, _, pl) => { pl(0, lerp(4.8, 3.4, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    carry_bag: () => ({ dx: 0, dz: 4.2, yaw: 0, update: (a, t, _, pl) => { pl(lerp(-0.4, 0.8, ss(t)), lerp(3.5, 4.8, ss(t)), 0.2); a.setWalk(t * 16, 1, { lockRightArm: true }); a.setReach("R", 0.55, 0.15); } }),
    visit_cafe: () => ({ dx: -1.6, dz: 4.2, yaw: Math.PI, update: (a, t, _, pl) => { pl(-1.6, lerp(4.4, 3.2, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    sip_cafe: () => ({ dx: 0.75, dz: 3.45, yaw: Math.PI / 2, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setSit(0.9); a.setReach("R", 1.15 * k + Math.sin(t * 10) * 0.18 * k, 0.55 * k); } }),
    visit_bakery: () => ({ dx: -1.65, dz: 4.1, yaw: Math.PI, update: (a, t, _, pl) => { pl(-1.65, lerp(4.3, 3.2, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    visit_clinic: () => ({ dx: 0, dz: 4.4, yaw: Math.PI, update: (a, t, _, pl) => { pl(0, lerp(4.6, 3.5, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    visit_pharmacy: () => ({ dx: 0, dz: 4.2, yaw: Math.PI, update: (a, t, _, pl) => { pl(0, lerp(4.4, 3.3, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    tap_station: () => ({ dx: 0, dz: 4.4, yaw: Math.PI, update: (a, t, _, pl) => { pl(0, lerp(4.6, 3.4, ss(t)), Math.PI); a.setWalk(t * 14, t < 0.5 ? 1 : 0, { lockRightArm: true }); a.setReach("R", 1.05 * hold(t, 0.35, 0.78), 0.3); } }),
    wait_station: () => ({ dx: 0.4, dz: 4.2, yaw: 0, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.y = Math.sin(t * 6) * 0.4 * k; a.setReach("L", 0.75 * k, 0.35 * k); } }),
    stroll_park: () => ({ dx: 0, dz: 3.0, yaw: Math.PI, update: (a, t, _, pl) => { pl(Math.sin(t * Math.PI) * 1.1, lerp(3.2, -2.4, ss(t)), Math.PI); a.setWalk(t * 18, 1); } }),
    sit_park: () => ({ dx: 1.8, dz: 0.15, yaw: 0, update: (a, t) => { a.setSit(0.95); a.head.rotation.y = Math.sin(t * 5) * 0.25; } }),
    mail_post: () => ({ dx: 2.1, dz: 3.85, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.2, 0.8); a.setReach("R", 1.3 * k, 0.25 * k); } }),
    use_atm: () => ({ dx: 1.85, dz: 3.7, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setBothReach(1.15 * k, 0.35 * k, 0.15); } }),
    visit_laundry: () => ({ dx: 0, dz: 4.0, yaw: Math.PI, update: (a, t, _, pl) => { pl(0, lerp(4.2, 3.1, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    visit_salon: () => ({ dx: -0.3, dz: 4.0, yaw: Math.PI, update: (a, t, _, pl) => { pl(-0.3, lerp(4.2, 3.1, ss(t)), Math.PI); a.setWalk(t * 16, t < 0.85 ? 1 : 0); } }),
    use_basket: () => ({ dx: 0, dz: 0.78, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setCrouch(0.45 * k); a.setBothReach(1.15 * k, 0.35 * k, 0.15); } }),
    pay_counter: () => ({ dx: 0, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.2 * k, 0.35 * k); } }),
    pick_shelf: () => ({ dx: 0, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setBothReach(1.2 * k, 0.3 * k, 0.15); } }),
    open_cooler: () => ({ dx: 0.2, dz: 1.05, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", 1.3 * k, 0.35 * k); } }),
    take_item: () => ({ dx: 0, dz: 0.82, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.18, 0.82); a.setReach("R", 1.15 * k, 0.35 * k); } }),
    sip_table: () => ({ dx: 0, dz: 0.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setSit(0.85); a.setReach("R", 1.2 * k + Math.sin(t * 10) * 0.16 * k, 0.5 * k); } }),
    read_item: () => ({ dx: 0, dz: 0.82, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.x = 0.25 * k; a.setBothReach(1.0 * k, 0.45 * k, 0.15); } }),
    talk_person: () => ({ dx: 0, dz: 1.25, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.x = Math.sin(t * 10) * 0.15 * k; a.setReach("R", 0.95 * k, 0.35 * k); } }),
    use_kiosk: () => ({ dx: 0, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setReach("R", 1.3 * k, 0.3 * k); } }),
    pass_gate: () => ({ dx: 0, dz: 1.15, yaw: Math.PI, update: (a, t, _, pl) => { pl(0, lerp(1.15, -1.05, ss(t)), Math.PI); a.setWalk(t * 16, 1, { lockRightArm: true }); a.setReach("R", 1.0 * hold(t, 0.15, 0.55), 0.3); } }),
    wait_here: () => ({ dx: 0.6, dz: 1.05, yaw: 0, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.y = Math.sin(t * 6) * 0.35 * k; } }),
    play_slide: () => ({ dx: -0.7, dz: 0.95, yaw: Math.PI / 2, update: (a, t, _, pl) => { pl(lerp(-0.9, 1.4, ss(t)), 0.85, Math.PI / 2); a.setWalk(t * 16, 1); } }),
    play_swing: () => ({ dx: 0.52, dz: 0.95, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.setBothReach(1.1 * k, 0.35 * k, 0.15); } }),
    fountain_spray: () => ({ dx: 0, dz: 1.75, yaw: Math.PI, update: (a, t) => { const k = hold(t, 0.15, 0.85); a.head.rotation.y = Math.sin(t * 6) * 0.25 * k; a.setReach("R", 1.15 * k, 0.35 * k); } }),


  };
  const RAW = { ...A };
  for (const [k, spec] of Object.entries(ACTOR_SPECS)) {
    if (A[k]) A[k] = wrapActor(A[k], spec);
  }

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
  return { play, stop, update, isPlaying, keys: Object.keys(A), get particleCount() { return parts.length; }, get actorCount() { return scene.children.filter((c) => c.userData.isActor).length; } };
}