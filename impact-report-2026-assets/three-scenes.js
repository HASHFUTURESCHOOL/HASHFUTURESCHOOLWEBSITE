// The Hash Future School Impact Report 2026 — Interactive Three.js Visuals
// Lightweight, responsive, pointer-reactive WebGL layers with graceful fallback & reduced-motion support.

(function () {
  if (typeof window === "undefined" || typeof THREE === "undefined") return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;

  // Test WebGL support safely
  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      return !!(
        window.WebGLRenderingContext &&
        (c.getContext("webgl") || c.getContext("experimental-webgl"))
      );
    } catch (e) {
      return false;
    }
  }
  if (!hasWebGL()) return;

  // Helper: create a crisp glowing soft dot texture via offscreen canvas (no external assets)
  function makeGlowTexture(hexColor) {
    const size = 64;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, hexColor);
    grad.addColorStop(0.35, hexColor + "aa");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }

  // ------------------------------------------------------------------
  // 1. HERO INTERACTIVE 3D CONSTELLATION & ORBITAL RINGS
  // ------------------------------------------------------------------
  function initHeroScene() {
    const container = document.getElementById("heroThreeBg");
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle floating orbital rings (positioned softly toward right-center behind logo card)
    const ringsGroup = new THREE.Group();
    ringsGroup.position.set(isMobile ? 0 : 4.2, isMobile ? 0.5 : 0.4, -2);
    scene.add(ringsGroup);

    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xa3e635,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.04, 12, 96), ringMat1);
    ring1.rotation.set(1.12, 0.35, 0.2);
    ringsGroup.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6.1, 0.03, 10, 96), ringMat2);
    ring2.rotation.set(0.65, -0.5, 0.9);
    ringsGroup.add(ring2);

    const coreGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    ringsGroup.add(coreMesh);

    // Particle constellation
    const count = isMobile ? 75 : 145;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = [];
    const palette = [
      new THREE.Color(0xa3e635),
      new THREE.Color(0x34d399),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random seed for clean layout
      const s = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s - Math.floor(s);
      const s2 = Math.sin((i + 17) * 78.233) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin((i + 43) * 39.425) * 43758.5453;
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 28;
      positions[i * 3 + 1] = (r2 - 0.5) * 16;
      positions[i * 3 + 2] = (r3 - 0.5) * 12 - 2;
      velocities.push({
        x: (r2 - 0.5) * 0.008,
        y: (r3 - 0.5) * 0.008,
      });

      const col = palette[i % palette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    ptsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const ptsMat = new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.28,
      map: makeGlowTexture("#ffffff"),
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    scene.add(points);

    // Dynamic connecting lines (subset for crisp performance)
    const maxSegments = isMobile ? 80 : 180;
    const linePos = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    // Pointer parallax
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("mousemove", (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    let heroVisible = true;
    const io = new IntersectionObserver((entries) => {
      heroVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 });
    io.observe(container);

    function resize() {
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", resize);

    let frame = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!heroVisible) return;
      frame += 0.01;

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      if (!prefersReduced) {
        const pos = ptsGeo.attributes.position.array;
        for (let i = 0; i < count; i++) {
          pos[i * 3] += velocities[i].x;
          pos[i * 3 + 1] += velocities[i].y;
          if (pos[i * 3] > 14 || pos[i * 3] < -14) velocities[i].x *= -1;
          if (pos[i * 3 + 1] > 8 || pos[i * 3 + 1] < -8) velocities[i].y *= -1;
        }
        ptsGeo.attributes.position.needsUpdate = true;

        let seg = 0;
        const thresholdSq = 14.5;
        for (let i = 0; i < count && seg < maxSegments; i++) {
          for (let j = i + 1; j < count && seg < maxSegments; j++) {
            const dx = pos[i * 3] - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            if (dx * dx + dy * dy + dz * dz < thresholdSq) {
              linePos[seg * 6] = pos[i * 3];
              linePos[seg * 6 + 1] = pos[i * 3 + 1];
              linePos[seg * 6 + 2] = pos[i * 3 + 2];
              linePos[seg * 6 + 3] = pos[j * 3];
              linePos[seg * 6 + 4] = pos[j * 3 + 1];
              linePos[seg * 6 + 5] = pos[j * 3 + 2];
              seg++;
            }
          }
        }
        lineGeo.setDrawRange(0, seg * 2);
        lineGeo.attributes.position.needsUpdate = true;

        ring1.rotation.z += 0.0025;
        ring2.rotation.x += 0.0018;
        coreMesh.rotation.y += 0.004;
        coreMesh.rotation.x += 0.002;
      }

      camera.position.x = mouse.x * 0.9;
      camera.position.y = -mouse.y * 0.55;
      camera.lookAt(0, 0, -2);
      renderer.render(scene, camera);
    }
    animate();
  }

  // ------------------------------------------------------------------
  // 2. INTERACTIVE 3D GLOBAL REACH GLOBE (Kochi · Bengaluru · Dubai · Doha)
  // ------------------------------------------------------------------
  function initGlobe() {
    const container = document.getElementById("globeCanvasWrap");
    if (!container) return;

    const cities = [
      { id: "kochi", name: "Kochi", lat: 9.93, lon: 76.27, note: "FutureTalk @ KSUM · Trash Hunt 5.0 Fort Kochi · Kerala hub" },
      { id: "bengaluru", name: "Bengaluru", lat: 12.97, lon: 77.59, note: "Thriving learners, community meets & sports champions" },
      { id: "dubai", name: "Dubai", lat: 25.20, lon: 55.27, note: "Dubai Run 2026 & Santhwanam UAE Youth Festival honors" },
      { id: "doha", name: "Doha", lat: 25.28, lon: 51.53, note: "Indian Cultural Day 2026 & Qatar National Day community" },
    ];

    const scene = new THREE.Scene();
    const w = container.clientWidth || 340;
    const h = container.clientHeight || 340;
    const camera = new THREE.PerspectiveCamera(42, w / Math.max(1, h), 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    // Tilt so India + Gulf face the viewer immediately on load!
    globeGroup.rotation.y = -2.62;
    globeGroup.rotation.x = 0.28;
    scene.add(globeGroup);

    const R = 1.95;

    function latLonToVec3(lat, lon, radius) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    }

    // Translucent midnight sphere core
    const sphereCore = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.99, 36, 36),
      new THREE.MeshBasicMaterial({ color: 0x071b30, transparent: true, opacity: 0.9 })
    );
    globeGroup.add(sphereCore);

    // Subtle wireframe latitude/longitude lattice
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(R, 28, 18),
      new THREE.MeshBasicMaterial({ color: 0x34d399, wireframe: true, transparent: true, opacity: 0.22 })
    );
    globeGroup.add(wire);

    // Dotted surface nodes for rich sci-fi texture
    const dotCount = isMobile ? 280 : 480;
    const dotPos = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      // Fibonacci sphere distribution (deterministic, super crisp!)
      const y = 1 - (i / (dotCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 2.399963229728653 * i;
      dotPos[i * 3] = Math.cos(theta) * radiusAtY * R * 1.005;
      dotPos[i * 3 + 1] = y * R * 1.005;
      dotPos[i * 3 + 2] = Math.sin(theta) * radiusAtY * R * 1.005;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPos, 3));
    const dots = new THREE.Points(
      dotGeo,
      new THREE.PointsMaterial({ color: 0xa3e635, size: 0.042, transparent: true, opacity: 0.55 })
    );
    globeGroup.add(dots);

    // Soft outer halo ring
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(R * 1.06, R * 1.12, 64),
      new THREE.MeshBasicMaterial({ color: 0xa3e635, side: THREE.DoubleSide, transparent: true, opacity: 0.14 })
    );
    scene.add(halo);

    // City markers + pulsing rings
    const markerMeshes = {};
    const pulseMeshes = [];
    cities.forEach((city) => {
      const pos = latLonToVec3(city.lat, city.lon, R * 1.02);
      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xa3e635 })
      );
      pin.position.copy(pos);
      globeGroup.add(pin);
      markerMeshes[city.id] = pin;

      const pulse = new THREE.Mesh(
        new THREE.RingGeometry(0.11, 0.155, 24),
        new THREE.MeshBasicMaterial({ color: 0xa3e635, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
      );
      pulse.position.copy(pos);
      pulse.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(pulse);
      pulseMeshes.push(pulse);
    });

    // Connection arcs linking Kochi hub to Bengaluru, Dubai & Doha + Dubai↔Doha
    const pairs = [
      ["kochi", "bengaluru"],
      ["kochi", "dubai"],
      ["kochi", "doha"],
      ["dubai", "doha"],
      ["bengaluru", "dubai"],
    ];
    const cityMap = Object.fromEntries(cities.map((c) => [c.id, c]));
    const travelers = [];

    pairs.forEach(([aId, bId], idx) => {
      const a = latLonToVec3(cityMap[aId].lat, cityMap[aId].lon, R * 1.015);
      const b = latLonToVec3(cityMap[bId].lat, cityMap[bId].lon, R * 1.015);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dist = a.distanceTo(b);
      mid.normalize().multiplyScalar(R + dist * 0.42);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
      const arcMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0xa3e635 : 0x38bdf8,
        transparent: true,
        opacity: 0.85,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      globeGroup.add(dot);
      travelers.push({ curve, dot, offset: idx * 0.21, speed: 0.004 + idx * 0.0006 });
    });

    // Drag to rotate + touch support
    let isDragging = false;
    let prev = { x: 0, y: 0 };
    let targetRot = { x: 0.28, y: -2.62 };
    let autoSpin = true;
    let resumeTimer = null;

    const el = renderer.domElement;
    el.style.cursor = "grab";

    function startDrag(x, y) {
      isDragging = true;
      autoSpin = false;
      clearTimeout(resumeTimer);
      prev = { x, y };
      el.style.cursor = "grabbing";
    }
    function moveDrag(x, y) {
      if (!isDragging) return;
      targetRot.y += (x - prev.x) * 0.008;
      targetRot.x = Math.max(-0.9, Math.min(0.9, targetRot.x + (y - prev.y) * 0.006));
      prev = { x, y };
    }
    function endDrag() {
      isDragging = false;
      el.style.cursor = "grab";
      resumeTimer = setTimeout(() => { autoSpin = true; }, 3500);
    }

    el.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
    window.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener("mouseup", endDrag);

    el.addEventListener("touchstart", (e) => {
      if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      if (isDragging && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener("touchend", endDrag, { passive: true });

    // Interactive City Focus buttons
    const cityBtns = document.getElementById("globeCityBtns");
    const cityCaption = document.getElementById("globeCityCaption");
    if (cityBtns) {
      cityBtns.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        const id = btn.dataset.city;
        cityBtns.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
        if (id === "all") {
          targetRot.x = 0.28;
          targetRot.y = -2.62;
          autoSpin = true;
          if (cityCaption) cityCaption.textContent = "Drag the globe to explore our connected classrooms across India & the Gulf.";
          Object.values(markerMeshes).forEach((m) => m.scale.set(1, 1, 1));
          return;
        }
        const city = cityMap[id];
        if (!city) return;
        autoSpin = false;
        clearTimeout(resumeTimer);
        // Aim globe toward selected city
        const lonRad = city.lon * (Math.PI / 180);
        targetRot.y = -(lonRad + Math.PI / 2) - 0.12;
        targetRot.x = city.lat * (Math.PI / 180) * 0.72;
        if (cityCaption) cityCaption.textContent = `${city.name} — ${city.note}`;
        Object.entries(markerMeshes).forEach(([k, m]) => {
          const s = k === id ? 1.75 : 0.85;
          m.scale.set(s, s, s);
        });
      });
    }

    let globeVisible = true;
    const io = new IntersectionObserver((entries) => {
      globeVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 });
    io.observe(container);

    function resize() {
      const nw = container.clientWidth || 300;
      const nh = container.clientHeight || 300;
      camera.aspect = nw / Math.max(1, nh);
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    }
    window.addEventListener("resize", resize);

    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!globeVisible) return;
      t += 0.025;

      if (autoSpin && !prefersReduced && !isDragging) {
        // Gentle sway around India & Gulf rather than disappearing to empty Pacific
        targetRot.y = -2.62 + Math.sin(t * 0.18) * 0.42;
      }
      globeGroup.rotation.y += (targetRot.y - globeGroup.rotation.y) * 0.08;
      globeGroup.rotation.x += (targetRot.x - globeGroup.rotation.x) * 0.08;

      if (!prefersReduced) {
        pulseMeshes.forEach((p, idx) => {
          const s = 1 + ((Math.sin(t * 2.2 + idx * 1.4) + 1) * 0.42);
          p.scale.set(s, s, s);
          p.material.opacity = 0.85 - (s - 1) * 0.7;
        });
        travelers.forEach((tr) => {
          tr.offset = (tr.offset + tr.speed) % 1;
          tr.dot.position.copy(tr.curve.getPoint(tr.offset));
        });
      }

      halo.lookAt(camera.position);
      renderer.render(scene, camera);
    }
    animate();
  }

  // ------------------------------------------------------------------
  // 3. CLOSING BANNER AMBIENT 3D STARFIELD
  // ------------------------------------------------------------------
  function initClosingScene() {
    const container = document.getElementById("closingThreeBg");
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      80
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const n = isMobile ? 55 : 110;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const s1 = Math.sin(i * 19.13) * 43758.5453;
      const s2 = Math.sin(i * 41.71) * 43758.5453;
      const s3 = Math.sin(i * 93.17) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 26;
      pos[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 14;
      pos[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 10 - 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 0.22,
        color: 0xa3e635,
        map: makeGlowTexture("#a3e635"),
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    scene.add(stars);

    let vis = false;
    new IntersectionObserver((e) => { vis = e[0]?.isIntersecting ?? false; }, { threshold: 0.01 }).observe(container);
    window.addEventListener("resize", () => {
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });

    function animate() {
      requestAnimationFrame(animate);
      if (!vis) return;
      if (!prefersReduced) stars.rotation.z += 0.0008;
      renderer.render(scene, camera);
    }
    animate();
  }

  // ------------------------------------------------------------------
  // 4. SUBTLE 3D TILT ON HERO & KPI CARDS (desktop pointer only)
  // ------------------------------------------------------------------
  function initCardTilt() {
    if (prefersReduced || window.matchMedia("(hover: none)").matches) return;
    const targets = document.querySelectorAll(".hero-logo-card, .kpi-card");
    targets.forEach((card) => {
      card.style.transformStyle = "preserve-3d";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function boot() {
    initHeroScene();
    initGlobe();
    initClosingScene();
    // KPI cards are injected by app.js, so attach tilt right after
    setTimeout(initCardTilt, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
