/* ============================================
   Student Transformation Journeys
   Reads stories from content/student-journeys.json
   ============================================ */

(function () {
    'use strict';

    var DATA_URL = 'content/student-journeys.json';
    var stories = [];
    var activeCategory = 'All';
    var lastFocused = null;
    var els = {};

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function safeUrl(value) {
        if (typeof value !== 'string') return '';
        var url = value.trim();
        if (!url) return '';
        if (/^https?:\/\//i.test(url) || url.charAt(0) === '/' || /^images\//i.test(url)) return url;
        return '';
    }

    function mediaMarkup(story, showOverlay) {
        var photo = safeUrl(story.photo);
        var initials = escapeHtml(story.initials || 'HF');
        var name = escapeHtml(story.name || 'Student');
        var alt = escapeHtml(story.photoAlt || (story.name + ' — Student Transformation Journey'));

        var fallback = '<div class="sj-media-fallback">' +
            '<span class="sj-media-fallback-initials">' + initials + '</span>' +
            '<span class="sj-media-fallback-label">' + name + '</span>' +
            '</div>';

        var img = photo
            ? '<img src="' + escapeHtml(photo) + '" alt="' + alt + '" loading="lazy" data-sj-fallback-name="' + name + '" data-sj-fallback-initials="' + initials + '">'
            : fallback;

        if (!showOverlay) return img;

        var badge = story.badge
            ? '<span class="sj-media-badge">' + escapeHtml(story.badge) + '</span>'
            : '';
        var outcome = story.keyOutcome
            ? '<span class="sj-media-outcome">' + escapeHtml(story.keyOutcome) + '</span>'
            : '';

        return img + badge + outcome;
    }

    function attachImageFallbacks(root) {
        var imgs = root.querySelectorAll('img[data-sj-fallback-initials]');
        imgs.forEach(function (img) {
            img.addEventListener('error', function () {
                var parent = img.parentNode;
                if (!parent) return;
                var fallback = document.createElement('div');
                fallback.className = 'sj-media-fallback';
                fallback.innerHTML =
                    '<span class="sj-media-fallback-initials">' + escapeHtml(img.getAttribute('data-sj-fallback-initials')) + '</span>' +
                    '<span class="sj-media-fallback-label">' + escapeHtml(img.getAttribute('data-sj-fallback-name')) + '</span>';
                parent.replaceChild(fallback, img);
            }, { once: true });
        });
    }

    function getCategories() {
        var seen = {};
        var list = [];
        stories.forEach(function (s) {
            (s.categories || []).forEach(function (cat) {
                if (!seen[cat]) {
                    seen[cat] = true;
                    list.push(cat);
                }
            });
        });
        return list;
    }

    function getFilteredStories() {
        if (activeCategory === 'All') return stories;
        return stories.filter(function (s) {
            return (s.categories || []).indexOf(activeCategory) !== -1;
        });
    }

    function renderFilters() {
        if (!els.filters) return;
        var categories = getCategories();
        if (stories.length < 2 || categories.length < 2) {
            els.filters.innerHTML = '';
            els.filters.hidden = true;
            return;
        }
        els.filters.hidden = false;
        var html = '<button type="button" class="sj-filter-btn' + (activeCategory === 'All' ? ' is-active' : '') + '" data-sj-cat="All">All Journeys</button>';
        categories.forEach(function (cat) {
            html += '<button type="button" class="sj-filter-btn' + (activeCategory === cat ? ' is-active' : '') + '" data-sj-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
        });
        els.filters.innerHTML = html;
    }

    function spotlightMarkup(story) {
        var tags = (story.categories || []).map(function (c) {
            return '<span class="sj-tag">' + escapeHtml(c) + '</span>';
        }).join('');

        var metaParts = ['<strong>' + escapeHtml(story.name) + '</strong>'];
        if (story.age) metaParts.push(escapeHtml(story.age));
        if (story.location) metaParts.push(escapeHtml(story.location));
        if (story.role) metaParts.push(escapeHtml(story.role));

        var metrics = (story.metrics || []).slice(0, 4).map(function (m) {
            return '<div class="sj-metric">' +
                '<span class="sj-metric-value">' + escapeHtml(m.value) + '</span>' +
                '<span class="sj-metric-label">' + escapeHtml(m.label) + '</span>' +
                '</div>';
        }).join('');

        var firstVideo = (story.videos || []).find(function (v) { return safeUrl(v.url); });
        var videoBtn = firstVideo
            ? '<a class="sj-btn sj-btn-secondary" href="' + escapeHtml(safeUrl(firstVideo.url)) + '" target="_blank" rel="noopener">▶ ' + escapeHtml(firstVideo.label || 'Watch Story') + '</a>'
            : '';

        return '' +
            '<article class="sj-spotlight">' +
                '<div class="sj-spotlight-media">' + mediaMarkup(story, true) + '</div>' +
                '<div class="sj-spotlight-body">' +
                    (tags ? '<div class="sj-tags">' + tags + '</div>' : '') +
                    '<div class="sj-student-meta">' + metaParts.join(' <span class="sj-dot">•</span> ') + '</div>' +
                    '<h3 class="sj-spotlight-title">' + escapeHtml(story.headline) + '</h3>' +
                    '<p class="sj-spotlight-summary">' + escapeHtml(story.summary) + '</p>' +
                    (metrics ? '<div class="sj-metrics">' + metrics + '</div>' : '') +
                    '<div class="sj-actions">' +
                        '<button type="button" class="sj-btn sj-btn-primary" data-sj-open="' + escapeHtml(story.id) + '">Read Full Journey →</button>' +
                        videoBtn +
                    '</div>' +
                '</div>' +
            '</article>';
    }

    function cardMarkup(story) {
        var meta = [story.name, story.age, story.location].filter(Boolean).map(escapeHtml).join(' · ');
        return '' +
            '<article class="sj-card">' +
                '<div class="sj-card-media">' + mediaMarkup(story, false) + '</div>' +
                '<div class="sj-card-body">' +
                    '<div class="sj-student-meta">' + meta + '</div>' +
                    '<h4 class="sj-card-title">' + escapeHtml(story.headline) + '</h4>' +
                    '<p class="sj-card-summary">' + escapeHtml(story.summary) + '</p>' +
                    '<div class="sj-card-foot">' +
                        (story.keyOutcome ? '<span class="sj-outcome-pill">' + escapeHtml(story.keyOutcome) + '</span>' : '<span></span>') +
                        '<button type="button" class="sj-card-cta" data-sj-open="' + escapeHtml(story.id) + '">Read Journey →</button>' +
                    '</div>' +
                '</div>' +
            '</article>';
    }

    function renderStories() {
        if (!els.content) return;
        var filtered = getFilteredStories();

        if (!filtered.length) {
            els.content.innerHTML = '<div class="sj-empty">No journeys found in this category yet.</div>';
            return;
        }

        var featuredIndex = filtered.findIndex(function (s) { return s.featured; });
        if (featuredIndex === -1) featuredIndex = 0;

        var spotlightStory = filtered[featuredIndex];
        var others = filtered.filter(function (_, idx) { return idx !== featuredIndex; });

        var html = spotlightMarkup(spotlightStory);

        if (others.length) {
            html += '' +
                '<div class="sj-track-header">' +
                    '<h4 class="sj-track-title">More Student Journeys (' + others.length + ')</h4>' +
                    '<div class="sj-track-controls">' +
                        '<button type="button" class="sj-nav-btn" data-sj-scroll="-1" aria-label="Scroll stories left">‹</button>' +
                        '<button type="button" class="sj-nav-btn" data-sj-scroll="1" aria-label="Scroll stories right">›</button>' +
                    '</div>' +
                '</div>' +
                '<div class="sj-track" id="sjTrack">' + others.map(cardMarkup).join('') + '</div>';
        } else {
            html += '' +
                '<div class="sj-more-note">' +
                    '<span><strong>More transformation stories coming soon.</strong> We are continuously documenting real journeys from young builders, creators, and learners across our community.</span>' +
                    '<a class="sj-btn sj-btn-secondary" href="#enroll">Start Your Child\'s Journey</a>' +
                '</div>';
        }

        els.content.innerHTML = html;
        attachImageFallbacks(els.content);
    }

    function openModal(storyId) {
        var story = stories.find(function (s) { return s.id === storyId; });
        if (!story || !els.modal || !els.modalBody) return;

        lastFocused = document.activeElement;

        var metaParts = [story.name, story.age, story.location, story.role].filter(Boolean).map(escapeHtml).join(' • ');
        var arc = story.arc || {};
        var arcHtml = '';
        if (arc.before || arc.turningPoint || arc.after) {
            arcHtml = '<div class="sj-arc-grid">' +
                (arc.before ? '<div class="sj-arc-card"><div class="sj-arc-label">Starting Point</div><p>' + escapeHtml(arc.before) + '</p></div>' : '') +
                (arc.turningPoint ? '<div class="sj-arc-card"><div class="sj-arc-label">Turning Point</div><p>' + escapeHtml(arc.turningPoint) + '</p></div>' : '') +
                (arc.after ? '<div class="sj-arc-card"><div class="sj-arc-label">Where They Are Today</div><p>' + escapeHtml(arc.after) + '</p></div>' : '') +
                '</div>';
        }

        var timelineHtml = (story.timeline || []).length
            ? '<h4 class="sj-modal-block-title">Journey Milestones</h4>' +
              '<div class="sj-timeline">' +
              story.timeline.map(function (t) {
                  return '<div class="sj-timeline-step">' +
                      '<span class="sj-timeline-stage">' + escapeHtml(t.stage) + '</span>' +
                      '<h4>' + escapeHtml(t.title) + '</h4>' +
                      '<p>' + escapeHtml(t.detail) + '</p>' +
                      '</div>';
              }).join('') +
              '</div>'
            : '';

        var highlightsHtml = (story.highlights || []).length
            ? '<h4 class="sj-modal-block-title">Media, Awards & Recognition</h4>' +
              '<ul class="sj-highlights">' +
              story.highlights.map(function (h) { return '<li>' + escapeHtml(h) + '</li>'; }).join('') +
              '</ul>'
            : '';

        var videosHtml = (story.videos || []).map(function (v) {
            var url = safeUrl(v.url);
            if (!url) return '';
            return '<a class="sj-btn sj-btn-secondary" href="' + escapeHtml(url) + '" target="_blank" rel="noopener">▶ ' + escapeHtml(v.label || 'Watch Video') + '</a>';
        }).join('');

        var sourceUrl = safeUrl(story.sourceUrl);
        var sourceHtml = sourceUrl
            ? '<a class="sj-btn sj-btn-secondary" href="' + escapeHtml(sourceUrl) + '" target="_blank" rel="noopener">' + escapeHtml(story.sourceLabel || 'Full Profile') + ' ↗</a>'
            : '';

        els.modalBody.innerHTML = '' +
            '<div class="sj-modal-hero">' +
                mediaMarkup(story, false) +
                '<div class="sj-modal-hero-overlay">' +
                    '<div style="font-size:0.85rem;opacity:0.9;">' + metaParts + '</div>' +
                    '<h3 id="sjModalTitle">' + escapeHtml(story.headline) + '</h3>' +
                '</div>' +
            '</div>' +
            '<div class="sj-modal-content">' +
                arcHtml +
                timelineHtml +
                highlightsHtml +
                '<div class="sj-modal-links">' +
                    videosHtml +
                    sourceHtml +
                    '<a class="sj-btn sj-btn-primary" href="#enroll" data-sj-close-on-click="1">Book Free Demo</a>' +
                '</div>' +
            '</div>';

        attachImageFallbacks(els.modalBody);
        els.modal.classList.add('is-open');
        els.modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        var closeBtn = els.modal.querySelector('.sj-modal-close');
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        if (!els.modal || !els.modal.classList.contains('is-open')) return;
        els.modal.classList.remove('is-open');
        els.modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    }

    function bindEvents() {
        document.addEventListener('click', function (e) {
            var catBtn = e.target.closest('[data-sj-cat]');
            if (catBtn) {
                activeCategory = catBtn.getAttribute('data-sj-cat') || 'All';
                renderFilters();
                renderStories();
                return;
            }

            var openBtn = e.target.closest('[data-sj-open]');
            if (openBtn) {
                openModal(openBtn.getAttribute('data-sj-open'));
                return;
            }

            var scrollBtn = e.target.closest('[data-sj-scroll]');
            if (scrollBtn) {
                var track = document.getElementById('sjTrack');
                if (track) {
                    var dir = Number(scrollBtn.getAttribute('data-sj-scroll')) || 1;
                    track.scrollBy({ left: dir * 360, behavior: 'smooth' });
                }
                return;
            }

            if (e.target.closest('[data-sj-close]') || e.target.closest('[data-sj-close-on-click]')) {
                closeModal();
                return;
            }

            if (e.target === els.modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeModal();
        });
    }

    function init() {
        var section = document.getElementById('student-journeys');
        if (!section) return;

        els.filters = document.getElementById('sjFilters');
        els.content = document.getElementById('sjContent');
        els.modal = document.getElementById('sjModal');
        els.modalBody = document.getElementById('sjModalBody');

        bindEvents();

        fetch(DATA_URL, { cache: 'no-cache' })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function (data) {
                stories = Array.isArray(data && data.stories) ? data.stories : [];
                renderFilters();
                renderStories();
            })
            .catch(function () {
                if (els.content) {
                    els.content.innerHTML = '<div class="sj-empty">Unable to load student transformation journeys right now.</div>';
                }
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
