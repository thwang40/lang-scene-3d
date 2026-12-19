// 可重用的低面數 3D 小人角色（約 1.40m @ scale 0.88，配合房屋比例，正面朝 +z，腳底踩 y=0）。
// 僅在動畫播放時加入 scene，結束時呼叫 dispose() 移除，不影響 meshRoom 射線點擊與高亮。
import * as THREE from "three";
import { mat, rbox, cyl, sph } from "./kit.js";

export function createActor(opts = {}) {
  const shirtCol = opts.shirtColor || opts.shirt || "#3d8b85";
  const pantsCol = opts.pantsColor || opts.pants || "#3a4d63";
  const hairCol = opts.hairColor || opts.hair || "#3b2a20";
  const shoeCol = opts.shoes || "#4a3728";
  const skinCol = opts.skin || "#f3c9a8";

  const mShirt = mat(shirtCol, { r: 0.85 });
  const mCollar = mat("#f5efe6", { r: 0.85 });
  const mPants = mat(pantsCol, { r: 0.9 });
  const mHair = mat(hairCol, { r: 0.75 });
  const mShoe = mat(shoeCol, { r: 0.65 });
  const mSole = mat("#ece9e2", { r: 0.85 });
  const mSkin = mat(skinCol, { r: 0.7 });
  const mEye = mat("#1e1e24", { r: 0.3 });
  const mCheek = mat("#e8968a", { r: 0.85 });

  const group = new THREE.Group();
  group.userData.isActor = true;
  const sc = opts.scale ?? 0.88;
  group.scale.setScalar(sc);
  const body = new THREE.Group();
  group.add(body);

  // Hips / pelvis (y = 0.67..0.81)
  rbox(body, 0.31, 0.14, 0.19, 0.045, mPants, 0, 0.74, 0);

  // Legs (hip pivot at y = 0.72, foot sole touches y = 0)
  const makeLeg = (sx) => {
    const hip = new THREE.Group();
    hip.position.set(sx * 0.092, 0.72, 0);
    body.add(hip);
    rbox(hip, 0.125, 0.36, 0.135, 0.04, mPants, 0, -0.18, 0);
    const knee = new THREE.Group();
    knee.position.set(0, -0.35, 0);
    hip.add(knee);
    rbox(knee, 0.11, 0.31, 0.118, 0.035, mPants, 0, -0.155, 0);
    rbox(knee, 0.118, 0.055, 0.21, 0.025, mShoe, 0, -0.325, 0.038);
    rbox(knee, 0.12, 0.02, 0.215, 0.008, mSole, 0, -0.36, 0.038);
    return { hip, knee };
  };
  const L = makeLeg(-1), R = makeLeg(1);

  // Torso (pivot at y = 0.79)
  const torso = new THREE.Group();
  torso.position.set(0, 0.79, 0);
  body.add(torso);
  rbox(torso, 0.35, 0.44, 0.20, 0.06, mShirt, 0, 0.22, 0);
  cyl(torso, 0.072, 0.088, 0.04, mCollar, 0, 0.44, 0, 14);

  // Head (pivot at y = 0.45 on torso -> local y = 1.24)
  const head = new THREE.Group();
  head.position.set(0, 0.45, 0);
  torso.add(head);
  cyl(head, 0.044, 0.052, 0.08, mSkin, 0, 0.035, 0, 12);
  sph(head, 0.135, mSkin, 0, 0.185, 0);
  // Hair cap + bangs
  sph(head, 0.144, mHair, 0, 0.21, -0.016, 1.03, 0.95, 1.04);
  rbox(head, 0.21, 0.06, 0.08, 0.025, mHair, 0, 0.28, 0.075);
  // Face (+z)
  sph(head, 0.017, mEye, -0.046, 0.19, 0.124);
  sph(head, 0.017, mEye, 0.046, 0.19, 0.124);
  sph(head, 0.022, mCheek, -0.074, 0.16, 0.112, 1, 0.65, 0.4);
  sph(head, 0.022, mCheek, 0.074, 0.16, 0.112, 1, 0.65, 0.4);
  sph(head, 0.013, mSkin, 0, 0.17, 0.136);

  // Arms (shoulder pivot at y = 0.40 on torso -> local y = 1.19)
  const makeArm = (sx) => {
    const sh = new THREE.Group();
    sh.position.set(sx * 0.215, 0.40, 0);
    torso.add(sh);
    sph(sh, 0.054, mShirt, 0, 0, 0);
    cyl(sh, 0.052, 0.046, 0.24, mShirt, 0, -0.115, 0, 12);
    sph(sh, 0.044, mSkin, 0, -0.23, 0);
    const el = new THREE.Group();
    el.position.set(0, -0.23, 0);
    sh.add(el);
    cyl(el, 0.042, 0.036, 0.21, mSkin, 0, -0.105, 0, 12);
    sph(el, 0.042, mSkin, 0, -0.22, 0);
    const hand = new THREE.Group();
    hand.position.set(0, -0.22, 0);
    el.add(hand);
    return { sh, el, hand };
  };
  const LA = makeArm(-1), RA = makeArm(1);

  function resetPose() {
    body.position.set(0, 0, 0);
    body.rotation.set(0, 0, 0);
    torso.rotation.set(0, 0, 0);
    head.rotation.set(0, 0, 0);
    for (const x of [L.hip, L.knee, R.hip, R.knee, LA.sh, LA.el, RA.sh, RA.el]) x.rotation.set(0, 0, 0);
  }

  function setWalk(phase, amp = 1, { lockRightArm = false } = {}) {
    const s = Math.sin(phase) * amp;
    L.hip.rotation.x = s * 0.52;
    R.hip.rotation.x = -s * 0.52;
    L.knee.rotation.x = Math.max(0, -s) * 0.55;
    R.knee.rotation.x = Math.max(0, s) * 0.55;
    LA.sh.rotation.x = -s * 0.42;
    LA.el.rotation.x = -0.2 * amp - Math.max(0, s) * 0.25;
    if (!lockRightArm) {
      RA.sh.rotation.x = s * 0.42;
      RA.el.rotation.x = -0.2 * amp - Math.max(0, -s) * 0.25;
    }
    body.position.y = Math.abs(Math.sin(phase)) * 0.028 * amp;
    torso.rotation.y = s * 0.07;
  }

  function setRun(phase, amp = 1) {
    const s = Math.sin(phase) * amp;
    L.hip.rotation.x = s * 0.85;
    R.hip.rotation.x = -s * 0.85;
    L.knee.rotation.x = (0.25 + Math.max(0, -s) * 0.95) * amp;
    R.knee.rotation.x = (0.25 + Math.max(0, s) * 0.95) * amp;
    LA.sh.rotation.x = -s * 0.75 - 0.15 * amp;
    RA.sh.rotation.x = s * 0.75 - 0.15 * amp;
    LA.el.rotation.x = -1.25 * amp;
    RA.el.rotation.x = -1.25 * amp;
    torso.rotation.x = 0.16 * amp;
    torso.rotation.y = s * 0.1;
    body.position.y = Math.abs(Math.sin(phase)) * 0.06 * amp;
  }

  function setSit(depth = 1, lean = 0) {
    L.hip.rotation.x = -1.48 * depth;
    R.hip.rotation.x = -1.48 * depth;
    L.knee.rotation.x = 1.48 * depth;
    R.knee.rotation.x = 1.48 * depth;
    body.position.y = -0.32 * depth;
    torso.rotation.x = lean;
    LA.sh.rotation.x = -0.35 * depth;
    RA.sh.rotation.x = -0.35 * depth;
    LA.el.rotation.x = -0.55 * depth;
    RA.el.rotation.x = -0.55 * depth;
  }

  function setLie(breathe = 0) {
    body.rotation.x = -Math.PI / 2;
    body.position.y = 0.14;
    LA.sh.rotation.z = -0.18;
    RA.sh.rotation.z = 0.18;
    LA.el.rotation.x = -0.25;
    RA.el.rotation.x = -0.25;
    torso.rotation.x = breathe * 0.03;
  }

  function setReach(side = "R", raise = 1.15, forward = 0.35, spread = 0) {
    const arm = side === "L" ? LA : RA;
    const sgn = side === "L" ? 1 : -1;
    arm.sh.rotation.x = -raise;
    arm.sh.rotation.z = sgn * spread;
    arm.el.rotation.x = -forward;
  }

  function setBothReach(raise = 1.1, forward = 0.35, spread = 0.12) {
    setReach("L", raise, forward, spread);
    setReach("R", raise, forward, spread);
  }

  function setScrub(phase, side = "R", amp = 1) {
    const s = Math.sin(phase) * amp;
    const arm = side === "L" ? LA : RA;
    const sgn = side === "L" ? 1 : -1;
    arm.sh.rotation.x = -1.05 + s * 0.28;
    arm.sh.rotation.z = sgn * (0.18 + Math.cos(phase) * 0.14 * amp);
    arm.el.rotation.x = -0.75 - Math.abs(s) * 0.2;
    torso.rotation.y = s * 0.08;
  }

  function setSweep(phase, amp = 1) {
    const s = Math.sin(phase) * amp;
    torso.rotation.x = 0.16 * amp;
    torso.rotation.y = s * 0.22;
    LA.sh.rotation.x = -0.85 - s * 0.25;
    RA.sh.rotation.x = -0.95 + s * 0.25;
    LA.sh.rotation.z = 0.22;
    RA.sh.rotation.z = -0.22;
    LA.el.rotation.x = -0.55;
    RA.el.rotation.x = -0.55;
  }

  function setPray(bow = 1) {
    torso.rotation.x = 0.24 * bow;
    head.rotation.x = 0.28 * bow;
    LA.sh.rotation.x = -0.95 * bow;
    RA.sh.rotation.x = -0.95 * bow;
    LA.sh.rotation.z = 0.42 * bow;
    RA.sh.rotation.z = -0.42 * bow;
    LA.el.rotation.x = -1.25 * bow;
    RA.el.rotation.x = -1.25 * bow;
  }

  function setCrouch(depth = 1) {
    L.hip.rotation.x = -1.05 * depth;
    R.hip.rotation.x = -1.05 * depth;
    L.knee.rotation.x = 1.65 * depth;
    R.knee.rotation.x = 1.65 * depth;
    body.position.y = -0.26 * depth;
    torso.rotation.x = 0.38 * depth;
  }

  function setClimb(phase, amp = 1) {
    const s = Math.sin(phase) * amp;
    L.hip.rotation.x = -0.55 + s * 0.55;
    R.hip.rotation.x = -0.55 - s * 0.55;
    L.knee.rotation.x = 0.75 - s * 0.5;
    R.knee.rotation.x = 0.75 + s * 0.5;
    LA.sh.rotation.x = -1.55 - s * 0.55;
    RA.sh.rotation.x = -1.55 + s * 0.55;
    LA.el.rotation.x = -0.75;
    RA.el.rotation.x = -0.75;
  }

  function dispose() {
    group.removeFromParent();
    const geos = new Set(), mats = new Set();
    group.traverse((o) => {
      if (o.isMesh) {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
      }
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  }

  return {
    group, body, torso, head,
    leftLeg: L.hip, leftKnee: L.knee, rightLeg: R.hip, rightKnee: R.knee,
    leftArm: LA.sh, leftElbow: LA.el, leftHand: LA.hand,
    rightArm: RA.sh, rightElbow: RA.el, rightHand: RA.hand,
    resetPose, setWalk, setRun, setSit, setLie, setReach, setBothReach,
    setScrub, setSweep, setPray, setCrouch, setClimb, dispose,
  };
}
