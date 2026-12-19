import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createAuraRing, type AuraRingRig } from '@/src/lib/createAuraRing';
import { RING_FINISHES, type FinishId } from '@/src/lib/finishes';

gsap.registerPlugin(ScrollTrigger);

interface Pose {
  px: number;
  py: number;
  pz: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  staticGlue?: boolean;
}

const BASE = 0.88;

const POSES: Record<'hero' | 'about' | 'benefits' | 'app' | 'buy', Pose> = {
  hero: { px: 0, py: -0.055, pz: 0, rx: 0.36, ry: -0.58, rz: 0.14, scale: BASE },
  about: { px: 2.38, py: 0.04, pz: 0, rx: 0.28, ry: 0.62, rz: -0.16, scale: BASE * 1.38 },
  benefits: { px: -2.25, py: 0.06, pz: 0, rx: 0.42, ry: -0.45, rz: 0.18, scale: BASE * 1.44 },
  app: { px: 2.25, py: 0.0, pz: 0, rx: 0.24, ry: 0.78, rz: -0.12, scale: BASE * 1.15 },
  buy: { px: 0, py: -0.08, pz: 0, rx: 0.42, ry: -0.48, rz: 0.08, scale: BASE * 0.94 },
};

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface ScrollSceneProps {
  finishId: FinishId;
  active: boolean;
}

export function ScrollScene({ finishId, active }: ScrollSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const ringRigRef = useRef<AuraRingRig | null>(null);
  const finishRef = useRef<FinishId>(finishId);
  const [interactive, setInteractive] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Sync material finish live without rebuilding WebGL context
  useEffect(() => {
    finishRef.current = finishId;
    const finish = RING_FINISHES.find((f) => f.id === finishId) ?? RING_FINISHES[0];
    ringRigRef.current?.applyFinish(finish);
  }, [finishId]);

  useEffect(() => {
    if (!active) return;
    const host = canvasHostRef.current;
    const wrapper = containerRef.current;
    if (!host || !wrapper) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();

    // Camera framed for 1440px desktop editorial proportions
    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.35, 6.2);
    camera.lookAt(0, 0, 0);

    // Mandatory Studio Environment Reflections (RoomEnvironment)
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Warm/cool 3-point studio lighting rig matched to dawn-peach / glacial-blue palette
    const hemi = new THREE.HemisphereLight(0xd9e8ff, 0xe8c5b8, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1de, 2.3);
    keyLight.position.set(-4.5, 5.2, 4.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 3.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.45);
    rimLight.position.set(4.8, 2.6, -3.5);
    scene.add(rimLight);

    const peachBounce = new THREE.DirectionalLight(0xffcfb8, 1.15);
    peachBounce.position.set(2.8, -3.4, 3.6);
    scene.add(peachBounce);

    // Studio softbox highlights on real GPUs
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxTop = new THREE.RectAreaLight(0xffffff, 2.6, 6, 2);
      softboxTop.position.set(0, 4.2, 2.5);
      softboxTop.lookAt(0, 0, 0);
      scene.add(softboxTop);

      const softboxSide = new THREE.RectAreaLight(0xffe9d6, 1.8, 2.5, 5);
      softboxSide.position.set(-4.5, 0.4, 3.2);
      softboxSide.lookAt(0, 0, 0);
      scene.add(softboxSide);
    }

    // Three nested THREE.Groups per PDF Section 6:
    // outerGroup: GSAP scroll choreography transform
    // middleGroup: ambient spin + subtle hover bob (OFF in Buy section)
    // innerGroup: damped interactive pointer drag
    const outerGroup = new THREE.Group();
    const middleGroup = new THREE.Group();
    const innerGroup = new THREE.Group();

    const startFinish = RING_FINISHES.find((f) => f.id === finishRef.current) ?? RING_FINISHES[0];
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const rig = createAuraRing(startFinish, maxAniso);
    ringRigRef.current = rig;

    innerGroup.add(rig.root);
    middleGroup.add(innerGroup);
    outerGroup.add(middleGroup);
    scene.add(outerGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Responsive scale helper so narrow viewports stay balanced
    const getResponsivePose = (pose: Pose): Pose => {
      const w = window.innerWidth;
      if (w < 768) {
        return {
          ...pose,
          px: pose.px === 0 ? 0 : pose.px * 0.14,
          py: pose.py - 0.18,
          scale: pose.scale * 0.68,
        };
      }
      if (w < 1180) {
        return {
          ...pose,
          px: pose.px * 0.68,
          scale: pose.scale * 0.84,
        };
      }
      return pose;
    };

    const setPoseInstant = (pose: Pose) => {
      const p = getResponsivePose(pose);
      gsap.set(outerGroup.position, { x: p.px, y: p.py, z: p.pz });
      gsap.set(outerGroup.rotation, { x: p.rx, y: p.ry, z: p.rz });
      gsap.set(outerGroup.scale, { x: p.scale, y: p.scale, z: p.scale });
    };

    const animateTo = (pose: Pose) => {
      const p = getResponsivePose(pose);
      if (p.staticGlue) {
        setPoseInstant(pose);
        return;
      }
      gsap.to(outerGroup.position, {
        x: p.px,
        y: p.py,
        z: p.pz,
        duration: 0.7,
        ease: 'power3.inOut',
        overwrite: true,
      });
      gsap.to(outerGroup.rotation, {
        x: p.rx,
        y: p.ry,
        z: p.rz,
        duration: 0.7,
        ease: 'power3.inOut',
        overwrite: true,
      });
      gsap.to(outerGroup.scale, {
        x: p.scale,
        y: p.scale,
        z: p.scale,
        duration: 0.7,
        ease: 'power3.inOut',
        overwrite: true,
      });
    };

    // Initial Hero pose set IMMEDIATELY with no ScrollTrigger on #hero
    setPoseInstant(POSES.hero);
    wrapper.style.opacity = '1';
    wrapper.style.visibility = 'visible';

    // Track choreography state flags
    let isBuyStatic = false;
    let isInteractiveMode = false;
    let isHidden = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const lenisRaf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);

    // Interactivity check for #hero and #buy middle 40% viewport rule
    const updateInteractive = () => {
      const vh = window.innerHeight;
      const midTop = vh * 0.25;
      const midBottom = vh * 0.75;
      const checkZone = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top < midBottom && rect.bottom > midTop;
      };
      const inHero = checkZone('hero');
      const inBuy = checkZone('buy');
      const nextInteractive = (inHero || inBuy) && !isHidden;
      if (nextInteractive !== isInteractiveMode) {
        isInteractiveMode = nextInteractive;
        setInteractive(nextInteractive);
      }
      isBuyStatic = inBuy;
    };

    lenis.on('scroll', updateInteractive);

    // Discrete Callback-Based ScrollTriggers (NOT scrub!)
    const triggers: ScrollTrigger[] = [];

    const makeTrigger = (
      selector: string,
      opts: Omit<ScrollTrigger.Vars, 'trigger'>
    ) => {
      const el = document.querySelector(selector);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        ...opts,
      });
      triggers.push(st);
    };

    makeTrigger('#about', {
      start: 'top 62%',
      end: 'bottom 38%',
      onEnter: () => {
        isBuyStatic = false;
        isHidden = false;
        wrapper.style.visibility = 'visible';
        wrapper.style.opacity = '1';
        animateTo(POSES.about);
      },
      onLeaveBack: () => {
        isBuyStatic = false;
        wrapper.style.opacity = '1';
        animateTo(POSES.hero);
      },
    });

    makeTrigger('#benefits', {
      start: 'top 62%',
      end: 'bottom 38%',
      onEnter: () => {
        isBuyStatic = false;
        wrapper.style.opacity = '1';
        animateTo(POSES.benefits);
      },
      onLeaveBack: () => {
        isBuyStatic = false;
        wrapper.style.opacity = '1';
        animateTo(POSES.about);
      },
    });

    makeTrigger('#app', {
      start: 'top 62%',
      end: 'bottom 38%',
      onEnter: () => {
        isBuyStatic = false;
        wrapper.style.opacity = '1';
        animateTo(POSES.app);
      },
      onLeaveBack: () => {
        isBuyStatic = false;
        wrapper.style.opacity = '1';
        animateTo(POSES.benefits);
      },
    });

    makeTrigger('#unboxing', {
      start: 'top 70%',
      end: 'bottom 30%',
      onEnter: () => {
        isHidden = true;
        wrapper.style.opacity = '0';
        updateInteractive();
      },
      onLeaveBack: () => {
        isHidden = false;
        wrapper.style.visibility = 'visible';
        wrapper.style.opacity = '1';
        animateTo(POSES.app);
        updateInteractive();
      },
    });

    makeTrigger('#buy', {
      start: 'top 65%',
      end: 'bottom 35%',
      onEnter: () => {
        isHidden = false;
        isBuyStatic = true;
        wrapper.style.visibility = 'visible';
        wrapper.style.opacity = '1';
        // Reset gentle hover offset cleanly for static pocket framing
        gsap.to(middleGroup.position, { y: 0, duration: 0.4, overwrite: true });
        animateTo(POSES.buy);
        updateInteractive();
      },
      onLeaveBack: () => {
        isBuyStatic = false;
        isHidden = true;
        wrapper.style.opacity = '0';
        animateTo(POSES.app);
        updateInteractive();
      },
    });

    makeTrigger('#testimonials', {
      start: 'top 78%',
      end: 'bottom 20%',
      onEnter: () => {
        isHidden = true;
        wrapper.style.opacity = '0';
        gsap.to(outerGroup.scale, {
          x: 0.3,
          y: 0.3,
          z: 0.3,
          duration: 0.6,
          ease: 'power3.inOut',
          overwrite: true,
        });
        updateInteractive();
      },
      onLeaveBack: () => {
        isHidden = false;
        isBuyStatic = true;
        wrapper.style.visibility = 'visible';
        wrapper.style.opacity = '1';
        animateTo(POSES.buy);
        updateInteractive();
      },
    });

    makeTrigger('#premium-banner', {
      start: 'top 95%',
      onEnter: () => {
        isHidden = true;
        wrapper.style.visibility = 'hidden';
        wrapper.style.opacity = '0';
        updateInteractive();
      },
      onLeaveBack: () => {
        wrapper.style.visibility = 'visible';
        updateInteractive();
      },
    });

    // Pointer drag controls scoped to the ring canvas (only active when .ring-canvas-interactive)
    const onPointerDown = (e: PointerEvent) => {
      if (!isInteractiveMode) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      targetRotY += dx * 0.011;
      targetRotX = Math.max(-0.85, Math.min(0.85, targetRotX + dy * 0.008));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    wrapper.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize listener
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      ScrollTrigger.refresh();
      updateInteractive();
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Ambient spin & gentle hover bob inside middleGroup
      // Disabled in Buy section (static) and while user drags
      if (!prefersReducedMotion && !isBuyStatic && !isDragging) {
        middleGroup.rotation.y += dt * 0.28;
        middleGroup.position.y = Math.sin(t * 1.2) * 0.068;
        middleGroup.rotation.x = Math.sin(t * 0.72) * 0.045;
      } else if (isBuyStatic) {
        // Settle gently to flat zero drift in Buy pocket
        middleGroup.position.y = THREE.MathUtils.damp(middleGroup.position.y, 0, 6, dt);
        middleGroup.rotation.x = THREE.MathUtils.damp(middleGroup.rotation.x, 0, 6, dt);
      }

      // Smooth damped pointer drag rotation inside innerGroup
      innerGroup.rotation.x = THREE.MathUtils.damp(innerGroup.rotation.x, targetRotX, 8, dt);
      innerGroup.rotation.y = THREE.MathUtils.damp(innerGroup.rotation.y, targetRotY, 8, dt);

      // Gentle return snap when released outside Buy section
      if (!isDragging && !isBuyStatic) {
        targetRotX = THREE.MathUtils.damp(targetRotX, 0, 2.2, dt);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    updateInteractive();
    tick();

    // Ensure ScrollTrigger recalculates after fonts/images settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      disposed = true;
      window.clearTimeout(refreshTimer);
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      gsap.ticker.remove(lenisRaf);
      lenis.destroy();
      triggers.forEach((st) => st.kill());
      wrapper.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      rig.dispose();
      ringRigRef.current = null;
      renderer.dispose();
      if (host.contains(renderer.domElement)) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      className={`ring-canvas ${interactive ? 'ring-canvas-interactive' : ''}`}
      aria-label="Interactive 3D Hussayne Ring 2 preview. Drag to rotate."
    >
      <div ref={canvasHostRef} className="w-full h-full" />
      {webglFailed && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-44 h-44 rounded-full border-[18px] border-[#C9CDD4] shadow-[0_24px_60px_rgba(14,16,20,0.28)]" />
        </div>
      )}
    </div>
  );
}
