// 「交通 › 🚅 新幹線・車廂」場景 v21：東海道新幹線 N700S（白＋藍）開放式車頂剖面＋月台邊緣。
// 外觀：後牆上方白藍招牌「SHINKANSEN 新幹線 のぞみ」（朝外 +z，總覽由左至右）、月台、軌道。
// 3 個分區：sk_board ホーム・乗車口區（乗車口、特急券、デッキ、電光掲示板）、
// sk_seat 指定席・座席區（指定席、テーブル、カーテン、コンセント）、
// sk_luggage 荷物・車内販売區（荷物棚、特大荷物スペース、車内販売、トイレ）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, hit, canvasTex, tileTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const BLUE = "#1d4f9c", BLUED = "#0f2f66", WHITE = "#f4f6f8", SEAT = "#2f5fb3";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
const flat = (g, w, h, t, x, y, z, rz = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.rotation.x = -PI / 2; m.rotation.z = rz; m.position.set(x, y, z); g.add(m); return m; };

function skSignTex() {
  return canvasTex(1500, 230, (c, w, h) => {
    c.fillStyle = WHITE; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 18); c.fillRect(0, h - 26, w, 26);
    c.textBaseline = "middle"; c.textAlign = "left";
    // 新幹線車頭小圖示
    c.fillStyle = "#e9edf2"; c.beginPath(); c.moveTo(30, 150); c.lineTo(60, 80); c.quadraticCurveTo(120, 62, 230, 66); c.lineTo(230, 150); c.closePath(); c.fill();
    c.strokeStyle = BLUE; c.lineWidth = 6; c.stroke();
    c.fillStyle = "#1b2a44"; c.beginPath(); c.moveTo(70, 104); c.quadraticCurveTo(110, 84, 150, 86); c.lineTo(150, 106); c.lineTo(66, 110); c.closePath(); c.fill();
    c.fillStyle = BLUE; c.fillRect(40, 124, 190, 12);
    c.fillStyle = BLUE; c.font = "900 104px Arial, sans-serif"; c.fillText("SHINKANSEN", 260, h / 2 + 2);
    c.fillStyle = BLUED; c.font = "900 112px 'Noto Sans JP', sans-serif"; c.fillText("新幹線", 960, h / 2 + 4);
    c.fillStyle = "#ffffff"; c.font = "900 0px sans-serif";
    c.fillStyle = BLUE; c.beginPath(); c.arc(1380, h / 2, 62, 0, PI * 2); c.fill();
    c.fillStyle = "#ffffff"; c.font = "900 52px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.fillText("のぞみ", 1380, h / 2 + 4);
  });
}
function ledTex() {
  return canvasTex(640, 120, (c, w, h) => {
    c.fillStyle = "#05070a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffb02e"; c.font = "900 58px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.textAlign = "left";
    c.fillText("のぞみ 25号  新大阪", 18, 40);
    c.fillStyle = "#7CFC8A"; c.font = "bold 40px 'Noto Sans JP', sans-serif"; c.fillText("次は 名古屋  ▶  京都", 18, 92);
  });
}
function ticketTex() {
  return canvasTex(520, 240, (c, w, h) => {
    c.fillStyle = "#fbf6e6"; c.fillRect(0, 0, w, h);
    c.fillStyle = BLUE; c.fillRect(0, 0, w, 56);
    c.fillStyle = "#ffffff"; c.font = "900 38px 'Noto Sans JP', sans-serif"; c.textBaseline = "middle"; c.fillText("新幹線特急券", 16, 29);
    c.font = "bold 26px Arial"; c.fillText("LIMITED EXPRESS", 300, 30);
    c.fillStyle = "#1a1a1a"; c.font = "900 44px 'Noto Sans JP', sans-serif"; c.fillText("東京 → 新大阪", 20, 100);
    c.font = "bold 34px 'Noto Sans JP', sans-serif"; c.fillText("のぞみ 25号   7号車  11番A席", 20, 150);
    c.fillStyle = "#c0392b"; c.font = "900 36px 'Noto Sans JP', sans-serif"; c.fillText("指定席", 20, 200);
    c.fillStyle = "#333"; for (let i = 0; i < 22; i++) c.fillRect(330 + i * 8, 180, (i % 3) + 2, 40);
  });
}

export function buildShinkansen(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-U"; root.add(F); floors.U = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), dark = mat("#2a2e36", { r: 0.6 });
  const body = mat(WHITE, { m: 0.15, r: 0.35 }), blue = mat(BLUE, { r: 0.4 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 軌道區 z -5.4 .. -3.3（遠側）與 z 1.9..? 近側月台
  box(F, 13.2, 0.08, 5.4, mat("#5a5650", { r: 0.95 }), 0, 0, -2.6).receiveShadow = true;
  // 軌道（遠側，車後）
  for (const z of [-4.75, -4.25]) box(F, 13.2, 0.08, 0.08, steel, 0, 0.08, z);
  for (let x = -6.4; x < 6.5; x += 0.5) box(F, 0.16, 0.05, 0.8, mat("#4a3a2c"), x, 0.05, -4.5);
  // 月台 z 1.9 .. 5.2
  box(F, 13.2, 0.62, 3.3, mat("#fff", { map: tileTex("#d6d2c8", "#e0dcd2", "#bdb9ae", 8, [8, 2]) }), 0, 0.27, 3.55).receiveShadow = true;
  // 月台邊緣黃色點字磚＋白線
  box(F, 13.2, 0.02, 0.3, mat("#f2c500"), 0, 0.59, 2.1);
  box(F, 13.2, 0.02, 0.08, mat("#ffffff"), 0, 0.59, 1.95);
  // 月台與列車之間的軌道床（近側）
  box(F, 13.2, 0.06, 0.5, mat("#3e3b37"), 0, 0.0, 1.75);
  // 後牆
  box(F, 13.6, 2.6, 0.16, mat("#e3e6ea", { r: 0.85 }), 0, 1.3, -5.55);
  box(F, 13.6, 0.34, 0.18, mat(BLUE), 0, 2.3, -5.54);
  // 招牌（後牆上方，朝 +z，偏左避免擋鏡頭）
  box(F, 8.6, 1.3, 0.14, mat(BLUED), -1.8, 3.4, -5.42);
  plane(F, 8.4, 1.2, skSignTex(), -1.8, 3.4, -5.34, 0, 0.4);
  for (const x of [-5.6, 2.0]) cyl(F, 0.06, 0.06, 1.4, steel, x, 2.05, -5.45);
  // 月台柱與頂棚（只在右側後段，避免遮住車廂）
  for (const x of [4.4, 6.2]) { cyl(F, 0.08, 0.08, 3.0, mat("#c9ced6", { m: 0.4 }), x, 2.08, 4.9); }
  box(F, 2.6, 0.1, 1.2, mat("#e8ebef"), 5.3, 3.6, 4.8);
  // 月台上的長椅（裝飾）
  box(F, 1.6, 0.08, 0.45, mat("#8a6a45"), 5.3, 1.0, 4.6);

  // ---------- 新幹線車體（靜態場景，開放式車頂剖面） ----------
  const TZ = -0.9; // 車體中心 z
  const W = 3.0, zf = W / 2; // 近側 +z，遠側 -z
  const CAR = new THREE.Group(); CAR.position.set(0, 0, TZ); F.add(CAR);
  // 底盤
  rbox(CAR, 10.2, 0.5, W, 0.1, body, 0.2, 0.45, 0);
  box(CAR, 10.0, 0.04, W - 0.2, mat("#6d7480", { r: 0.9 }), 0.2, 0.71, 0); // 地板（走道地毯）
  box(CAR, 10.0, 0.045, 0.7, mat("#4d5563", { r: 0.9 }), 0.2, 0.715, 0);
  // 藍色腰帶
  box(CAR, 10.2, 0.22, 0.02, blue, 0.2, 0.5, zf + 0.005);
  box(CAR, 10.2, 0.22, 0.02, blue, 0.2, 0.5, -zf - 0.005);
  // 近側（+z）低側裙，方便看車內
  box(CAR, 8.6, 0.55, 0.08, body, 0.9, 0.98, zf - 0.04);
  box(CAR, 8.6, 0.16, 0.09, blue, 0.9, 1.2, zf - 0.04);
  // 遠側（-z）高側牆＋窗
  box(CAR, 8.6, 1.75, 0.08, body, 0.9, 1.58, -zf + 0.04);
  box(CAR, 8.6, 0.18, 0.09, blue, 0.9, 0.98, -zf - 0.005);
  for (let i = 0; i < 7; i++) box(CAR, 0.9, 0.62, 0.03, mat("#1d2b45", { r: 0.2, m: 0.3 }), -2.9 + i * 1.2, 1.75, -zf - 0.005);
  // 車頂邊框（開放式車頂）
  for (const s of [-1, 1]) box(CAR, 8.7, 0.1, 0.14, body, 0.9, 2.5, s * (zf - 0.07));
  for (const x of [-3.45, 5.25]) box(CAR, 0.12, 0.1, W - 0.1, body, x, 2.5, 0);
  // 車頭（流線型，朝 -x）
  // 流線型車頭：用「圓形斷面沿 x 縮小」的車頭外殼（Lathe 旋轉後轉成 x 軸），前端圓滑收尖
  const prof = [];
  const NL = 3.0;
  for (let i = 0; i <= 24; i++) { const t = i / 24; const rr = Math.pow(1 - Math.pow(t, 2.2), 0.55); prof.push(new THREE.Vector2(Math.max(rr, 0.001) , t * NL)); }
  const noseGeo = new THREE.LatheGeometry(prof, 40);
  const nose = new THREE.Mesh(noseGeo, body); nose.rotation.z = PI / 2; nose.scale.set(1.5, 1, 0.98); nose.position.set(-3.45, 1.3, 0); CAR.add(nose);
  // 藍色腰帶延伸到車頭
  const bandGeo = new THREE.LatheGeometry(prof.map((v) => new THREE.Vector2(v.x * 1.005, v.y)), 40);
  const noseBlue = new THREE.Mesh(bandGeo, blue); noseBlue.rotation.z = PI / 2; noseBlue.scale.set(1.5, 0.2, 0.985); noseBlue.position.set(-3.45, 0.62, 0); CAR.add(noseBlue);
  // 駕駛窗（貼在車頭上側的深色曲面）
  const windGeo = new THREE.LatheGeometry(prof.map((v) => new THREE.Vector2(v.x * 1.01, v.y)), 40, PI * 0.62, PI * 0.76);
  const wind = new THREE.Mesh(windGeo, mat("#16233a", { r: 0.15, m: 0.4 })); wind.rotation.z = PI / 2; wind.scale.set(1.5, 1, 0.985); wind.position.set(-3.45, 1.3, 0); CAR.add(wind);
  // 車尾（+x）平頭連接面
  box(CAR, 0.3, 1.8, W - 0.1, body, 5.35, 1.6, 0);
  box(CAR, 0.32, 0.2, W - 0.1, blue, 5.35, 0.98, 0);
  // 車門（近側，打開狀態：門片滑到旁邊）
  box(CAR, 0.9, 1.25, 0.06, mat("#dfe4ea"), -0.2, 1.3, zf + 0.02);
  box(CAR, 0.9, 0.1, 0.07, blue, -0.2, 1.9, zf + 0.02);
  box(CAR, 0.8, 1.2, 0.04, mat("#2b3140"), 0.75, 1.3, zf - 0.02); // 門口開口（深色）
  // 轉向架
  for (const x of [-3.0, 3.6]) { box(CAR, 1.4, 0.3, W - 0.5, dark, x, 0.2, 0); for (const dx of [-0.45, 0.45]) for (const s of [-1, 1]) { const wh = cyl(CAR, 0.24, 0.24, 0.1, mat("#1b1b1d"), x + dx, 0.24, s * (zf - 0.3), 20); wh.rotation.x = PI / 2; } }
  // 車側「のぞみ」字樣
  const side = textTex(["のぞみ  N700S"], WHITE, BLUE, 420, 80, "900 48px 'Noto Sans JP', sans-serif");
  plane(CAR, 1.6, 0.3, side, 2.6, 0.95, zf + 0.012, 0, 0.2);
  shadow(CAR);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);

  const seatPair = (g, x, c = SEAT) => {
    // 兩人座（面向 -x），靠遠側
    for (const dz of [-0.3, 0.3]) {
      rbox(g, 0.5, 0.12, 0.52, 0.04, mat(c, { r: 0.8 }), x, 0.42, dz);
      const b = rbox(g, 0.12, 0.78, 0.52, 0.04, mat(c, { r: 0.8 }), x + 0.27, 0.8, dz); b.rotation.z = -0.1;
      rbox(g, 0.14, 0.16, 0.44, 0.05, mat("#e8ecf2", { r: 0.9 }), x + 0.3, 1.2, dz);
      box(g, 0.46, 0.26, 0.5, mat("#9aa3b0"), x, 0.2, dz);
    }
    box(g, 0.06, 0.06, 1.2, mat("#c9ced6", { m: 0.5 }), x - 0.2, 0.5, 0);
  };

  const B = {
    sk_line(g) { // 乗車口（月台上的排隊線＋乗車口立牌）
      // 地面排隊線：兩排白色平行線＋腳印
      for (const dx of [-0.45, 0.45]) box(g, 0.08, 0.012, 2.2, mat("#ffffff"), dx, 0.006, 0.1);
      for (let i = 0; i < 4; i++) box(g, 0.9, 0.012, 0.06, mat("#f2c500"), 0, 0.006, -0.8 + i * 0.55);
      for (let i = 0; i < 3; i++) for (const dx of [-0.16, 0.16]) sph(g, 0.07, mat("#1d4f9c"), dx, 0.012, -0.55 + i * 0.55, 0.7, 0.1, 1.3);
      // 乗車口立牌
      cyl(g, 0.035, 0.04, 1.5, steel, 0.85, 0.75, -0.9);
      box(g, 0.8, 0.5, 0.05, mat(BLUE), 0.85, 1.45, -0.9);
      label(g, ["7号車"], BLUE, "#ffffff", 0.74, 0.2, 0.85, 1.56, -0.87, 0, "900 56px 'Noto Sans JP', sans-serif");
      label(g, ["乗車口"], BLUE, "#ffffff", 0.74, 0.18, 0.85, 1.34, -0.87, 0, "900 50px 'Noto Sans JP', sans-serif");
      hit(g, 1.9, 1.8, 2.5, 0.2, 0.9, 0);
    },
    sk_ticket(g) { // 特急券（新幹線特急券＋指定席券，放在小展示架上）
      cyl(g, 0.03, 0.04, 0.9, steel, 0, 0.45, 0);
      const s = new THREE.Group(); s.position.set(0, 1.05, 0); s.rotation.x = -0.5; g.add(s);
      rbox(s, 0.95, 0.5, 0.03, 0.01, mat("#ffffff"), 0, 0, 0);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.44), mat("#fff", { map: ticketTex(), e: "#ffffff", ei: 0.3, emap: ticketTex() })); m.position.z = 0.017; s.add(m);
      // 第二張（乗車券）稍微錯開
      const s2 = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), mat("#e8f0fb")); s2.position.set(0.2, 0.86, -0.08); s2.rotation.x = -0.5; g.add(s2);
      hit(g, 1.1, 1.5, 0.7, 0.05, 0.75, 0);
    },
    sk_deck(g) { // デッキ（車廂端部的玄關／通道門）
      const wall = mat("#e6e9ee", { r: 0.6 });
      // 隔間牆（兩側）＋自動滑門
      box(g, 0.08, 1.75, 0.8, wall, 0, 0.88, -1.05);
      box(g, 0.08, 1.75, 0.8, wall, 0, 0.88, 1.05);
      box(g, 0.1, 0.3, W - 0.1, wall, 0, 1.62, 0);
      // 滑門（半開）
      box(g, 0.05, 1.45, 0.62, mat("#cfd6df", { m: 0.3 }), 0.02, 0.73, -0.62);
      box(g, 0.05, 1.45, 0.3, mat("#cfd6df", { m: 0.3 }), 0.02, 0.73, 0.55);
      box(g, 0.02, 0.7, 0.4, mat("#9fc3e6", { t: 0.5 }), 0.05, 1.0, -0.62);
      // デッキ地板
      box(g, 1.1, 0.03, W - 0.2, mat("#8d95a3"), 0.6, 0.02, 0);
      label(g, ["デッキ"], BLUE, "#ffffff", 0.6, 0.16, 0.06, 1.62, 0, PI / 2, "900 52px 'Noto Sans JP', sans-serif");
      hit(g, 1.3, 1.9, W, 0.3, 0.95, 0);
    },
    sk_display(g) { // 電光掲示板（車內上方的 LED 到站顯示）
      box(g, 0.08, 0.36, 1.5, mat("#0b0d10"), 0, 0, 0);
      const t = ledTex();
      plane(g, 1.44, 0.3, t, 0.045, 0, 0, PI / 2, 1.0);
      box(g, 0.04, 0.2, 0.04, steel, 0, 0.26, -0.6); box(g, 0.04, 0.2, 0.04, steel, 0, 0.26, 0.6);
      hit(g, 0.3, 0.6, 1.6, 0, 0.05, 0);
    },
    sk_seat(g) { // 指定席（藍色絨布指定席，兩排）
      seatPair(g, -0.45);
      seatPair(g, 0.6);
      // 座位號碼牌
      label(g, ["11A 指定席"], "#ffffff", BLUE, 0.62, 0.14, 0.72, 1.02, 0.0, PI / 2, "900 44px 'Noto Sans JP', sans-serif");
      hit(g, 1.8, 1.5, 1.3, 0.05, 0.75, 0);
    },
    sk_table(g) { // テーブル（前座椅背放下的小桌板＋駅弁與飲料）
      // 前一座椅背
      const b = rbox(g, 0.12, 0.8, 0.56, 0.04, mat(SEAT, { r: 0.8 }), -0.32, 0.8, 0); b.rotation.z = -0.1;
      rbox(g, 0.14, 0.16, 0.46, 0.05, mat("#e8ecf2"), -0.34, 1.2, 0);
      box(g, 0.46, 0.3, 0.54, mat("#9aa3b0"), -0.32, 0.2, 0);
      // 放下的桌板
      rbox(g, 0.5, 0.025, 0.46, 0.01, mat("#d8c7a6", { r: 0.6 }), 0.0, 0.66, 0);
      // 駅弁
      rbox(g, 0.26, 0.07, 0.2, 0.01, mat("#1d1d1f"), -0.02, 0.71, -0.1);
      box(g, 0.22, 0.01, 0.16, mat("#f4efe2"), -0.02, 0.75, -0.1);
      for (const [dx, dz, c] of [[-0.07, -0.13, "#f2f2ee"], [0.02, -0.08, "#c8642a"], [-0.02, -0.14, "#5a8f3a"], [0.05, -0.13, "#e8c33a"]]) box(g, 0.05, 0.02, 0.04, mat(c), -0.02 + dx, 0.765, -0.1 + dz + 0.1);
      label(g, ["駅弁"], "#c0392b", "#ffffff", 0.16, 0.05, -0.02, 0.756, -0.1, 0, "bold 40px 'Noto Sans JP', sans-serif").rotation.x = -PI / 2;
      // 飲料（罐裝茶）
      cyl(g, 0.035, 0.035, 0.12, mat("#3f8f4a"), 0.1, 0.735, 0.14, 16);
      hit(g, 0.9, 1.4, 0.8, -0.05, 0.7, 0);
    },
    sk_curtain(g) { // カーテン（窗邊窗簾，半拉）
      box(g, 1.1, 0.05, 0.06, steel, 0, 1.12, 0);
      const cl = mat("#c9b79a", { r: 0.9 });
      box(g, 0.36, 0.95, 0.04, cl, -0.36, 0.62, 0.02);
      box(g, 0.22, 0.95, 0.04, cl, 0.44, 0.62, 0.02);
      for (const x of [-0.46, -0.36, -0.26, 0.4, 0.48]) box(g, 0.02, 0.95, 0.012, mat("#b3a184"), x, 0.62, 0.045);
      hit(g, 1.2, 1.2, 0.3, 0, 0.6, 0);
    },
    sk_outlet(g) { // コンセント（窗邊座位下方的電源插座＋充電線）
      rbox(g, 0.04, 0.22, 0.3, 0.01, mat("#f1f2f4"), 0, 0, 0);
      for (const dz of [-0.07, 0.07]) { box(g, 0.01, 0.05, 0.015, dark, 0.022, 0.03, dz - 0.015); box(g, 0.01, 0.05, 0.015, dark, 0.022, 0.03, dz + 0.015); }
      // 插頭與線
      rbox(g, 0.06, 0.07, 0.06, 0.01, mat("#2b2d31"), 0.05, 0.03, -0.07);
      const cable = cyl(g, 0.008, 0.008, 0.5, mat("#f4f4f4"), 0.12, -0.2, 0.05); cable.rotation.x = 0.4;
      label(g, ["コンセント"], "#ffffff", BLUE, 0.36, 0.09, 0.025, -0.17, 0, PI / 2, "bold 40px 'Noto Sans JP', sans-serif");
      hit(g, 0.3, 0.5, 0.5, 0.05, -0.05, 0);
    },
    sk_rack(g) { // 荷物棚（頭頂行李架＋行李箱）
      box(g, 2.4, 0.04, 0.5, mat("#dfe3e8", { m: 0.2 }), 0, 0, 0);
      box(g, 2.4, 0.05, 0.04, steel, 0, 0.08, 0.24);
      for (const x of [-1.1, 0, 1.1]) box(g, 0.04, 0.3, 0.46, steel, x, 0.15, -0.02);
      // 行李
      rbox(g, 0.6, 0.26, 0.36, 0.04, mat("#2f3e5c"), -0.6, 0.15, 0.0);
      rbox(g, 0.5, 0.22, 0.34, 0.04, mat("#c8453a"), 0.35, 0.13, 0.0);
      rbox(g, 0.4, 0.2, 0.3, 0.04, mat("#e0b040"), 0.9, 0.12, 0.0);
      hit(g, 2.5, 0.6, 0.6, 0, 0.15, 0);
    },
    sk_oversize(g) { // 特大荷物スペース（最後排座位後方的大型行李放置區）
      // 隔板
      box(g, 0.06, 1.2, 1.1, mat("#e6e9ee"), -0.55, 0.6, 0);
      box(g, 1.1, 0.03, 1.1, mat("#7d8694"), 0, 0.015, 0);
      // 大型行李箱
      rbox(g, 0.42, 0.8, 0.56, 0.05, mat("#26324a"), -0.2, 0.43, -0.22);
      box(g, 0.44, 0.03, 0.58, mat("#1a2336"), -0.2, 0.6, -0.22);
      for (const dz of [-0.36, -0.08]) cyl(g, 0.04, 0.04, 0.03, dark, -0.2, 0.04, dz, 12).rotation.x = PI / 2;
      rbox(g, 0.36, 0.66, 0.46, 0.05, mat("#b8352c"), 0.25, 0.36, 0.28);
      label(g, ["特大荷物", "スペース"], "#ffffff", BLUE, 0.6, 0.3, -0.51, 0.95, 0, PI / 2, "900 46px 'Noto Sans JP', sans-serif");
      hit(g, 1.2, 1.4, 1.2, 0, 0.7, 0);
    },
    sk_cart(g) { // 車内販売（走道上的販賣推車＋咖啡與零食）
      rbox(g, 0.6, 0.9, 0.95, 0.04, mat("#f0f2f5"), 0, 0.55, 0);
      box(g, 0.62, 0.08, 0.97, blue, 0, 0.72, 0);
      box(g, 0.64, 0.04, 1.0, steel, 0, 1.02, 0);
      for (const dx of [-0.22, 0.22]) for (const dz of [-0.38, 0.38]) { const wh = cyl(g, 0.07, 0.07, 0.04, dark, dx, 0.07, dz, 14); wh.rotation.x = PI / 2; }
      // 咖啡壺
      cyl(g, 0.09, 0.1, 0.26, mat("#c9ced6", { m: 0.6 }), -0.12, 1.17, -0.25, 18);
      // 杯子
      for (let i = 0; i < 3; i++) cyl(g, 0.04, 0.03, 0.08, mat("#ffffff"), 0.12, 1.08, -0.3 + i * 0.12, 12);
      // 零食
      for (let i = 0; i < 3; i++) box(g, 0.16, 0.12, 0.1, mat(["#e8b23a", "#d8553f", "#5a9a4a"][i]), 0.05, 1.1, 0.12 + i * 0.0 + (i - 1) * 0.12);
      label(g, ["車内販売"], BLUE, "#ffffff", 0.56, 0.14, 0, 0.72, 0.49, 0, "900 48px 'Noto Sans JP', sans-serif");
      // 把手
      box(g, 0.04, 0.04, 0.9, steel, -0.36, 1.0, 0);
      hit(g, 0.9, 1.4, 1.1, 0, 0.7, 0);
    },
    sk_toilet(g) { // トイレ（デッキ旁的廁所門＋標示）
      box(g, 0.06, 1.7, 0.8, mat("#d6dbe2"), 0, 0.85, 0);
      box(g, 0.02, 1.6, 0.7, mat("#eef1f5"), 0.035, 0.82, 0);
      box(g, 0.03, 0.04, 0.12, steel, 0.05, 0.85, 0.26);
      const t = canvasTex(200, 260, (c, w, h) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.strokeStyle = BLUE; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
        c.fillStyle = BLUE; c.beginPath(); c.arc(w / 2, 62, 24, 0, PI * 2); c.fill();
        c.fillRect(w / 2 - 26, 92, 52, 70);
        c.fillStyle = BLUED; c.font = "900 52px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("トイレ", w / 2, 210);
      });
      plane(g, 0.3, 0.39, t, 0.05, 1.2, 0, PI / 2, 0.4);
      // 使用中燈
      box(g, 0.02, 0.08, 0.2, mat("#3ad06a", { e: "#2ab85a", ei: 0.8 }), 0.04, 1.55, 0);
      hit(g, 0.3, 1.8, 0.9, 0, 0.9, 0);
    },
  };

  // ---------- 配置 ----------
  // ホーム・乗車口區（月台）
  add("sk_line", "sk_board", 0.75, 0.58, 3.1, 0);
  add("sk_ticket", "sk_board", -2.6, 0.58, 3.6, 0.2);
  // デッキ（車廂 +x 端）
  add("sk_deck", "sk_board", 3.9, 0.72, TZ, 0);
  // 電光掲示板（遠側牆上方，面向走道 +z）
  add("sk_display", "sk_board", 0.4, 2.2, TZ - zf + 0.12, 0);
  // 指定席・座席區
  add("sk_seat", "sk_seat", -2.2, 0.72, TZ - 0.75, 0);
  add("sk_table", "sk_seat", -1.0, 0.72, TZ + 0.75, 0);
  add("sk_curtain", "sk_seat", -2.9, 0.72, TZ - zf + 0.12, 0);
  add("sk_outlet", "sk_seat", -3.25, 1.0, TZ - zf + 0.1, 0);
  // 荷物・車内販売區
  add("sk_rack", "sk_luggage", -1.2, 1.95, TZ - zf + 0.36, 0);
  add("sk_oversize", "sk_luggage", 2.9, 0.72, TZ - 0.7, 0);
  add("sk_cart", "sk_luggage", 1.5, 0.72, TZ + 0.05, 0);
  add("sk_toilet", "sk_luggage", 4.75, 0.72, TZ - 0.95, 0);
  return { rooms, objects, floors, H };
}
