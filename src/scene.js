// 3D 場景核心：渲染、鏡頭飛行、房間淡化、物品高亮、點選與 HTML 標籤。
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildHome } from "./models/home.js";
const BUILDERS = { home: buildHome }; // 新的大分類場景在這裡登錄

export function createScene(canvas, category, { onPick, onHover } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.45;
  const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 200);
  const controls = new OrbitControls(camera, canvas); controls.enableDamping = true; controls.dampingFactor = 0.08; controls.maxPolarAngle = Math.PI * 0.47; controls.minDistance = 1.2; controls.maxDistance = 40;
  scene.add(new THREE.HemisphereLight("#dfe8ff", "#3a2e24", 0.9));
  const key = new THREE.DirectionalLight("#fff4e2", 2.3); key.position.set(8, 16, 10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 50 }); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key);
  const fill = new THREE.DirectionalLight("#9fc2ff", 0.5); fill.position.set(-10, 8, -6); scene.add(fill);
  const root = new THREE.Group(); scene.add(root);
  const { rooms, objects } = BUILDERS[category.builder](root, category);
  // 每個 mesh 用自己的材質，才能個別淡化/發光
  const meshRoom = []; for (const [rid, g] of Object.entries(rooms)) g.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.material = m.material.clone(); m.userData.base = m.material.color.clone(); m.userData.baseE = m.material.emissive.clone(); m.userData.baseEI = m.material.emissiveIntensity; meshRoom.push([m, rid]); } });
  const anchors = {}; for (const [id, g] of Object.entries(objects)) { const bb = new THREE.Box3().setFromObject(g); anchors[id] = new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y + 0.18, (bb.min.z + bb.max.z) / 2); g.userData.center = bb.getCenter(new THREE.Vector3()); g.userData.size = bb.getSize(new THREE.Vector3()).length(); }
  // 地面選取環
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 48), new THREE.MeshBasicMaterial({ color: "#ffc35a", transparent: true, opacity: 0.85, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);
  // 房間外框
  const outline = new THREE.LineLoop(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: "#ffc35a", transparent: true, opacity: 0.9 })); outline.visible = false; scene.add(outline);

  const OVERVIEW = { pos: new THREE.Vector3(8.5, 13.5, 15.5), target: new THREE.Vector3(0, 0, 0.3) };
  camera.position.copy(OVERVIEW.pos); controls.target.copy(OVERVIEW.target);
  let fly = null; const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function flyTo(pos, target, dur = 1000) { fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, start: performance.now(), dur }; }
  let activeRoom = null, dimT = 0, dimCur = 0;
  function roomView(r) { const [x0, z0, x1, z1] = r.bounds; const c = new THREE.Vector3((x0 + x1) / 2, 0.4, (z0 + z1) / 2); const s = Math.max(x1 - x0, z1 - z0); return { pos: c.clone().add(new THREE.Vector3(s * 0.32, s * 0.95 + 2.2, s * 0.95 + 2.4)), target: c }; }
  function setRoom(id) {
    activeRoom = id || null; const r = category.rooms.find((x) => x.id === id);
    if (r) { const v = roomView(r); flyTo(v.pos, v.target); const [x0, z0, x1, z1] = r.bounds; outline.geometry.setFromPoints([[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => new THREE.Vector3(x, 0.03, z))); outline.visible = true; }
    else { flyTo(OVERVIEW.pos.clone(), OVERVIEW.target.clone()); outline.visible = false; }
    dimT = r ? 1 : 0;
  }
  let selected = null, marked = new Set();
  function focusObject(id, fly2 = true) {
    selected = id; const g = objects[id]; if (!g) { ring.visible = false; return; }
    const c = g.userData.center; ring.position.set(c.x, (g.position.y > 0.3 ? g.position.y : 0) + 0.02, c.z); const s = Math.max(0.45, Math.min(1.3, g.userData.size * 0.55)); ring.scale.setScalar(s / 0.5); ring.visible = true;
    if (fly2) { const d = Math.max(2.4, g.userData.size * 2.1); const dir = camera.position.clone().sub(controls.target).setY(0).normalize(); if (!isFinite(dir.x)) dir.set(0.3, 0, 1).normalize();
      const pos = c.clone().add(dir.multiplyScalar(d)).add(new THREE.Vector3(0, d * 0.75, 0)); flyTo(pos, c.clone(), 900); }
  }
  function clearSelection() { selected = null; ring.visible = false; }
  function mark(ids) { marked = new Set(ids || []); }
  function flash(id, ok) { const g = objects[id]; if (!g) return; g.userData.flash = { t: performance.now(), ok }; }

  // 標籤
  const layer = document.getElementById("labels"); const pins = {};
  for (const id of Object.keys(objects)) { const el = document.createElement("button"); el.className = "pin"; el.dataset.id = id; el.addEventListener("click", (e) => { e.stopPropagation(); onPick?.(id); }); layer.appendChild(el); pins[id] = el; }
  let labelsOn = true, labelFilter = null;
  function setLabels(map) { for (const [id, el] of Object.entries(pins)) el.innerHTML = map[id] || ""; }
  function setLabelsVisible(b) { labelsOn = b; layer.hidden = !b; }
  function setLabelFilter(fn) { labelFilter = fn; }

  // 點選
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, hoverId = null;
  const pickAt = (e) => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    for (const h of ray.intersectObjects(root.children, true)) { let o = h.object; while (o && !o.userData.objId) o = o.parent; if (o) return o.userData.objId; if (h.object.isMesh && h.object.visible && !(h.object.material && h.object.material.opacity < 0.5)) return null; } return null; };
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener("pointerup", (e) => { if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (moved > 6) return; const id = pickAt(e); onPick?.(id); });
  canvas.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" || down) return; const id = pickAt(e); if (id !== hoverId) { hoverId = id; canvas.style.cursor = id ? "pointer" : "grab"; onHover?.(id, e); } else if (id) onHover?.(id, e); });
  addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

  const tmp = new THREE.Vector3(), cSel = new THREE.Color("#ffb347"), cMark = new THREE.Color("#4fd1ff"), cOk = new THREE.Color("#3ddc84"), cBad = new THREE.Color("#ff4d5e");
  function frame(now) {
    if (fly) { const t = Math.min(1, (now - fly.start) / fly.dur), k = ease(t); camera.position.lerpVectors(fly.p0, fly.p1, k); controls.target.lerpVectors(fly.t0, fly.t1, k); if (t >= 1) fly = null; }
    controls.update();
    const dt = Math.min(0.4, (now - (frame.last || now)) / 1000); frame.last = now; dimCur += (dimT - dimCur) * Math.min(1, dt * 7); if (Math.abs(dimT - dimCur) < 0.002) dimCur = dimT;
    const pulse = 0.5 + 0.5 * Math.sin(now / 260);
    for (const [m, rid] of meshRoom) {
      let p = m.parent; while (p && !p.userData.objId && p !== root) p = p.parent; const oid = p && p.userData.objId;
      const f = activeRoom && rid !== activeRoom ? 1 - 0.72 * dimCur : 1; m.material.color.copy(m.userData.base).multiplyScalar(f);
      let e = null, ei = 0; const fl = oid && objects[oid].userData.flash;
      if (fl && now - fl.t < 900) { e = fl.ok ? cOk : cBad; ei = 0.6 * (1 - (now - fl.t) / 900) + 0.2; }
      else if (oid && oid === selected) { e = cSel; ei = 0.18 + 0.32 * pulse; }
      else if (oid && marked.has(oid)) { e = cMark; ei = 0.15 + 0.3 * pulse; }
      if (e) { m.material.emissive.copy(e); m.material.emissiveIntensity = ei; } else { m.material.emissive.copy(m.userData.baseE).multiplyScalar(f); m.material.emissiveIntensity = m.userData.baseEI; }
    }
    if (ring.visible) { ring.material.opacity = 0.5 + 0.4 * pulse; }
    // 標籤位置
    if (labelsOn) { const w = innerWidth, h = innerHeight;
      for (const [id, el] of Object.entries(pins)) { const show = !labelFilter || labelFilter(id); tmp.copy(anchors[id]).project(camera);
        if (!show || tmp.z > 1 || !el.innerHTML) { el.style.display = "none"; continue; } el.style.display = ""; el.style.transform = "translate(-50%,-100%) translate(" + ((tmp.x * 0.5 + 0.5) * w).toFixed(1) + "px," + ((-tmp.y * 0.5 + 0.5) * h).toFixed(1) + "px)";
        el.classList.toggle("sel", id === selected); el.classList.toggle("mark", marked.has(id)); el.style.zIndex = String(1000 - Math.round(tmp.z * 900)); } }
    renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { setRoom, focusObject, clearSelection, mark, flash, setLabels, setLabelsVisible, setLabelFilter, objects, get activeRoom() { return activeRoom; }, camera, controls, renderer };
}
