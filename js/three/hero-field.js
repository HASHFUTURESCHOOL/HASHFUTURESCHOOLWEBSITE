import * as THREE from '../../vendor/three/three.module.min.js';

/**
 * Subtle, light-mode 3D neural/constellation field for the Hero section.
 * Uses brand colors: Coral (#FF4B4B), Blue (#3B82F6), Purple (#8B5CF6).
 */
export function mountHeroField(container) {
    if (!container || container.dataset.threeMounted === 'true') return () => {};
    container.dataset.threeMounted = 'true';

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 14;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'low-power',
        });
    } catch {
        return () => {};
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.className = 'three-canvas three-hero-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0.9;';
    container.appendChild(canvas);

    // Palette matching styles.css :root variables
    const palette = [
        new THREE.Color('#FF4B4B'), // coral primary
        new THREE.Color('#FF8585'), // coral light
        new THREE.Color('#3B82F6'), // accent blue
        new THREE.Color('#8B5CF6'), // accent purple
    ];

    const nodeCount = isMobile ? 34 : 62;
    const spreadX = isMobile ? 12 : 22;
    const spreadY = isMobile ? 11 : 12;
    const spreadZ = 8;
    const maxDistance = isMobile ? 3.8 : 4.2;

    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const velocities = [];

    for (let i = 0; i < nodeCount; i++) {
        // Push nodes slightly away from the immediate center text zone on desktop
        let x = (Math.random() - 0.5) * spreadX;
        let y = (Math.random() - 0.5) * spreadY;
        const z = (Math.random() - 0.5) * spreadZ;

        if (!isMobile && Math.abs(x) < 2.2 && Math.abs(y) < 1.8) {
            x += x >= 0 ? 3.0 : -3.0;
        }

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;

        velocities.push({
            x: (Math.random() - 0.5) * 0.0045,
            y: (Math.random() - 0.5) * 0.0045,
            z: (Math.random() - 0.5) * 0.003,
        });
    }

    // Soft circular sprite texture for nodes (no harsh squares)
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 64;
    dotCanvas.height = 64;
    const ctx = dotCanvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.75)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const dotTexture = new THREE.CanvasTexture(dotCanvas);

    const group = new THREE.Group();
    scene.add(group);

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
        size: isMobile ? 0.34 : 0.42,
        map: dotTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
    });

    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    // Pre-allocated line buffer for nearby node connections
    const maxSegments = nodeCount * 6;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // Soft floating geometric rings (subtle depth cue)
    const ringGeo = new THREE.TorusGeometry(2.8, 0.025, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
        color: '#3B82F6',
        transparent: true,
        opacity: 0.14,
    });
    const ringA = new THREE.Mesh(ringGeo, ringMat);
    ringA.position.set(isMobile ? 2.8 : 6.2, 1.4, -2.5);
    ringA.rotation.set(0.65, -0.4, 0.2);
    group.add(ringA);

    const ringB = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.022, 12, 72),
        new THREE.MeshBasicMaterial({
            color: '#FF4B4B',
            transparent: true,
            opacity: 0.14,
        })
    );
    ringB.position.set(isMobile ? -2.6 : -6.4, -2.0, -3.0);
    ringB.rotation.set(1.1, 0.5, 0);
    group.add(ringB);

    // Subtle pointer parallax
    const targetRot = { x: 0, y: 0 };
    const onPointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetRot.y = nx * 0.14;
        targetRot.x = ny * 0.08;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    let rafId = null;
    let lastTime = 0;

    const updateConnections = () => {
        let seg = 0;
        const halfX = spreadX / 2;
        const halfY = spreadY / 2;
        const halfZ = spreadZ / 2;

        for (let i = 0; i < nodeCount; i++) {
            const i3 = i * 3;
            const v = velocities[i];

            positions[i3] += v.x;
            positions[i3 + 1] += v.y;
            positions[i3 + 2] += v.z;

            if (positions[i3] > halfX || positions[i3] < -halfX) v.x *= -1;
            if (positions[i3 + 1] > halfY || positions[i3 + 1] < -halfY) v.y *= -1;
            if (positions[i3 + 2] > halfZ || positions[i3 + 2] < -halfZ) v.z *= -1;
        }

        for (let i = 0; i < nodeCount && seg < maxSegments; i++) {
            const i3 = i * 3;
            const ax = positions[i3];
            const ay = positions[i3 + 1];
            const az = positions[i3 + 2];

            for (let j = i + 1; j < nodeCount && seg < maxSegments; j++) {
                const j3 = j * 3;
                const dx = ax - positions[j3];
                const dy = ay - positions[j3 + 1];
                const dz = az - positions[j3 + 2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < maxDistance) {
                    const base = seg * 6;
                    linePositions[base] = ax;
                    linePositions[base + 1] = ay;
                    linePositions[base + 2] = az;
                    linePositions[base + 3] = positions[j3];
                    linePositions[base + 4] = positions[j3 + 1];
                    linePositions[base + 5] = positions[j3 + 2];

                    const fade = 1 - dist / maxDistance;
                    lineColors[base] = colors[i3] * fade;
                    lineColors[base + 1] = colors[i3 + 1] * fade;
                    lineColors[base + 2] = colors[i3 + 2] * fade;
                    lineColors[base + 3] = colors[j3] * fade;
                    lineColors[base + 4] = colors[j3 + 1] * fade;
                    lineColors[base + 5] = colors[j3 + 2] * fade;
                    seg++;
                }
            }
        }

        lineGeo.setDrawRange(0, seg * 2);
        lineGeo.attributes.position.needsUpdate = true;
        lineGeo.attributes.color.needsUpdate = true;
        pointsGeo.attributes.position.needsUpdate = true;
    };

    const animate = (now) => {
        if (!isVisible) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) * 0.001 || 0.016, 0.05);
        lastTime = now;

        updateConnections();

        group.rotation.y += (targetRot.y - group.rotation.y) * 0.04;
        group.rotation.x += (targetRot.x - group.rotation.x) * 0.04;

        ringA.rotation.z += dt * 0.14;
        ringA.rotation.x += dt * 0.06;
        ringB.rotation.z -= dt * 0.12;
        ringB.rotation.y += dt * 0.08;

        renderer.render(scene, camera);
    };

    const onResize = () => {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 720;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
        (entries) => {
            const entry = entries[0];
            isVisible = Boolean(entry && entry.isIntersecting);
            if (isVisible && rafId === null) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(animate);
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(container);

    // Initial render
    updateConnections();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        if (rafId !== null) cancelAnimationFrame(rafId);
        dotTexture.dispose();
        pointsGeo.dispose();
        pointsMat.dispose();
        lineGeo.dispose();
        lineMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        renderer.dispose();
        canvas.remove();
    };
}
