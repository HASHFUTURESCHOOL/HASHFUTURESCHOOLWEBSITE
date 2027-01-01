/* ============================================
   Student Transformation Journeys
   Reads stories from content/student-journeys.json
   ============================================ */

(function () {
    'use strict';

    var DATA_URL = 'content/student-journeys.json';
    var stories = [];
    var activeCategory = 'All';
    var activeSpotlightId = null;
    var showAllCards = false;
    var INITIAL_CARDS = 3;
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
            ? '<img src="' + escapeHtml(photo) + '" alt="' + alt + '" loading="lazy" decoding="async" data-sj-fallback-name="' + name + '" data-sj-fallback-initials="' + initials + '">'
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
                '<div class="sj-card-media" data-sj-spotlight="' + escapeHtml(story.id) + '" role="button" tabindex="0" title="View in spotlight">' +
                    mediaMarkup(story, false) +
                    '<span class="sj-card-pin">Spotlight</span>' +
                '</div>' +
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

        var featuredIndex = -1;
        if (activeSpotlightId) {
            featuredIndex = filtered.findIndex(function (s) { return String(s.id) === String(activeSpotlightId); });
        }
        if (featuredIndex === -1) {
            featuredIndex = filtered.findIndex(function (s) { return s.featured; });
        }
        if (featuredIndex === -1) featuredIndex = 0;

        var spotlightStory = filtered[featuredIndex];
        var others = filtered.filter(function (_, idx) { return idx !== featuredIndex; });

        var html = spotlightMarkup(spotlightStory);

        if (others.length) {
            var visible = showAllCards ? others : others.slice(0, INITIAL_CARDS);
            var remaining = others.length - visible.length;

            html += '' +
                '<div class="sj-track-header">' +
                    '<h4 class="sj-track-title">More Student Journeys (' + others.length + ')</h4>' +
                    '<span class="sj-track-hint">Click any photo to feature it above</span>' +
                '</div>' +
                '<div class="sj-track sj-grid" id="sjTrack">' + visible.map(cardMarkup).join('') + '</div>';

            if (others.length > INITIAL_CARDS) {
                html += '' +
                    '<div class="sj-showmore-wrap">' +
                        '<button type="button" class="sj-showmore-btn" data-sj-toggle-more>' +
                            (showAllCards
                                ? 'Show fewer journeys ▴'
                                : 'Show all ' + others.length + ' journeys (+' + remaining + ' more) ▾') +
                        '</button>' +
                    '</div>';
            }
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

    var ARC_ICONS = {
        before: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
        turning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        after: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>'
    };

    var METRIC_ICONS = [
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8.5 13L7 22l5-3 5 3-1.5-9"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>'
    ];

    var HIGHLIGHT_ICONS = [
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z"/></svg>'
    ];

    function ringGaugeMarkup(item, index) {
        var pct = Math.max(0, Math.min(100, Number(item.percent) || 0));
        var radius = 34;
        var circ = 2 * Math.PI * radius;
        var offset = circ - (pct / 100) * circ;
        var color = escapeHtml(item.color || (index % 2 === 0 ? '#FF4B4B' : '#0EA5E9'));
        return '' +
            '<div class="sj-ring-card">' +
                '<svg class="sj-ring-svg" viewBox="0 0 84 84" width="84" height="84" aria-hidden="true">' +
                    '<circle class="sj-ring-track" cx="42" cy="42" r="' + radius + '"/>' +
                    '<circle class="sj-ring-fill" cx="42" cy="42" r="' + radius + '" stroke="' + color + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"/>' +
                    '<text class="sj-ring-text" x="42" y="42" text-anchor="middle" dominant-baseline="central">' + escapeHtml(item.display || (pct + '%')) + '</text>' +
                '</svg>' +
                '<div class="sj-ring-meta">' +
                    '<strong>' + escapeHtml(item.label) + '</strong>' +
                    (item.sublabel ? '<span>' + escapeHtml(item.sublabel) + '</span>' : '') +
                '</div>' +
            '</div>';
    }

    function openModal(storyId) {
        var story = stories.find(function (s) { return s.id === storyId; });
        if (!story || !els.modal || !els.modalBody) return;

        lastFocused = document.activeElement;

        var metaParts = [story.name, story.age, story.location].filter(Boolean).map(escapeHtml).join(' • ');
        var heroImg = safeUrl(story.modalHero) || safeUrl(story.photo);
        var heroAlt = escapeHtml(story.modalHeroAlt || story.photoAlt || (story.name + ' — Student Transformation Journey'));
        var heroTags = (story.categories || []).slice(0, 3).map(function (c) {
            return '<span class="sj-modal-pill">' + escapeHtml(c) + '</span>';
        }).join('');

        var heroMedia = heroImg
            ? '<img src="' + escapeHtml(heroImg) + '" alt="' + heroAlt + '" data-sj-fallback-name="' + escapeHtml(story.name) + '" data-sj-fallback-initials="' + escapeHtml(story.initials || 'HF') + '">'
            : '<div class="sj-media-fallback"><span class="sj-media-fallback-initials">' + escapeHtml(story.initials || 'HF') + '</span></div>';

        var kpiHtml = (story.metrics || []).length
            ? '<div class="sj-modal-kpis">' +
                story.metrics.slice(0, 4).map(function (m, i) {
                    return '<div class="sj-kpi-card sj-kpi-c' + (i % 4) + '">' +
                        '<div class="sj-kpi-icon">' + METRIC_ICONS[i % METRIC_ICONS.length] + '</div>' +
                        '<div class="sj-kpi-text">' +
                            '<span class="sj-kpi-value">' + escapeHtml(m.value) + '</span>' +
                            '<span class="sj-kpi-label">' + escapeHtml(m.label) + '</span>' +
                        '</div>' +
                    '</div>';
                }).join('') +
              '</div>'
            : '';

        var arc = story.arc || {};
        var arcItems = [];
        if (arc.before) arcItems.push({ cls: 'is-before', icon: ARC_ICONS.before, label: 'Starting Point', text: arc.before });
        if (arc.turningPoint) arcItems.push({ cls: 'is-turning', icon: ARC_ICONS.turning, label: 'Turning Point', text: arc.turningPoint });
        if (arc.after) arcItems.push({ cls: 'is-after', icon: ARC_ICONS.after, label: 'Where They Are Today', text: arc.after });

        var arcHtml = arcItems.length
            ? '<div class="sj-arc-grid">' +
                arcItems.map(function (a, i) {
                    return '<div class="sj-arc-card ' + a.cls + '">' +
                        '<div class="sj-arc-head">' +
                            '<span class="sj-arc-icon">' + a.icon + '</span>' +
                            '<span class="sj-arc-label">' + a.label + '</span>' +
                        '</div>' +
                        '<p>' + escapeHtml(a.text) + '</p>' +
                        (i < arcItems.length - 1 ? '<span class="sj-arc-arrow" aria-hidden="true">→</span>' : '') +
                    '</div>';
                }).join('') +
              '</div>'
            : '';

        var infographicsHtml = '';
        if (story.infographics && (Array.isArray(story.infographics.rings) && story.infographics.rings.length || Array.isArray(story.infographics.chips) && story.infographics.chips.length)) {
            var rings = Array.isArray(story.infographics.rings) ? story.infographics.rings : [];
            var chips = Array.isArray(story.infographics.chips) ? story.infographics.chips : [];
            infographicsHtml = '' +
                '<div class="sj-info-panel">' +
                    (story.infographics.title ? '<div class="sj-info-panel-title">' + escapeHtml(story.infographics.title) + '</div>' : '') +
                    '<div class="sj-info-grid">' +
                        (rings.length ? '<div class="sj-rings-row">' + rings.map(ringGaugeMarkup).join('') + '</div>' : '') +
                        (chips.length
                            ? '<div class="sj-chips-box">' +
                                (story.infographics.chipsLabel ? '<div class="sj-chips-label">' + escapeHtml(story.infographics.chipsLabel) + '</div>' : '') +
                                '<div class="sj-chips-list">' + chips.map(function (c, i) {
                                    return '<span class="sj-chip sj-chip-c' + (i % 5) + '">' + escapeHtml(c) + '</span>';
                                }).join('') + '</div>' +
                              '</div>'
                            : '') +
                    '</div>' +
                '</div>';
        }

        var timelineHtml = (story.timeline || []).length
            ? '<h4 class="sj-modal-block-title"><span class="sj-title-dot sj-dot-coral"></span>Journey Milestones</h4>' +
              '<div class="sj-timeline-flow">' +
              story.timeline.map(function (t, i) {
                  return '<div class="sj-tl-item sj-tl-c' + (i % 5) + '">' +
                      '<div class="sj-tl-marker"><span>' + (i + 1) + '</span></div>' +
                      '<div class="sj-tl-card">' +
                          '<span class="sj-tl-stage">' + escapeHtml(t.stage) + '</span>' +
                          '<h4>' + escapeHtml(t.title) + '</h4>' +
                          '<p>' + escapeHtml(t.detail) + '</p>' +
                      '</div>' +
                  '</div>';
              }).join('') +
              '</div>'
            : '';

        var quoteHtml = '';
        if (story.quote && story.quote.text) {
            quoteHtml = '' +
                '<blockquote class="sj-quote-card">' +
                    '<span class="sj-quote-mark" aria-hidden="true">“</span>' +
                    '<p>' + escapeHtml(story.quote.text) + '</p>' +
                    (story.quote.author ? '<footer>— ' + escapeHtml(story.quote.author) + '</footer>' : '') +
                '</blockquote>';
        }

        var highlightTitle = story.highlightsTitle || 'Media, Awards & Recognition';
        var highlightsHtml = (story.highlights || []).length
            ? '<h4 class="sj-modal-block-title"><span class="sj-title-dot sj-dot-teal"></span>' + escapeHtml(highlightTitle) + '</h4>' +
              '<div class="sj-hl-grid">' +
              story.highlights.map(function (h, i) {
                  var str = String(h || '');
                  var sep = str.indexOf(': ');
                  var head = sep > 0 && sep < 36 ? str.slice(0, sep) : '';
                  var body = head ? str.slice(sep + 2) : str;
                  return '<div class="sj-hl-card sj-hl-c' + (i % 4) + '">' +
                      '<span class="sj-hl-icon">' + HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length] + '</span>' +
                      '<div class="sj-hl-body">' +
                          (head ? '<h5>' + escapeHtml(head) + '</h5>' : '') +
                          '<p>' + escapeHtml(body) + '</p>' +
                      '</div>' +
                  '</div>';
              }).join('') +
              '</div>'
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
                heroMedia +
                '<div class="sj-modal-hero-overlay">' +
                    (heroTags ? '<div class="sj-modal-pills">' + heroTags + '</div>' : '') +
                    '<div class="sj-modal-meta">' + metaParts + '</div>' +
                    '<h3 id="sjModalTitle">' + escapeHtml(story.headline) + '</h3>' +
                '</div>' +
            '</div>' +
            '<div class="sj-modal-content">' +
                kpiHtml +
                arcHtml +
                infographicsHtml +
                timelineHtml +
                quoteHtml +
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
                activeSpotlightId = null;
                showAllCards = false;
                renderFilters();
                renderStories();
                return;
            }

            var spotBtn = e.target.closest('[data-sj-spotlight]');
            if (spotBtn) {
                activeSpotlightId = spotBtn.getAttribute('data-sj-spotlight');
                renderStories();
                var spotlightEl = els.content && els.content.querySelector('.sj-spotlight');
                if (spotlightEl) {
                    spotlightEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }

            var toggleMoreBtn = e.target.closest('[data-sj-toggle-more]');
            if (toggleMoreBtn) {
                showAllCards = !showAllCards;
                renderStories();
                return;
            }

            var openBtn = e.target.closest('[data-sj-open]');
            if (openBtn) {
                openModal(openBtn.getAttribute('data-sj-open'));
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
