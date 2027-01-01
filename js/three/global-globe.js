import * as THREE from '../../vendor/three/three.module.min.js';

const HUBS = [
    { name: 'Kerala', region: 'India · IST', lat: 10.85, lon: 76.27, href: 'online-school-kerala.html', primary: true },
    { name: 'Bengaluru', region: 'India · IST', lat: 12.97, lon: 77.59, href: 'online-school-bengaluru', primary: true },
    { name: 'Mumbai', region: 'India · IST', lat: 19.07, lon: 72.88, href: 'online-school-mumbai' },
    { name: 'New Delhi', region: 'India · IST', lat: 28.61, lon: 77.21, href: 'online-school-new-delhi' },
    { name: 'Hyderabad', region: 'India · IST', lat: 17.38, lon: 78.49, href: 'online-school-hyderabad' },
    { name: 'Kolkata', region: 'India · IST', lat: 22.57, lon: 88.36, href: 'online-school-kolkata' },
    { name: 'Dubai', region: 'UAE · GST', lat: 25.20, lon: 55.27, href: 'online-school-dubai', primary: true },
    { name: 'Abu Dhabi', region: 'UAE · GST', lat: 24.45, lon: 54.38, href: 'online-school-abu-dhabi' },
    { name: 'Qatar', region: 'Doha · AST', lat: 25.29, lon: 51.53, href: 'online-school-qatar' },
    { name: 'Oman', region: 'Muscat · GST', lat: 23.59, lon: 58.38, href: 'online-school-oman' },
    { name: 'Saudi Arabia', region: 'Riyadh · AST', lat: 24.71, lon: 46.67, href: 'online-school-saudi-arabia' },
    { name: 'Kuwait', region: 'Kuwait City · AST', lat: 29.38, lon: 47.98, href: 'online-school-kuwait' },
];

const CONNECTIONS = [
    ['Kerala', 'Dubai'],
    ['Kerala', 'Qatar'],
    ['Kerala', 'Oman'],
    ['Kerala', 'Saudi Arabia'],
    ['Kerala', 'Kuwait'],
    ['Bengaluru', 'Mumbai'],
    ['Bengaluru', 'New Delhi'],
    ['Bengaluru', 'Hyderabad'],
    ['Bengaluru', 'Kolkata'],
    ['Bengaluru', 'Abu Dhabi'],
    ['Mumbai', 'Dubai'],
    ['New Delhi', 'Dubai'],
];

function latLonToVec3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    return new THREE.Vector3(x, y, z);
}

/**
 * Interactive 3D dotted globe showcasing Hash Future School's live cohorts
 * across India & the Gulf. Supports drag-to-rotate, hover tooltips, click navigation,
 * and bidirectional highlighting with .city-pill links.
 */
export function mountGlobalGlobe(container) {
    if (!container || container.dataset.threeMounted === 'true') return () => {};
    container.dataset.threeMounted = 'true';

    const stage = container.querySelector('.globe-stage') || container;
    const tooltip = container.querySelector('.globe-tooltip');
    const isMobile = window.innerWidth < 768;

    const width = stage.clientWidth || (isMobile ? 320 : 540);
    const height = stage.clientHeight || (isMobile ? 300 : 420);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, isMobile ? 6.6 : 5.8);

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
    canvas.className = 'three-canvas three-globe-canvas';
    canvas.setAttribute('aria-label', 'Interactive 3D globe showing Hash Future School live cohort hubs across India and the Gulf');
    stage.appendChild(canvas);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Orient globe initially so India + Gulf corridor faces the viewer nicely
    const baseRotY = -Math.PI * 0.88;
    const baseRotX = 0.34;
    globeGroup.rotation.y = baseRotY;
    globeGroup.rotation.x = baseRotX;

    const R = 1.95;

    // 1. Clean translucent inner sphere
    const coreGeo = new THREE.SphereGeometry(R * 0.992, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
        color: '#EFF6FF',
        transparent: true,
        opacity: 0.92,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Subtle latitude / longitude wireframe rings
    const wireGeo = new THREE.SphereGeometry(R * 0.998, 24, 14);
    const wireMat = new THREE.MeshBasicMaterial({
        color: '#CBD5E1',
        wireframe: true,
        transparent: true,
        opacity: 0.25,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Fibonacci-sphere dot matrix for refined modern globe look
    const dotCount = isMobile ? 550 : 950;
    const dotPos = new Float32Array(dotCount * 3);
    const dotColors = new Float32Array(dotCount * 3);
    const cSlate = new THREE.Color('#94A3B8');
    const cBlue = new THREE.Color('#3B82F6');
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < dotCount; i++) {
        const y = 1 - (i / (dotCount - 1)) * 2;
        const radiusAtY = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const x = Math.cos(theta) * radiusAtY * R;
        const z = Math.sin(theta) * radiusAtY * R;

        dotPos[i * 3] = x;
        dotPos[i * 3 + 1] = y * R;
        dotPos[i * 3 + 2] = z;

        const mix = (Math.sin(theta * 2) * 0.5 + 0.5) * 0.45;
        const col = cSlate.clone().lerp(cBlue, mix);
        dotColors[i * 3] = col.r;
        dotColors[i * 3 + 1] = col.g;
        dotColors[i * 3 + 2] = col.b;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
    dotGeo.setAttribute('color', new THREE.BufferAttribute(dotColors, 3));
    const dotMat = new THREE.PointsMaterial({
        size: isMobile ? 0.045 : 0.04,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // 4. Outer subtle atmosphere halo ring
    const haloGeo = new THREE.RingGeometry(R * 1.03, R * 1.11, 72);
    const haloMat = new THREE.MeshBasicMaterial({
        color: '#93C5FD',
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    scene.add(halo);

    // 5. City Hub beacons + pulsing rings
    const hubMap = new Map();
    const hitTargets = [];
    const pulseMeshes = [];

    const pinGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const primaryPinGeo = new THREE.SphereGeometry(0.072, 16, 16);
    const pulseGeo = new THREE.RingGeometry(0.07, 0.105, 32);

    HUBS.forEach((hub, idx) => {
        const pos = latLonToVec3(hub.lat, hub.lon, R + 0.02);
        const normal = pos.clone().normalize();

        const pinMat = new THREE.MeshBasicMaterial({
            color: hub.primary ? '#FF4B4B' : '#3B82F6',
        });
        const pin = new THREE.Mesh(hub.primary ? primaryPinGeo : pinGeo, pinMat);
        pin.position.copy(pos);
        pin.userData = { hub };
        globeGroup.add(pin);
        hitTargets.push(pin);

        // Pulsing halo flat against globe surface
        const pMat = new THREE.MeshBasicMaterial({
            color: hub.primary ? '#FF4B4B' : '#3B82F6',
            transparent: true,
            opacity: 0.65,
            side: THREE.DoubleSide,
        });
        const pMesh = new THREE.Mesh(pulseGeo, pMat);
        pMesh.position.copy(normal.clone().multiplyScalar(R + 0.025));
        pMesh.lookAt(normal.clone().multiplyScalar(R + 1.0));
        globeGroup.add(pMesh);
        pulseMeshes.push({ mesh: pMesh, mat: pMat, offset: idx * 0.55 });

        hubMap.set(hub.name, { hub, pos, pin, pinMat });
    });

    // 6. Glowing curved flight/cohort arcs + traveling signal dots
    const arcSignals = [];
    const signalGeo = new THREE.SphereGeometry(0.03, 10, 10);

    CONNECTIONS.forEach(([fromName, toName], idx) => {
        const a = hubMap.get(fromName);
        const b = hubMap.get(toName);
        if (!a || !b) return;

        const mid = a.pos.clone().add(b.pos).multiplyScalar(0.5);
        const dist = a.pos.distanceTo(b.pos);
        const lift = R + Math.min(0.85, 0.24 + dist * 0.34);
        mid.normalize().multiplyScalar(lift);

        const curve = new THREE.QuadraticBezierCurve3(a.pos, mid, b.pos);
        const points = curve.getPoints(36);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
        const arcMat = new THREE.LineBasicMaterial({
            color: idx < 5 ? '#FF4B4B' : '#3B82F6',
            transparent: true,
            opacity: idx < 5 ? 0.52 : 0.36,
        });
        globeGroup.add(new THREE.Line(arcGeo, arcMat));

        // Traveling signal dot along arc
        const sigMat = new THREE.MeshBasicMaterial({
            color: idx < 5 ? '#FF4B4B' : '#2563EB',
        });
        const sig = new THREE.Mesh(signalGeo, sigMat);
        globeGroup.add(sig);
        arcSignals.push({
            curve,
            mesh: sig,
            speed: 0.22 + (idx % 4) * 0.05,
            t: (idx * 0.19) % 1,
        });
    });

    // Pointer interaction (drag + hover tooltip + click)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastDrag = { x: 0, y: 0 };
    let dragVelocity = { x: 0, y: 0 };
    let hoveredHub = null;
    let activePillName = null;
    let autoSpin = true;

    const showTooltip = (hub, x, y) => {
        if (!tooltip) return;
        tooltip.innerHTML = `<strong>${hub.name}</strong><span>${hub.region}</span>`;
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
        tooltip.classList.add('is-visible');
    };

    const hideTooltip = () => {
        if (!tooltip) return;
        tooltip.classList.remove('is-visible');
    };

    const onPointerDown = (e) => {
        isDragging = true;
        autoSpin = false;
        pointerDownPos = { x: e.clientX, y: e.clientY };
        lastDrag = { x: e.clientX, y: e.clientY };
        dragVelocity = { x: 0, y: 0 };
        canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        if (isDragging) {
            const dx = e.clientX - lastDrag.x;
            const dy = e.clientY - lastDrag.y;
            lastDrag = { x: e.clientX, y: e.clientY };

            dragVelocity.y = dx * 0.006;
            dragVelocity.x = dy * 0.005;

            globeGroup.rotation.y += dragVelocity.y;
            globeGroup.rotation.x = Math.max(-0.9, Math.min(1.0, globeGroup.rotation.x + dragVelocity.x));
            hideTooltip();
            return;
        }

        // Raycast pins for hover tooltip
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
            const hit = hits[0].object;
            hoveredHub = hit.userData.hub;
            canvas.style.cursor = 'pointer';
            showTooltip(hoveredHub, e.clientX - rect.left, e.clientY - rect.top - 14);
        } else {
            hoveredHub = null;
            canvas.style.cursor = 'grab';
            hideTooltip();
        }
    };

    const onPointerUp = (e) => {
        if (!isDragging) return;
        isDragging = false;
        canvas.style.cursor = hoveredHub ? 'pointer' : 'grab';

        const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
        if (moved < 6 && hoveredHub && hoveredHub.href) {
            window.location.href = hoveredHub.href;
        }
    };

    const onPointerLeave = () => {
        isDragging = false;
        hoveredHub = null;
        hideTooltip();
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    // Sync hover with city pill links inside the #cities section
    const section = container.closest('section') || document;
    const pillCleanups = [];
    section.querySelectorAll('.city-pill[href]').forEach((pill) => {
        const href = pill.getAttribute('href') || '';
        const match = HUBS.find((h) => href.includes(h.href.replace('.html', '')));
        if (!match) return;

        const enter = () => {
            activePillName = match.name;
            autoSpin = false;
        };
        const leave = () => {
            activePillName = null;
        };
        pill.addEventListener('mouseenter', enter);
        pill.addEventListener('mouseleave', leave);
        pill.addEventListener('focus', enter);
        pill.addEventListener('blur', leave);
        pillCleanups.push(() => {
            pill.removeEventListener('mouseenter', enter);
            pill.removeEventListener('mouseleave', leave);
            pill.removeEventListener('focus', enter);
            pill.removeEventListener('blur', leave);
        });
    });

    let isVisible = true;
    let rafId = null;
    let clockTime = 0;
    let lastNow = performance.now();

    const animate = (now) => {
        if (!isVisible) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastNow) * 0.001, 0.05);
        lastNow = now;
        clockTime += dt;

        // Gentle breathing oscillation around the India–Gulf view when untouched
        if (!isDragging) {
            if (Math.abs(dragVelocity.x) > 0.0002 || Math.abs(dragVelocity.y) > 0.0002) {
                globeGroup.rotation.y += dragVelocity.y;
                globeGroup.rotation.x = Math.max(-0.9, Math.min(1.0, globeGroup.rotation.x + dragVelocity.x));
                dragVelocity.x *= 0.93;
                dragVelocity.y *= 0.93;
            } else if (autoSpin) {
                globeGroup.rotation.y = baseRotY + Math.sin(clockTime * 0.22) * 0.32;
                globeGroup.rotation.x = baseRotX + Math.cos(clockTime * 0.16) * 0.06;
            }
        }

        // Pulse city beacons
        pulseMeshes.forEach(({ mesh, mat, offset }, i) => {
            const hub = HUBS[i];
            const isHighlighted =
                (hoveredHub && hoveredHub.name === hub.name) || activePillName === hub.name;
            const cycle = (clockTime * 1.15 + offset) % 1;
            const scale = isHighlighted ? 1.55 + cycle * 1.3 : 1 + cycle * 1.1;
            mesh.scale.set(scale, scale, scale);
            mat.opacity = (1 - cycle) * (isHighlighted ? 0.9 : 0.55);

            const entry = hubMap.get(hub.name);
            if (entry) {
                const pinScale = isHighlighted ? 1.45 : 1;
                entry.pin.scale.set(pinScale, pinScale, pinScale);
            }
        });

        // Animate traveling cohort arcs
        arcSignals.forEach((sig) => {
            sig.t = (sig.t + dt * sig.speed) % 1;
            sig.curve.getPointAt(sig.t, sig.mesh.position);
        });

        renderer.render(scene, camera);
    };

    const onResize = () => {
        const w = stage.clientWidth || (isMobile ? 320 : 540);
        const h = stage.clientHeight || (isMobile ? 300 : 420);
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
                lastNow = performance.now();
                rafId = requestAnimationFrame(animate);
            }
        },
        { threshold: 0.08 }
    );
    observer.observe(container);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
        observer.disconnect();
        canvas.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', onResize);
        pillCleanups.forEach((fn) => fn());
        if (rafId !== null) cancelAnimationFrame(rafId);
        renderer.dispose();
        canvas.remove();
    };
}
