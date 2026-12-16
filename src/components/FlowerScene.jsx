import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import languageData from '../data/languageData.json';
import { createTextAtlas } from '../utils/textAtlas';
import { generateFlowerParticles, TOTAL_PARTICLES } from '../utils/petalCoordinates';
import { createWordMaterial } from '../shaders/wordShaders';

export const TIMELINE_DURATION = 25.0;

const CAMERA_KEYFRAMES = [
  { t: 0.0, pos: [0.0, 3.6, 13.8], target: [0.0, 1.3, 0.0] },
  { t: 2.6, pos: [3.2, 3.0, 9.0], target: [0.0, 1.6, 0.0] },
  { t: 5.0, pos: [3.8, 2.5, 6.2], target: [0.0, 1.75, 0.0] },
  { t: 7.0, pos: [-2.8, 0.6, 9.6], target: [0.0, -1.2, 0.0] },
  { t: 9.0, pos: [-3.9, 0.7, 9.2], target: [0.0, -1.4, 0.0] },
  { t: 11.4, pos: [-4.4, 3.8, 7.6], target: [0.0, 0.2, 0.0] },
  { t: 13.8, pos: [-4.0, 3.9, 5.4], target: [-0.8, 1.0, 0.5] },
  { t: 16.5, pos: [-2.83, 1.77, 2.63], target: [-2.69, 1.53, 1.80] },
  { t: 18.8, pos: [-1.4, 3.4, 5.2], target: [-0.5, 0.4, 0.4] },
  { t: 20.6, pos: [3.8, 5.4, 9.2], target: [0.0, -1.35, 0.0] },
  { t: 22.0, pos: [6.0, 6.0, 10.2], target: [0.0, -1.75, 0.0] },
  { t: 25.0, pos: [6.8, 5.8, 9.6], target: [0.0, -1.75, 0.0] },
];

const _heroQuat = new THREE.Quaternion();
const _heroRotYQuat = new THREE.Quaternion();
const _heroNormal = new THREE.Vector3();
const _heroViewDir = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);

function computeHeroCamera(heroWord, bloomProgress, rotY, outPos, outTarget) {
  if (!heroWord) return false;

  const outerLead = (1.0 - heroWord.order) * 0.16;
  const bloomLocal = smoothstep(outerLead, Math.min(1.0, outerLead + 0.84), bloomProgress);
  const bloomEase = bloomLocal * bloomLocal * (3.0 - 2.0 * bloomLocal);

  outTarget.lerpVectors(heroWord.budPos, heroWord.targetPos, bloomEase);

  // Align quaternions onto same hemisphere (matches shader nlerpQuat)
  const q1 = heroWord.budQuat;
  const q2 = heroWord.targetQuat;
  const sign = q1.dot(q2) < 0 ? -1 : 1;
  _heroQuat
    .set(
      q1.x + (q2.x * sign - q1.x) * bloomEase,
      q1.y + (q2.y * sign - q1.y) * bloomEase,
      q1.z + (q2.z * sign - q1.z) * bloomEase,
      q1.w + (q2.w * sign - q1.w) * bloomEase
    )
    .normalize();

  _heroRotYQuat.setFromAxisAngle(_yAxis, rotY);
  outTarget.applyQuaternion(_heroRotYQuat);

  // Position camera outside & gently above the broad petal face looking across "Miluji tě" into the rose heart
  _heroNormal.set(0, 0, 1).applyQuaternion(_heroQuat).applyQuaternion(_heroRotYQuat).normalize();
  _heroViewDir.copy(_heroNormal).negate().multiplyScalar(0.88);
  _heroViewDir.y += 0.24;
  _heroViewDir.normalize();

  outPos.copy(outTarget).addScaledVector(_heroViewDir, 0.88);
  return true;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function catmullRomValue(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

function sampleCameraRig(time, outPos, outTarget) {
  const clampedT = Math.max(0, Math.min(TIMELINE_DURATION, time));
  let idx = 0;
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (clampedT >= CAMERA_KEYFRAMES[i].t) idx = i;
  }

  const k0 = CAMERA_KEYFRAMES[Math.max(0, idx - 1)];
  const k1 = CAMERA_KEYFRAMES[idx];
  const k2 = CAMERA_KEYFRAMES[Math.min(CAMERA_KEYFRAMES.length - 1, idx + 1)];
  const k3 = CAMERA_KEYFRAMES[Math.min(CAMERA_KEYFRAMES.length - 1, idx + 2)];

  const span = Math.max(0.0001, k2.t - k1.t);
  const localT = Math.max(0, Math.min(1, (clampedT - k1.t) / span));

  outPos.set(
    catmullRomValue(k0.pos[0], k1.pos[0], k2.pos[0], k3.pos[0], localT),
    catmullRomValue(k0.pos[1], k1.pos[1], k2.pos[1], k3.pos[1], localT),
    catmullRomValue(k0.pos[2], k1.pos[2], k2.pos[2], k3.pos[2], localT)
  );

  outTarget.set(
    catmullRomValue(k0.target[0], k1.target[0], k2.target[0], k3.target[0], localT),
    catmullRomValue(k0.target[1], k1.target[1], k2.target[1], k3.target[1], localT),
    catmullRomValue(k0.target[2], k1.target[2], k2.target[2], k3.target[2], localT)
  );
}

function createStarfield() {
  const count = 1150;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  const palette = [
    new THREE.Color(0xfff4f8),
    new THREE.Color(0xffb8d4),
    new THREE.Color(0xe65c96),
    new THREE.Color(0x9fffe0),
  ];

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const radius = 14 + Math.pow(rand(), 0.7) * 28;

    positions[i * 3 + 0] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) - 1.0;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    const col = palette[Math.floor(rand() * palette.length)];
    const brightness = 0.35 + rand() * 0.65;
    colors[i * 3 + 0] = col.r * brightness;
    colors[i * 3 + 1] = col.g * brightness;
    colors[i * 3 + 2] = col.b * brightness;

    phases[i] = rand() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vColor = aColor;
        vTwinkle = 0.45 + 0.55 * sin(uTime * 1.15 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((18.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 5.5);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        float dist = length(gl_PointCoord - vec2(0.5));
        if (dist > 0.5) discard;
        float glow = 1.0 - smoothstep(0.05, 0.5, dist);
        gl_FragColor = vec4(vColor, glow * 0.52 * vTwinkle);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geo, mat);
}

function createCoreAuraTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(255, 110, 175, 0.55)');
  grad.addColorStop(0.35, 'rgba(215, 28, 98, 0.25)');
  grad.addColorStop(0.7, 'rgba(130, 10, 55, 0.06)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function FlowerScene({
  timelineRef,
  isPlaying,
  orbitEnabled,
  onTimelineUpdate,
}) {
  const containerRef = useRef(null);
  const [webGLError, setWebGLError] = useState(null);
  const isPlayingRef = useRef(isPlaying);
  const orbitEnabledRef = useRef(orbitEnabled);
  const onTimelineUpdateRef = useRef(onTimelineUpdate);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    orbitEnabledRef.current = orbitEnabled;
  }, [orbitEnabled]);

  useEffect(() => {
    onTimelineUpdateRef.current = onTimelineUpdate;
  }, [onTimelineUpdate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let animFrameId = null;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.08, 120);
    const rigPos = new THREE.Vector3();
    const rigTarget = new THREE.Vector3();
    const heroCamPos = new THREE.Vector3();
    const heroCamTarget = new THREE.Vector3();
    sampleCameraRig(timelineRef.current, rigPos, rigTarget);
    camera.position.copy(rigPos);
    camera.lookAt(rigTarget);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch (err) {
      setWebGLError(err?.message || 'Unable to initialize WebGL context.');
      return undefined;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x050505, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.0;
    controls.maxDistance = 30.0;
    controls.target.copy(rigTarget);
    controls.enabled = orbitEnabledRef.current;

    const starfield = createStarfield();
    scene.add(starfield);

    const flowerGroup = new THREE.Group();
    scene.add(flowerGroup);

    const auraTex = createCoreAuraTexture();
    const auraMat = new THREE.SpriteMaterial({
      map: auraTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.0,
    });
    const auraSprite = new THREE.Sprite(auraMat);
    auraSprite.position.set(0, 1.15, 0);
    auraSprite.scale.set(5.5, 5.5, 1);
    flowerGroup.add(auraSprite);

    let instancedMesh = null;
    let wordMaterial = null;
    let atlasTexture = null;
    let wordGeometry = null;
    let heroWord = null;

    const initSceneContent = async () => {
      try {
        // Wait briefly for web fonts so Cormorant Garamond renders cleanly into the atlas
        if (document.fonts && document.fonts.ready) {
          await Promise.race([
            document.fonts.ready.catch(() => {}),
            new Promise((resolve) => setTimeout(resolve, 800)),
          ]);
        }
        if (disposed) return;

        const maxAniso = renderer.capabilities.getMaxAnisotropy();
        const atlas = createTextAtlas(languageData, maxAniso);
        atlasTexture = atlas.texture;

        const data = generateFlowerParticles(atlas.regions);
        heroWord = data.heroWord;
        wordGeometry = new THREE.PlaneGeometry(1, 1);

        wordGeometry.setAttribute('aCloudPos', new THREE.InstancedBufferAttribute(data.cloudPos, 3));
        wordGeometry.setAttribute('aBudPos', new THREE.InstancedBufferAttribute(data.budPos, 3));
        wordGeometry.setAttribute('aTargetPos', new THREE.InstancedBufferAttribute(data.targetPos, 3));
        wordGeometry.setAttribute('aBudQuat', new THREE.InstancedBufferAttribute(data.budQuat, 4));
        wordGeometry.setAttribute('aTargetQuat', new THREE.InstancedBufferAttribute(data.targetQuat, 4));
        wordGeometry.setAttribute('aColor', new THREE.InstancedBufferAttribute(data.colors, 3));
        wordGeometry.setAttribute('aUvBounds', new THREE.InstancedBufferAttribute(data.uvBounds, 4));
        wordGeometry.setAttribute('aMeta', new THREE.InstancedBufferAttribute(data.meta, 4));

        wordMaterial = createWordMaterial(atlasTexture);
        instancedMesh = new THREE.InstancedMesh(wordGeometry, wordMaterial, data.count);
        instancedMesh.frustumCulled = false;

        const identity = new THREE.Matrix4();
        for (let i = 0; i < data.count; i++) {
          instancedMesh.setMatrixAt(i, identity);
        }
        instancedMesh.instanceMatrix.needsUpdate = true;
        flowerGroup.add(instancedMesh);
      } catch (err) {
        if (!disposed) {
          setWebGLError(err?.message || 'Failed to build 3D flower scene.');
        }
      }
    };

    initSceneContent();

    let lastTimestamp = performance.now();
    let continuousTime = 0;
    let lastHudCommit = 0;
    let prevOrbit = orbitEnabledRef.current;
    let blendBackFromOrbit = 0;

    const animate = (now) => {
      if (disposed) return;
      animFrameId = requestAnimationFrame(animate);

      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;
      continuousTime += dt;

      if (isPlayingRef.current) {
        let nextT = timelineRef.current + dt;
        if (nextT >= TIMELINE_DURATION) {
          nextT = nextT % TIMELINE_DURATION;
        }
        timelineRef.current = nextT;
      }

      const t = timelineRef.current;

      // Update animation uniforms (full open bloom completes at 13.8s before macro zoom)
      const budProgress = smoothstep(0.0, 4.85, t);
      const stemProgress = smoothstep(5.0, 8.85, t);
      const bloomProgress =
        smoothstep(5.6, 9.0, t) * 0.24 + smoothstep(9.0, 13.8, t) * 0.76;

      // Seamless loop cross-fade only when continuously playing across loop seam
      const loopFade = isPlayingRef.current
        ? smoothstep(0.0, 0.55, t) * (1.0 - smoothstep(24.45, 25.0, t))
        : 1.0;

      if (wordMaterial) {
        wordMaterial.uniforms.uTime.value = continuousTime;
        wordMaterial.uniforms.uBudProgress.value = budProgress;
        wordMaterial.uniforms.uStemProgress.value = stemProgress;
        wordMaterial.uniforms.uBloomProgress.value = bloomProgress;
        wordMaterial.uniforms.uFade.value = loopFade;
      }

      // Soft inner rose aura builds during bud and bloom
      auraMat.opacity = (0.12 * budProgress + 0.22 * bloomProgress) * loopFade;
      const auraScale = 3.2 + 3.2 * bloomProgress;
      auraSprite.scale.set(auraScale, auraScale, 1);

      // Deterministic gentle 3D rotation synced to timeline for consistent macro framing
      const rotAngle = t * 0.11;
      flowerGroup.rotation.y = rotAngle;

      // Starfield drift
      starfield.material.uniforms.uTime.value = continuousTime;
      starfield.rotation.y = continuousTime * 0.012;

      // Camera choreography vs OrbitControls
      const isOrbit = orbitEnabledRef.current;
      if (prevOrbit && !isOrbit) {
        blendBackFromOrbit = 1.0;
      }
      prevOrbit = isOrbit;

      if (isOrbit) {
        controls.enabled = true;
        controls.update();
      } else {
        controls.enabled = false;
        sampleCameraRig(t, rigPos, rigTarget);

        // Zoom onto Czech phrase "Miluji tě" only after the flower has opened completely (14.0s -> 18.8s)
        const macroWeight = smoothstep(14.0, 15.3, t) * (1.0 - smoothstep(17.5, 18.8, t));
        if (macroWeight > 0.001 && computeHeroCamera(heroWord, bloomProgress, rotAngle, heroCamPos, heroCamTarget)) {
          rigPos.lerp(heroCamPos, macroWeight);
          rigTarget.lerp(heroCamTarget, macroWeight);
        }

        if (blendBackFromOrbit > 0.001) {
          const blendAlpha = 1.0 - Math.exp(-5.0 * dt);
          camera.position.lerp(rigPos, blendAlpha);
          controls.target.lerp(rigTarget, blendAlpha);
          blendBackFromOrbit *= Math.exp(-4.0 * dt);
        } else {
          camera.position.copy(rigPos);
          controls.target.copy(rigTarget);
        }
        camera.lookAt(controls.target);
      }

      renderer.render(scene, camera);

      // Throttle React HUD state sync (~30Hz) to guarantee silky 60fps WebGL loop
      if (now - lastHudCommit >= 32) {
        lastHudCommit = now;
        const countProgress = smoothstep(0.0, 4.9, t);
        const sentenceCount = Math.round(
          TOTAL_PARTICLES * (1.0 - Math.pow(1.0 - countProgress, 2.2))
        );
        const quoteOpacity = smoothstep(22.0, 23.4, t) * loopFade;
        onTimelineUpdateRef.current({
          time: t,
          sentenceCount,
          quoteOpacity,
        });
      }
    };

    animFrameId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(w, h);
      starfield.material.uniforms.uPixelRatio.value = pixelRatio;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();

      if (wordGeometry) wordGeometry.dispose();
      if (wordMaterial) wordMaterial.dispose();
      if (atlasTexture) atlasTexture.dispose();
      starfield.geometry.dispose();
      starfield.material.dispose();
      auraTex.dispose();
      auraMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [timelineRef]);

  return (
    <div
      ref={containerRef}
      className="canvas-stage"
      style={{ cursor: orbitEnabled ? 'grab' : 'default' }}
    >
      {webGLError && (
        <div className="webgl-error">
          WebGL error: {webGLError}
        </div>
      )}
    </div>
  );
}
