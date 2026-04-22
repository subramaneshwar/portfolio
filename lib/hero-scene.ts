import * as THREE from 'three';

declare global {
  interface Window {
    setHeroVariant: (v: string) => void;
    __heroVariant?: string;
  }
}

export function initHeroScene(canvas: HTMLCanvasElement): () => void {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07070a, 0.04);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 0, 12);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x07070a, 1);

  // Shared lights
  const ambient = new THREE.AmbientLight(0x2a1810, 0.3); scene.add(ambient);
  const key = new THREE.PointLight(0xff6b1a, 2.8, 40); key.position.set(6, 4, 6); scene.add(key);
  const fill = new THREE.PointLight(0x4de5e2, 1.8, 40); fill.position.set(-6, -2, 4); scene.add(fill);
  const back = new THREE.PointLight(0xffffff, 0.8, 50); back.position.set(0, 0, -10); scene.add(back);

  // Scene groups — one per variant, toggle visible
  const groups: Record<string, THREE.Group> = {
    crystal: new THREE.Group(),
    grid: new THREE.Group(),
    liquid: new THREE.Group(),
    knot: new THREE.Group(),
  };
  Object.values(groups).forEach(g => scene.add(g));

  // ============================================================
  // VARIANT A: CRYSTAL SHARDS — shattered glass shards cluster
  // ============================================================
  (function buildCrystal() {
    const g = groups.crystal;
    const shardGeos = [
      new THREE.TetrahedronGeometry(0.9, 0),
      new THREE.OctahedronGeometry(0.7, 0),
      new THREE.IcosahedronGeometry(0.6, 0),
      new THREE.ConeGeometry(0.5, 1.4, 4),
    ];
    const colors = [0xff6b1a, 0x4de5e2, 0xffab6b, 0xffffff];
    const shards: THREE.Mesh[] = [];
    for (let i = 0; i < 32; i++) {
      const geo = shardGeos[i % shardGeos.length];
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x0a0a12,
        metalness: 0.2,
        roughness: 0.05,
        transmission: 0.85,
        thickness: 0.6,
        ior: 1.6,
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      });
      const m = new THREE.Mesh(geo, mat);
      const r = 2.2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.5;
      m.position.set(Math.cos(theta) * r, y, Math.sin(theta) * r);
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      m.scale.setScalar(0.5 + Math.random() * 0.9);
      m.userData = {
        orbitR: r,
        orbitT: theta,
        orbitS: (0.05 + Math.random() * 0.15) * (Math.random() < 0.5 ? -1 : 1),
        baseY: y,
        bobS: 0.3 + Math.random() * 0.8,
        bobP: Math.random() * Math.PI * 2,
        spin: new THREE.Vector3(Math.random() * 0.01, Math.random() * 0.01, Math.random() * 0.01),
      };
      g.add(m);
      shards.push(m);
    }
    // wireframe skeletons for more trailer feel
    shards.forEach((m, i) => {
      if (i % 3 !== 0) return;
      const wm = new THREE.Mesh(m.geometry, new THREE.MeshBasicMaterial({ color: colors[i % colors.length], wireframe: true, transparent: true, opacity: 0.4 }));
      wm.scale.copy(m.scale).multiplyScalar(1.08);
      wm.userData = { parent: m };
      g.add(wm);
    });

    g.userData.shards = shards;
  })();

  // ============================================================
  // VARIANT B: CYBER GRID — perspective floor, glowing horizon
  // ============================================================
  (function buildGrid() {
    const g = groups.grid;

    // Floor grid
    const grid = new THREE.GridHelper(120, 80, 0xff6b1a, 0x331a0a);
    grid.position.y = -3;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.6;
    g.add(grid);

    // Sun — big radial plane
    const sunMat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, color1: { value: new THREE.Color(0xff6b1a) }, color2: { value: new THREE.Color(0xffab6b) } },
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `
        uniform float time; uniform vec3 color1; uniform vec3 color2; varying vec2 vUv;
        void main(){
          vec2 p = vUv - 0.5;
          float d = length(p);
          float g = smoothstep(0.5, 0.0, d);
          float stripes = step(0.5, fract((vUv.y - time*0.1)*8.0));
          float s = mix(g, g*0.3, stripes * step(0.5, vUv.y));
          vec3 c = mix(color1, color2, smoothstep(0.0, 0.5, 1.0-d));
          gl_FragColor = vec4(c, s*0.9);
        }`
    });
    const sun = new THREE.Mesh(new THREE.CircleGeometry(6, 64), sunMat);
    sun.position.set(0, 0, -20);
    g.add(sun);
    g.userData.sunMat = sunMat;

    // Floating wireframe monolith (big rotating cube of code)
    const blockGeo = new THREE.BoxGeometry(3, 4, 3);
    const edges = new THREE.EdgesGeometry(blockGeo);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x4de5e2, transparent: true, opacity: 0.8 }));
    line.position.set(0, 0, -2);
    g.add(line);
    const inner = new THREE.Mesh(blockGeo, new THREE.MeshBasicMaterial({ color: 0x4de5e2, transparent: true, opacity: 0.05, wireframe: true }));
    inner.position.copy(line.position);
    g.add(inner);
    g.userData.line = line;
    g.userData.inner = inner;

    // Orbiting accent rings
    for (let i = 0; i < 2; i++) {
      const rg = new THREE.TorusGeometry(2.4 + i * 0.3, 0.02, 8, 120);
      const rm = new THREE.MeshBasicMaterial({ color: i ? 0x4de5e2 : 0xff6b1a, transparent: true, opacity: 0.5 });
      const r = new THREE.Mesh(rg, rm);
      r.position.copy(line.position);
      r.rotation.x = Math.random() * Math.PI;
      r.userData = { s: 0.004 + Math.random() * 0.004 };
      g.add(r);
    }

    // Stars behind
    const starGeo = new THREE.BufferGeometry();
    const sp = new Float32Array(600);
    for (let i = 0; i < 200; i++) {
      sp[i*3] = (Math.random() - 0.5) * 80;
      sp[i*3+1] = Math.random() * 20 + 2;
      sp[i*3+2] = -30 - Math.random() * 40;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.08, transparent: true, opacity: 0.6 }));
    g.add(stars);
  })();

  // ============================================================
  // VARIANT C: LIQUID — big metallic sphere + orbiting shards
  // ============================================================
  (function buildLiquid() {
    const g = groups.liquid;
    // Chrome displacement sphere
    const sphereGeo = new THREE.IcosahedronGeometry(2.4, 40);
    const origPos = (sphereGeo.attributes.position.array as Float32Array).slice();
    sphereGeo.userData = { orig: origPos };
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x111118,
      metalness: 1.0,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
      emissive: 0xff6b1a,
      emissiveIntensity: 0.05,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    g.add(sphere);
    g.userData.sphere = sphere;

    // Outer fresnel halo
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xff6b1a, transparent: true, opacity: 0.15, side: THREE.BackSide,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(2.9, 48, 48), haloMat);
    g.add(halo);

    // Inner glowing core
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.6, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xff6b1a, transparent: true, opacity: 0.9 })
    );
    g.add(core);
    g.userData.core = core;

    // Orbiting small shards
    const orbiters: THREE.Mesh[] = [];
    for (let i = 0; i < 14; i++) {
      const og = new THREE.TetrahedronGeometry(0.12, 0);
      const om = new THREE.MeshStandardMaterial({ color: 0x4de5e2, metalness: 0.8, roughness: 0.2, emissive: 0x4de5e2, emissiveIntensity: 0.5 });
      const o = new THREE.Mesh(og, om);
      o.userData = {
        r: 3 + Math.random() * 1.5,
        theta: Math.random() * Math.PI * 2,
        phi: (Math.random() - 0.5) * 0.5,
        s: 0.3 + Math.random() * 0.4,
      };
      g.add(o);
      orbiters.push(o);
    }
    g.userData.orbiters = orbiters;

    // Volumetric rays (cone meshes)
    for (let i = 0; i < 6; i++) {
      const rayGeo = new THREE.ConeGeometry(0.8, 10, 16, 1, true);
      const rayMat = new THREE.MeshBasicMaterial({
        color: 0xff6b1a, transparent: true, opacity: 0.04, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
      });
      const ray = new THREE.Mesh(rayGeo, rayMat);
      const ang = (i / 6) * Math.PI * 2;
      ray.position.set(Math.cos(ang) * 2, 0, Math.sin(ang) * 2);
      ray.lookAt(0, 0, 0);
      ray.rotateX(Math.PI / 2);
      g.add(ray);
    }
  })();

  // ============================================================
  // VARIANT D: KNOT (original)
  // ============================================================
  (function buildKnot() {
    const g = groups.knot;
    const knotGeo = new THREE.TorusKnotGeometry(2.2, 0.55, 220, 32, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({ color: 0x1a1a22, metalness: 0.9, roughness: 0.15, emissive: 0xff6b1a, emissiveIntensity: 0.08 });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    g.add(knot);
    const wireMat = new THREE.MeshBasicMaterial({ color: 0xff6b1a, wireframe: true, transparent: true, opacity: 0.35 });
    const wireKnot = new THREE.Mesh(knotGeo, wireMat);
    wireKnot.scale.setScalar(1.01);
    g.add(wireKnot);
    g.userData = { knot, wireKnot, knotMat };
  })();

  // Shared particle starfield
  const PCOUNT = 600;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(PCOUNT * 3);
  for (let i = 0; i < PCOUNT; i++) {
    const r = 10 + Math.random() * 18;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pPos[i*3] = r * Math.sin(phi) * Math.cos(theta);
    pPos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
    pPos[i*3+2] = r * Math.cos(phi);
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffab6b, size: 0.04, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(particles);

  // === Variant switching ===
  function setVariant(v: string) {
    Object.entries(groups).forEach(([k, g]) => { g.visible = (k === v); });
    window.__heroVariant = v;
    try { localStorage.setItem('heroVariant', v); } catch { }
  }
  const stored = (() => { try { return localStorage.getItem('heroVariant'); } catch { return null; } })();
  setVariant(stored || 'crystal');
  window.setHeroVariant = setVariant;

  // === Mouse + scroll ===
  const mouseT = { x: 0, y: 0 };
  const mouseC = { x: 0, y: 0 };
  window.addEventListener('pointermove', e => {
    mouseT.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseT.y = (e.clientY / window.innerHeight) * 2 - 1;
  });
  let scrollT = 0;
  window.addEventListener('scroll', () => { scrollT = window.scrollY / window.innerHeight; });

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  let rafId: number = 0;

  function animate() {
    const t = clock.getElapsedTime();
    mouseC.x += (mouseT.x - mouseC.x) * 0.05;
    mouseC.y += (mouseT.y - mouseC.y) * 0.05;

    const v = window.__heroVariant;

    // CRYSTAL
    if (v === 'crystal') {
      const g = groups.crystal;
      g.rotation.y = t * 0.08 + mouseC.x * 0.4;
      g.rotation.x = mouseC.y * 0.2;
      (g.userData.shards as THREE.Mesh[] | undefined)?.forEach(m => {
        m.userData.orbitT += m.userData.orbitS * 0.01;
        m.position.x = Math.cos(m.userData.orbitT) * m.userData.orbitR;
        m.position.z = Math.sin(m.userData.orbitT) * m.userData.orbitR;
        m.position.y = m.userData.baseY + Math.sin(t * m.userData.bobS + m.userData.bobP) * 0.3;
        m.rotation.x += m.userData.spin.x;
        m.rotation.y += m.userData.spin.y;
        m.rotation.z += m.userData.spin.z;
      });
    }
    // GRID
    if (v === 'grid') {
      const g = groups.grid;
      if (g.userData.sunMat) g.userData.sunMat.uniforms.time.value = t;
      if (g.userData.line) {
        g.userData.line.rotation.y = t * 0.3 + mouseC.x * 0.3;
        g.userData.line.rotation.x = t * 0.2 + mouseC.y * 0.2;
        g.userData.inner.rotation.copy(g.userData.line.rotation);
      }
      g.children.forEach(c => {
        if (c.userData && c.userData.s) {
          c.rotation.x += c.userData.s;
          c.rotation.y += c.userData.s * 0.7;
        }
      });
    }
    // LIQUID
    if (v === 'liquid') {
      const g = groups.liquid;
      const s: THREE.Mesh | undefined = g.userData.sphere;
      if (s) {
        s.rotation.y = t * 0.2 + mouseC.x * 0.3;
        s.rotation.x = t * 0.15 + mouseC.y * 0.3;
        // Distort vertices
        const pos = s.geometry.attributes.position as THREE.BufferAttribute;
        const orig: Float32Array = s.geometry.userData.orig;
        for (let i = 0; i < pos.count; i++) {
          const ox = orig[i*3], oy = orig[i*3+1], oz = orig[i*3+2];
          const n = Math.sin(ox*1.5 + t*1.2) * Math.cos(oy*1.5 + t*0.9) * Math.sin(oz*1.5 + t*1.1);
          const f = 1 + n * 0.08;
          (pos.array as Float32Array)[i*3] = ox * f;
          (pos.array as Float32Array)[i*3+1] = oy * f;
          (pos.array as Float32Array)[i*3+2] = oz * f;
        }
        pos.needsUpdate = true;
        s.geometry.computeVertexNormals();
      }
      const core: THREE.Mesh | undefined = g.userData.core;
      if (core) {
        core.scale.setScalar(1 + Math.sin(t*3)*0.15);
        (core.material as THREE.MeshBasicMaterial).opacity = 0.7 + Math.sin(t*3)*0.2;
      }
      (g.userData.orbiters as THREE.Mesh[] | undefined)?.forEach(o => {
        o.userData.theta += o.userData.s * 0.015;
        o.position.x = Math.cos(o.userData.theta) * o.userData.r;
        o.position.z = Math.sin(o.userData.theta) * o.userData.r;
        o.position.y = Math.sin(o.userData.theta * 2 + o.userData.phi * 3) * 1.2;
        o.rotation.x += 0.02; o.rotation.y += 0.03;
      });
    }
    // KNOT
    if (v === 'knot') {
      const { knot, wireKnot, knotMat } = groups.knot.userData as { knot: THREE.Mesh; wireKnot: THREE.Mesh; knotMat: THREE.MeshStandardMaterial };
      if (knot) {
        knot.rotation.x = t * 0.15 + mouseC.y * 0.3;
        knot.rotation.y = t * 0.25 + mouseC.x * 0.4;
        wireKnot.rotation.copy(knot.rotation);
        knotMat.emissiveIntensity = 0.06 + (Math.sin(t * 2) + 1) * 0.05;
      }
    }

    particles.rotation.y = t * 0.02;
    particles.rotation.x = t * 0.01;

    camera.position.x = mouseC.x * 1.2;
    camera.position.y = -mouseC.y * 0.6 - scrollT * 2;
    camera.position.z = 12 + scrollT * 8;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }
  animate();

  return () => {
    cancelAnimationFrame(rafId);
    renderer.dispose();
    window.removeEventListener('resize', onResize);
  };
}
