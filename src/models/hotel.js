// 「飯店・住宿 › 🏨 商務飯店」場景 v22：日本商務飯店（東横イン／ドーミーイン風）開放式屋頂剖面。
// 外觀：後牆上方招牌「HOTEL ホテル FRONT DESK」（朝外 +z，總覽由左至右，偏左避免擋鏡頭）。
// 3 個分區：ht_lobby 大廳・櫃檯區（フロント、ルームキー、荷物預かり、エレベーター）、
// ht_room 客房區（ベッド、Wi-Fi、金庫、アメニティ）、
// ht_facility 設施・早餐區（朝食会場、製氷機、コインランドリー、チェックアウト）。
import * as THREE from "three";
import { mat, box, rbox, cyl, sph, tor, cone, hit, canvasTex, tileTex, woodTex } from "./kit.js";
import { textTex } from "./lawson.js";
const PI = Math.PI;
const NAVY = "#1f3358", NAVYD = "#14233f", GOLD = "#c9a24a", CREAM = "#f3eee4";

const plane = (g, w, h, t, x, y, z, ry = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
const flat = (g, w, h, t, x, y, z, rz = 0, ei = 0.3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#fff", { map: t, e: "#ffffff", ei, emap: t })); m.rotation.x = -PI / 2; m.rotation.z = rz; m.position.set(x, y, z); g.add(m); return m; };

function hotelSignTex() {
  return canvasTex(1500, 230, (c, w, h) => {
    c.fillStyle = NAVYD; c.fillRect(0, 0, w, h);
    c.fillStyle = GOLD; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
    c.textBaseline = "middle"; c.textAlign = "left";
    // 小飯店圖示
    c.fillStyle = "#f4efe2"; c.fillRect(40, 50, 150, 140);
    c.fillStyle = NAVY; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c.fillRect(58 + j * 44, 66 + i * 36, 26, 22);
    c.fillStyle = GOLD; c.fillRect(95, 160, 40, 30);
    c.fillStyle = "#ffffff"; c.font = "900 118px Arial, sans-serif"; c.fillText("HOTEL", 225, h / 2 + 4);
    c.fillStyle = "#f4efe2"; c.font = "900 104px 'Noto Sans JP', sans-serif"; c.fillText("ホテル", 640, h / 2 + 4);
    c.fillStyle = GOLD; c.font = "900 64px Arial, sans-serif"; c.fillText("FRONT DESK", 1010, h / 2 + 6);
  });
}
function keyCardTex() {
  return canvasTex(340, 214, (c, w, h) => {
    c.fillStyle = "#f7f3ea"; c.fillRect(0, 0, w, h);
    c.fillStyle = NAVY; c.fillRect(0, 0, w, 70);
    c.fillStyle = GOLD; c.fillRect(0, 70, w, 8);
    c.fillStyle = "#ffffff"; c.font = "900 40px Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("HOTEL", 18, 38);
    c.fillStyle = NAVY; c.font = "900 46px 'Noto Sans JP', sans-serif"; c.fillText("ルームキー", 18, 120);
    c.fillStyle = "#444"; c.font = "bold 34px Arial, sans-serif"; c.fillText("ROOM  805", 18, 172);
    c.fillStyle = GOLD; c.fillRect(250, 110, 64, 50);
  });
}
function wifiCardTex() {
  return canvasTex(300, 200, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2b7fd6"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = "#2b7fd6"; c.font = "900 52px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Wi-Fi", w / 2, 50);
    c.fillStyle = "#222"; c.font = "bold 26px Arial, sans-serif"; c.fillText("ID: hotel-guest", w / 2, 115); c.fillText("PASS: 1234abcd", w / 2, 155);
  });
}

export function buildHotel(root, category) {
  const H = 3.2, floors = {}, rooms = {};
  const F = new THREE.Group(); F.name = "floor-H"; root.add(F); floors.H = F;
  for (const r of category.rooms) { rooms[r.id] = new THREE.Group(); rooms[r.id].name = r.id; F.add(rooms[r.id]); }
  const shadow = (o) => { o.traverse((m) => { if (m.isMesh && !m.userData.hit) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const steel = mat("#b8bec6", { m: 0.7, r: 0.3 }), dark = mat("#2a2e36", { r: 0.6 });
  const wallM = mat(CREAM, { r: 0.85 }), wood = mat("#fff", { map: woodTex("#8a5a34", [1, 1]), r: 0.6 });

  // 地基與地面
  box(root, 14.4, 0.4, 11.4, mat("#2a2e36", { r: 0.8 }), 0, -0.22, 0).receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat("#141a26", { r: 1 })); ground.rotation.x = -PI / 2; ground.position.y = -0.43; ground.receiveShadow = true; root.add(ground);
  // 大廳大理石地板（左）
  box(F, 4.4, 0.08, 10.4, mat("#fff", { map: tileTex("#d9d4cb", "#e6e1d8", "#c2bdb3", 6, [3, 6]) }), -4.4, 0, 0).receiveShadow = true;
  // 客房木地板（中）
  box(F, 4.3, 0.08, 10.4, mat("#fff", { map: woodTex("#b98a58", [2, 5]), r: 0.7 }), -0.05, 0, 0).receiveShadow = true;
  // 設施區磁磚（右）
  box(F, 4.4, 0.08, 10.4, mat("#fff", { map: tileTex("#cfd6dc", "#dbe1e6", "#b3bbc2", 8, [3, 6]) }), 4.3, 0, 0).receiveShadow = true;
  // 後牆
  box(F, 13.6, 2.6, 0.16, wallM, 0, 1.3, -5.55);
  box(F, 13.6, 0.3, 0.18, mat(NAVY), 0, 2.45, -5.54);
  // 左右側牆（低矮剖面）
  box(F, 0.16, 1.4, 10.6, wallM, -6.7, 0.7, -0.1);
  box(F, 0.16, 1.4, 10.6, wallM, 6.7, 0.7, -0.1);
  // 分區隔牆（低矮，看得出三個區域）
  for (const x of [-2.2, 2.1]) { box(F, 0.12, 1.1, 4.2, wallM, x, 0.55, -3.2); box(F, 0.12, 0.5, 3.2, wallM, x, 0.25, 3.4); }
  // 招牌（後牆上方，朝 +z，偏左避免擋鏡頭）
  box(F, 8.6, 1.3, 0.14, mat(NAVYD), -1.8, 3.4, -5.42);
  plane(F, 8.4, 1.2, hotelSignTex(), -1.8, 3.4, -5.34, 0, 0.45);
  for (const x of [-5.6, 2.0]) cyl(F, 0.06, 0.06, 1.4, steel, x, 2.05, -5.45);
  // 客房後牆窗（裝飾）
  box(F, 1.8, 1.1, 0.04, mat("#9cc4e4", { r: 0.2, e: "#6fa3cc", ei: 0.25 }), -0.1, 1.7, -5.45);
  box(F, 1.9, 0.06, 0.06, mat("#ffffff"), -0.1, 1.7, -5.43);
  box(F, 0.06, 1.16, 0.06, mat("#ffffff"), -0.1, 1.7, -5.43);

  const objects = {};
  const add = (id, rid, x, y, z, ry) => { const g = new THREE.Group(); B[id](g); g.position.set(x, y, z); g.rotation.y = ry; g.userData.objId = id; g.userData.room = rid; rooms[rid].add(g); shadow(g); objects[id] = g; return g; };
  const label = (g, lines, bg, fg, w, h, x, y, z, ry = 0, fs = "bold 44px 'Noto Sans JP', sans-serif") => plane(g, w, h, textTex(lines, bg, fg, 320, 90, fs), x, y, z, ry);

  const suitcase = (g, x, y, z, c, s = 1) => {
    rbox(g, 0.42 * s, 0.6 * s, 0.24 * s, 0.04, mat(c, { r: 0.45 }), x, y + 0.3 * s, z);
    box(g, 0.44 * s, 0.03, 0.26 * s, mat("#222"), x, y + 0.3 * s, z);
    tor(g, 0.08 * s, 0.015, mat("#222"), x, y + 0.62 * s, z, PI);
    for (const dx of [-0.14, 0.14]) sph(g, 0.03 * s, dark, x + dx * s, y + 0.02, z + 0.08 * s);
  };

  const B = {
    ht_front(g) { // フロント（木質櫃檯＋店員＋櫃檯鈴＋背後鑰匙格）
      rbox(g, 2.6, 1.05, 0.8, 0.04, wood, 0, 0.53, 0);
      box(g, 2.75, 0.07, 0.95, mat("#3b2a1c", { r: 0.4 }), 0, 1.08, 0);
      box(g, 2.6, 0.12, 0.82, mat(NAVY), 0, 0.12, 0);
      label(g, ["FRONT  フロント"], NAVY, "#ffffff", 1.5, 0.26, 0, 0.72, 0.41, 0, "900 40px 'Noto Sans JP', sans-serif");
      // 櫃檯鈴
      cyl(g, 0.07, 0.08, 0.03, mat(GOLD, { m: 0.8, r: 0.3 }), 0.8, 1.13, 0.15);
      sph(g, 0.06, mat(GOLD, { m: 0.8, r: 0.25 }), 0.8, 1.17, 0.15, 1, 0.7, 1);
      // 螢幕
      box(g, 0.5, 0.34, 0.04, dark, -0.55, 1.32, -0.2);
      box(g, 0.44, 0.28, 0.01, mat("#6fb3e8", { e: "#4a90c8", ei: 0.6 }), -0.55, 1.32, -0.17);
      box(g, 0.06, 0.12, 0.06, dark, -0.55, 1.14, -0.22);
      // 背後鑰匙格
      box(g, 2.2, 1.0, 0.1, wood, 0, 1.75, -0.95);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) box(g, 0.3, 0.32, 0.04, mat("#5a3a22"), -0.8 + i * 0.4, 1.52 + j * 0.44, -0.89);
      // 店員（上半身）
      const clerk = new THREE.Group(); clerk.position.set(0.25, 0, -0.55); g.add(clerk);
      cyl(clerk, 0.2, 0.24, 0.62, mat(NAVY), 0, 1.36, 0);
      box(clerk, 0.1, 0.3, 0.02, mat("#ffffff"), 0, 1.5, 0.21);
      sph(clerk, 0.16, mat("#f1c9a5"), 0, 1.86, 0);
      sph(clerk, 0.165, mat("#2a2018"), 0, 1.92, -0.02, 1, 0.75, 1);
      hit(g, 2.9, 2.3, 1.9, 0, 1.15, -0.3);
    },
    ht_key(g) { // ルームキー（卡片鑰匙，放在小立架上）
      cyl(g, 0.03, 0.04, 0.85, steel, 0, 0.43, 0);
      const s = new THREE.Group(); s.position.set(0, 1.0, 0); s.rotation.x = -0.45; g.add(s);
      rbox(s, 0.62, 0.4, 0.02, 0.01, mat("#f7f3ea"), 0, 0, 0);
      const t = keyCardTex();
      plane(s, 0.58, 0.36, t, 0, 0, 0.012, 0, 0.35);
      // 卡片套
      rbox(g, 0.66, 0.44, 0.015, 0.01, mat(NAVY), 0.25, 0.9, -0.1).rotation.x = -0.45;
      hit(g, 1.0, 1.4, 0.6, 0.05, 0.7, 0);
    },
    ht_luggage(g) { // 荷物預かり（行李推車＋行李箱＋行李寄放櫃檯牌）
      // 推車
      box(g, 1.3, 0.06, 0.75, mat(GOLD, { m: 0.7, r: 0.35 }), 0, 0.22, 0);
      for (const dx of [-0.6, 0.6]) { cyl(g, 0.025, 0.025, 1.3, mat(GOLD, { m: 0.7, r: 0.35 }), dx, 0.88, -0.34); }
      box(g, 1.26, 0.05, 0.05, mat(GOLD, { m: 0.7, r: 0.35 }), 0, 1.52, -0.34);
      for (const dx of [-0.55, 0.55]) for (const dz of [-0.3, 0.3]) { const wh = cyl(g, 0.08, 0.08, 0.05, dark, dx, 0.08, dz, 16); wh.rotation.z = PI / 2; }
      suitcase(g, -0.3, 0.25, 0.02, "#8b2e2e", 1.0);
      suitcase(g, 0.25, 0.25, 0.0, "#2d4f7a", 1.2);
      rbox(g, 0.4, 0.3, 0.3, 0.05, mat("#3d6b4a"), 0.0, 1.1, 0.05);
      // 荷物預かり 立牌
      cyl(g, 0.03, 0.04, 1.2, steel, 1.0, 0.6, 0.55);
      box(g, 0.9, 0.34, 0.04, mat(NAVY), 1.0, 1.3, 0.55);
      label(g, ["荷物預かり"], NAVY, "#ffffff", 0.84, 0.28, 1.0, 1.3, 0.575, 0, "900 46px 'Noto Sans JP', sans-serif");
      hit(g, 2.4, 1.8, 1.3, 0.3, 0.9, 0.1);
    },
    ht_elevator(g) { // エレベーター（不鏽鋼門＋樓層顯示＋呼叫鈕）
      box(g, 1.7, 2.5, 0.14, steel, 0, 1.25, -0.05);
      box(g, 0.66, 2.15, 0.05, mat("#d5dade", { m: 0.8, r: 0.25 }), -0.35, 1.08, 0.04);
      box(g, 0.66, 2.15, 0.05, mat("#d5dade", { m: 0.8, r: 0.25 }), 0.35, 1.08, 0.04);
      box(g, 0.03, 2.15, 0.06, dark, 0, 1.08, 0.05);
      // 樓層顯示
      box(g, 0.5, 0.22, 0.04, dark, 0, 2.32, 0.04);
      const led = canvasTex(200, 90, (c, w, h) => { c.fillStyle = "#0a0c10"; c.fillRect(0, 0, w, h); c.fillStyle = "#ff9a2e"; c.font = "900 64px Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("▲ 8", w / 2, h / 2 + 2); });
      plane(g, 0.44, 0.18, led, 0, 2.32, 0.065, 0, 1.0);
      // 呼叫鈕
      box(g, 0.14, 0.34, 0.03, mat("#8e959d", { m: 0.6 }), 1.0, 1.15, 0.03);
      cyl(g, 0.035, 0.035, 0.02, mat("#ffe08a", { e: "#ffcc55", ei: 0.8 }), 1.0, 1.22, 0.05).rotation.x = PI / 2;
      cyl(g, 0.035, 0.035, 0.02, steel, 1.0, 1.08, 0.05).rotation.x = PI / 2;
      label(g, ["エレベーター"], NAVY, "#ffffff", 1.1, 0.22, 0, 2.62, 0.03, 0, "900 44px 'Noto Sans JP', sans-serif");
      hit(g, 2.0, 2.8, 0.5, 0.1, 1.4, 0);
    },
    ht_bed(g) { // ベッド（白色寢具的商務飯店床＋床頭板＋床頭櫃）
      box(g, 1.5, 0.3, 2.1, wood, 0, 0.2, 0);
      rbox(g, 1.46, 0.26, 2.04, 0.06, mat("#ffffff", { r: 0.9 }), 0, 0.46, 0);
      rbox(g, 1.5, 0.12, 1.35, 0.05, mat("#f7f7f5", { r: 0.95 }), 0, 0.62, 0.32);
      box(g, 1.52, 0.04, 0.3, mat(NAVY), 0, 0.68, 0.82); // 床尾巾（ベッドスロー）
      for (const dx of [-0.36, 0.36]) rbox(g, 0.6, 0.14, 0.38, 0.06, mat("#ffffff"), dx, 0.66, -0.75);
      // 床頭板
      box(g, 1.6, 1.0, 0.1, wood, 0, 0.75, -1.1);
      box(g, 1.5, 0.5, 0.04, mat("#6b4a30"), 0, 0.95, -1.04);
      // 床頭櫃＋檯燈
      box(g, 0.45, 0.5, 0.42, wood, 1.02, 0.25, -0.85);
      cyl(g, 0.03, 0.04, 0.3, steel, 1.02, 0.65, -0.85);
      cyl(g, 0.1, 0.14, 0.18, mat("#fff1cf", { e: "#ffd98a", ei: 0.7 }), 1.02, 0.88, -0.85);
      hit(g, 2.2, 1.4, 2.4, 0.2, 0.7, 0);
    },
    ht_wifi(g) { // Wi-Fi（書桌＋Wi-Fi 路由器＋密碼卡＋筆電）
      box(g, 1.5, 0.06, 0.65, wood, 0, 0.74, 0);
      for (const dx of [-0.68, 0.68]) box(g, 0.06, 0.72, 0.58, wood, dx, 0.37, 0);
      // 椅子
      rbox(g, 0.46, 0.08, 0.44, 0.03, mat(NAVY), 0.1, 0.45, 0.62);
      box(g, 0.46, 0.5, 0.06, mat(NAVY), 0.1, 0.72, 0.82);
      for (const [dx, dz] of [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]]) box(g, 0.04, 0.42, 0.04, dark, 0.1 + dx, 0.21, 0.62 + dz);
      // 路由器
      rbox(g, 0.34, 0.08, 0.22, 0.02, mat("#f2f2f2"), -0.5, 0.81, -0.12);
      for (const dx of [-0.12, 0.12]) { const an = cyl(g, 0.012, 0.012, 0.26, dark, -0.5 + dx, 0.95, -0.2); an.rotation.x = -0.2; }
      sph(g, 0.015, mat("#3ad06a", { e: "#2ab85a", ei: 1 }), -0.6, 0.82, -0.005);
      // Wi-Fi 密碼卡（立著）
      const card = new THREE.Group(); card.position.set(0.5, 0.95, -0.15); card.rotation.x = -0.15; g.add(card);
      rbox(card, 0.42, 0.28, 0.015, 0.005, mat("#ffffff"), 0, 0, 0);
      plane(card, 0.4, 0.26, wifiCardTex(), 0, 0, 0.01, 0, 0.4);
      // 筆電
      rbox(g, 0.5, 0.02, 0.34, 0.005, mat("#c9ced6", { m: 0.5 }), 0.0, 0.78, 0.08);
      const scr = box(g, 0.5, 0.32, 0.015, mat("#c9ced6", { m: 0.5 }), 0.0, 0.93, -0.08); scr.rotation.x = -0.2;
      const scrD = box(g, 0.46, 0.28, 0.005, mat("#7fb6e6", { e: "#5a96cc", ei: 0.6 }), 0.0, 0.93, -0.07); scrD.rotation.x = -0.2;
      hit(g, 1.7, 1.4, 1.6, 0, 0.7, 0.2);
    },
    ht_safe(g) { // 金庫（客房衣櫃裡的電子保險箱，門微開）
      box(g, 0.9, 1.9, 0.6, wood, 0, 0.95, 0); // 衣櫃
      box(g, 0.8, 0.8, 0.04, mat("#7a5234"), 0, 1.45, 0.3);
      // 保險箱本體
      box(g, 0.62, 0.42, 0.46, mat("#3a3f47", { m: 0.4, r: 0.5 }), 0, 0.62, 0.05);
      box(g, 0.5, 0.32, 0.02, mat("#1c1f24"), 0, 0.62, 0.27);
      // 門（往左打開）
      const door = new THREE.Group(); door.position.set(-0.31, 0.62, 0.28); door.rotation.y = -1.1; g.add(door);
      box(door, 0.6, 0.4, 0.04, mat("#4a505a", { m: 0.5, r: 0.4 }), 0.3, 0, 0);
      const kp = canvasTex(200, 140, (c, w, h) => { c.fillStyle = "#2a2e36"; c.fillRect(0, 0, w, h); c.fillStyle = "#9fe8a0"; c.fillRect(20, 12, 160, 30); c.fillStyle = "#cfd4dc"; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c.fillRect(40 + j * 45, 56 + i * 26, 30, 18); });
      plane(door, 0.3, 0.22, kp, 0.3, 0.02, 0.022, 0, 0.6);
      label(g, ["金庫"], "#3a3f47", "#ffffff", 0.4, 0.14, 0, 0.95, 0.31, 0, "900 50px 'Noto Sans JP', sans-serif");
      hit(g, 1.1, 2.0, 1.0, 0, 1.0, 0.1);
    },
    ht_amenity(g) { // アメニティ（備品籃：牙刷、梳子、刮鬍刀、小瓶）
      // 層架
      box(g, 1.2, 0.05, 0.45, wood, 0, 0.8, 0);
      box(g, 1.2, 0.05, 0.45, wood, 0, 1.35, 0);
      for (const dx of [-0.58, 0.58]) box(g, 0.05, 1.4, 0.42, wood, dx, 0.7, 0);
      // 籃子
      rbox(g, 0.8, 0.22, 0.36, 0.03, mat("#d8c39a", { r: 0.9 }), 0, 0.94, 0);
      const items = [["#4aa3df", -0.28], ["#e86a8a", -0.14], ["#f2f2f2", 0.0], ["#6cc08a", 0.14], ["#f0c24a", 0.28]];
      for (const [c, dx] of items) { cyl(g, 0.035, 0.035, 0.26, mat(c), dx, 1.1, 0.02); cyl(g, 0.02, 0.02, 0.05, mat("#ffffff"), dx, 1.25, 0.02); }
      // 上層毛巾
      for (let i = 0; i < 3; i++) rbox(g, 0.34, 0.1, 0.3, 0.03, mat(i % 2 ? "#ffffff" : "#e8eef5"), -0.36 + i * 0.36, 1.43, 0);
      label(g, ["アメニティ"], NAVY, "#ffffff", 0.8, 0.2, 0, 1.62, 0.2, 0, "900 46px 'Noto Sans JP', sans-serif");
      hit(g, 1.3, 1.8, 0.6, 0, 0.9, 0);
    },
    ht_breakfast(g) { // 朝食会場（自助早餐檯＋餐盤＋咖啡機＋招牌）
      rbox(g, 2.6, 0.9, 0.9, 0.03, wood, 0, 0.45, 0);
      box(g, 2.7, 0.06, 1.0, mat("#f4f1ea", { r: 0.4 }), 0, 0.93, 0);
      // 餐盤與食物
      for (let i = 0; i < 3; i++) { cyl(g, 0.22, 0.22, 0.03, mat("#ffffff"), -0.9 + i * 0.55, 0.98, 0.15); }
      sph(g, 0.1, mat("#f5e6b8"), -0.9, 1.03, 0.15, 1, 0.5, 1); // 飯
      for (const dx of [-0.05, 0.08]) sph(g, 0.06, mat("#e8a33a"), -0.35 + dx, 1.02, 0.15, 1.2, 0.6, 1); // 麵包
      sph(g, 0.08, mat("#7fbf4a"), 0.2, 1.02, 0.15, 1, 0.6, 1);
      // 咖啡機
      box(g, 0.42, 0.6, 0.4, mat("#2b2f36", { m: 0.3 }), 0.95, 1.26, -0.15);
      box(g, 0.3, 0.2, 0.02, mat("#111"), 0.95, 1.12, 0.06);
      cyl(g, 0.06, 0.05, 0.12, mat("#ffffff"), 0.95, 1.02, 0.08);
      // 果汁機
      cyl(g, 0.14, 0.14, 0.45, mat("#f2a33a", { t: 0.8 }), 0.45, 1.2, -0.2);
      // 招牌
      box(g, 1.6, 0.4, 0.06, mat(NAVY), 0, 2.25, -0.5);
      label(g, ["朝食会場  BREAKFAST"], NAVY, "#ffffff", 1.5, 0.32, 0, 2.25, -0.46, 0, "900 40px 'Noto Sans JP', sans-serif");
      for (const dx of [-0.7, 0.7]) cyl(g, 0.025, 0.025, 0.5, steel, dx, 1.95, -0.5);
      hit(g, 2.8, 2.5, 1.2, 0, 1.25, 0);
    },
    ht_ice(g) { // 製氷機（走廊的投幣式／免費製冰機）
      rbox(g, 0.9, 1.7, 0.75, 0.04, mat("#dfe3e8", { m: 0.3, r: 0.4 }), 0, 0.85, 0);
      box(g, 0.7, 0.5, 0.03, mat("#2b3140"), 0, 0.95, 0.38);
      box(g, 0.6, 0.08, 0.04, steel, 0, 1.18, 0.4);
      // 冰塊圖示
      const ic = canvasTex(200, 200, (c, w, h) => { c.fillStyle = "#e9f4fb"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a8fd0"; c.font = "900 60px 'Noto Sans JP', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("氷", w / 2, 60); c.strokeStyle = "#7fbde8"; c.lineWidth = 6; c.strokeRect(60, 110, 80, 64); c.beginPath(); c.moveTo(60, 130); c.lineTo(140, 130); c.stroke(); });
      plane(g, 0.5, 0.5, ic, 0, 1.45, 0.38, 0, 0.3);
      // 冰桶
      cyl(g, 0.14, 0.11, 0.22, mat("#ffffff", { t: 0.7 }), 0.62, 0.11, 0.3);
      for (let i = 0; i < 4; i++) box(g, 0.05, 0.05, 0.05, mat("#dff1fb", { t: 0.8 }), 0.56 + (i % 2) * 0.1, 0.22, 0.26 + Math.floor(i / 2) * 0.08);
      hit(g, 1.3, 1.8, 1.0, 0.1, 0.9, 0);
    },
    ht_laundry(g) { // コインランドリー（投幣洗衣機＋烘衣機疊放）
      for (const dx of [-0.5, 0.5]) {
        rbox(g, 0.9, 1.0, 0.8, 0.04, mat("#f4f5f7", { r: 0.4 }), dx, 0.5, 0);
        const d = cyl(g, 0.3, 0.3, 0.04, mat("#9fb3c8", { m: 0.3, r: 0.2 }), dx, 0.48, 0.41, 32); d.rotation.x = PI / 2;
        const ring = tor(g, 0.31, 0.03, steel, dx, 0.48, 0.42);
        box(g, 0.8, 0.14, 0.02, mat("#2b3140"), dx, 0.9, 0.41);
        // 烘衣機（上）
        rbox(g, 0.9, 0.9, 0.8, 0.04, mat("#e6eaee", { r: 0.4 }), dx, 1.46, 0);
        const d2 = cyl(g, 0.27, 0.27, 0.04, mat("#c9b48a", { r: 0.3 }), dx, 1.44, 0.41, 32); d2.rotation.x = PI / 2;
        tor(g, 0.28, 0.03, steel, dx, 1.44, 0.42);
      }
      label(g, ["コインランドリー"], "#2b7fd6", "#ffffff", 1.7, 0.26, 0, 2.05, 0.3, 0, "900 42px 'Noto Sans JP', sans-serif");
      hit(g, 2.0, 2.2, 1.0, 0, 1.1, 0);
    },
    ht_checkout(g) { // チェックアウト（快速退房投卡箱）
      rbox(g, 0.7, 1.1, 0.5, 0.04, mat(NAVY, { r: 0.5 }), 0, 0.55, 0);
      box(g, 0.76, 0.06, 0.56, mat(GOLD, { m: 0.5 }), 0, 1.12, 0);
      box(g, 0.44, 0.04, 0.1, dark, 0, 1.16, 0.05);
      // 插入一半的房卡
      const kc = box(g, 0.3, 0.2, 0.012, mat("#f7f3ea"), 0, 1.26, 0.05); kc.rotation.x = 0.1;
      label(g, ["チェックアウト"], NAVY, "#ffffff", 0.66, 0.18, 0, 0.8, 0.26, 0, "900 38px 'Noto Sans JP', sans-serif");
      label(g, ["EXPRESS"], NAVY, GOLD, 0.5, 0.12, 0, 0.58, 0.26, 0, "900 44px Arial, sans-serif");
      hit(g, 0.9, 1.5, 0.7, 0, 0.75, 0);
    },
  };

  // ---------- 配置 ----------
  // 大廳・櫃檯區（左）
  add("ht_front", "ht_lobby", -4.4, 0.04, -4.3, 0);
  add("ht_key", "ht_lobby", -3.0, 0.04, -2.6, 0.3);
  add("ht_luggage", "ht_lobby", -5.2, 0.04, 1.2, 0.2);
  add("ht_elevator", "ht_lobby", -4.4, 0.04, 4.2, 0);
  // 客房區（中）
  add("ht_bed", "ht_room", -0.3, 0.04, -2.6, 0);
  add("ht_wifi", "ht_room", -0.1, 0.04, 1.2, 0);
  add("ht_safe", "ht_room", 1.45, 0.04, -3.9, 0);
  add("ht_amenity", "ht_room", -1.55, 0.04, 3.6, 0);
  // 設施・早餐區（右）
  add("ht_breakfast", "ht_facility", 3.0, 0.04, -4.3, 0);
  add("ht_ice", "ht_facility", 5.0, 0.04, -1.3, -0.4);
  add("ht_laundry", "ht_facility", 3.6, 0.04, 1.2, 0);
  add("ht_checkout", "ht_facility", 5.4, 0.04, 3.6, -0.3);
  return { rooms, objects, floors, H };
}
