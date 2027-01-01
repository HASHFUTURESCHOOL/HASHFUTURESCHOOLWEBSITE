import * as THREE from '../../vendor/three/three.module.min.js';

/**
 * Atmospheric 3D flowing particle wave for dark navy CTA / Newsletter bands.
 */
export function mountCtaWaves(section) {
    if (!section || section.dataset.threeMounted === 'true') return () => {};
    section.dataset.threeMounted = 'true';

    // Ensure section acts as positioning context without shifting layout
    const pos = window.getComputedStyle(section).position;
    if (pos === 'static') {
        section.style.position = 'relative';
    }
    section.style.overflow = 'hidden';

    const width = section.clientWidth || window.innerWidth;
    const height = section.clientHeight || 360;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 3.6, 11);
    camera.lookAt(0, 0, 0);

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
    canvas.className = 'three-canvas three-cta-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.85;';
    section.insertBefore(canvas, section.firstChild);

    const cols = isMobile ? 28 : 48;
    const rows = isMobile ? 12 : 18;
    const total = cols * rows;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    const cSky = new THREE.Color('#93C5FD');
    const cBlue = new THREE.Color('#3B82F6');
    const cCoral = new THREE.Color('#FF6B6B');

    const spacingX = isMobile ? 0.72 : 0.62;
    const spacingZ = isMobile ? 0.78 : 0.68;

    let idx = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const x = (c - (cols - 1) / 2) * spacingX;
            const z = (r - (rows - 1) / 2) * spacingZ;
            positions[idx * 3] = x;
            positions[idx * 3 + 1] = 0;
            positions[idx * 3 + 2] = z;

            const t = c / (cols - 1);
            const col = t < 0.72 ? cBlue.clone().lerp(cSky, t / 0.72) : cSky.clone().lerp(cCoral, (t - 0.72) / 0.28);
            colors[idx * 3] = col.r;
            colors[idx * 3 + 1] = col.g;
            colors[idx * 3 + 2] = col.b;
            idx++;
        }
    }

    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 48;
    dotCanvas.height = 48;
    const ctx = dotCanvas.getContext('2d');
    const grad = ctx.createRadialGradient(24, 24, 1, 24, 24, 22);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.6)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 48, 48);
    const dotTex = new THREE.CanvasTexture(dotCanvas);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
        size: isMobile ? 0.26 : 0.24,
        map: dotTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
    });

    const wave = new THREE.Points(geo, mat);
    wave.position.y = -1.2;
    scene.add(wave);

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

        let p = 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const i3 = p * 3;
                const x = positions[i3];
                const z = positions[i3 + 2];
                positions[i3 + 1] =
                    Math.sin(x * 0.42 + elapsed * 1.15) * 0.52 +
                    Math.cos(z * 0.55 + elapsed * 0.85) * 0.42;
                p++;
            }
        }
        geo.attributes.position.needsUpdate = true;
        renderer.render(scene, camera);
    };

    const onResize = () => {
        const w = section.clientWidth || window.innerWidth;
        const h = section.clientHeight || 360;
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
        { threshold: 0.05 }
    );
    observer.observe(section);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);

    return () => {
        observer.disconnect();
        window.removeEventListener('resize', onResize);
        if (rafId !== null) cancelAnimationFrame(rafId);
        dotTex.dispose();
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        canvas.remove();
    };
}
