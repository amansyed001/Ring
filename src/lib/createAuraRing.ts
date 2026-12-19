import * as THREE from 'three';
import type { RingFinish } from './finishes';

export interface AuraRingRig {
  root: THREE.Group;
  outerMaterial: THREE.MeshPhysicalMaterial;
  bevelMaterial: THREE.MeshPhysicalMaterial;
  applyFinish: (finish: RingFinish) => void;
  dispose: () => void;
}

/** Generate subtle circumferential brushed-metal CanvasTexture */
function createBrushedMetalMaps(): {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = 512;
  const height = 256;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d');

  if (rCtx && bCtx) {
    rCtx.fillStyle = '#888888';
    rCtx.fillRect(0, 0, width, height);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, width, height);

    // Circumferential micro-brushing streaks
    for (let y = 0; y < height; y++) {
      const wave = Math.sin(y * 0.43) * 14 + Math.cos(y * 1.17) * 9;
      const noise = (Math.sin(y * 12.9898) * 43758.5453) % 1;
      const vR = Math.max(40, Math.min(220, Math.round(118 + wave + noise * 28)));
      const vB = Math.max(40, Math.min(220, Math.round(128 + wave * 0.65 + noise * 22)));
      rCtx.fillStyle = `rgb(${vR},${vR},${vR})`;
      rCtx.fillRect(0, y, width, 1);
      bCtx.fillStyle = `rgb(${vB},${vB},${vB})`;
      bCtx.fillRect(0, y, width, 1);
    }

    // Subtle ultra-fine satin grain
    for (let i = 0; i < 650; i++) {
      const sx = (Math.abs(Math.sin(i * 91.7)) * width) | 0;
      const sy = (Math.abs(Math.cos(i * 47.3)) * height) | 0;
      const len = 24 + ((i * 19) % 90);
      const tone = 95 + ((i * 29) % 65);
      rCtx.fillStyle = `rgba(${tone},${tone},${tone},0.22)`;
      rCtx.fillRect(sx, sy, len, 1);
      bCtx.fillStyle = `rgba(${tone},${tone},${tone},0.16)`;
      bCtx.fillRect(sx, sy, len, 1);
    }
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.repeat.set(3, 1);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.repeat.set(3, 1);

  return { roughnessMap, bumpMap };
}

/** Generate subtle interior band engraving texture */
function createInteriorEngravingMap(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#15181F';
    ctx.fillRect(0, 0, 1024, 128);

    ctx.fillStyle = 'rgba(218, 224, 232, 0.38)';
    ctx.font = '500 18px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AURA   ·   GEN 2   ·   GR5 TITANIUM   ·   100M', 260, 64);
    ctx.fillText('CE   ·   FCC   ·   SIZE 9', 790, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Soft radial contact shadow canvas texture */
function createShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(14, 16, 20, 0.38)');
    grad.addColorStop(0.55, 'rgba(14, 16, 20, 0.14)');
    grad.addColorStop(1, 'rgba(14, 16, 20, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

/**
 * Builds a high-craft composite multi-part AURA Ring 2 model.
 * Includes: brushed titanium outer shell, dual polished edge bevels,
 * dark sapphire inner band with micro-engraving, raised optical sensor
 * bridge, dual PPG domes, signature gold temperature probe pip, micro
 * LED optical glints, and soft contact shadow.
 */
export function createAuraRing(initialFinish: RingFinish, maxAnisotropy: number): AuraRingRig {
  const root = new THREE.Group();
  root.name = 'aura_ring_composite';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const { roughnessMap, bumpMap } = createBrushedMetalMaps();
  const interiorMap = createInteriorEngravingMap();
  const shadowTex = createShadowTexture();

  roughnessMap.anisotropy = maxAnisotropy;
  bumpMap.anisotropy = maxAnisotropy;
  interiorMap.anisotropy = maxAnisotropy;
  textures.push(roughnessMap, bumpMap, interiorMap, shadowTex);

  // Outer brushed titanium material
  const outerMaterial = new THREE.MeshPhysicalMaterial({
    color: initialFinish.metalColor,
    metalness: initialFinish.metalness,
    roughness: initialFinish.roughness,
    roughnessMap,
    bumpMap,
    bumpScale: 0.0045,
    anisotropy: 0.65,
    clearcoat: 0.18,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.45,
  });

  // Polished chamfered bevel rim material
  const bevelMaterial = new THREE.MeshPhysicalMaterial({
    color: initialFinish.bevelColor,
    metalness: 0.99,
    roughness: 0.08,
    clearcoat: 0.5,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.75,
  });

  // Inner medical-grade dark PVD sapphire lining
  const innerMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x161920,
    map: interiorMap,
    metalness: 0.28,
    roughness: 0.32,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.1,
  });

  // Glossy black optical PPG sensor window lens
  const lensMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x05070b,
    metalness: 0.12,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.0,
  });

  // Signature gold temperature probe contact (#F0A858)
  const goldPipMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf0a858,
    metalness: 0.98,
    roughness: 0.14,
    envMapIntensity: 1.6,
  });

  // Optical sensor micro LED glints
  const cyanLedMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
  const greenLedMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
  const redLedMat = new THREE.MeshBasicMaterial({ color: 0xf4a293 });

  // Shadow plane material
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.42,
  });

  materials.push(
    outerMaterial,
    bevelMaterial,
    innerMaterial,
    lensMaterial,
    goldPipMaterial,
    cyanLedMat,
    greenLedMat,
    redLedMat,
    shadowMat
  );

  // Dimensions (normalized for studio camera framing)
  const R_OUT = 1.02;
  const R_IN = 0.855;
  const HALF_W = 0.31;
  const SEGMENTS = 128;

  // 1. Primary outer titanium band (LatheGeometry with smooth comfort crown)
  const outerProfile: THREE.Vector2[] = [
    new THREE.Vector2(R_IN + 0.022, -HALF_W),
    new THREE.Vector2(R_OUT - 0.045, -HALF_W),
    new THREE.Vector2(R_OUT - 0.012, -HALF_W + 0.024),
    new THREE.Vector2(R_OUT, -HALF_W * 0.62),
    new THREE.Vector2(R_OUT + 0.014, 0),
    new THREE.Vector2(R_OUT, HALF_W * 0.62),
    new THREE.Vector2(R_OUT - 0.012, HALF_W - 0.024),
    new THREE.Vector2(R_OUT - 0.045, HALF_W),
    new THREE.Vector2(R_IN + 0.022, HALF_W),
  ];
  const outerGeo = new THREE.LatheGeometry(outerProfile, SEGMENTS);
  outerGeo.rotateX(Math.PI / 2);
  geometries.push(outerGeo);
  const outerBand = new THREE.Mesh(outerGeo, outerMaterial);
  outerBand.castShadow = true;
  outerBand.receiveShadow = true;
  root.add(outerBand);

  // 2. Inner dark sapphire lining shell (slightly recessed inside outer titanium wall)
  const innerProfile: THREE.Vector2[] = [
    new THREE.Vector2(R_IN + 0.022, -HALF_W + 0.004),
    new THREE.Vector2(R_IN + 0.004, -HALF_W + 0.032),
    new THREE.Vector2(R_IN, -HALF_W * 0.55),
    new THREE.Vector2(R_IN, HALF_W * 0.55),
    new THREE.Vector2(R_IN + 0.004, HALF_W - 0.032),
    new THREE.Vector2(R_IN + 0.022, HALF_W - 0.004),
  ];
  const innerGeo = new THREE.LatheGeometry(innerProfile, SEGMENTS);
  innerGeo.rotateX(Math.PI / 2);
  geometries.push(innerGeo);
  const innerBand = new THREE.Mesh(innerGeo, innerMaterial);
  innerBand.material.side = THREE.BackSide;
  innerBand.receiveShadow = true;
  root.add(innerBand);

  // 3. Dual polished chamfered edge bevel rings (top & bottom rim catchlights)
  const bevelGeo = new THREE.TorusGeometry(R_OUT - 0.028, 0.016, 20, SEGMENTS);
  geometries.push(bevelGeo);
  const bevelFront = new THREE.Mesh(bevelGeo, bevelMaterial);
  bevelFront.position.z = HALF_W - 0.012;
  const bevelBack = new THREE.Mesh(bevelGeo, bevelMaterial);
  bevelBack.position.z = -(HALF_W - 0.012);
  root.add(bevelFront, bevelBack);

  // 4. Inner chamfer trim rings where sapphire meets titanium
  const innerTrimGeo = new THREE.TorusGeometry(R_IN + 0.018, 0.009, 16, SEGMENTS);
  geometries.push(innerTrimGeo);
  const innerTrimFront = new THREE.Mesh(innerTrimGeo, bevelMaterial);
  innerTrimFront.position.z = HALF_W - 0.006;
  const innerTrimBack = new THREE.Mesh(innerTrimGeo, bevelMaterial);
  innerTrimBack.position.z = -(HALF_W - 0.006);
  root.add(innerTrimFront, innerTrimBack);

  // 5. Recessed inner optical sensor bridge (positioned at bottom inner wall)
  const bridgeGroup = new THREE.Group();
  bridgeGroup.name = 'optical_sensor_bridge';

  const bridgeBaseGeo = new THREE.CapsuleGeometry(0.036, 0.24, 12, 24);
  bridgeBaseGeo.rotateZ(Math.PI / 2);
  bridgeBaseGeo.scale(1.2, 0.42, 1.5);
  geometries.push(bridgeBaseGeo);

  const bridgeBase = new THREE.Mesh(bridgeBaseGeo, innerMaterial);
  bridgeBase.position.set(0, -R_IN + 0.014, 0);
  bridgeGroup.add(bridgeBase);

  // 6. Dual optical PPG sensor lens domes
  const lensGeo = new THREE.SphereGeometry(0.038, 24, 16);
  lensGeo.scale(1.15, 0.34, 1.0);
  geometries.push(lensGeo);

  const bezelRingGeo = new THREE.TorusGeometry(0.041, 0.005, 12, 24);
  bezelRingGeo.rotateX(Math.PI / 2);
  geometries.push(bezelRingGeo);

  const lensPositions = [-0.105, 0.105];
  lensPositions.forEach((lx) => {
    const lens = new THREE.Mesh(lensGeo, lensMaterial);
    lens.position.set(lx, -R_IN + 0.028, 0);
    const bezel = new THREE.Mesh(bezelRingGeo, bevelMaterial);
    bezel.position.set(lx, -R_IN + 0.029, 0);
    bridgeGroup.add(lens, bezel);
  });

  // 7. Signature gold temperature probe contact pip (#F0A858)
  const goldPipGeo = new THREE.CylinderGeometry(0.026, 0.028, 0.012, 24);
  geometries.push(goldPipGeo);
  const goldPip = new THREE.Mesh(goldPipGeo, goldPipMaterial);
  goldPip.position.set(0, -R_IN + 0.029, 0);
  bridgeGroup.add(goldPip);

  // 8. Subtle micro LED glints inside sensor domes
  const ledGeo = new THREE.SphereGeometry(0.0085, 12, 12);
  geometries.push(ledGeo);
  const ledCyan = new THREE.Mesh(ledGeo, cyanLedMat);
  ledCyan.position.set(-0.105, -R_IN + 0.038, 0.012);
  const ledGreen = new THREE.Mesh(ledGeo, greenLedMat);
  ledGreen.position.set(0.105, -R_IN + 0.038, -0.01);
  const ledRed = new THREE.Mesh(ledGeo, redLedMat);
  ledRed.position.set(-0.095, -R_IN + 0.038, -0.014);
  bridgeGroup.add(ledCyan, ledGreen, ledRed);

  // 9. Subtle outer alignment facet dimple at 12 o'clock (signature Aura tactile notch)
  const notchGeo = new THREE.CylinderGeometry(0.018, 0.02, 0.008, 24);
  notchGeo.rotateX(Math.PI / 2);
  geometries.push(notchGeo);
  const notch = new THREE.Mesh(notchGeo, bevelMaterial);
  notch.position.set(0, -R_OUT - 0.011, HALF_W * 0.62);
  root.add(notch);

  root.add(bridgeGroup);

  // 10. Soft radial grounding contact shadow beneath the ring
  const shadowGeo = new THREE.PlaneGeometry(2.6, 1.8);
  shadowGeo.rotateX(-Math.PI / 2);
  geometries.push(shadowGeo);
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.set(0, -1.42, 0);
  root.add(shadowPlane);

  // Orient initial sculptural presentation angle showing both brushed titanium & inner sensor bridge
  root.rotation.set(0.06, 0.14, 0);

  return {
    root,
    outerMaterial,
    bevelMaterial,
    applyFinish(finish: RingFinish) {
      outerMaterial.color.setHex(finish.metalColor);
      outerMaterial.roughness = finish.roughness;
      outerMaterial.metalness = finish.metalness;
      bevelMaterial.color.setHex(finish.bevelColor);
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
