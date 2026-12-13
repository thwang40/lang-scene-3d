// 小型幾何工具：組合 Three.js 基本形狀做出可辨識的物品。
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.6, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: o.t != null, opacity: o.t ?? 1, map: o.map ?? null, emissiveMap: o.emap ?? null, side: o.side ?? THREE.FrontSide });
const M = (m) => (typeof m === "string" || typeof m === "number" ? mat(m) : m);
const put = (p, geo, m, x, y, z) => { const ms = new THREE.Mesh(geo, M(m)); ms.position.set(x, y, z); ms.castShadow = true; ms.receiveShadow = true; p.add(ms); return ms; };
export const box = (p, w, h, d, m, x = 0, y = 0, z = 0) => put(p, new THREE.BoxGeometry(w, h, d), m, x, y, z);
export const rbox = (p, w, h, d, r, m, x = 0, y = 0, z = 0) => put(p, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2) * 0.999), m, x, y, z);
export const cyl = (p, rt, rb, h, m, x = 0, y = 0, z = 0, seg = 28, open = false) => put(p, new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m, x, y, z);
export const sph = (p, r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const s = put(p, new THREE.SphereGeometry(r, 24, 16), m, x, y, z); s.scale.set(sx, sy, sz); return s; };
export const tor = (p, r, t, m, x = 0, y = 0, z = 0, arc = Math.PI * 2) => put(p, new THREE.TorusGeometry(r, t, 12, 32, arc), m, x, y, z);
export const cone = (p, r, h, m, x = 0, y = 0, z = 0) => put(p, new THREE.ConeGeometry(r, h, 24), m, x, y, z);
export const halfSphere = (p, r, m, x, y, z) => put(p, new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m, x, y, z);
export const hit = (p, w, h, d, x = 0, y = 0, z = 0) => { const ms = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); ms.position.set(x, y, z); ms.userData.hit = true; p.add(ms); return ms; };
export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
export function woodTex(base, rep) {
  return canvasTex(512, 512, (g, w, h) => {
    const rows = 8, rh = h / rows; let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let r = 0; r < rows; r++) { let x = -rnd() * 300; while (x < w) { const len = 220 + rnd() * 200; const l = 0.86 + rnd() * 0.22; g.fillStyle = shade(base, l); g.fillRect(x, r * rh, len, rh); g.strokeStyle = "rgba(60,35,15,.35)"; g.lineWidth = 2; g.strokeRect(x, r * rh, len, rh);
      g.strokeStyle = "rgba(80,50,20,.12)"; g.lineWidth = 1; for (let k = 0; k < 5; k++) { const yy = r * rh + 6 + rnd() * (rh - 12); g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + len * 0.3, yy + 3, x + len * 0.6, yy - 3, x + len, yy); g.stroke(); } x += len; } }
  }, rep);
}
export function tileTex(c1, c2, grout, n, rep, checker = false) {
  return canvasTex(512, 512, (g, w, h) => { const s = w / n; g.fillStyle = grout; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = checker && (i + j) % 2 ? c2 : (Math.random() < 0.5 ? c1 : (checker ? c1 : c2)); g.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); } }, rep);
}
export function shade(hex, f) { const c = new THREE.Color(hex); c.multiplyScalar(f); return "#" + c.getHexString(); }
