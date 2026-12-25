// 「飯店・住宿 › ♨️ 溫泉旅館」場景 v22：日式溫泉旅館，木樑、榻榻米、紙燈籠、岩石露天風呂，開放式屋頂剖面。
// 外觀：後牆上方招牌「温泉旅館 ONSEN RYOKAN」（朝外 +z，總覽由左至右，偏左避免擋鏡頭）。
// 3 個分區：rk_room 和室區（布団、お茶セット、浴衣、障子）、
// rk_onsen 溫泉・浴場區（露天風呂、桶、バスタオル、脱衣所）、
// rk_dining 玄關・用餐區（スリッパ、懐石料理、牛乳、日本庭園）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, hit, canvasTex, woodTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const WOOD = "#7a5232", WOODD = "#4e3320", RED = "#b8342a", TATAMI = "#c9c27a";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

function tatamiTex() {
  return canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = TATAMI; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(90,90,40,.25)"; c.lineWidth = 1;
    for (let y = 0; y < h; y += 4) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 2); c.stroke(); }
    c.fillStyle = "#2f3a2a"; c.fillRect(0, 0, 14, h); c.fillRect(w - 14, 0, 14, h);
  }, [1, 2]);
}
function ryokanSignTex() {
  return canvasTex(1500, 230, (c, w, h) => {
    c.fillStyle = "#f6efe0"; c.fillRect(0, 0, w, h);
    c.fillStyle = WOODD; c.fillRect(0, 0, w, 16); c.fillRect(0, h - 16, w, 16);
    c.textBaseline = "middle"; c.textAlign = "left";
    // 暖簾風紅色方塊＋ゆ
    c.fillStyle = RED; c.fillRect(36, 40, 150, 150);
    c.fillStyle = "#ffffff"; c.font = "900 110px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.fillText("ゆ", 111, 118);
    c.textAlign = "left";
    c.fillStyle = WOODD; c.font = "900 118px 'Noto Sans JP', 'Hiragino Sans', sans-serif"; c.fillText("温泉旅館", 225, h / 2 + 4);
    c.fillStyle = RED; c.font = "900 84px Arial, sans-serif"; c.fillText("ONSEN RYOKAN", 800, h / 2 + 6);
  });
}
function shojiTex() {
  return canvasTex(256, 384, (c, w, h) => {
    c.fillStyle = "#fbf6ea"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#6b4a2c"; c.lineWidth = 6;
    for (let x = 0; x <= w; x += w / 4) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += h / 6) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
}

export function buildRyokan(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-Y"; root.add(F); floors.Y = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const wood = mat("#fff", { map: woodTex(WOOD, [1, 1]), r: 0.65 }), woodD = mat(WOODD, { r: 0.6 });
  const plaster = mat("#efe4cf", { r: 0.9 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 玄關・用餐區木地板（左）
  box(F, 4.4, 0.08, 10.4, mat("#fff", { map: woodTex("#9a6a3e", [2, 5]), r: 0.7 }), -4.4, 0, 0).receiveShadow = true;
  // 和室榻榻米（中），略高
  box(F, 4.3, 0.16, 10.4, mat("#fff", { map: tatamiTex(), r: 0.9 }), -0.05, 0.04, 0).receiveShadow = true;
  // 溫泉區石板（右）
  box(F, 4.4, 0.08, 10.4, mat("#8d8a82", { r: 0.95 }), 4.3, 0, 0).receiveShadow = true;
  // 後牆（土牆＋木樑）
  box(F, 13.6, 2.6, 0.16, plaster, 0, 1.3, -5.55);
  for (const y of [0.25, 2.45]) box(F, 13.6, 0.18, 0.2, woodD, 0, y, -5.52);
  for (let x = -6.4; x <= 6.5; x += 2.15) box(F, 0.16, 2.4, 0.2, woodD, x, 1.3, -5.52);
  // 左右側牆（低矮剖面）
  box(F, 0.16, 1.3, 10.6, plaster, -6.7, 0.65, -0.1);
  box(F, 0.16, 1.3, 10.6, plaster, 6.7, 0.65, -0.1);
  // 木樑（開放式屋頂，只留橫樑）
  // 開放式屋頂：只留後側與左右外側的樑，前方不放橫樑，避免擋住總覽鏡頭
  box(F, 13.6, 0.16, 0.18, woodD, 0, 2.75, -5.3);
  for (const x of [-6.6, 6.6]) box(F, 0.18, 0.16, 10.5, woodD, x, 2.75, -0.1);
  for (const x of [-6.6, -2.2, 2.1, 6.6]) box(F, 0.2, 2.75, 0.2, woodD, x, 1.37, -5.3);
  // 分區柱
  for (const x of [-2.2, 2.1]) box(F, 0.18, 2.7, 0.18, woodD, x, 1.35, -5.3);
  // 招牌（後牆上方，朝 +z，偏左避免擋鏡頭）
  box(F, 8.6, 1.3, 0.14, woodD, -1.8, 3.55, -5.42);
  plane(F, 8.4, 1.2, ryokanSignTex(), -1.8, 3.55, -5.34, 0, 0.4);
  // 紙燈籠（吊在橫樑下）
  const lantern = (x, z, c = "#f7e7c4") => {
    const l = new THREE.Group(); l.position.set(x, 0, z); F.add(l);
    cyl(l, 0.01, 0.01, 0.35, woodD, 0, 2.55, 0);
    sph(l, 0.26, mat(c, { e: "#ffb85a", ei: 0.55, r: 0.8 }), 0, 2.15, 0, 1, 1.25, 1);
    for (const yy of [1.86, 2.44]) cyl(l, 0.1, 0.1, 0.04, mat("#222"), 0, yy, 0);
  };
  lantern(-6.2, -4.9, "#e2543f"); lantern(1.7, -5.0); lantern(6.2, -4.9, "#e2543f");

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);
  const rock = (g, x, y, z, s, c = "#6f6a62") => sph(g, s, mat(c, { r: 0.95 }), x, y, z, 1.2, 0.8, 1);

  const B = {
    rk_futon(g) { // 布団（榻榻米上鋪好的日式床墊＋被子＋枕頭）
      rbox(g, 1.1, 0.14, 2.0, 0.05, mat("#f4f1e8", { r: 0.95 }), 0, 0.07, 0);
      rbox(g, 1.16, 0.16, 1.45, 0.07, mat("#3f5f8f", { r: 0.9 }), 0, 0.2, 0.25); // 掛け布団
      box(g, 1.18, 0.02, 0.3, mat("#e8e2d0"), 0, 0.29, -0.35);
      rbox(g, 0.6, 0.12, 0.36, 0.05, mat("#ffffff"), 0, 0.2, -0.78);
      hit(g, 1.3, 0.5, 2.2, 0, 0.25, 0);
    },
    rk_tea(g) { // お茶セット（矮桌＋急須＋湯吞＋茶罐）
      box(g, 1.1, 0.06, 0.75, wood, 0, 0.32, 0);
      for (const [dx, dz] of [[-0.48, -0.3], [0.48, -0.3], [-0.48, 0.3], [0.48, 0.3]]) box(g, 0.06, 0.3, 0.06, woodD, dx, 0.15, dz);
      // 座布団
      for (const dz of [-0.75, 0.75]) rbox(g, 0.6, 0.07, 0.6, 0.03, mat(dz < 0 ? "#a33a3a" : "#3f5f8f"), 0, 0.035, dz);
      // 急須
      sph(g, 0.13, mat("#3d5a4a", { r: 0.4 }), -0.15, 0.46, 0, 1, 0.8, 1);
      const spout = cyl(g, 0.02, 0.035, 0.14, mat("#3d5a4a"), -0.31, 0.48, 0.02); spout.rotation.z = 1.0;
      tor(g, 0.06, 0.012, mat("#3d5a4a"), -0.15, 0.58, 0, PI);
      cyl(g, 0.04, 0.04, 0.03, mat("#2c4236"), -0.15, 0.57, 0);
      // 湯吞
      for (const [dx, dz] of [[0.2, 0.18], [0.32, -0.12]]) { cyl(g, 0.05, 0.04, 0.08, mat("#f1ead8"), dx, 0.39, dz); cyl(g, 0.04, 0.04, 0.005, mat("#7aa04a"), dx, 0.432, dz); }
      // 茶托盤
      cyl(g, 0.36, 0.36, 0.015, mat("#2a2018"), 0.02, 0.355, 0);
      hit(g, 1.3, 0.8, 2.2, 0, 0.4, 0);
    },
    rk_yukata(g) { // 浴衣（掛在衣桁上的浴衣＋腰帶）
      for (const dx of [-0.55, 0.55]) { box(g, 0.05, 1.5, 0.05, woodD, dx, 0.75, 0); box(g, 0.06, 0.04, 0.5, woodD, dx, 0.02, 0); }
      cyl(g, 0.025, 0.025, 1.25, woodD, 0, 1.48, 0).rotation.z = PI / 2;
      // 衣架
      box(g, 0.6, 0.03, 0.03, wood, 0, 1.38, 0);
      // 浴衣身體
      const cloth = mat("#e9f0f7", { r: 0.9 });
      box(g, 0.62, 0.95, 0.06, cloth, 0, 0.86, 0.01);
      for (const s of [-1, 1]) { const sl = box(g, 0.26, 0.5, 0.05, cloth, s * 0.42, 1.05, 0.01); sl.rotation.z = s * 0.35; }
      // 藍色條紋
      for (const dx of [-0.2, 0, 0.2]) box(g, 0.04, 0.95, 0.065, mat("#3b6fb0"), dx, 0.86, 0.012);
      // 腰帶
      box(g, 0.66, 0.12, 0.08, mat("#c8453a"), 0, 0.98, 0.012);
      box(g, 0.14, 0.1, 0.09, mat("#a8342c"), 0.05, 0.98, 0.02);
      hit(g, 1.3, 1.6, 0.7, 0, 0.8, 0);
    },
    rk_shoji(g) { // 障子（木框格子紙拉門，一片半開）
      const frame = woodD;
      box(g, 2.0, 0.08, 0.1, frame, 0, 1.9, 0);
      box(g, 2.0, 0.08, 0.12, frame, 0, 0.04, 0);
      for (const dx of [-0.98, 0.98]) box(g, 0.08, 1.9, 0.1, frame, dx, 0.95, 0);
      const t = shojiTex();
      const p1 = new THREE.Group(); p1.position.set(-0.47, 0, 0.0); g.add(p1);
      box(p1, 0.94, 1.8, 0.04, frame, 0, 0.95, 0);
      plane(p1, 0.86, 1.72, t, 0, 0.95, 0.022, 0, 0.55);
      const p2 = new THREE.Group(); p2.position.set(0.2, 0, 0.06); g.add(p2);
      box(p2, 0.94, 1.8, 0.04, frame, 0, 0.95, 0);
      plane(p2, 0.86, 1.72, t, 0, 0.95, 0.022, 0, 0.55);
      box(p2, 0.03, 0.12, 0.02, mat("#222"), -0.4, 0.95, 0.05);
      hit(g, 2.1, 2.0, 0.4, 0, 1.0, 0);
    },
    rk_roten(g) { // 露天風呂（岩石圍成的露天溫泉＋透明藍綠溫泉水＋蒸氣）
      // 池底
      cyl(g, 1.55, 1.55, 0.1, mat("#5d7f86"), 0, 0.05, 0, 40);
      // 水（半透明藍綠）
      const water = cyl(g, 1.45, 1.45, 0.3, mat("#3fc1c9", { t: 0.62, r: 0.1, e: "#1f8f99", ei: 0.25 }), 0, 0.22, 0, 40);
      water.castShadow = false;
      // 岩石圈
      for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2; rock(g, Math.cos(a) * 1.6, 0.22, Math.sin(a) * 1.6, 0.3 + (i % 3) * 0.05, i % 2 ? "#6f6a62" : "#7d776d"); }
      rock(g, -1.2, 0.45, -1.1, 0.42, "#66615a"); rock(g, 1.3, 0.4, -1.0, 0.38, "#736e65");
      // 注ぎ口（湯口）
      box(g, 0.3, 0.5, 0.3, mat("#6f6a62"), 0, 0.3, -1.75);
      cyl(g, 0.06, 0.06, 0.4, mat("#8a6a45"), 0, 0.55, -1.55).rotation.x = PI / 2;
      // 蒸氣（半透明白色團）
      const steamM = mat("#ffffff", { t: 0.5, r: 1, e: "#ffffff", ei: 0.35 });
      [[-0.4, 0.7, 0.2, 0.26], [0.3, 0.95, -0.2, 0.3], [-0.1, 1.25, 0.3, 0.24], [0.5, 1.5, 0.1, 0.2], [-0.5, 1.55, -0.1, 0.18], [0.1, 1.8, 0.0, 0.15]].forEach(([x, y, z, s]) => { const s2 = sph(g, s, steamM, x, y, z, 1.3, 0.8, 1); s2.castShadow = false; });
      // 竹籬（後方）
      for (let i = 0; i < 9; i++) cyl(g, 0.035, 0.035, 1.3, mat("#c9b06a"), -1.8 + i * 0.45, 0.65, -2.15);
      for (const y of [0.4, 1.0]) box(g, 3.8, 0.05, 0.05, mat("#a88c4a"), 0, y, -2.1);
      hit(g, 3.8, 1.8, 4.0, 0, 0.9, -0.2);
    },
    rk_oke(g) { // 桶（木桶＋小椅子，洗い場）
      const wm = mat("#fff", { map: woodTex("#c9a36a", [1, 1]), r: 0.7 });
      const bk = cyl(g, 0.2, 0.17, 0.24, wm, 0, 0.12, 0, 24, true); bk.material = wm;
      cyl(g, 0.18, 0.16, 0.02, wm, 0, 0.02, 0);
      cyl(g, 0.18, 0.18, 0.01, mat("#7fc4d8", { t: 0.7 }), 0, 0.2, 0);
      for (const y of [0.06, 0.2]) tor(g, 0.195, 0.012, mat("#3a3a3a", { m: 0.5 }), 0, y, 0).rotation.x = PI / 2;
      // 小木椅
      box(g, 0.36, 0.04, 0.26, wm, 0.5, 0.24, 0.05);
      for (const [dx, dz] of [[-0.14, -0.09], [0.14, -0.09], [-0.14, 0.09], [0.14, 0.09]]) box(g, 0.04, 0.22, 0.04, wm, 0.5 + dx, 0.11, 0.05 + dz);
      hit(g, 1.1, 0.5, 0.7, 0.2, 0.25, 0);
    },
    rk_towel(g) { // バスタオル（竹架上的大浴巾）
      for (const dx of [-0.45, 0.45]) cyl(g, 0.025, 0.025, 1.1, mat("#c9b06a"), dx, 0.55, 0);
      cyl(g, 0.025, 0.025, 1.0, mat("#c9b06a"), 0, 1.05, 0).rotation.z = PI / 2;
      rbox(g, 0.62, 0.8, 0.05, 0.02, mat("#fbfbf8", { r: 0.95 }), 0, 0.66, 0.02);
      box(g, 0.62, 0.05, 0.06, mat("#7fb0d8"), 0, 0.9, 0.02);
      box(g, 0.62, 0.05, 0.06, mat("#7fb0d8"), 0, 0.42, 0.02);
      // 小毛巾
      rbox(g, 0.26, 0.3, 0.04, 0.02, mat("#f6d7dc", { r: 0.95 }), 0.3, 0.9, 0.05);
      hit(g, 1.0, 1.2, 0.4, 0, 0.6, 0);
    },
    rk_datsuijo(g) { // 脱衣所（更衣區的衣物籃架＋暖簾）
      // 籃架
      box(g, 1.5, 0.05, 0.55, wood, 0, 0.5, 0);
      box(g, 1.5, 0.05, 0.55, wood, 0, 1.0, 0);
      for (const dx of [-0.72, 0.72]) box(g, 0.05, 1.05, 0.5, woodD, dx, 0.52, 0);
      const basket = (x, y, c) => { rbox(g, 0.42, 0.22, 0.4, 0.03, mat(c, { r: 0.9 }), x, y + 0.11, 0); rbox(g, 0.34, 0.08, 0.32, 0.03, mat("#e9f0f7"), x, y + 0.24, 0); };
      basket(-0.45, 0.52, "#c9a36a"); basket(0.05, 0.52, "#b8925a"); basket(0.5, 0.52, "#c9a36a");
      basket(-0.4, 1.02, "#b8925a"); basket(0.3, 1.02, "#c9a36a");
      // 暖簾
      box(g, 1.6, 0.05, 0.05, woodD, 0, 2.05, -0.35);
      for (const dx of [-0.38, 0.38]) { box(g, 0.72, 0.7, 0.02, mat(RED), dx, 1.68, -0.35); }
      label(g, ["脱衣所"], RED, "#ffffff", 0.6, 0.5, 0, 1.7, -0.33, 0, "900 60px 'Noto Sans JP', sans-serif");
      label(g, ["脱衣所"], WOODD, "#ffffff", 0.7, 0.18, 0, 1.3, 0.28, 0, "900 48px 'Noto Sans JP', sans-serif");
      hit(g, 1.7, 2.1, 0.8, 0, 1.05, -0.05);
    },
    rk_slipper(g) { // スリッパ（玄關台階上並排的室內拖鞋）
      box(g, 2.2, 0.18, 0.9, wood, 0, 0.09, -0.3); // 上がり框
      box(g, 2.4, 0.04, 1.0, mat("#8d8a82"), 0, 0.02, 0.65); // 三和土
      const slip = (x, z, c) => { const s = new THREE.Group(); s.position.set(x, 0, z); g.add(s); rbox(s, 0.16, 0.05, 0.4, 0.02, mat("#e8dcc4"), 0, 0.065, 0); rbox(s, 0.15, 0.06, 0.2, 0.025, mat(c), 0, 0.1, -0.09); };
      slip(-0.12, 0.62, "#3f5f8f"); slip(0.12, 0.62, "#3f5f8f");
      slip(0.5, 0.66, "#a33a3a"); slip(0.74, 0.66, "#a33a3a");
      hit(g, 2.4, 0.5, 1.9, 0, 0.25, 0.2);
    },
    rk_kaiseki(g) { // 懐石料理（漆器矮桌上的會席料理：碗、刺身、小缽）
      const lac = mat("#1d1410", { r: 0.25 });
      box(g, 1.3, 0.06, 0.85, lac, 0, 0.3, 0);
      for (const [dx, dz] of [[-0.58, -0.36], [0.58, -0.36], [-0.58, 0.36], [0.58, 0.36]]) box(g, 0.06, 0.28, 0.06, lac, dx, 0.14, dz);
      rbox(g, 0.7, 0.07, 0.7, 0.03, mat("#a33a3a"), 0, 0.035, 0.85);
      // 御飯碗＋汁碗（有蓋）
      sph(g, 0.11, mat("#b8322a", { r: 0.3 }), -0.42, 0.38, 0.2, 1, 0.7, 1);
      sph(g, 0.1, mat("#f4efe2"), -0.42, 0.43, 0.2, 1, 0.35, 1);
      sph(g, 0.1, mat("#1d1410", { r: 0.25 }), -0.42, 0.38, -0.2, 1, 0.7, 1);
      sph(g, 0.1, mat("#b8322a", { r: 0.3 }), -0.42, 0.45, -0.2, 1, 0.4, 1);
      // 刺身皿
      rbox(g, 0.42, 0.03, 0.26, 0.01, mat("#2f5f8f"), 0.1, 0.345, 0.18);
      for (let i = 0; i < 3; i++) rbox(g, 0.09, 0.03, 0.16, 0.01, mat(i === 1 ? "#f2a0a0" : "#f28b6a"), 0.0 + i * 0.1, 0.375, 0.18);
      // 小缽
      cyl(g, 0.08, 0.06, 0.08, mat("#e8e0c8"), 0.15, 0.37, -0.22);
      sph(g, 0.06, mat("#7aa04a"), 0.15, 0.41, -0.22, 1, 0.5, 1);
      // 烤魚
      rbox(g, 0.36, 0.02, 0.16, 0.01, mat("#f4f1e8"), 0.42, 0.34, -0.05);
      sph(g, 0.07, mat("#b98a58"), 0.42, 0.37, -0.05, 2.0, 0.5, 0.8);
      // 筷子
      for (const dz of [-0.01, 0.02]) box(g, 0.02, 0.01, 0.3, mat("#c9a36a"), 0.55, 0.34, 0.25 + dz);
      hit(g, 1.5, 0.7, 2.0, 0, 0.35, 0.3);
    },
    rk_milk(g) { // 牛乳（玻璃瓶牛奶自動販賣機）
      rbox(g, 1.1, 1.9, 0.7, 0.04, mat("#f4f1e8", { r: 0.5 }), 0, 0.95, 0);
      box(g, 1.1, 0.3, 0.72, mat("#d8342a"), 0, 1.75, 0);
      label(g, ["牛乳 MILK"], "#d8342a", "#ffffff", 1.0, 0.24, 0, 1.75, 0.365, 0, "900 48px 'Noto Sans JP', sans-serif");
      // 玻璃展示窗
      box(g, 0.9, 1.0, 0.02, mat("#cfe8f5", { t: 0.35, r: 0.05 }), 0, 1.05, 0.355);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
        const x = -0.33 + i * 0.22, y = 0.72 + r * 0.45;
        cyl(g, 0.06, 0.065, 0.22, mat("#ffffff"), x, y, 0.25);
        cyl(g, 0.03, 0.045, 0.07, mat("#ffffff"), x, y + 0.14, 0.25);
        cyl(g, 0.032, 0.032, 0.03, mat(i % 2 ? "#f2c500" : "#3b8fd6"), x, y + 0.18, 0.25);
        box(g, 0.09, 0.06, 0.005, mat("#3b8fd6"), x, y - 0.02, 0.315);
      }
      // 取出口
      box(g, 0.7, 0.26, 0.03, mat("#3a3a3a"), 0, 0.3, 0.355);
      box(g, 0.12, 0.2, 0.03, mat("#c9ced6", { m: 0.5 }), 0.42, 1.0, 0.36);
      hit(g, 1.2, 2.0, 0.9, 0, 1.0, 0);
    },
    rk_garden(g) { // 日本庭園（白砂＋石燈籠＋松樹＋踏腳石）
      box(g, 2.6, 0.04, 2.4, mat("#e6e2d6", { r: 1 }), 0, 0.02, 0);
      // 砂紋
      for (let i = 0; i < 5; i++) tor(g, 0.35 + i * 0.16, 0.008, mat("#d2cdbf"), -0.4, 0.045, 0.3).rotation.x = PI / 2;
      // 石燈籠
      const st = mat("#9a968c", { r: 0.95 });
      cyl(g, 0.16, 0.2, 0.1, st, 0.6, 0.07, -0.4);
      cyl(g, 0.06, 0.07, 0.45, st, 0.6, 0.34, -0.4);
      cyl(g, 0.2, 0.16, 0.06, st, 0.6, 0.6, -0.4);
      box(g, 0.24, 0.24, 0.24, mat("#fff1cf", { e: "#ffc86a", ei: 0.6 }), 0.6, 0.75, -0.4);
      for (const [dx, dz] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) box(g, 0.04, 0.24, 0.04, st, 0.6 + dx, 0.75, -0.4 + dz);
      cone(g, 0.26, 0.18, st, 0.6, 0.96, -0.4);
      sph(g, 0.05, st, 0.6, 1.08, -0.4);
      // 松樹
      cyl(g, 0.05, 0.07, 0.7, mat("#5a3a22"), -0.8, 0.37, -0.6);
      for (let i = 0; i < 3; i++) sph(g, 0.38 - i * 0.07, mat("#2f6b3a", { r: 0.9 }), -0.8 + (i % 2) * 0.12, 0.75 + i * 0.22, -0.6, 1.3, 0.45, 1.1);
      // 庭石與踏腳石
      rock(g, 0.1, 0.12, -0.7, 0.22); rock(g, -0.2, 0.08, 0.85, 0.16, "#7d776d");
      for (let i = 0; i < 3; i++) cyl(g, 0.16, 0.18, 0.05, st, 0.9 - i * 0.05, 0.05, 0.3 + i * 0.4, 12);
      hit(g, 2.7, 1.3, 2.5, 0, 0.65, 0);
    },
  };

  // ---------- 配置 ----------
  // 玄關・用餐區（左）
  add("rk_slipper", "rk_dining", -4.6, 0.04, 4.2, 0);
  add("rk_kaiseki", "rk_dining", -4.5, 0.04, 1.0, 0);
  add("rk_milk", "rk_dining", -5.7, 0.04, -1.6, 0);
  add("rk_garden", "rk_dining", -4.2, 0.04, -3.9, 0);
  // 和室區（中）
  add("rk_futon", "rk_room", -1.1, 0.12, 1.6, 0);
  add("rk_tea", "rk_room", 1.0, 0.12, 2.6, 0);
  add("rk_yukata", "rk_room", 1.2, 0.12, -0.6, 0);
  add("rk_shoji", "rk_room", -0.1, 0.12, -4.6, 0);
  // 溫泉・浴場區（右）
  add("rk_roten", "rk_onsen", 4.4, 0.04, -2.6, 0);
  add("rk_oke", "rk_onsen", 3.2, 0.04, 0.6, 0);
  add("rk_towel", "rk_onsen", 5.8, 0.04, 0.8, -0.3);
  add("rk_datsuijo", "rk_onsen", 4.4, 0.04, 3.6, 0);
  return { rooms, objects, floors, H };
}
