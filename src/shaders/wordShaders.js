import * as THREE from 'three';

export const wordVertexShader = /* glsl */ `
  attribute vec3 aCloudPos;
  attribute vec3 aBudPos;
  attribute vec3 aTargetPos;
  attribute vec4 aBudQuat;
  attribute vec4 aTargetQuat;
  attribute vec3 aColor;
  attribute vec4 aUvBounds;
  attribute vec4 aMeta; // x: quadHeight, y: aspect, z: seed, w: kindAndOrder

  uniform float uTime;
  uniform float uBudProgress;
  uniform float uStemProgress;
  uniform float uBloomProgress;
  uniform float uFade;

  varying vec2 vUv;
  varying vec2 vLocalUv;
  varying vec4 vCellBounds;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepthFade;
  varying float vGlow;

  vec3 rotateByQuat(vec3 v, vec4 q) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  vec4 nlerpQuat(vec4 q1, vec4 q2, float t) {
    float dotVal = dot(q1, q2);
    vec4 q2Aligned = dotVal < 0.0 ? -q2 : q2;
    return normalize(mix(q1, q2Aligned, t));
  }

  vec4 axisAngleQuat(vec3 axis, float angle) {
    float halfA = angle * 0.5;
    return vec4(normalize(axis) * sin(halfA), cos(halfA));
  }

  void main() {
    float quadHeight = aMeta.x;
    float aspect = aMeta.y;
    float seed = aMeta.z;
    float kindAndOrder = aMeta.w;

    float isStem = step(1.5, kindAndOrder);
    float order = isStem > 0.5 ? (kindAndOrder - 2.0) : kindAndOrder;

    // 1. Staggered nebula-to-bud convergence (0s -> 5s)
    float gatherDelay = seed * 0.36 + order * 0.14;
    float gather = smoothstep(gatherDelay, min(1.0, gatherDelay + 0.52), uBudProgress);
    // Smooth cubic ease
    float gatherEase = gather * gather * (3.0 - 2.0 * gather);

    // Swirling vortex nebula position when gather < 1
    float swirlSpeed = 0.45 + seed * 0.65;
    float swirlAngle = (1.0 - gatherEase) * (uTime * swirlSpeed * 0.5 + 2.8 * (1.0 - gatherEase));
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec3 swirledCloud = vec3(
      aCloudPos.x * cs - aCloudPos.z * sn,
      aCloudPos.y + sin(uTime * 0.8 + seed * 6.2831) * 0.35 * (1.0 - gatherEase),
      aCloudPos.x * sn + aCloudPos.z * cs
    );

    vec3 centerPos;
    vec4 finalQuat;
    float particleAlpha = 1.0;
    float cascadeGlow = 0.0;

    if (isStem < 0.5) {
      // Petal particles: cloud -> closed bud -> unfurling bloom
      float outerLead = (1.0 - order) * 0.16;
      float bloomLocal = smoothstep(outerLead, min(1.0, outerLead + 0.84), uBloomProgress);
      float bloomEase = bloomLocal * bloomLocal * (3.0 - 2.0 * bloomLocal);

      vec3 settledFlowerPos = mix(aBudPos, aTargetPos, bloomEase);
      // Slight arc upward during cloud->bud transit
      float arcLift = sin(gatherEase * 3.14159265) * (0.45 + seed * 0.5);
      centerPos = mix(swirledCloud, settledFlowerPos, gatherEase) + vec3(0.0, arcLift, 0.0);

      // Gentle organic breathing wave once in bud/bloom
      float radialDist = length(settledFlowerPos.xz);
      float breath = sin(uTime * 1.15 - radialDist * 0.7 + order * 3.0) * 0.022 * gatherEase;
      centerPos += vec3(settledFlowerPos.x, 0.35, settledFlowerPos.z) * breath * 0.25;

      vec4 flowerQuat = nlerpQuat(aBudQuat, aTargetQuat, bloomEase);
      vec4 cloudQuat = axisAngleQuat(
        vec3(0.3 + seed, 1.0, 0.2 - seed * 0.5),
        uTime * (0.5 + seed * 0.8) + seed * 6.2831
      );
      finalQuat = nlerpQuat(cloudQuat, flowerQuat, smoothstep(0.15, 0.92, gatherEase));

      particleAlpha = mix(0.45, 1.0, smoothstep(0.0, 0.65, gatherEase));
    } else {
      // Stem & Leaf particles: gather faintly at receptacle in bud, then cascade downward (5s -> 9s)
      float cascadeDelay = order * 0.62 + seed * 0.12;
      float cascade = smoothstep(cascadeDelay, min(1.0, cascadeDelay + 0.36), uStemProgress);
      float cascadeEase = cascade * cascade * (3.0 - 2.0 * cascade);

      vec3 settledStemPos = mix(aBudPos, aTargetPos, cascadeEase);
      // Subtle outward spray arc while cascading down
      float spray = sin(cascadeEase * 3.14159265) * 0.26 * (0.3 + seed);
      float xzLen = length(aTargetPos.xz);
      vec2 radialDir = xzLen > 0.0001 ? (aTargetPos.xz / xzLen) : vec2(1.0, 0.0);
      settledStemPos.xz += radialDir * spray;

      centerPos = mix(swirledCloud, settledStemPos, gatherEase);

      // Subtle sway in stem & leaves
      float sway = sin(uTime * 1.1 + aTargetPos.y * 0.55) * 0.025 * cascadeEase;
      centerPos.x += sway * clamp(-aTargetPos.y * 0.15, 0.0, 1.0);

      vec4 stemQuat = nlerpQuat(aBudQuat, aTargetQuat, cascadeEase);
      vec4 cloudQuat = axisAngleQuat(vec3(0.2, 1.0, 0.4), uTime * 0.6 + seed * 6.2831);
      finalQuat = nlerpQuat(cloudQuat, stemQuat, smoothstep(0.15, 0.9, gatherEase));

      // Keep stem subtle until cascade activates, brightening smoothly as words lock into stem/leaves
      particleAlpha = mix(0.18, 0.32, gatherEase) + 0.68 * cascadeEase;
      cascadeGlow = sin(cascadeEase * 3.14159265) * 0.45;
    }

    // Scale quad according to phrase aspect ratio
    vec3 localQuad = vec3(position.x * quadHeight * aspect, position.y * quadHeight, 0.0);
    vec3 rotatedQuad = rotateByQuat(localQuad, finalQuat);
    vec3 worldPos = centerPos + rotatedQuad;

    vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float viewDist = -mvPosition.z;
    // Gentle depth attenuation (keeps close words crisp & luminous, far words softly receding)
    vDepthFade = clamp(1.18 - smoothstep(6.5, 22.0, viewDist) * 0.58, 0.35, 1.0);

    // Subtle shimmer per phrase
    float shimmer = 0.94 + 0.14 * sin(uTime * 1.8 + seed * 18.0 + order * 5.0);
    vColor = aColor * (shimmer + cascadeGlow);
    vAlpha = particleAlpha * uFade;
    vGlow = 1.08 + cascadeGlow * 0.55;

    vLocalUv = uv;
    vCellBounds = aUvBounds;
    vUv = vec2(
      aUvBounds.x + uv.x * aUvBounds.z,
      aUvBounds.y + uv.y * aUvBounds.w
    );
  }
`;

export const wordFragmentShader = /* glsl */ `
  uniform sampler2D uAtlas;

  varying vec2 vUv;
  varying vec2 vLocalUv;
  varying vec4 vCellBounds;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepthFade;
  varying float vGlow;

  void main() {
    vec2 sampleUv = vUv;

    // Flip U inside this word's atlas cell when viewed from behind so text is never mirrored
    if (!gl_FrontFacing) {
      sampleUv.x = vCellBounds.x + (1.0 - vLocalUv.x) * vCellBounds.z;
    }

    vec4 tex = texture2D(uAtlas, sampleUv);
    float mask = tex.a;

    if (mask < 0.12) {
      discard;
    }

    float finalAlpha = mask * vAlpha;
    if (finalAlpha < 0.05) {
      discard;
    }

    // Attenuate distant words gently into the #050505 dark background
    vec3 bgDark = vec3(0.0196, 0.0196, 0.0196);
    vec3 finalColor = mix(bgDark, vColor * vGlow, vDepthFade);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;

export function createWordMaterial(atlasTexture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uAtlas: { value: atlasTexture },
      uTime: { value: 0 },
      uBudProgress: { value: 0 },
      uStemProgress: { value: 0 },
      uBloomProgress: { value: 0 },
      uFade: { value: 1 },
    },
    vertexShader: wordVertexShader,
    fragmentShader: wordFragmentShader,
    transparent: true,
    depthWrite: true,
    depthTest: true,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
  });
}
