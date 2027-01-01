/**
 * Progressive-enhancement loader for Hash Future School Three.js scenes.
 * - Respects prefers-reduced-motion
 * - Lazy-imports each scene only when its container approaches the viewport
 * - Fails silently if WebGL is unavailable
 */
const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasWebGL() {
    try {
        const canvas = document.createElement('canvas');
        return Boolean(
            window.WebGLRenderingContext &&
                (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
    } catch {
        return false;
    }
}

function observeAndMount(selector, importer, exportName) {
    const el = document.querySelector(selector);
    if (!el) return;

    const load = () => {
        importer()
            .then((mod) => {
                const mount = mod[exportName];
                if (typeof mount === 'function') mount(el);
            })
            .catch(() => {
                // Keep static fallback gracefully
            });
    };

    if (!('IntersectionObserver' in window)) {
        load();
        return;
    }

    const io = new IntersectionObserver(
        (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                io.disconnect();
                load();
            }
        },
        { rootMargin: '240px 0px' }
    );
    io.observe(el);
}

if (!prefersReduced && hasWebGL()) {
    const boot = () => {
        observeAndMount('.hero-bg-elements, [data-three-field]', () => import('./hero-field.js'), 'mountHeroField');
        observeAndMount('[data-three-globe]', () => import('./global-globe.js'), 'mountGlobalGlobe');
        observeAndMount('#newsletter, [data-three-waves]', () => import('./cta-waves.js'), 'mountCtaWaves');
        observeAndMount('#sk-hero, [data-three-kids]', () => import('./kids-shapes.js'), 'mountKidsShapes');
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }
}
