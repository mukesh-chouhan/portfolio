/**
 * MUKESH CHOUHAN — Scroll-Driven 3D Engine (Three.js UMD r147)
 * Classic non-module runtime so WebGL, extruded 3D TextGeometry, and shaders
 * initialize identically over HTTP(S), localhost, and direct file:// URLs.
 */
(function () {
  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FORCE_NOGL = new URLSearchParams(window.location.search).get('nogl') === '1';

  function activateFallback(reason) {
    document.documentElement.classList.add('no-webgl');
    document.body.classList.add('no-webgl');
    window.__hero3d = { fallback: true, reason: reason || 'webgl-unavailable' };
    window.dispatchEvent(new CustomEvent('hero3d:ready', { detail: { fallback: true } }));
  }

  function buildMorphAttributes(count) {
    const pos0 = new Float32Array(count * 3);
    const pos1 = new Float32Array(count * 3);
    const pos2 = new Float32Array(count * 3);
    const pos3 = new Float32Array(count * 3);
    const rnd = new Float32Array(count);

    const gridCols = Math.ceil(Math.sqrt(count));
    const p = 3, q = 5;

    for (let i = 0; i < count; i++) {
      rnd[i] = Math.random();
      const u = i / count;

      // 0: Hero wide orbital cyber field
      pos0[i * 3] = (Math.random() - 0.5) * 26;
      pos0[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos0[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;

      // 1: Torus-knot topology (p=3, q=5)
      const t = u * Math.PI * 2 * 3.0 + (Math.random() - 0.5) * 0.25;
      const r = 2.4 + Math.cos(q * t) * 0.85;
      pos1[i * 3] = r * Math.cos(p * t) + (Math.random() - 0.5) * 0.45;
      pos1[i * 3 + 1] = r * Math.sin(p * t) + (Math.random() - 0.5) * 0.45;
      pos1[i * 3 + 2] = Math.sin(q * t) * 1.45 - 1.5 + (Math.random() - 0.5) * 0.45;

      // 2: Structured 3D undulating matrix plane
      const gx = ((i % gridCols) / gridCols - 0.5) * 20;
      const gz = (Math.floor(i / gridCols) / gridCols - 0.5) * 16 - 2;
      pos2[i * 3] = gx;
      pos2[i * 3 + 1] = Math.sin(gx * 0.45) * Math.cos(gz * 0.45) * 1.35 - 0.8;
      pos2[i * 3 + 2] = gz;

      // 3: Concentric spherical constellation
      const phi = Math.acos(1 - 2 * u);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 3.2 + (Math.random() - 0.5) * 1.8;
      pos3[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      pos3[i * 3 + 1] = rad * Math.cos(phi) + 0.3;
      pos3[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta) - 1.6;
    }

    return { pos0, pos1, pos2, pos3, rnd };
  }

  function createRenderer(canvas) {
    const configs = [
      { canvas, antialias: true, alpha: false, powerPreference: 'high-performance' },
      { canvas, antialias: true, alpha: false },
      { canvas, antialias: false, alpha: false }
    ];
    let lastErr = null;
    for (const cfg of configs) {
      try {
        return new THREE.WebGLRenderer(cfg);
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error('WebGLRenderer init failed');
  }

  function initHero3D() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || FORCE_NOGL || !window.WebGLRenderingContext || !window.THREE) {
      activateFallback(FORCE_NOGL ? 'nogl-flag' : 'no-webgl-support');
      return;
    }

    let renderer;
    try {
      renderer = createRenderer(canvas);
    } catch (err) {
      activateFallback(err && err.message);
      return;
    }

    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      activateFallback('webglcontextlost');
    }, false);

    const getW = () => Math.max(1, window.innerWidth);
    const getH = () => Math.max(1, window.innerHeight);
    const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(getDpr());
    renderer.setSize(getW(), getH(), false);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.setClearColor(0x05060a, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05060a);
    scene.fog = new THREE.FogExp2(0x05060a, 0.038);

    const camera = new THREE.PerspectiveCamera(42, getW() / getH(), 0.1, 140);

    /* ---------- CatmullRomCurve3 Continuous Chapter Camera Path ---------- */
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.45, 9.4),
      new THREE.Vector3(-2.1, 1.15, 7.6),
      new THREE.Vector3(1.8, 0.9, 8.2),
      new THREE.Vector3(2.4, 2.2, 7.0),
      new THREE.Vector3(0.0, 2.8, 9.8),
      new THREE.Vector3(-1.8, 1.3, 7.4),
      new THREE.Vector3(1.2, 0.6, 6.8),
      new THREE.Vector3(0.0, 0.35, 6.2)
    ], false, 'catmullrom', 0.45);

    const camLookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.25, -1.0),
      new THREE.Vector3(0.3, 0.15, -1.5),
      new THREE.Vector3(0.0, -0.1, -1.8),
      new THREE.Vector3(0.1, 0.1, -1.5),
      new THREE.Vector3(0.0, -0.4, -2.0),
      new THREE.Vector3(0.0, 0.2, -1.6),
      new THREE.Vector3(0.0, 0.3, -1.5),
      new THREE.Vector3(0.0, 0.3, -1.6)
    ], false, 'catmullrom', 0.45);

    /* ---------- Electric Blue (#3b82f6) & Violet (#8b5cf6) Lighting ---------- */
    scene.add(new THREE.HemisphereLight(0xbfdbfe, 0x05060a, 0.68));

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.8);
    keyLight.position.set(-3.5, 5.5, 9.5);
    scene.add(keyLight);

    const frontFill = new THREE.DirectionalLight(0xdbeafe, 1.35);
    frontFill.position.set(1.2, 1.5, 10.0);
    scene.add(frontFill);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.5);
    rimLight.position.set(3.5, 4.0, -6.5);
    scene.add(rimLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 4.8, 30, 1.3);
    blueLight.position.set(-4.2, 1.8, 4.5);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 4.8, 30, 1.3);
    violetLight.position.set(4.4, -1.2, 4.2);
    scene.add(violetLight);

    /* ---------- Abstract Futuristic Orbital Core ---------- */
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const coreGroup = new THREE.Group();
    coreGroup.position.set(0.35, 0.15, -2.1);
    heroGroup.add(coreGroup);

    const polyMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.55, 2),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.16
      })
    );
    coreGroup.add(polyMesh);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.35, 0.022, 16, 120),
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        emissive: 0x3b82f6,
        emissiveIntensity: 1.4,
        roughness: 0.2,
        metalness: 0.85,
        transparent: true,
        opacity: 0.72
      })
    );
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    coreGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.15, 0.016, 16, 140),
      new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x8b5cf6,
        emissiveIntensity: 1.25,
        roughness: 0.22,
        metalness: 0.85,
        transparent: true,
        opacity: 0.56
      })
    );
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, Math.PI * 0.12);
    coreGroup.add(ring2);

    /* Cyber Perspective Horizon Grid */
    const gridGroup = new THREE.Group();
    gridGroup.position.set(0, -3.25, -3.5);
    const gridMain = new THREE.GridHelper(54, 54, 0x3b82f6, 0x17203a);
    if (Array.isArray(gridMain.material)) {
      gridMain.material.forEach(m => { m.transparent = true; m.opacity = 0.26; });
    } else {
      gridMain.material.transparent = true;
      gridMain.material.opacity = 0.26;
    }
    gridGroup.add(gridMain);
    scene.add(gridGroup);

    /* ---------- GPU Attribute-Blended Particle Morphing System ---------- */
    const isNarrow = getW() < 768;
    const particleCount = isNarrow ? 900 : 1800;
    const morph = buildMorphAttributes(particleCount);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(morph.pos0, 3));
    pGeo.setAttribute('aPos1', new THREE.BufferAttribute(morph.pos1, 3));
    pGeo.setAttribute('aPos2', new THREE.BufferAttribute(morph.pos2, 3));
    pGeo.setAttribute('aPos3', new THREE.BufferAttribute(morph.pos3, 3));
    pGeo.setAttribute('aRandom', new THREE.BufferAttribute(morph.rnd, 1));

    const pMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uPixelRatio: { value: getDpr() },
        uPointer: { value: new THREE.Vector2(0, 0) }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: [
        'uniform float uTime;',
        'uniform float uMorph;',
        'uniform float uPixelRatio;',
        'uniform vec2 uPointer;',
        'attribute vec3 aPos1;',
        'attribute vec3 aPos2;',
        'attribute vec3 aPos3;',
        'attribute float aRandom;',
        'varying float vMix;',
        'varying float vAlpha;',
        'void main() {',
        '  float stagger = clamp((uMorph - aRandom * 0.22), 0.0, 3.0);',
        '  vec3 p;',
        '  if (stagger < 1.0) {',
        '    p = mix(position, aPos1, smoothstep(0.0, 1.0, stagger));',
        '  } else if (stagger < 2.0) {',
        '    p = mix(aPos1, aPos2, smoothstep(1.0, 2.0, stagger));',
        '  } else {',
        '    p = mix(aPos2, aPos3, smoothstep(2.0, 3.0, stagger));',
        '  }',
        '  p.x += sin(uTime * 0.45 + aRandom * 18.0) * 0.14 + uPointer.x * (0.25 + aRandom * 0.35);',
        '  p.y += cos(uTime * 0.40 + aRandom * 14.0) * 0.14 + uPointer.y * (0.22 + aRandom * 0.30);',
        '  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);',
        '  gl_Position = projectionMatrix * mvPosition;',
        '  gl_PointSize = clamp((26.0 + aRandom * 22.0) * uPixelRatio / max(0.8, -mvPosition.z), 1.5, 11.0);',
        '  vMix = aRandom;',
        '  vAlpha = smoothstep(32.0, 4.0, -mvPosition.z) * (0.45 + aRandom * 0.55);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'varying float vMix;',
        'varying float vAlpha;',
        'void main() {',
        '  float dist = length(gl_PointCoord - vec2(0.5));',
        '  if (dist > 0.5) discard;',
        '  float strength = pow(1.0 - dist * 2.0, 2.2);',
        '  vec3 cBlue = vec3(0.231, 0.510, 0.965);',
        '  vec3 cViolet = vec3(0.545, 0.361, 0.965);',
        '  vec3 cIce = vec3(0.92, 0.96, 1.0);',
        '  vec3 col = mix(cBlue, cViolet, smoothstep(0.2, 0.8, vMix));',
        '  col = mix(col, cIce, smoothstep(0.75, 1.0, vMix));',
        '  gl_FragColor = vec4(col, strength * vAlpha * 0.85);',
        '}'
      ].join('\n')
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ---------- Genuine 3D Extruded Typography ("MUKESH CHOUHAN") ---------- */
    const textGroup = new THREE.Group();
    heroGroup.add(textGroup);

    const frontMatTop = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.35,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.10,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.34
    });
    const sideMatTop = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 0.85,
      metalness: 0.72,
      roughness: 0.22
    });

    const frontMatSub = new THREE.MeshPhysicalMaterial({
      color: 0xe0e7ff,
      metalness: 0.40,
      roughness: 0.18,
      clearcoat: 0.95,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.40
    });
    const sideMatSub = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.88,
      metalness: 0.75,
      roughness: 0.24
    });

    let word1Mesh = null;
    let word2Mesh = null;

    function getLayoutParams() {
      const aspect = getW() / getH();
      if (aspect < 0.85) return { scale: 0.56, x: 0, y: 1.85, z: -0.3 };
      if (aspect < 1.25) return { scale: 0.76, x: -0.95, y: 1.55, z: 0 };
      return { scale: 0.88, x: -1.75, y: 1.46, z: 0.35 };
    }

    function positionTypography() {
      if (!word1Mesh || !word2Mesh) return;
      const lp = getLayoutParams();
      textGroup.scale.setScalar(lp.scale);
      textGroup.position.set(lp.x, lp.y, lp.z);
    }

    function buildTextFromFont(font) {
      const geo1 = new THREE.TextGeometry('MUKESH', {
        font: font,
        size: 0.82,
        height: 0.24,
        curveSegments: 10,
        bevelEnabled: true,
        bevelThickness: 0.036,
        bevelSize: 0.022,
        bevelOffset: 0,
        bevelSegments: 4
      });
      geo1.center();

      const geo2 = new THREE.TextGeometry('CHOUHAN', {
        font: font,
        size: 0.54,
        height: 0.20,
        curveSegments: 10,
        bevelEnabled: true,
        bevelThickness: 0.028,
        bevelSize: 0.018,
        bevelOffset: 0,
        bevelSegments: 4
      });
      geo2.center();

      word1Mesh = new THREE.Mesh(geo1, [frontMatTop, sideMatTop]);
      word1Mesh.position.set(0, 0.42, 0);

      word2Mesh = new THREE.Mesh(geo2, [frontMatSub, sideMatSub]);
      word2Mesh.position.set(0, -0.44, 0.08);

      textGroup.add(word1Mesh);
      textGroup.add(word2Mesh);
      positionTypography();

      if (!REDUCE_MOTION && window.gsap) {
        window.gsap.fromTo(textGroup.position, { z: -4.2 }, { z: getLayoutParams().z, duration: 1.35, ease: 'power3.out' });
        window.gsap.fromTo(textGroup.rotation, { x: -0.34, y: 0.22 }, { x: 0, y: 0, duration: 1.4, ease: 'power3.out' });
      }

      window.__hero3d = {
        fallback: false,
        textMeshes: 2,
        textGeometry: true,
        particleCount: particleCount,
        camera: camera,
        textGroup: textGroup,
        coreGroup: coreGroup,
        uniforms: pMat.uniforms
      };
      window.dispatchEvent(new CustomEvent('hero3d:ready', { detail: { fallback: false } }));
    }

    const loader = new THREE.FontLoader();
    if (window.__HELVETIKER_BOLD) {
      buildTextFromFont(loader.parse(window.__HELVETIKER_BOLD));
    } else {
      loader.load(
        './assets/three/helvetiker_bold.typeface.json',
        buildTextFromFont,
        undefined,
        function (err) {
          console.warn('[hero-3d] Font load failed:', err);
          activateFallback('font-load-error');
        }
      );
    }

    /* ---------- Interactive Mouse & Scroll Telemetry State ---------- */
    const state = {
      mx: 0,
      my: 0,
      tmx: 0,
      tmy: 0,
      scrollProg: 0,
      smoothScroll: 0
    };

    const _camPos = new THREE.Vector3();
    const _camLook = new THREE.Vector3();

    window.addEventListener('pointermove', function (e) {
      state.tmx = (e.clientX / getW()) * 2 - 1;
      state.tmy = -((e.clientY / getH()) * 2 - 1);
    }, { passive: true });

    window.addEventListener('resize', function () {
      const w = getW();
      const h = getH();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dpr = getDpr();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      pMat.uniforms.uPixelRatio.value = dpr;
      positionTypography();
    }, { passive: true });

    /* ---------- Unified Render Loop ---------- */
    const clock = new THREE.Clock();
    let running = true;

    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) clock.getDelta();
    });

    function renderFrame() {
      requestAnimationFrame(renderFrame);
      if (!running) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      const scrollY = (window.__lenis && !REDUCE_MOTION) ? window.__lenis.scroll : window.scrollY;
      const maxS = Math.max(1, document.documentElement.scrollHeight - getH());
      state.scrollProg = Math.min(1, Math.max(0, scrollY / maxS));

      state.mx += (state.tmx - state.mx) * (REDUCE_MOTION ? 1 : 0.075);
      state.my += (state.tmy - state.my) * (REDUCE_MOTION ? 1 : 0.075);
      state.smoothScroll += (state.scrollProg - state.smoothScroll) * (REDUCE_MOTION ? 1 : 0.09);

      const s = state.smoothScroll;

      camPosCurve.getPoint(s, _camPos);
      camLookCurve.getPoint(s, _camLook);
      camera.position.set(
        _camPos.x + state.mx * 0.5,
        _camPos.y + state.my * 0.3,
        _camPos.z
      );
      camera.lookAt(
        _camLook.x + state.mx * 0.22,
        _camLook.y + state.my * 0.14,
        _camLook.z
      );

      pMat.uniforms.uTime.value = REDUCE_MOTION ? 0 : t;
      pMat.uniforms.uMorph.value = s * 3.0;
      pMat.uniforms.uPointer.value.set(state.mx, state.my);

      const heroRatio = Math.min(1, Math.max(0, scrollY / Math.max(1, getH() * 0.55)));
      const heroFade = 1 - heroRatio;
      if (word1Mesh && word2Mesh) {
        const lp = getLayoutParams();
        textGroup.visible = heroFade > 0.02;
        textGroup.rotation.y = state.mx * 0.14 + Math.sin(t * 0.35) * 0.025 + heroRatio * 0.45;
        textGroup.rotation.x = -state.my * 0.08 - heroRatio * 0.25;
        const zoomScale = lp.scale * (1 + heroRatio * 1.15);
        textGroup.scale.setScalar(zoomScale);
        textGroup.position.set(lp.x, lp.y + heroRatio * 6.5, lp.z + heroRatio * 5.2);
      }

      if (!REDUCE_MOTION) {
        polyMesh.rotation.y += dt * 0.16;
        polyMesh.rotation.x += dt * 0.08;
        ring1.rotation.z += dt * 0.24;
        ring2.rotation.y -= dt * 0.20;
        blueLight.position.x = -4.2 + Math.sin(t * 0.7) * 1.4 + state.mx * 1.5;
        violetLight.position.x = 4.4 + Math.cos(t * 0.65) * 1.4 - state.mx * 1.5;
      }

      gridGroup.position.z = -3.5 + (s * 10.0) % 2.0;

      renderer.render(scene, camera);
    }

    renderFrame();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero3D);
  } else {
    initHero3D();
  }
})();
