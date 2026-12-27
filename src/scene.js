// 3D 場景核心：渲染、樓層切換（自動隱藏上層）、鏡頭飛行、房間淡化、物品高亮、點選、HTML 標籤、動作動畫。
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildHome } from "./models/home.js";
import { buildRestaurant } from "./models/restaurant.js";
import { buildKurasushi } from "./models/kurasushi.js";
import { buildSukiya } from "./models/sukiya.js";
import { buildIchiran } from "./models/ichiran.js";
import { buildIzakaya } from "./models/izakaya.js";
import { buildYakiniku } from "./models/yakiniku.js";
import { buildFamires } from "./models/famires.js";
import { buildMarugame } from "./models/marugame.js";
import { buildKomeda } from "./models/komeda.js";
import { buildLawson } from "./models/lawson.js";
import { buildSeven } from "./models/seven.js";
import { buildIndomaret } from "./models/indomaret.js";
import { buildMatsukiyo } from "./models/matsukiyo.js";
import { buildApparel } from "./models/apparel.js";
import { buildStation } from "./models/station.js";
import { buildAirport } from "./models/airport.js";
import { buildTaxi } from "./models/taxi.js";
import { buildBus } from "./models/bus.js";
import { buildShinkansen } from "./models/shinkansen.js";
import { buildCarRental } from "./models/carrental.js";
import { buildHotel } from "./models/hotel.js";
import { buildRyokan } from "./models/ryokan.js";
import { CATEGORY } from "./data/categories.js";
import { createAnimator } from "./animations.js";
const BUILDERS = { home: buildHome, restaurant: buildRestaurant, kurasushi: buildKurasushi, sukiya: buildSukiya, ichiran: buildIchiran, izakaya: buildIzakaya, yakiniku: buildYakiniku, famires: buildFamires, marugame: buildMarugame, komeda: buildKomeda, lawson: buildLawson, seven: buildSeven, indomaret: buildIndomaret, matsukiyo: buildMatsukiyo, apparel: buildApparel, station: buildStation, airport: buildAirport, taxi: buildTaxi, bus: buildBus, shinkansen: buildShinkansen, carrental: buildCarRental, hotel: buildHotel, ryokan: buildRyokan }; // 新的大分類場景在這裡登錄

export function createScene(canvas, category, { onPick, onHover } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // 效能：光源與場景大多時間是靜止的（轉視角不會改變影子），陰影貼圖改為手動更新，只在樓層可見度改變或動畫播放時重算
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.45;
  const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.3, 260);
  const controls = new OrbitControls(camera, canvas); controls.enableDamping = true; controls.dampingFactor = 0.08; controls.maxPolarAngle = Math.PI * 0.47; controls.minDistance = 1.2; controls.maxDistance = 135;
  scene.add(new THREE.HemisphereLight("#dfe8ff", "#3a2e24", 0.9));
  const key = new THREE.DirectionalLight("#fff4e2", 2.3); key.position.set(10, 22, 14); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -32, right: 64, top: 36, bottom: -54, near: 1, far: 145 }); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key);
  const fill = new THREE.DirectionalLight("#9fc2ff", 0.5); fill.position.set(-10, 8, -6); scene.add(fill);
  const roots = {}; const rootOf = (cid) => { if (!roots[cid]) { roots[cid] = new THREE.Group(); roots[cid].name = "cat-" + cid; scene.add(roots[cid]); } return roots[cid]; };
  let root = rootOf(category.id); let catId = category.id;
  const built = BUILDERS[category.builder](root, category);
  let rooms = built.rooms, objects = built.objects, floors = built.floors, H = built.H;
  scene.updateMatrixWorld(true);
  let roomFloor = {};
  const meshRoom = [];
  const anchors = {};
  const allObjects = {}; // 所有已建立分類的物品（動畫器共用；動畫只會播放目前分類的物品）
  const cats = {}; // cid → { rooms, objects, floors, H, roomFloor, category }
  function prepCategory(cid, b, rt, cat) {
    const mr = [];
    for (const [rid, g] of Object.entries(b.rooms)) g.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.material = m.material.clone(); m.userData.base = m.material.color.clone(); m.userData.baseE = m.material.emissive.clone(); m.userData.baseEI = m.material.emissiveIntensity; let p = m.parent; while (p && !p.userData.objId && p !== rt) p = p.parent; mr.push([m, rid, p && p.userData.objId]); } });
    for (const e of mr) if (!e[2]) { const s = new THREE.Box3().setFromObject(e[0]).getSize(new THREE.Vector3()); e[0].userData.flat = s.y < 0.3 && s.x * s.z > 1; } // 地板／地面薄片：空間單字的柔和高亮用
    for (const [id, g] of Object.entries(b.objects)) { const bb = new THREE.Box3().setFromObject(g); anchors[id] = new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y + 0.18, (bb.min.z + bb.max.z) / 2); g.userData.center = bb.getCenter(new THREE.Vector3()); g.userData.size = bb.getSize(new THREE.Vector3()).length(); g.userData.minY = bb.min.y; }
    meshRoom.push(...mr); Object.assign(allObjects, b.objects);
    cats[cid] = { ...b, roomFloor: Object.fromEntries(cat.rooms.map((r) => [r.id, r.floor])), category: cat, meshRoom: mr };
  }
  prepCategory(category.id, built, root, category);
  roomFloor = cats[category.id].roomFloor;
  const anim = createAnimator(scene, allObjects);
  const outline = new THREE.LineLoop(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: "#ffc35a", transparent: true, opacity: 0.9 })); outline.visible = false; scene.add(outline);

  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const VIEWS_HOME = { B1: { pos: v3(10.5, 10.5, 15.5), target: v3(2.0, -3.2, 0.3) }, all: { pos: v3(66, 56, 86), target: v3(31.0, 1.0, 19.0) }, G: { pos: v3(62, 52, 82), target: v3(31.0, 0.4, 19.5) }, "1F": { pos: v3(10.5, 13.5, 15.5), target: v3(2.0, 0, 0.3) }, "2F": { pos: v3(12.5, 16.5, 16), target: v3(3.0, H, 0.3) }, "3F": { pos: v3(10.5, 18.5, 15), target: v3(1.5, 2 * H, -0.5) } };
  const viewsOf = () => (category.views ? Object.fromEntries(Object.entries(category.views).map(([k, v]) => [k, { pos: v3(...v.pos), target: v3(...v.target) }])) : VIEWS_HOME);
  camera.position.copy(VIEWS_HOME.all.pos); controls.target.copy(VIEWS_HOME.all.target);
  let fly = null; const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function flyTo(pos, target, dur = 1000) { fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, start: performance.now(), dur }; }
  let activeRoom = null, activeFloor = null, dimT = 0, dimCur = 0, isolate = true;
  // 樓層可見度：1F 隱藏 2F/3F；2F 隱藏 3F；前院/3F/全棟 全部顯示
  let shadowDirty = true;
  function applyFloor(f) { shadowDirty = true; if (category.singleFloor) { for (const g of Object.values(floors)) g.visible = true; return; } if (isolate && f) { for (const [id, g] of Object.entries(floors)) g.visible = id === f; return; } const hide = f === "B1" ? ["G", "1F", "2F", "3F"] : f === "1F" ? ["2F", "3F"] : f === "2F" ? ["3F"] : []; for (const [id, g] of Object.entries(floors)) g.visible = !hide.includes(id); }
  const floorY = (fid) => floors[fid].position.y;
  function roomView(r) { if (r.view) return { pos: v3(...r.view.pos), target: v3(...r.view.target) }; if (r.id === "street") return { pos: v3(34, 32, 50), target: v3(17.5, 0.4, 14.0) }; if (r.id === "neighbors") return { pos: v3(38, 35, 58), target: v3(17.0, 1.0, 11.5) }; if (r.id === "town") return { pos: v3(62, 46, 74), target: v3(38.0, 1.0, 21.0) }; const [x0, z0, x1, z1] = r.bounds; const y = floorY(r.floor); const c = v3((x0 + x1) / 2, y + 0.4, (z0 + z1) / 2); const s = Math.max(x1 - x0, z1 - z0) * (r.id === "third_floor" ? 0.75 : 1); return { pos: c.clone().add(v3(s * 0.32, s * 0.95 + 2.2, s * 0.95 + 2.4)), target: c }; }
  function setView(floor, roomId) {
    activeFloor = floor || null; activeRoom = roomId || null; setOpenBuilding(null); applyFloor(activeFloor);
    const r = category.rooms.find((x) => x.id === roomId);
    if (r) { const v = roomView(r); flyTo(v.pos, v.target); const [x0, z0, x1, z1] = r.bounds; const y = floorY(r.floor) + 0.04; outline.geometry.setFromPoints([[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => v3(x, y, z))); outline.visible = true; }
    else { const v = viewsOf()[floor || "all"] || viewsOf().all; const pos = v.pos.clone(), tgt = v.target.clone(); if (innerWidth <= 860 && (catId === "kurasushi" || catId === "sukiya" || catId === "ichiran" || catId === "izakaya" || catId === "yakiniku" || catId === "famires")) pos.sub(tgt).multiplyScalar(1.38).add(tgt); flyTo(pos, tgt); outline.visible = false; }
    dimT = r ? 1 : 0;
  }
  const shown = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  let selected = null, marked = new Set(), roomHi = null, openBuilding = null; let glowHook = false;
  function setOpenBuilding(bid) { if (openBuilding === bid) return; openBuilding = bid || null; for (const [id, g] of Object.entries(objects)) if (g.userData.roofGroup) g.userData.roofGroup.visible = id !== openBuilding; shadowDirty = true; labelVer++; }
  function focusObject(id, fly2 = true) {
    selected = id; roomHi = null; if (!glowHook) { glowHook = true; queueMicrotask(() => { glowHook = false; if (selected && labelFilter && !labelFilter(selected)) labelVer++; }); } const g = objects[id]; if (!g) return;
    const c = g.userData.center;
    const host = g.userData.host; setOpenBuilding(host && objects[host]?.userData.roofGroup ? host : null);
    if (fly2) { if (host) { const hb = objects[host]; const fx = hb ? Math.sin(hb.rotation.y) : 0, fz = hb ? Math.cos(hb.rotation.y) : 1; const isOpenAir = host === "park" || id === "postbox" || id === "atm"; const isStation = host === "station"; const dist = isStation ? 10.5 : isOpenAir ? 7.5 : 8.2; const hi = isStation ? 11.5 : isOpenAir ? 6.8 : 9.6; const hc = hb ? v3(hb.position.x, 0.8, hb.position.z) : c.clone(); const tgt = isOpenAir ? c.clone() : c.clone().lerp(hc, 0.55); flyTo(tgt.clone().add(v3(fx * dist - fz * 3.0, hi, fz * dist + fx * 3.0)), tgt, 900); return; } if (id === "intersection") { const tgt = v3(g.position.x, 0.3, g.position.z); flyTo(tgt.clone().add(v3(9.5, 17.5, 15.5)), tgt, 900); return; } if (id === "left_neighbor" || id === "right_neighbor" || id === "across_neighbor") { const zOff = id === "across_neighbor" ? -4.5 : 5.5; const tgt = v3(g.position.x, 1.4, g.position.z + zOff); flyTo(tgt.clone().add(v3(id === "left_neighbor" ? 4.5 : -4.5, 6.2, id === "across_neighbor" ? -9.5 : 9.5)), tgt, 900); return; } if (g.userData.room === "town") { if (id === "park") { const tgt = v3(g.position.x, 0.8, g.position.z); flyTo(tgt.clone().add(v3(-8.5, 10.5, 10.5)), tgt, 900); return; } const fx = Math.sin(g.rotation.y), fz = Math.cos(g.rotation.y); const tgt = v3(g.position.x + fx * 1.6, 2.0, g.position.z + fz * 1.6); flyTo(tgt.clone().add(v3(fx * 11.2 - fz * 2.8, 6.2, fz * 11.2 + fx * 2.8)), tgt, 900); return; } const d = g.userData.size > 5 ? Math.max(7, Math.min(13.5, g.userData.size * 1.15)) : Math.max(2.4, Math.min(7, g.userData.size * 2.1)); const dir = camera.position.clone().sub(controls.target).setY(0).normalize(); if (!isFinite(dir.x)) dir.set(0.3, 0, 1).normalize();
      flyTo(c.clone().add(dir.multiplyScalar(d)).add(v3(0, d * 0.75, 0)), c.clone(), 900); }
  }
  // 進入室內／看外觀切換鈕用：打開屋頂並飛到室內俯視 3/4 視角；或蓋回屋頂飛回正面外觀
  function enterBuilding(bid) { const hb = objects[bid]; if (!hb || !hb.userData.roofGroup) return; setOpenBuilding(bid); selected = selected || bid; const fx = Math.sin(hb.rotation.y), fz = Math.cos(hb.rotation.y); const isStation = bid === "station"; const dist = isStation ? 10.5 : 8.2, hi = isStation ? 11.5 : 9.6; const tgt = v3(hb.position.x, 0.8, hb.position.z); flyTo(tgt.clone().add(v3(fx * dist - fz * 3.0, hi, fz * dist + fx * 3.0)), tgt, 900); }
  function exitBuilding(bid) { setOpenBuilding(null); const g = objects[bid]; if (!g) return; const fx = Math.sin(g.rotation.y), fz = Math.cos(g.rotation.y); const tgt = v3(g.position.x + fx * 1.6, 2.0, g.position.z + fz * 1.6); flyTo(tgt.clone().add(v3(fx * 11.2 - fz * 2.8, 6.2, fz * 11.2 + fx * 2.8)), tgt, 900); }
  function clearSelection() { selected = null; roomHi = null; }
  function highlightRoom(rid) { roomHi = rid || null; selected = null; }
  function mark(ids) { marked = new Set(ids || []); }
  function flash(id, ok) { const g = objects[id]; if (g) g.userData.flash = { t: performance.now(), ok }; }

  const layer = document.getElementById("labels"); const pins = {};
  function addPins(ids) { for (const id of ids) { if (pins[id]) continue; const el = document.createElement("button"); el.className = "pin"; el.dataset.id = id; el.addEventListener("click", (e) => { e.stopPropagation(); onPick?.(id); }); layer.appendChild(el); pins[id] = el; pinState[id] = {}; } }
  const pinState = {};
  addPins(Object.keys(objects));
  let labelVer = 0;
  const visVer = () => { let k = ""; for (const id in floors) k += floors[id].visible ? 1 : 0; for (const id in rooms) k += rooms[id].visible ? 1 : 0; return k; };
  let labelsOn = true, labelFilter = null;
  function setLabels(map) { labelVer++; for (const [id, el] of Object.entries(pins)) el.innerHTML = map[id] || ""; }
  function setLabelsVisible(b) { labelsOn = b; layer.hidden = !b; labelVer++; }
  function setLabelFilter(fn) { labelFilter = fn; labelVer++; }

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, hoverId = null;
  const pickAt = (e) => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    for (const h of ray.intersectObjects(root.children, true)) { if (!shown(h.object)) continue; let o = h.object; while (o && !o.userData.objId) o = o.parent; if (o) return o.userData.objId; if (h.object.isMesh && !(h.object.material && h.object.material.opacity < 0.5)) return null; } return null; };
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener("pointerup", (e) => { if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (moved > 6) return; onPick?.(pickAt(e)); });
  let hoverPend = null, hoverQueued = false;
  canvas.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" || down) return; hoverPend = { clientX: e.clientX, clientY: e.clientY }; if (hoverQueued) return; hoverQueued = true; requestAnimationFrame(() => { hoverQueued = false; if (!hoverPend || down) return; hoverMove(hoverPend); }); });
  function hoverMove(e) { const id = pickAt(e); if (id !== hoverId) { hoverId = id; canvas.style.cursor = id ? "pointer" : "grab"; onHover?.(id, e); } else if (id) onHover?.(id, e); }
  canvas.addEventListener("pointerleave", () => onHover?.(null));
  addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  // 手機版：底部面板＋樓層列擋住畫面下半部 → 用 setViewOffset 把 3D 視覺中心上移到「未被遮擋的 3D 區域」正中央
  let viewShift = 0, lastTop = -1, lastBottom = -1;
  function updateMobileOffset() {
    const w = innerWidth, h = innerHeight;
    if (w > 860 || document.body.classList.contains("sl-preview-open")) { if (viewShift !== 0 || (camera.view && camera.view.enabled)) { camera.clearViewOffset(); viewShift = 0; labelVer++; } lastTop = lastBottom = -1; return; }
    const tb = document.querySelector(".topbar"), pn = document.getElementById("panel");
    const top = tb ? tb.getBoundingClientRect().bottom : 0;
    let bottom = pn ? pn.getBoundingClientRect().top : h;
    const nav = document.getElementById("nav");
    if (nav && document.body.classList.contains("nav-open")) bottom = Math.min(bottom, nav.getBoundingClientRect().top);
    if (bottom <= top + 40) bottom = h;
    const shift = Math.round(h / 2 - (top + bottom) / 2); // >0：子視窗往下取 → 畫面內容往上移
    if (top === lastTop && bottom === lastBottom && shift === viewShift) return;
    lastTop = top; lastBottom = bottom; viewShift = shift;
    if (Math.abs(shift) < 1) camera.clearViewOffset(); else camera.setViewOffset(w, h, 0, shift, w, h);
    camera.updateProjectionMatrix(); labelVer++;
  }

  const tmp = new THREE.Vector3(), cSel = new THREE.Color("#ffb347"), cMark = new THREE.Color("#4fd1ff"), cOk = new THREE.Color("#3ddc84"), cBad = new THREE.Color("#ff4d5e");
  function frame(now) {
    if (fly) { const t = Math.min(1, (now - fly.start) / fly.dur), k = ease(t); camera.position.lerpVectors(fly.p0, fly.p1, k); controls.target.lerpVectors(fly.t0, fly.t1, k); if (t >= 1) fly = null; }
    controls.update(); anim.update(now); updateMobileOffset();
    const dt = Math.min(0.4, (now - (frame.last || now)) / 1000); frame.last = now; dimCur += (dimT - dimCur) * Math.min(1, dt * 7); if (Math.abs(dimT - dimCur) < 0.002) dimCur = dimT;
    const pulse = 0.5 + 0.5 * Math.sin(now / 260);
    let flashing = false; for (const id in objects) { const fl = objects[id].userData.flash; if (fl && now - fl.t < 950) { flashing = true; break; } }
    const animEmissive = anim.isPlaying();
    const matKey = [dimCur, activeRoom, selected, roomHi, [...marked].join(","), flashing, animEmissive].join("|");
    const matStatic = matKey === frame.matKey && !selected && !marked.size && !flashing && !animEmissive && !roomHi; frame.matKey = matKey;
    if (!matStatic) for (const [m, rid, oid] of meshRoom) {
      const f = activeRoom && rid !== activeRoom ? 1 - 0.72 * dimCur : 1; m.material.color.copy(m.userData.base).multiplyScalar(f);
      let e = null, ei = 0; const fl = oid && allObjects[oid].userData.flash;
      if (m.userData.animE) { e = m.userData.animE; ei = m.userData.animEI; }
      else if (fl && now - fl.t < 900) { e = fl.ok ? cOk : cBad; ei = 0.6 * (1 - (now - fl.t) / 900) + 0.2; }
      else if (oid && oid === selected) { e = cSel; ei = 0.34 + 0.34 * pulse; }
      else if (!oid && roomHi && rid === roomHi && m.userData.flat) { e = cSel; ei = 0.16 + 0.2 * pulse; }
      else if (oid && marked.has(oid)) { e = cMark; ei = 0.15 + 0.3 * pulse; }
      if (e) { m.material.emissive.copy(e); m.material.emissiveIntensity = ei; } else { m.material.emissive.copy(m.userData.baseE).multiplyScalar(f); m.material.emissiveIntensity = m.userData.baseEI; }
    }
    if (labelsOn) { const w = innerWidth, h = innerHeight;
      // 只在相機／畫面尺寸／篩選條件改變時才重新投影；隱藏的標籤不投影，也不重複寫 DOM
      const camKey = camera.matrixWorld.elements.join(",") + "|" + camera.projectionMatrix.elements.join(",") + "|" + w + "x" + h + "|" + selected + "|" + [...marked].join(",") + "|" + labelVer + "|" + visVer();
      if (camKey !== frame.camKey) { frame.camKey = camKey;
        for (const [id, el] of Object.entries(pins)) { const st = pinState[id]; const show = (!labelFilter || labelFilter(id) || id === selected) && !!objects[id] && shown(objects[id]);
          if (show) tmp.copy(anchors[id]).project(camera);
          if (!show || tmp.z > 1 || !el.innerHTML) { if (st.disp !== "none") { el.style.display = "none"; st.disp = "none"; } continue; }
          if (st.disp !== "") { el.style.display = ""; st.disp = ""; }
          const tf = "translate3d(" + ((tmp.x * 0.5 + 0.5) * w).toFixed(1) + "px," + ((-tmp.y * 0.5 + 0.5) * h).toFixed(1) + "px,0) translate(-50%,-100%)";
          if (st.tf !== tf) { el.style.transform = tf; st.tf = tf; }
          const sel = id === selected, mk = marked.has(id); if (st.sel !== sel) { el.classList.toggle("sel", sel); st.sel = sel; } if (st.mk !== mk) { el.classList.toggle("mark", mk); st.mk = mk; }
          const z = String(1000 - Math.round(tmp.z * 900)); if (st.z !== z) { el.style.zIndex = z; st.z = z; } } } }
    // 迴轉輸送帶：壽司盤持續移動（只改位置，不重算陰影貼圖，轉視角仍順暢）
    const belt = roots[catId] && roots[catId].userData.belt; if (belt && roots[catId].visible) belt.place(now / 1000 * belt.speed);
    const moving = anim.isPlaying() || anim.particleCount > 0;
    if (shadowDirty || moving || frame.wasMoving) renderer.shadowMap.needsUpdate = true; shadowDirty = false; frame.wasMoving = moving;
    renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  function setIsolate(b) { isolate = !!b; applyFloor(activeFloor); }
  function setLang(code) { curLang = code; for (const g of Object.values(allObjects)) g.userData.setBrand?.(code); }
  // 大分類切換：第一次切到某分類時才建立它的 3D 場景；之後只切換顯示／隱藏，並把 rooms/objects/floors 指向該分類
  function setCategory(cid) {
    if (cid === catId || !CATEGORY[cid]) return;
    anim.stop(); fly = null;
    if (!cats[cid]) { const cat = CATEGORY[cid], rt = rootOf(cid); const b = BUILDERS[cat.builder](rt, cat); scene.updateMatrixWorld(true); prepCategory(cid, b, rt, cat); addPins(Object.keys(b.objects)); for (const g of Object.values(b.objects)) g.userData.setBrand?.(curLang); }
    for (const [k, rt] of Object.entries(roots)) rt.visible = k === cid;
    catId = cid; root = roots[cid]; category = cats[cid].category;
    rooms = cats[cid].rooms; objects = cats[cid].objects; floors = cats[cid].floors; H = cats[cid].H; roomFloor = cats[cid].roomFloor;
    selected = null; roomHi = null; marked = new Set(); openBuilding = null; activeRoom = null; activeFloor = null; dimT = 0; dimCur = 0; isolate = true;
    outline.visible = false; hoverId = null;
    for (const [id, el] of Object.entries(pins)) { el.style.display = "none"; pinState[id].disp = "none"; }
    labelVer++; shadowDirty = true; renderer.shadowMap.needsUpdate = true;
    const v = viewsOf().all; const pos = v.pos.clone(), tgt = v.target.clone(); if (innerWidth <= 860 && (cid === "kurasushi" || cid === "sukiya" || cid === "ichiran" || cid === "izakaya" || cid === "yakiniku" || cid === "famires" || cid === "marugame" || cid === "komeda" || cid === "convenience" || cid === "seven" || cid === "indomaret" || cid === "shopping" || cid === "apparel" || cid === "transit" || cid === "airport" || cid === "taxi" || cid === "bus" || cid === "shinkansen" || cid === "carrental" || cid === "hotel" || cid === "ryokan")) pos.sub(tgt).multiplyScalar(1.45).add(tgt); camera.position.copy(pos); controls.target.copy(tgt); controls.update();
  }
  let curLang = null;
  return { setCategory, get category() { return catId; }, get roots() { return roots; }, setView, setIsolate, setLang, get isolate() { return isolate; }, focusObject, clearSelection, highlightRoom, mark, flash, setLabels, setLabelsVisible, setLabelFilter, objects, floors, anim, roomFloor, get activeRoom() { return activeRoom; }, get activeFloor() { return activeFloor; }, get openBuilding() { return openBuilding; }, updateMobileOffset, get viewShift() { return viewShift; }, snapCamera: (pos, tgt) => { fly = null; camera.position.copy(pos); controls.target.copy(tgt); controls.update(); }, setOpenBuilding, enterBuilding, exitBuilding, camera, controls, renderer };
}
