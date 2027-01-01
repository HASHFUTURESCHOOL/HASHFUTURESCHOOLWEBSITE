import * as THREE from '../../vendor/three/three.module.min.js';

/**
 * Playful floating 3D geometric shapes for the Super Kids dark-navy hero.
 * Lightweight low-poly solids + crisp wireframe edges with subtle pointer parallax.
 */
export function mountKidsShapes(section) {
    if (!section || section.dataset.threeMounted === 'true') return () => {};
    section.dataset.threeMounted = 'true';

    const pos = window.getComputedStyle(section).position;
    if (pos === 'static') section.style.position = 'relative';
    section.style.overflow = 'hidden';

    const width = section.clientWidth || window.innerWidth;
    const height = section.clientHeight || 640;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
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
    canvas.className = 'three-canvas three-kids-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';
    section.insertBefore(canvas, section.firstChild);

    // Ensure direct content children sit above the canvas
    Array.from(section.children).forEach((child) => {
        if (child === canvas) return;
        const cs = window.getComputedStyle(child);
        if (cs.position === 'static') child.style.position = 'relative';
        if (!child.style.zIndex) child.style.zIndex = '1';
    });

    const group = new THREE.Group();
    scene.add(group);

    // Soft ambient + colored directional rim lighting
    scene.add(new THREE.AmbientLight('#ffffff', 0.55));
    const keyLight = new THREE.DirectionalLight('#60A5FA', 1.2);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#FF4B4B', 1.1);
    rimLight.position.set(-8, -6, 6);
    scene.add(rimLight);

    const shapes = [
        {
            geo: new THREE.IcosahedronGeometry(1.15, 0),
            color: '#FF4B4B',
            pos: [isMobile ? 2.6 : 6.4, 2.2, -1.5],
            speed: [0.32, 0.45],
        },
        {
            geo: new THREE.OctahedronGeometry(0.95, 0),
            color: '#22D3EE',
            pos: [isMobile ? -2.7 : -6.6, 2.0, -2.2],
            speed: [0.42, 0.28],
        },
        {
            geo: new THREE.TorusGeometry(0.88, 0.28, 14, 36),
            color: '#FBBF24',
            pos: [isMobile ? 2.2 : 5.8, -2.4, -2.8],
            speed: [0.25, 0.5],
        },
        {
            geo: new THREE.DodecahedronGeometry(0.92, 0),
            color: '#A78BFA',
            pos: [isMobile ? -2.4 : -6.2, -2.1, -1.8],
            speed: [0.36, 0.34],
        },
        {
            geo: new THREE.BoxGeometry(1.05, 1.05, 1.05),
            color: '#34D399',
            pos: [isMobile ? 0.4 : 3.2, 3.3, -4.5],
            speed: [0.28, 0.38],
        },
        {
            geo: new THREE.TetrahedronGeometry(0.82, 0),
            color: '#FF8585',
            pos: [isMobile ? -0.6 : -3.4, -3.1, -3.6],
            speed: [0.46, 0.3],
        },
    ];

    const meshes = shapes.map((cfg, idx) => {
        const mat = new THREE.MeshStandardMaterial({
            color: cfg.color,
            roughness: 0.35,
            metalness: 0.25,
            transparent: true,
            opacity: 0.32,
        });
        const solid = new THREE.Mesh(cfg.geo, mat);

        const edgeGeo = new THREE.EdgesGeometry(cfg.geo);
        const edgeMat = new THREE.LineBasicMaterial({
            color: cfg.color,
            transparent: true,
            opacity: 0.65,
        });
        solid.add(new THREE.LineSegments(edgeGeo, edgeMat));

        solid.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        group.add(solid);

        return {
            mesh: solid,
            baseY: cfg.pos[1],
            phase: idx * 1.15,
            speed: cfg.speed,
        };
    });

    // Subtle background sparkle particles
    const starCount = isMobile ? 45 : 85;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 24;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        starPos[i * 3 + 2] = -2 - Math.random() * 8;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
        color: '#E0F2FE',
        size: 0.08,
        transparent: true,
        opacity: 0.55,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    const targetRot = { x: 0, y: 0 };
    const onPointerMove = (e) => {
        targetRot.y = ((e.clientX / window.innerWidth) * 2 - 1) * 0.16;
        targetRot.x = ((e.clientY / window.innerHeight) * 2 - 1) * 0.1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    let rafId = null;
    let elapsed = 0;
    let lastNow = performance.now();

    const animate = (now) => {
        if (!isVisible) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastNow) * 0.001, 0.05);
        lastNow = now;
        elapsed += dt;

        meshes.forEach((item) => {
            item.mesh.rotation.x += dt * item.speed[0];
            item.mesh.rotation.y += dt * item.speed[1];
            item.mesh.position.y = item.baseY + Math.sin(elapsed * 0.9 + item.phase) * 0.35;
        });

        group.rotation.y += (targetRot.y - group.rotation.y) * 0.04;
        group.rotation.x += (targetRot.x - group.rotation.x) * 0.04;

        renderer.render(scene, camera);
    };

    const onResize = () => {
        const w = section.clientWidth || window.innerWidth;
        const h = section.clientHeight || 640;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
        (entries) => {
            isVisible = Boolean(entries[0] && entries[0].isIntersecting);
            if (isVisible && rafId === null) {
                lastNow = performance.now();
                rafId = requestAnimationFrame(animate);
            }
        },
        { threshold: 0.05 }
    );
    observer.observe(section);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        if (rafId !== null) cancelAnimationFrame(rafId);
        renderer.dispose();
        canvas.remove();
    };
}
