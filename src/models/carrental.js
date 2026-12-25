// 「交通 › 🚗 租車・加油站」場景 v21：開放式日本租車營業所＋自助加油站。
// 外觀：後牆上方招牌「RENT-A-CAR & GAS レンタカー・給油」（朝外 +z，總覽由左至右）。
// 左側：受付カウンター、運転免許証、車の鍵、保険、白いレンタカー（ドアを開けてカーナビ・ETCカード）。
// 右側：赤／オレンジのセルフ給油キャノピー、給油機、給油ノズル、精算機、洗車機、満タン返し。
// 3 個分區：cr_office 受付・手続き區（受付カウンター、運転免許証、車の鍵、保険）、
// cr_car レンタカー・出発區（レンタカー、カーナビ、ETCカード、満タン返し）、
// cr_gas 給油・洗車區（給油機、給油ノズル、精算機、洗車機）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const RED = "#d8342a", ORANGE = "#f28c1e", GREEN = "#1f9a4a", NAVY = "#1d3f7a";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };

function crSignTex() {
  return canvasTex(1500, 230, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = NAVY; c.fillRect(0, 0, w * 0.5, 16); c.fillStyle = RED; c.fillRect(w * 0.5, 0, w * 0.5, 16);
    c.fillStyle = ORANGE; c.fillRect(0, h - 18, w, 18);
    c.textBaseline = "middle"; c.textAlign = "left";
    c.fillStyle = NAVY; c.font = "900 92px Arial, sans-serif"; c.fillText("RENT-A-CAR", 40, h / 2 - 30);
    c.fillStyle = "#333"; c.font = "900 64px 'Noto Sans JP', sans-serif"; c.fillText("レンタカー", 50, h / 2 + 52);
    c.fillStyle = "#999"; c.font = "900 90px Arial"; c.fillText("&", 640, h / 2 + 4);
    c.fillStyle = RED; c.font = "900 100px Arial, sans-serif"; c.fillText("GAS", 740, h / 2 - 30);
    c.fillStyle = "#b3261e"; c.font = "900 64px 'Noto Sans JP', sans-serif"; c.fillText("給油", 760, h / 2 + 52);
    // 加油機圖示
    c.fillStyle = RED; c.fillRect(1180, 50, 110, 140);
    c.fillStyle = "#ffffff"; c.fillRect(1196, 66, 78, 46);
    c.strokeStyle = "#222"; c.lineWidth = 10; c.beginPath(); c.moveTo(1290, 170); c.quadraticCurveTo(1350, 160, 1330, 90); c.stroke();
    c.fillStyle = "#222"; c.fillRect(1316, 60, 26, 40);
  });
}
function licenseTex() {
  return canvasTex(520, 330, (c, w, h) => {
    c.fillStyle = "#e8f3e4"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#2e7d4f"; c.fillRect(0, 0, w, 60);
    c.fillStyle = "#ffffff"; c.font = "900 40px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("運転免許証", 16, 31);
    c.fillStyle = "#1a1a1a"; c.font = "bold 30px 'Noto Sans JP', sans-serif";
    c.fillText("氏名  WANG", 20, 105); c.fillText("有効期限  2030年", 20, 150); c.fillText("条件  眼鏡等", 20, 195);
    c.fillStyle = "#f1c9a5"; c.fillRect(380, 80, 110, 140);
    c.fillStyle = "#3a2a20"; c.beginPath(); c.arc(435, 125, 30, 0, PI * 2); c.fill();
    c.fillStyle = "#34507a"; c.fillRect(395, 160, 80, 60);
    c.fillStyle = "#2e7d4f"; c.font = "900 34px 'Noto Sans JP', sans-serif"; c.fillText("普通", 20, 270);
  });
}
function translationTex() {
  return canvasTex(420, 300, (c, w, h) => {
    c.fillStyle = "#fffdf6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#888"; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = "#1a1a1a"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "900 40px 'Noto Sans JP', sans-serif"; c.fillText("翻訳文", w / 2, 50);
    c.font = "bold 30px Arial"; c.fillText("Translation", w / 2, 100);
    c.strokeStyle = "#aaa"; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(40, 150 + i * 32); c.lineTo(w - 40, 150 + i * 32); c.stroke(); }
  });
}
function insuranceTex() {
  return canvasTex(420, 560, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = NAVY; c.fillRect(0, 0, w, 70);
    c.fillStyle = "#ffffff"; c.font = "900 44px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("保険・点検表", 18, 36);
    const rows = ["免責補償", "対人・対物", "キズチェック", "燃料 満タン", "返却時間"];
    c.font = "bold 36px 'Noto Sans JP', sans-serif";
    rows.forEach((r, i) => { const y = 120 + i * 82; c.strokeStyle = NAVY; c.lineWidth = 4; c.strokeRect(24, y - 22, 44, 44); c.strokeStyle = GREEN; c.lineWidth = 8; c.beginPath(); c.moveTo(30, y); c.lineTo(44, y + 14); c.lineTo(66, y - 18); c.stroke(); c.fillStyle = "#1a1a1a"; c.fillText(r, 90, y); });
  });
}

export function buildCarRental(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-W"; root.add(F); floors.W = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), dark = mat("#2a2e36", { r: 0.6 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 柏油地面
  box(F, 13.2, 0.08, 10.4, mat("#6a6e75", { r: 0.95 }), 0, 0, 0).receiveShadow = true;
  // 左側租車區鋪面（淺色）
  box(F, 6.4, 0.02, 10.2, mat("#fff", { map: tileTex("#c9cdd3", "#d3d7dc", "#b3b7bd", 8, [4, 6]) }), -3.4, 0.05, 0).receiveShadow = true;
  // 左右分界線
  for (let z = -5; z < 5.1; z += 1.0) box(F, 0.1, 0.012, 0.55, mat("#f2c500"), -0.1, 0.05, z);
  // 停車格（白線）
  for (const x of [-6.2, -3.6, -1.0]) box(F, 0.08, 0.012, 3.4, mat("#ffffff"), x, 0.065, 2.6);
  box(F, 5.2, 0.012, 0.08, mat("#ffffff"), -3.6, 0.065, 4.3);
  // 後牆
  box(F, 13.6, 2.6, 0.16, mat("#e6e3dc", { r: 0.85 }), 0, 1.3, -5.55);
  // 招牌（後牆上方，朝 +z，偏左避免擋鏡頭）
  box(F, 8.8, 1.3, 0.14, mat("#2b2f36"), -1.8, 3.4, -5.42);
  plane(F, 8.6, 1.2, crSignTex(), -1.8, 3.4, -5.34, 0, 0.4);
  for (const x of [-5.7, 2.1]) cyl(F, 0.06, 0.06, 1.4, steel, x, 2.05, -5.45);

  // 左側：租車營業所（開放式，無屋頂）
  const officeWall = mat("#f3f1ea", { r: 0.8 });
  box(F, 5.6, 2.3, 0.12, officeWall, -3.6, 1.15, -5.2);
  box(F, 0.12, 2.3, 2.2, officeWall, -6.35, 1.15, -4.1);
  box(F, 5.6, 0.3, 0.14, mat(NAVY), -3.6, 2.15, -5.18);
  plane(F, 2.6, 0.26, textTex(["レンタカー 受付"], NAVY, "#ffffff", 520, 60, "900 44px 'Noto Sans JP', sans-serif"), -3.6, 2.15, -5.1, 0, 0.4);
  // 玻璃窗
  box(F, 1.6, 1.0, 0.03, mat("#bcdcf0", { t: 0.35, r: 0.05 }), -5.3, 1.25, -5.12);
  box(F, 1.4, 1.0, 0.03, mat("#bcdcf0", { t: 0.35, r: 0.05 }), -1.8, 1.25, -5.12);
  // 營業所地板
  box(F, 5.5, 0.03, 2.0, mat("#d9cbb0", { r: 0.8 }), -3.6, 0.06, -4.2);

  // 右側：自助加油站雨棚（紅／橘），開放前方
  const canopy = new THREE.Group(); F.add(canopy);
  for (const [x, z] of [[1.4, -3.6], [5.8, -3.6]]) cyl(canopy, 0.12, 0.12, 3.6, mat("#eeeeee"), x, 1.8, z);
  box(canopy, 5.6, 0.36, 4.2, mat(RED, { r: 0.5 }), 3.6, 3.75, -2.2);
  box(canopy, 5.7, 0.14, 4.3, mat(ORANGE), 3.6, 3.52, -2.2);
  box(canopy, 5.62, 0.2, 0.04, mat("#ffffff", { e: "#fff4d0", ei: 0.5 }), 3.6, 3.75, -0.08);
  plane(canopy, 2.4, 0.3, textTex(["セルフ給油"], RED, "#ffffff", 480, 70, "900 52px 'Noto Sans JP', sans-serif"), 3.6, 3.76, -0.05, 0, 0.5);
  // 雨棚下地面（淺色）
  box(F, 5.4, 0.02, 4.0, mat("#b9bdc3", { r: 0.9 }), 3.6, 0.05, -2.2);
  shadow(canopy);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);
  const wheel = (g, x, z) => { const w = cyl(g, 0.3, 0.3, 0.2, mat("#1b1b1d", { r: 0.9 }), x, 0.3, z, 24); w.rotation.x = PI / 2; const hb = cyl(g, 0.15, 0.15, 0.21, steel, x, 0.3, z, 20); hb.rotation.x = PI / 2; };

  const B = {
    cr_counter(g) { // 受付カウンター（租車接待櫃檯＋店員）
      rbox(g, 2.6, 1.0, 0.7, 0.04, mat("#f7f5ef"), 0, 0.5, 0);
      box(g, 2.7, 0.06, 0.8, mat(NAVY), 0, 1.03, 0);
      label(g, ["受付カウンター"], "#ffffff", NAVY, 1.3, 0.22, 0, 0.62, 0.36, 0, "900 46px 'Noto Sans JP', sans-serif");
      // 店員
      cyl(g, 0.16, 0.2, 0.55, mat(NAVY), -0.6, 1.35, -0.6);
      sph(g, 0.13, mat("#f1c9a5"), -0.6, 1.75, -0.6);
      sph(g, 0.135, mat("#2a2018"), -0.6, 1.8, -0.63, 1, 0.8, 1);
      // 電腦螢幕
      box(g, 0.5, 0.34, 0.04, dark, 0.5, 1.3, -0.2);
      box(g, 0.06, 0.2, 0.06, dark, 0.5, 1.12, -0.22);
      hit(g, 2.8, 2.0, 1.4, 0, 1.0, -0.2);
    },
    cr_license(g) { // 運転免許証（駕照＋翻譯文件，放在櫃檯上的托盤）
      rbox(g, 1.1, 0.03, 0.7, 0.01, mat("#3b4a63"), 0, 0.015, 0);
      const lic = new THREE.Group(); lic.position.set(-0.25, 0.04, 0.02); lic.rotation.y = 0.1; g.add(lic);
      const t = licenseTex();
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); m.rotation.x = -PI / 2; lic.add(m);
      const tr = new THREE.Group(); tr.position.set(0.32, 0.045, -0.02); tr.rotation.y = -0.15; g.add(tr);
      const t2 = translationTex();
      const m2 = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), mat("#fff", { map: t2, e: "#ffffff", ei: 0.3, emap: t2 })); m2.rotation.x = -PI / 2; tr.add(m2);
      hit(g, 1.2, 0.3, 0.8, 0, 0.12, 0);
    },
    cr_key(g) { // 車の鍵（智慧鑰匙＋鑰匙圈吊牌）
      rbox(g, 0.16, 0.05, 0.3, 0.025, mat("#1d1f24", { r: 0.3 }), 0, 0.04, 0);
      box(g, 0.05, 0.01, 0.05, mat("#c9ced6"), 0, 0.068, -0.07);
      box(g, 0.05, 0.01, 0.05, mat("#c9ced6"), 0, 0.068, 0.02);
      const ring = tor(g, 0.06, 0.012, steel, 0, 0.03, 0.2); ring.rotation.x = PI / 2;
      rbox(g, 0.2, 0.02, 0.3, 0.01, mat(ORANGE), 0.2, 0.025, 0.34);
      const tag = textTex(["12-34"], ORANGE, "#ffffff", 160, 80, "900 56px Arial");
      const tm = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.09), mat("#fff", { map: tag, e: "#ffffff", ei: 0.3, emap: tag })); tm.rotation.x = -PI / 2; tm.position.set(0.2, 0.037, 0.34); g.add(tm);
      hit(g, 0.7, 0.25, 0.8, 0.08, 0.1, 0.15);
    },
    cr_insurance(g) { // 保険（保險與車況檢查表，立在小架上）
      const s = new THREE.Group(); s.position.set(0, 0.36, 0); s.rotation.x = -0.25; g.add(s);
      rbox(s, 0.5, 0.66, 0.02, 0.01, mat("#ffffff"), 0, 0, 0);
      const t = insuranceTex();
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.47, 0.63), mat("#fff", { map: t, e: "#ffffff", ei: 0.3, emap: t })); m.position.z = 0.012; s.add(m);
      box(g, 0.54, 0.03, 0.2, mat("#8a6a45"), 0, 0.015, 0.06);
      box(g, 0.03, 0.4, 0.03, steel, 0, 0.2, -0.1);
      hit(g, 0.7, 0.8, 0.5, 0, 0.4, 0);
    },
    cr_car(g) { // レンタカー（白色小型租賃車，近側車門打開，開放式車頂剖面）
      const body = mat("#f2f3f5", { m: 0.2, r: 0.3 });
      const L = 3.6, Wd = 1.7, zf = Wd / 2;
      rbox(g, L, 0.36, Wd, 0.08, body, 0, 0.42, 0);
      box(g, 2.6, 0.03, Wd - 0.2, mat("#4a4f58"), 0.1, 0.61, 0);
      rbox(g, 0.8, 0.36, Wd - 0.04, 0.08, body, -1.35, 0.74, 0); // 引擎蓋 -x
      rbox(g, 0.5, 0.4, Wd - 0.04, 0.06, body, 1.5, 0.78, 0);
      box(g, 2.4, 0.36, 0.08, body, 0.1, 0.78, zf - 0.04);
      box(g, 2.4, 0.7, 0.08, body, 0.1, 0.95, -zf + 0.04);
      const glass = mat("#bcdcf0", { t: 0.3, r: 0.05 });
      for (const x of [-1.0, 0.2, 1.25]) for (const s of [-1, 1]) box(g, 0.07, 0.6, 0.07, body, x, 1.28, s * (zf - 0.04));
      box(g, 2.2, 0.56, 0.03, glass, 0.1, 1.28, -zf + 0.02);
      const ws = box(g, 0.04, 0.62, Wd - 0.16, glass, -0.98, 1.28, 0); ws.rotation.z = -0.35;
      for (const s of [-1, 1]) box(g, 2.3, 0.06, 0.1, body, 0.12, 1.6, s * (zf - 0.05));
      box(g, 0.1, 0.06, Wd - 0.1, body, -1.0, 1.6, 0); box(g, 0.1, 0.06, Wd - 0.1, body, 1.25, 1.6, 0);
      // 打開的近側駕駛門
      const d = new THREE.Group(); d.position.set(-0.95, 0, zf); d.rotation.y = -1.05; g.add(d);
      rbox(d, 1.05, 0.5, 0.06, 0.03, body, 0.52, 0.82, 0);
      box(d, 0.96, 0.5, 0.02, glass, 0.52, 1.3, 0);
      for (const x of [0.02, 1.02]) box(d, 0.05, 0.55, 0.05, body, x, 1.3, 0);
      box(d, 1.05, 0.05, 0.06, body, 0.52, 1.57, 0);
      // 座位
      for (const z of [-0.38, 0.38]) { rbox(g, 0.5, 0.12, 0.56, 0.04, mat("#3d4654"), 0.25, 0.7, z); const b = rbox(g, 0.12, 0.62, 0.56, 0.04, mat("#3d4654"), 0.52, 1.0, z); b.rotation.z = -0.1; }
      // 方向盤（右駕：-z 側）
      const sw = tor(g, 0.17, 0.02, mat("#1b1b1d"), -0.35, 1.02, -0.38); sw.rotation.y = PI / 2; sw.rotation.x = 0.3;
      rbox(g, 0.34, 0.26, Wd - 0.2, 0.04, mat("#26282d"), -0.72, 0.9, 0);
      // 燈
      for (const s of [-1, 1]) { box(g, 0.04, 0.14, 0.34, mat("#fffbe0", { e: "#fff4c0", ei: 0.8 }), -L / 2 - 0.005, 0.7, s * 0.55); box(g, 0.04, 0.18, 0.22, mat("#c8202a", { e: "#a01018", ei: 0.5 }), L / 2 + 0.005, 0.86, s * 0.62); }
      label(g, ["わ 12-34"], "#ffffff", GREEN, 0.36, 0.16, -L / 2 - 0.03, 0.46, 0, -PI / 2, "bold 40px 'Noto Sans JP', sans-serif");
      label(g, ["レンタカー"], "#ffffff", NAVY, 0.8, 0.16, 0.3, 0.8, zf + 0.005, 0, "900 46px 'Noto Sans JP', sans-serif");
      for (const x of [-1.15, 1.15]) for (const z of [-zf + 0.02, zf - 0.02]) wheel(g, x, z);
      hit(g, L + 0.2, 1.8, Wd + 1.0, 0, 0.9, 0.3);
    },
    cr_navi(g) { // カーナビ（儀表板上的導航螢幕）
      const s = new THREE.Group(); s.rotation.y = PI / 2; s.rotation.x = -0.1; g.add(s);
      rbox(s, 0.6, 0.38, 0.04, 0.02, mat("#15171b"), 0, 0, 0);
      const t = canvasTex(480, 300, (c, w, h) => {
        c.fillStyle = "#e8efe3"; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#ffffff"; c.lineWidth = 22; c.beginPath(); c.moveTo(0, 200); c.lineTo(480, 120); c.stroke(); c.beginPath(); c.moveTo(200, 0); c.lineTo(260, 300); c.stroke();
        c.strokeStyle = "#3b82e6"; c.lineWidth = 12; c.beginPath(); c.moveTo(40, 260); c.lineTo(220, 190); c.lineTo(240, 80); c.lineTo(440, 50); c.stroke();
        c.fillStyle = "#e23b3b"; c.beginPath(); c.moveTo(60, 230); c.lineTo(40, 275); c.lineTo(82, 272); c.closePath(); c.fill();
        c.fillStyle = "rgba(10,20,40,.8)"; c.fillRect(0, 0, w, 44);
        c.fillStyle = "#ffffff"; c.font = "bold 30px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("カーナビ  目的地まで あと 25分", 12, 23);
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.34), mat("#fff", { map: t, e: "#ffffff", ei: 0.7, emap: t })); m.position.z = 0.022; s.add(m);
      hit(g, 0.4, 0.5, 0.7, 0, 0, 0);
    },
    cr_etc(g) { // ETCカード（擋風玻璃旁的 ETC 車載器＋ETC 卡）
      rbox(g, 0.12, 0.12, 0.34, 0.02, mat("#2b2f36"), 0, 0, 0);
      box(g, 0.01, 0.04, 0.2, mat("#3ad06a", { e: "#2ab85a", ei: 0.9 }), 0.065, 0.02, 0.02);
      // 插入的卡片
      rbox(g, 0.02, 0.08, 0.22, 0.005, mat("#f2c94c"), 0.1, 0.0, -0.02);
      label(g, ["ETC"], "#ffffff", NAVY, 0.2, 0.08, 0.066, -0.035, 0.08, PI / 2, "900 48px Arial");
      hit(g, 0.4, 0.35, 0.5, 0.05, 0, 0);
    },
    cr_full(g) { // 満タン返し（還車要加滿油的告示牌）
      cyl(g, 0.04, 0.05, 1.8, steel, 0, 0.9, 0);
      box(g, 1.0, 0.8, 0.06, mat("#ffffff"), 0, 1.7, 0);
      const t = canvasTex(400, 320, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.strokeStyle = RED; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
        c.fillStyle = RED; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 84px 'Noto Sans JP', sans-serif"; c.fillText("満タン返し", w / 2, 90);
        c.fillStyle = "#1a1a1a"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.fillText("返却時は満タンで", w / 2, 190);
        c.fillStyle = "#555"; c.font = "bold 32px Arial"; c.fillText("RETURN FULL", w / 2, 250);
      });
      plane(g, 0.94, 0.74, t, 0, 1.7, 0.035, 0, 0.35);
      plane(g, 0.94, 0.74, t, 0, 1.7, -0.035, PI, 0.35);
      hit(g, 1.1, 2.2, 0.4, 0, 1.1, 0);
    },
    cr_pump(g) { // 給油機（加油機島：紅一般／黃高級／綠柴油）
      box(g, 2.6, 0.16, 1.0, mat("#d8dbe0"), 0, 0.08, 0);
      rbox(g, 1.1, 1.9, 0.6, 0.06, mat("#f4f5f7"), 0, 1.1, 0);
      box(g, 1.12, 0.3, 0.62, mat(RED), 0, 1.9, 0);
      const t = canvasTex(400, 300, (c, w, h) => {
        c.fillStyle = "#0c1a12"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#ffffff"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("給油機", 16, 36);
        c.fillStyle = "#7CFC8A"; c.font = "bold 70px monospace"; c.fillText("¥ 4,650", 60, 130);
        c.fillStyle = "#ffd84a"; c.font = "bold 50px monospace"; c.fillText("30.00 L", 90, 220);
      });
      plane(g, 0.8, 0.6, t, 0, 1.3, 0.31, 0, 0.8);
      plane(g, 0.8, 0.6, t, 0, 1.3, -0.31, PI, 0.8);
      label(g, ["セルフ"], RED, "#ffffff", 0.7, 0.2, 0, 1.9, 0.32, 0, "900 52px 'Noto Sans JP', sans-serif");
      hit(g, 1.4, 2.2, 0.9, 0, 1.1, 0);
    },
    cr_nozzle(g) { // 給油ノズル（顏色區分的油槍：紅一般、黃高級、綠柴油）
      // 掛架
      box(g, 0.08, 1.3, 0.9, mat("#e3e5e8"), -0.12, 0.65, 0);
      const cols = [["#d8342a", "レギュラー"], ["#f2c500", "ハイオク"], ["#1f9a4a", "軽油"]];
      cols.forEach(([c, n], i) => {
        const z = -0.3 + i * 0.3;
        const nz = new THREE.Group(); nz.position.set(0.02, 0.95, z); nz.rotation.z = 0.2; g.add(nz);
        rbox(nz, 0.1, 0.34, 0.1, 0.03, mat(c), 0, 0, 0);
        const spout = cyl(nz, 0.025, 0.025, 0.26, steel, 0.02, 0.26, 0); spout.rotation.z = -0.5;
        box(nz, 0.04, 0.12, 0.03, mat("#222"), 0.07, -0.08, 0);
        // 軟管
        const hose = tor(g, 0.22, 0.025, mat("#1d1f24"), 0.0, 0.5, z, PI); hose.rotation.y = PI / 2;
        label(g, [n], c, c === "#f2c500" ? "#222" : "#ffffff", 0.26, 0.08, 0.0, 1.22, z, PI / 2, "bold 40px 'Noto Sans JP', sans-serif");
      });
      hit(g, 0.6, 1.5, 1.1, 0, 0.75, 0);
    },
    cr_pay(g) { // 精算機（自助加油的觸控付款機）
      rbox(g, 0.8, 1.7, 0.5, 0.05, mat("#f4f5f7"), 0, 0.85, 0);
      box(g, 0.82, 0.2, 0.52, mat(ORANGE), 0, 1.6, 0);
      const t = canvasTex(400, 520, (c, w, h) => {
        c.fillStyle = "#f7fbff"; c.fillRect(0, 0, w, h);
        c.fillStyle = ORANGE; c.fillRect(0, 0, w, 70);
        c.fillStyle = "#ffffff"; c.font = "900 44px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("精算機", 16, 36);
        const opts = [["レギュラー", "#d8342a"], ["ハイオク", "#e0b400"], ["軽油", "#1f9a4a"]];
        opts.forEach(([n, col], i) => { c.fillStyle = col; c.fillRect(30, 100 + i * 90, w - 60, 70); c.fillStyle = n === "ハイオク" ? "#222" : "#fff"; c.font = "900 40px 'Noto Sans JP', sans-serif"; c.fillText(n, 60, 136 + i * 90); });
        c.fillStyle = NAVY; c.fillRect(30, 380, w - 60, 70); c.fillStyle = "#fff"; c.font = "900 38px 'Noto Sans JP', sans-serif"; c.fillText("満タン", 140, 416);
        c.fillStyle = "#333"; c.font = "bold 30px 'Noto Sans JP', sans-serif"; c.fillText("カード / 現金", 110, 490);
      });
      plane(g, 0.66, 0.86, t, 0, 1.1, 0.26, 0, 0.6);
      // 讀卡口
      box(g, 0.3, 0.04, 0.02, dark, 0, 0.55, 0.26);
      label(g, ["精算機"], ORANGE, "#ffffff", 0.6, 0.16, 0, 1.6, 0.27, 0, "900 48px 'Noto Sans JP', sans-serif");
      hit(g, 0.9, 1.8, 0.7, 0, 0.9, 0);
    },
    cr_wash(g) { // 洗車機（簡易洗車機＋輪胎充氣與垃圾桶）
      // 洗車機本體
      rbox(g, 1.0, 1.6, 0.7, 0.06, mat("#2f7fd1"), -0.9, 0.8, 0);
      box(g, 0.7, 0.5, 0.02, mat("#dff1ff", { e: "#bfe3ff", ei: 0.4 }), -0.9, 1.05, 0.36);
      label(g, ["洗車機"], "#ffffff", "#1d5fa8", 0.7, 0.18, -0.9, 1.42, 0.36, 0, "900 50px 'Noto Sans JP', sans-serif");
      // 水管與噴槍
      const hose = tor(g, 0.25, 0.03, mat("#1d4f9c"), -0.35, 0.6, 0.2); hose.rotation.y = PI / 2;
      // 輪胎充氣機
      rbox(g, 0.5, 1.1, 0.4, 0.04, mat("#f2c500"), 0.2, 0.55, 0);
      box(g, 0.3, 0.2, 0.02, mat("#222"), 0.2, 0.85, 0.21);
      label(g, ["エアー"], "#f2c500", "#222", 0.4, 0.12, 0.2, 0.6, 0.21, 0, "bold 44px 'Noto Sans JP', sans-serif");
      // 垃圾桶（分類）
      for (let i = 0; i < 2; i++) { rbox(g, 0.4, 0.7, 0.4, 0.04, mat(i ? "#3a7ad8" : "#5a9a4a"), 0.9 + i * 0.45, 0.35, 0); box(g, 0.42, 0.05, 0.42, dark, 0.9 + i * 0.45, 0.72, 0); }
      hit(g, 3.0, 1.8, 1.0, 0.1, 0.9, 0);
    },
  };

  // ---------- 配置 ----------
  // 受付・手続き區（營業所內）
  add("cr_counter", "cr_office", -3.6, 0.07, -4.3, 0);
  add("cr_license", "cr_office", -4.3, 1.06, -4.15, 0);
  add("cr_key", "cr_office", -3.2, 1.06, -4.1, 0);
  add("cr_insurance", "cr_office", -2.35, 1.06, -4.2, 0);
  // レンタカー・出発區
  add("cr_car", "cr_car", -3.6, 0.06, 2.4, 0);
  add("cr_navi", "cr_car", -4.25, 1.12, 2.4, 0);
  add("cr_etc", "cr_car", -4.45, 1.3, 1.95, 0);
  add("cr_full", "cr_car", -1.0, 0.06, 4.3, 0);
  // 給油・洗車區
  add("cr_pump", "cr_gas", 3.0, 0.06, -2.4, 0);
  add("cr_nozzle", "cr_gas", 3.75, 0.06, -2.4, 0);
  add("cr_pay", "cr_gas", 5.4, 0.06, -1.2, -0.4);
  add("cr_wash", "cr_gas", 3.4, 0.06, 3.4, 0);
  return { rooms, objects, floors, H };
}
