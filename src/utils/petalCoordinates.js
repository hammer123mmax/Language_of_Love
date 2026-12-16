import * as THREE from 'three';

export const TOTAL_PARTICLES = 22186;
export const PETAL_PARTICLES = 19500;
export const STEM_LEAF_PARTICLES = 2686;

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const NUM_PETALS = 42;
const HERO_WORD_INDEX = 11200;

/**
 * Deterministic PRNG for reproducible 3D particle placement.
 */
function createRng(seed = 20260417) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function evalCubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  return uu * u * p0 + 3 * uu * t * p1 + 3 * u * tt * p2 + tt * t * p3;
}

/**
 * Evaluates a point on petal `petalIdx` at normalized coordinates
 * u in [-1, 1] (width), v in [0, 1] (base to tip), and bloomAmount in [0, 1].
 */
function evalPetalPoint(petalIdx, u, v, bloomAmount, out) {
  const layerT = petalIdx / (NUM_PETALS - 1);
  const azimuth = petalIdx * GOLDEN_ANGLE + Math.sin(petalIdx * 1.37) * 0.055;

  const r0 = 0.055 + 0.58 * Math.pow(layerT, 1.18);
  const y0 = 0.44 * (1.0 - layerT) + 0.02;

  const length = 1.32 + 2.75 * Math.pow(layerT, 0.74);
  const halfWidth = 0.46 + 1.16 * Math.pow(layerT, 0.68);

  // Rose/lotus petal width profile along v (base -> rounded apex)
  const vClamped = clamp(v, 0, 1);
  const widthProfile =
    Math.sin(Math.pow(vClamped, 0.72) * Math.PI) * (0.62 + 0.48 * vClamped) +
    0.045 * (1.0 - vClamped);

  const budTilt = 0.04 + 0.30 * Math.pow(layerT, 0.92);
  const bloomTilt = 0.12 + 1.16 * Math.pow(layerT, 0.85);
  const tilt = lerp(budTilt, bloomTilt, bloomAmount);

  const baseAngle = tilt * lerp(0.45, 0.60, bloomAmount);
  const midAngle = tilt + lerp(-0.22 * (1.0 - layerT * 0.4), 0.12 * layerT, bloomAmount);
  const tipAngle =
    tilt + lerp(-0.44 * (1.0 - layerT * 0.25), 0.24 * (0.35 + 0.65 * layerT), bloomAmount);

  const r1 = r0 + length * 0.38 * Math.sin(baseAngle);
  const y1 = y0 + length * 0.38 * Math.cos(baseAngle);

  const r2 = r0 + length * 0.75 * Math.sin(midAngle);
  const y2 = y0 + length * 0.75 * Math.cos(midAngle);

  const tipReach = length * (0.94 + 0.12 * bloomAmount * layerT);
  const r3 = r0 + tipReach * Math.sin(tipAngle);
  const y3 = y0 + tipReach * Math.cos(tipAngle) - 0.04 * bloomAmount * layerT;

  const rSpine = evalCubicBezier(r0, r1, r2, r3, vClamped);
  const ySpine = evalCubicBezier(y0, y1, y2, y3, vClamped);

  const wrapDenominator = Math.max(0.42, rSpine + 0.45);
  const maxWrap = lerp(1.38, 0.95, layerT);
  const wrapSpan = Math.min(maxWrap, (widthProfile * halfWidth) / wrapDenominator);

  // Subtle spiral twist on inner rose heart petals
  const spiralTwist = (1.0 - layerT) * vClamped * lerp(0.42, 0.26, bloomAmount);
  const phi = azimuth + u * wrapSpan + spiralTwist;

  // Transverse petal cupping (belly curves outward, margins curl inward)
  const cupStrength = (0.11 + 0.16 * Math.sin(vClamped * Math.PI)) * (0.5 + 0.5 * layerT);
  const cupOffset = (1.0 - u * u) * cupStrength;

  // Delicate organic margin ruffle near outer edge
  const ruffleAmp = Math.pow(vClamped, 1.8) * bloomAmount * (0.35 + 0.65 * layerT);
  const ruffleY = 0.05 * Math.sin(u * Math.PI * 2.4 + petalIdx * 1.9) * ruffleAmp;
  const ruffleR = 0.04 * Math.cos(u * Math.PI * 2.0 + petalIdx * 1.3) * ruffleAmp;

  const radius = Math.max(0.02, rSpine + cupOffset + ruffleR);
  out.set(radius * Math.cos(phi), ySpine + ruffleY, radius * Math.sin(phi));
  return out;
}

const _pA = new THREE.Vector3();
const _pB = new THREE.Vector3();
const _tU = new THREE.Vector3();
const _tV = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _rotMat = new THREE.Matrix4();

/**
 * Builds an orientation quaternion from surface tangents so local +X lies along
 * tangentU, local +Y along orthogonalized tangentV, and +Z along their normal.
 */
function buildTangentQuaternion(tangentU, tangentV, outQuat) {
  _tU.copy(tangentU);
  if (_tU.lengthSq() < 1e-8) _tU.set(1, 0, 0);
  _tU.normalize();

  // Gram-Schmidt orthogonalization for crisp orthogonal basis
  _tV.copy(tangentV).addScaledVector(_tU, -tangentV.dot(_tU));
  if (_tV.lengthSq() < 1e-8) {
    _tV.set(0, 1, 0);
    _tV.addScaledVector(_tU, -_tV.dot(_tU));
  }
  _tV.normalize();

  _normal.crossVectors(_tU, _tV);
  if (_normal.lengthSq() < 1e-8) _normal.set(0, 0, 1);
  _normal.normalize();

  _rotMat.makeBasis(_tU, _tV, _normal);
  outQuat.setFromRotationMatrix(_rotMat);
  return outQuat;
}

function evalPetalFrame(petalIdx, u, v, bloomAmount, outPos, outQuat) {
  evalPetalPoint(petalIdx, u, v, bloomAmount, outPos);

  const epsU = 0.02;
  const epsV = 0.015;
  const u0 = clamp(u - epsU, -1, 1);
  const u1 = clamp(u + epsU, -1, 1);
  const v0 = clamp(v - epsV, 0, 1);
  const v1 = clamp(v + epsV, 0, 1);

  evalPetalPoint(petalIdx, u0, v, bloomAmount, _pA);
  evalPetalPoint(petalIdx, u1, v, bloomAmount, _pB);
  _tU.subVectors(_pB, _pA);

  evalPetalPoint(petalIdx, u, v0, bloomAmount, _pA);
  evalPetalPoint(petalIdx, u, v1, bloomAmount, _pB);
  _tV.subVectors(_pB, _pA);

  buildTangentQuaternion(_tU, _tV, outQuat);
}

function evalStemCenter(s, out) {
  const y = -6.8 * s;
  const x = 0.34 * Math.sin(s * Math.PI * 1.22) - 0.14 * s;
  const z = 0.19 * Math.sin(s * Math.PI * 1.75 + 0.55);
  return out.set(x, y, z);
}

function evalLeafPoint(attachS, azimuth, length, maxWidth, u, v, out) {
  const base = evalStemCenter(attachS, new THREE.Vector3());
  const dirX = Math.cos(azimuth);
  const dirZ = Math.sin(azimuth);
  const sideX = -dirZ;
  const sideZ = dirX;

  const vClamped = clamp(v, 0, 1);
  // Pointed rose-leaf silhouette
  const profile = Math.sin(Math.pow(vClamped, 0.65) * Math.PI) * (0.88 + 0.25 * (1 - vClamped));
  const lateral = u * maxWidth * profile;

  // Graceful outward arch with subtle droop near tip
  const reach = vClamped * length;
  const archY =
    0.28 * Math.sin(vClamped * Math.PI * 0.85) -
    0.58 * Math.pow(vClamped, 1.85) +
    Math.abs(u) * 0.14 * Math.sin(vClamped * Math.PI);

  const serration = 0.028 * Math.sin(vClamped * Math.PI * 8.0) * Math.abs(u);

  out.set(
    base.x + dirX * reach + sideX * (lateral + serration * Math.sign(u || 1)),
    base.y + archY,
    base.z + dirZ * reach + sideZ * (lateral + serration * Math.sign(u || 1))
  );
  return out;
}

function evalSepalPoint(sepalIdx, u, v, bloomAmount, out) {
  const azimuth = (sepalIdx / 5) * Math.PI * 2 + 0.35;
  const vClamped = clamp(v, 0, 1);
  const length = 1.15;
  const maxWidth = 0.28;

  const profile = Math.sin(Math.pow(vClamped, 0.6) * Math.PI) * (1.0 - 0.35 * vClamped);
  const tilt = lerp(0.55, 1.68, bloomAmount);
  const reach = 0.28 + vClamped * length * Math.sin(tilt);
  const y = 0.08 + vClamped * length * Math.cos(tilt) - 0.24 * Math.pow(vClamped, 2.0) * bloomAmount;

  const dirX = Math.cos(azimuth);
  const dirZ = Math.sin(azimuth);
  const sideX = -dirZ;
  const sideZ = dirX;
  const lat = u * maxWidth * profile;

  out.set(dirX * reach + sideX * lat, y, dirZ * reach + sideZ * lat);
  return out;
}

/**
 * Computes rich crimson -> rose pink -> magenta -> soft white petal colors
 * in linear RGB space.
 */
function computePetalColor(layerT, u, v, randVal, outColor) {
  const deepCrimson = new THREE.Color(0x8c0b34);
  const richMagenta = new THREE.Color(0xd61c63);
  const rosePink = new THREE.Color(0xf65394);
  const softBlush = new THREE.Color(0xffb4d2);
  const pearlTip = new THREE.Color(0xfff1f7);

  // Base longitudinal transition along petal
  const innerBias = 1.0 - layerT * 0.55;
  const tMid = clamp(v * 1.15 - innerBias * 0.18, 0, 1);

  if (tMid < 0.36) {
    outColor.copy(deepCrimson).lerp(richMagenta, tMid / 0.36);
  } else if (tMid < 0.72) {
    outColor.copy(richMagenta).lerp(rosePink, (tMid - 0.36) / 0.36);
  } else {
    outColor.copy(rosePink).lerp(softBlush, (tMid - 0.72) / 0.28);
  }

  // Luminous soft-white tip and edge rim highlight
  const edgeProximity = clamp((Math.abs(u) - 0.45) / 0.55, 0, 1);
  const tipProximity = clamp((v - 0.72) / 0.28, 0, 1);
  const rimHighlight = clamp(tipProximity * 0.78 + edgeProximity * tipProximity * 0.45, 0, 1);
  outColor.lerp(pearlTip, rimHighlight * (0.45 + 0.55 * layerT));

  // Subtle organic luminance jitter per word
  const lumBoost = 0.94 + randVal * 0.18;
  outColor.multiplyScalar(lumBoost);
}

/**
 * Generates all 22,186 instance attributes for the flower + stem + leaves.
 */
export function generateFlowerParticles(regions) {
  const rng = createRng(11722186);
  const langCount = regions.length;
  const czechIdx = regions.findIndex((r) => r.lang.toLowerCase() === 'czech');
  let heroMeta = null;

  const cloudPos = new Float32Array(TOTAL_PARTICLES * 3);
  const budPos = new Float32Array(TOTAL_PARTICLES * 3);
  const targetPos = new Float32Array(TOTAL_PARTICLES * 3);
  const budQuat = new Float32Array(TOTAL_PARTICLES * 4);
  const targetQuat = new Float32Array(TOTAL_PARTICLES * 4);
  const colors = new Float32Array(TOTAL_PARTICLES * 3);
  const uvBounds = new Float32Array(TOTAL_PARTICLES * 4);
  const meta = new Float32Array(TOTAL_PARTICLES * 4);

  // Allocate 19,500 petal particles proportionally to petal surface area
  const weights = [];
  let weightSum = 0;
  for (let p = 0; p < NUM_PETALS; p++) {
    const t = p / (NUM_PETALS - 1);
    const w = 0.44 + 1.18 * Math.pow(t, 0.85);
    weights.push(w);
    weightSum += w;
  }

  const petalCounts = weights.map((w) => Math.floor((w / weightSum) * PETAL_PARTICLES));
  let assigned = petalCounts.reduce((a, b) => a + b, 0);
  for (let p = NUM_PETALS - 1; assigned < PETAL_PARTICLES; p = (p - 1 + NUM_PETALS) % NUM_PETALS) {
    petalCounts[p]++;
    assigned++;
  }

  const posBuf = new THREE.Vector3();
  const quatBuf = new THREE.Quaternion();
  const colorBuf = new THREE.Color();

  const deepEmerald = new THREE.Color(0x0b7d4b);
  const glowingEmerald = new THREE.Color(0x1cd47e);
  const mintHighlight = new THREE.Color(0x88ffd0);

  let idx = 0;

  const writeCommonAttributes = (index, isStem, orderVal, quadHeight, langIdx) => {
    // Swirling 3D nebula cloud initial position
    const cloudAngle = rng() * Math.PI * 2;
    const cloudRadius = 5.5 + Math.pow(rng(), 0.72) * 14.5;
    const cloudHeight = (rng() - 0.5) * 12.0 + (isStem ? -2.2 : 1.0);

    cloudPos[index * 3 + 0] = Math.cos(cloudAngle) * cloudRadius;
    cloudPos[index * 3 + 1] = cloudHeight;
    cloudPos[index * 3 + 2] = Math.sin(cloudAngle) * cloudRadius;

    const r = regions[langIdx];
    uvBounds[index * 4 + 0] = r.uOffset;
    uvBounds[index * 4 + 1] = r.vOffset;
    uvBounds[index * 4 + 2] = r.uScale;
    uvBounds[index * 4 + 3] = r.vScale;

    meta[index * 4 + 0] = quadHeight;
    meta[index * 4 + 1] = r.aspect;
    meta[index * 4 + 2] = rng(); // phase / stagger seed
    meta[index * 4 + 3] = isStem ? 2.0 + clamp(orderVal, 0, 0.999) : clamp(orderVal, 0, 0.999);
  };

  // 1. Petals (19,500 particles, ordered inner -> outer)
  for (let p = 0; p < NUM_PETALS; p++) {
    const count = petalCounts[p];
    const layerT = p / (NUM_PETALS - 1);

    // Stratified rows along v so typography distributes evenly over petal area
    const rows = Math.max(10, Math.round(Math.sqrt(count * 1.45)));
    let placed = 0;

    for (let r = 0; r < rows && placed < count; r++) {
      const vBase = (r + 0.5) / rows;
      const wWeight = 0.25 + 0.95 * Math.sin(Math.pow(vBase, 0.72) * Math.PI);
      const remainingRows = rows - r;
      const colsTarget =
        r === rows - 1
          ? count - placed
          : Math.max(1, Math.round(((count - placed) / remainingRows) * (0.55 + 0.75 * wWeight)));
      const cols = Math.min(count - placed, colsTarget);

      for (let c = 0; c < cols; c++) {
        const uJitter = (rng() - 0.5) * (1.5 / Math.max(2, cols));
        const vJitter = (rng() - 0.5) * (0.85 / rows);
        const u = clamp(-0.96 + (2 * 0.96 * (c + 0.5)) / cols + uJitter, -0.98, 0.98);
        const v = clamp(vBase + vJitter, 0.04, 0.99);

        // Bud state (bloomAmount = 0.03)
        evalPetalFrame(p, u, v, 0.03, posBuf, quatBuf);
        budPos[idx * 3 + 0] = posBuf.x;
        budPos[idx * 3 + 1] = posBuf.y;
        budPos[idx * 3 + 2] = posBuf.z;
        budQuat[idx * 4 + 0] = quatBuf.x;
        budQuat[idx * 4 + 1] = quatBuf.y;
        budQuat[idx * 4 + 2] = quatBuf.z;
        budQuat[idx * 4 + 3] = quatBuf.w;

        // Full bloom state (bloomAmount = 1.0)
        evalPetalFrame(p, u, v, 1.0, posBuf, quatBuf);
        targetPos[idx * 3 + 0] = posBuf.x;
        targetPos[idx * 3 + 1] = posBuf.y;
        targetPos[idx * 3 + 2] = posBuf.z;
        targetQuat[idx * 4 + 0] = quatBuf.x;
        targetQuat[idx * 4 + 1] = quatBuf.y;
        targetQuat[idx * 4 + 2] = quatBuf.z;
        targetQuat[idx * 4 + 3] = quatBuf.w;

        computePetalColor(layerT, u, v, rng(), colorBuf);
        const isHero = idx === HERO_WORD_INDEX;
        if (isHero) {
          colorBuf.lerp(new THREE.Color(0xfff6fa), 0.58).multiplyScalar(1.14);
        }
        colors[idx * 3 + 0] = colorBuf.r;
        colors[idx * 3 + 1] = colorBuf.g;
        colors[idx * 3 + 2] = colorBuf.b;

        const rawLangIdx = (idx + Math.floor(rng() * 13)) % langCount;
        const langIdx = isHero && czechIdx >= 0 ? czechIdx : rawLangIdx;
        const heightJitter = 0.9 + rng() * 0.24;
        const quadHeight = isHero ? 0.132 : (0.072 + 0.042 * layerT) * heightJitter;
        writeCommonAttributes(idx, false, layerT, quadHeight, langIdx);

        if (isHero) {
          const h3 = idx * 3;
          const h4 = idx * 4;
          heroMeta = {
            index: idx,
            order: meta[h4 + 3],
            budPos: new THREE.Vector3(budPos[h3], budPos[h3 + 1], budPos[h3 + 2]),
            targetPos: new THREE.Vector3(targetPos[h3], targetPos[h3 + 1], targetPos[h3 + 2]),
            budQuat: new THREE.Quaternion(budQuat[h4], budQuat[h4 + 1], budQuat[h4 + 2], budQuat[h4 + 3]),
            targetQuat: new THREE.Quaternion(targetQuat[h4], targetQuat[h4 + 1], targetQuat[h4 + 2], targetQuat[h4 + 3]),
          };
        }

        idx++;
        placed++;
      }
    }
  }

  // 2. Calyx Sepals (180 particles) + Stem (1,506 particles) + 2 Leaves (500 + 500 particles) = 2,686
  const CALYX_COUNT = 180;
  const LEAF_COUNT = 500;
  const STEM_TUBE_COUNT = STEM_LEAF_PARTICLES - CALYX_COUNT - LEAF_COUNT * 2; // 1506

  // 2a. Calyx sepals under petals
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  for (let i = 0; i < CALYX_COUNT; i++) {
    const sepalIdx = i % 5;
    const u = (rng() - 0.5) * 1.9;
    const v = 0.08 + rng() * 0.9;

    evalSepalPoint(sepalIdx, u, v, 0.05, posBuf);
    budPos[idx * 3 + 0] = posBuf.x;
    budPos[idx * 3 + 1] = posBuf.y;
    budPos[idx * 3 + 2] = posBuf.z;

    evalSepalPoint(sepalIdx, u, v, 1.0, posBuf);
    targetPos[idx * 3 + 0] = posBuf.x;
    targetPos[idx * 3 + 1] = posBuf.y;
    targetPos[idx * 3 + 2] = posBuf.z;

    evalSepalPoint(sepalIdx, clamp(u + 0.03, -1, 1), v, 1.0, tmpB);
    evalSepalPoint(sepalIdx, clamp(u - 0.03, -1, 1), v, 1.0, tmpA);
    _tU.subVectors(tmpB, tmpA);
    evalSepalPoint(sepalIdx, u, clamp(v + 0.03, 0, 1), 1.0, tmpB);
    evalSepalPoint(sepalIdx, u, clamp(v - 0.03, 0, 1), 1.0, tmpA);
    _tV.subVectors(tmpB, tmpA);
    buildTangentQuaternion(_tU, _tV, quatBuf);

    budQuat[idx * 4 + 0] = quatBuf.x;
    budQuat[idx * 4 + 1] = quatBuf.y;
    budQuat[idx * 4 + 2] = quatBuf.z;
    budQuat[idx * 4 + 3] = quatBuf.w;
    targetQuat[idx * 4 + 0] = quatBuf.x;
    targetQuat[idx * 4 + 1] = quatBuf.y;
    targetQuat[idx * 4 + 2] = quatBuf.z;
    targetQuat[idx * 4 + 3] = quatBuf.w;

    colorBuf.copy(deepEmerald).lerp(glowingEmerald, 0.35 + 0.65 * v);
    colorBuf.lerp(mintHighlight, Math.pow(v, 2.2) * 0.45);
    colors[idx * 3 + 0] = colorBuf.r;
    colors[idx * 3 + 1] = colorBuf.g;
    colors[idx * 3 + 2] = colorBuf.b;

    const langIdx = Math.floor(rng() * langCount);
    writeCommonAttributes(idx, true, v * 0.14, 0.075 + rng() * 0.025, langIdx);
    idx++;
  }

  // 2b. Curved 3D Stem tube
  for (let i = 0; i < STEM_TUBE_COUNT; i++) {
    const s = (i + rng()) / STEM_TUBE_COUNT;
    const center = evalStemCenter(s, new THREE.Vector3());
    const nextCenter = evalStemCenter(Math.min(1, s + 0.01), new THREE.Vector3());
    const tangentY = tmpA.subVectors(center, nextCenter).normalize(); // pointing upward along stem

    const stemRadius = 0.21 - 0.07 * Math.sin(s * Math.PI * 0.65);
    const theta = rng() * Math.PI * 2;
    const r = stemRadius * (0.72 + 0.34 * rng());

    const offsetX = Math.cos(theta) * r;
    const offsetZ = Math.sin(theta) * r;

    // Bud resting origin near receptacle base
    const budAngle = rng() * Math.PI * 2;
    const budR = 0.12 + rng() * 0.28;
    budPos[idx * 3 + 0] = Math.cos(budAngle) * budR;
    budPos[idx * 3 + 1] = -0.15 - rng() * 0.35;
    budPos[idx * 3 + 2] = Math.sin(budAngle) * budR;

    targetPos[idx * 3 + 0] = center.x + offsetX;
    targetPos[idx * 3 + 1] = center.y;
    targetPos[idx * 3 + 2] = center.z + offsetZ;

    // Wrap text cleanly around stem cylinder
    _tU.set(-Math.sin(theta), 0, Math.cos(theta));
    buildTangentQuaternion(_tU, tangentY, quatBuf);
    budQuat[idx * 4 + 0] = quatBuf.x;
    budQuat[idx * 4 + 1] = quatBuf.y;
    budQuat[idx * 4 + 2] = quatBuf.z;
    budQuat[idx * 4 + 3] = quatBuf.w;
    targetQuat[idx * 4 + 0] = quatBuf.x;
    targetQuat[idx * 4 + 1] = quatBuf.y;
    targetQuat[idx * 4 + 2] = quatBuf.z;
    targetQuat[idx * 4 + 3] = quatBuf.w;

    const sheen = 0.5 + 0.5 * Math.sin(theta * 2.0 + s * 6.0);
    colorBuf.copy(deepEmerald).lerp(glowingEmerald, 0.45 + 0.45 * sheen);
    colorBuf.lerp(mintHighlight, Math.pow(sheen, 3.0) * 0.35);
    colors[idx * 3 + 0] = colorBuf.r;
    colors[idx * 3 + 1] = colorBuf.g;
    colors[idx * 3 + 2] = colorBuf.b;

    const langIdx = Math.floor(rng() * langCount);
    writeCommonAttributes(idx, true, 0.08 + s * 0.88, 0.068 + rng() * 0.025, langIdx);
    idx++;
  }

  // 2c. Two 3D Leaves along the stem
  const leafConfigs = [
    { attachS: 0.34, azimuth: 0.52, length: 2.35, width: 0.78 },
    { attachS: 0.55, azimuth: 2.88, length: 2.15, width: 0.72 },
  ];

  for (const leaf of leafConfigs) {
    const attachCenter = evalStemCenter(leaf.attachS, new THREE.Vector3());

    for (let i = 0; i < LEAF_COUNT; i++) {
      const u = (rng() - 0.5) * 1.94;
      const v = 0.04 + Math.pow(rng(), 0.88) * 0.94;

      evalLeafPoint(leaf.attachS, leaf.azimuth, leaf.length, leaf.width, u, v, posBuf);
      targetPos[idx * 3 + 0] = posBuf.x;
      targetPos[idx * 3 + 1] = posBuf.y;
      targetPos[idx * 3 + 2] = posBuf.z;

      budPos[idx * 3 + 0] = attachCenter.x * 0.3 + (rng() - 0.5) * 0.25;
      budPos[idx * 3 + 1] = -0.2 - rng() * 0.35;
      budPos[idx * 3 + 2] = attachCenter.z * 0.3 + (rng() - 0.5) * 0.25;

      evalLeafPoint(
        leaf.attachS,
        leaf.azimuth,
        leaf.length,
        leaf.width,
        clamp(u + 0.03, -1, 1),
        v,
        tmpB
      );
      evalLeafPoint(
        leaf.attachS,
        leaf.azimuth,
        leaf.length,
        leaf.width,
        clamp(u - 0.03, -1, 1),
        v,
        tmpA
      );
      _tU.subVectors(tmpB, tmpA);

      evalLeafPoint(
        leaf.attachS,
        leaf.azimuth,
        leaf.length,
        leaf.width,
        u,
        clamp(v + 0.03, 0, 1),
        tmpB
      );
      evalLeafPoint(
        leaf.attachS,
        leaf.azimuth,
        leaf.length,
        leaf.width,
        u,
        clamp(v - 0.03, 0, 1),
        tmpA
      );
      _tV.subVectors(tmpB, tmpA);

      buildTangentQuaternion(_tU, _tV, quatBuf);
      budQuat[idx * 4 + 0] = quatBuf.x;
      budQuat[idx * 4 + 1] = quatBuf.y;
      budQuat[idx * 4 + 2] = quatBuf.z;
      budQuat[idx * 4 + 3] = quatBuf.w;
      targetQuat[idx * 4 + 0] = quatBuf.x;
      targetQuat[idx * 4 + 1] = quatBuf.y;
      targetQuat[idx * 4 + 2] = quatBuf.z;
      targetQuat[idx * 4 + 3] = quatBuf.w;

      // Glowing mint-green along central vein and serrated leaf edges
      const veinGlow = Math.exp(-Math.abs(u) * 5.0);
      const edgeGlow = Math.pow(Math.abs(u), 2.4) * 0.65 + Math.pow(v, 1.8) * 0.45;
      colorBuf.copy(deepEmerald).lerp(glowingEmerald, 0.35 + 0.55 * v);
      colorBuf.lerp(mintHighlight, clamp(veinGlow * 0.45 + edgeGlow * 0.55, 0, 0.92));
      colors[idx * 3 + 0] = colorBuf.r;
      colors[idx * 3 + 1] = colorBuf.g;
      colors[idx * 3 + 2] = colorBuf.b;

      const order = leaf.attachS * 0.85 + v * 0.25;
      const langIdx = Math.floor(rng() * langCount);
      writeCommonAttributes(idx, true, order, 0.072 + rng() * 0.03, langIdx);
      idx++;
    }
  }

  return {
    count: idx,
    cloudPos,
    budPos,
    targetPos,
    budQuat,
    targetQuat,
    colors,
    uvBounds,
    meta,
    heroWord: heroMeta,
  };
}
