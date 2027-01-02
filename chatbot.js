/* ============================================
   Future Assist — Interactive Floating LLM Chatbot Widget

   1. Retrieves grounded passages from `search-index.json` (all 51 pages).
   2. Calls the existing `/api/site-data/search` LLM endpoint (Gemini / DeepSeek /
      Future Assist fallback) for natural, accurate replies with page citations.
   3. Falls back smoothly to a helpful local passage summary if the API is
      unreachable (e.g. static local preview).
   ============================================ */

(function () {
    'use strict';

    const INDEX_URL = 'search-index.json';
    const API_URL = '/api/site-data/search';
    const STORAGE_KEY = 'hfc_chat_history_v1';
    const WHATSAPP_URL = 'https://wa.me/919497120591?text=Hi!%20I%20was%20chatting%20with%20Future%20Assist%20and%20would%20like%20to%20speak%20with%20Admissions.';

    const STARTERS = [
        'What are the annual fees?',
        'Qatar MoEHE learning certificate?',
        'UAE & Qatar TC attestation?',
        'Tell me about IJEC 2028',
        'How do I book a free demo?',
    ];

    const STOP_WORDS = new Set([
        'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'are', 'for', 'on', 'at', 'with',
        'how', 'what', 'when', 'where', 'who', 'why', 'do', 'does', 'can', 'i', 'my', 'we', 'our',
        'you', 'your', 'it', 'this', 'that', 'about', 'from', 'be', 'as', 'by', 'me', 'us', 'tell',
        'please', 'help', 'know', 'need', 'want',
    ]);

    const ESCAPE = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ESCAPE[ch]);

    const state = {
        index: null,
        indexPromise: null,
        messages: [],
        busy: false,
        abort: null,
    };

    const tokenize = q => String(q || '')
        .toLowerCase()
        .split(/[^a-z0-9+#]+/)
        .map(t => t.trim())
        .filter(t => t.length > 1 && !STOP_WORDS.has(t));

    function loadHistory() {
        try {
            const raw = sessionStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed.slice(-24) : [];
        } catch {
            return [];
        }
    }

    function saveHistory() {
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.messages.slice(-24)));
        } catch {
            // ignore storage limits
        }
    }

    async function loadIndex() {
        if (state.index) return state.index;
        if (!state.indexPromise) {
            state.indexPromise = fetch(INDEX_URL, { credentials: 'same-origin' })
                .then(r => (r.ok ? r.json() : { pages: [] }))
                .then(d => {
                    state.index = Array.isArray(d?.pages) ? d.pages : [];
                    return state.index;
                })
                .catch(() => {
                    state.index = [];
                    return [];
                });
        }
        return state.indexPromise;
    }

    function scorePage(page, terms, phrase) {
        const title = String(page.title || '').toLowerCase();
        const description = String(page.description || '').toLowerCase();
        const headings = (page.headings || []).join(' ').toLowerCase();
        const keywords = (page.keywords || []).join(' ').toLowerCase();
        const text = (page.sections || [])
            .map(s => `${s.heading || ''} ${s.text || ''}`)
            .join(' ')
            .toLowerCase() || String(page.text || '').toLowerCase();

        let score = 0;
        let matched = 0;
        terms.forEach(term => {
            let hit = 0;
            if (title.includes(term)) hit += 12;
            if (keywords.includes(term)) hit += 18;
            if (headings.includes(term)) hit += 6;
            if (description.includes(term)) hit += 5;
            if (text.includes(term)) hit += 2;
            if (hit) matched += 1;
            score += hit;
        });
        if (matched === terms.length && terms.length > 1) score += 15;
        else if (matched > 1) score += 5 * matched;
        if (phrase.length > 5) {
            if (title.includes(phrase)) score += 10;
            if (headings.includes(phrase)) score += 6;
            if (text.includes(phrase)) score += 3;
        }
        return score;
    }

    function bestPassages(page, terms, phrase, limit = 2) {
        const scored = (page.sections || [])
            .map(s => {
                const body = `${s.heading ? s.heading + ': ' : ''}${s.text || ''}`.trim();
                const lower = body.toLowerCase();
                let hits = 0;
                terms.forEach(t => { if (lower.includes(t)) hits += 1; });
                if (phrase.length > 5 && lower.includes(phrase)) hits += 2;
                return { body, hits };
            })
            .filter(p => p.body && p.hits > 0)
            .sort((a, b) => b.hits - a.hits);

        if (!scored.length && page.description) return [String(page.description)];
        if (!scored.length && page.text) return [String(page.text)];
        return scored.slice(0, limit).map(p => p.body);
    }

    function retrieve(query) {
        const terms = tokenize(query);
        if (!terms.length || !state.index) return [];
        const phrase = String(query || '').toLowerCase().trim();
        return state.index
            .map(page => ({ page, score: scorePage(page, terms, phrase) }))
            .filter(hit => hit.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 5)
            .map(hit => ({
                title: hit.page.title,
                url: hit.page.url,
                description: hit.page.description || '',
                text: bestPassages(hit.page, terms, phrase, 2).join(' … ').slice(0, 900),
            }));
    }

    function formatRichText(raw) {
        return esc(raw || '')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/^\s*[-•]\s+/gm, '• ')
            .replace(/\n/g, '<br>');
    }

    function buildLocalFallback(query, sources) {
        if (/^(hi|hello|hey|salam|assalam|good\s+(morning|afternoon|evening))/i.test(query.trim())) {
            return {
                text: "Hello! I'm **Future Assist**, your guide to Hash Future School. Ask me anything about our **annual fees**, **NIOS / IGCSE / GED** pathways, **Embassy Attestation (UAE & Qatar)**, **Qatar MoEHE Learning Certificates (issued since 2021)**, **IIT Madras School Connect**, **IJEC 2028**, or **how to book a free demo**.",
                sources: [],
            };
        }
        if (!sources.length) {
            return {
                text: "I couldn't find an exact match for that on the website yet. Try asking about **fees**, **curriculum**, **embassy attestation**, **Qatar MoEHE certificates**, **IJEC 2028**, or **admissions** — or tap **WhatsApp** below to speak with our team directly!",
                sources: [],
            };
        }
        const top = sources[0];
        const summary = (top.description || top.text || '').replace(/\s+/g, ' ').trim().slice(0, 320);
        const second = sources[1] && sources[1].description
            ? `\n\n• **${sources[1].title.split('|')[0].trim()}** — ${sources[1].description.slice(0, 140).trim()}…`
            : '';
        return {
            text: `Here's what I found from **${top.title.split('|')[0].trim()}**:\n\n${summary}${summary.length >= 320 ? '…' : ''}${second}\n\nOpen the linked page below for full details, or chat with our Admissions team on WhatsApp.`,
            sources: sources.slice(0, 3).map(s => ({ title: s.title.split('|')[0].trim(), url: s.url })),
        };
    }

    function mountUI() {
        if (document.getElementById('hfcLauncher')) return;

        const launcher = document.createElement('button');
        launcher.type = 'button';
        launcher.id = 'hfcLauncher';
        launcher.className = 'hfc-launcher';
        launcher.setAttribute('aria-label', 'Open Future Assist chat assistant');
        launcher.innerHTML = `
            <span class="hfc-launcher-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M8 9h8M8 13h5" />
                </svg>
                <span class="hfc-launcher-dot"></span>
            </span>
            <span class="hfc-launcher-label">Future<br>Assist</span>
            <span class="hfc-launcher-sub">Chat</span>`;

        const panel = document.createElement('section');
        panel.id = 'hfcPanel';
        panel.className = 'hfc-panel';
        panel.hidden = true;
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Future Assist');
        panel.innerHTML = `
            <header class="hfc-header">
                <div class="hfc-header-left">
                    <span class="hfc-avatar" aria-hidden="true">✨</span>
                    <div>
                        <div class="hfc-header-title">Future Assist</div>
                        <div class="hfc-header-sub"><span class="hfc-launcher-dot"></span> Online · Answers from our site</div>
                    </div>
                </div>
                <div class="hfc-header-actions">
                    <button type="button" class="hfc-icon-btn" id="hfcClear" title="Clear chat" aria-label="Clear chat">↺</button>
                    <button type="button" class="hfc-icon-btn" id="hfcClose" title="Close chat" aria-label="Close chat">✕</button>
                </div>
            </header>
            <div class="hfc-messages" id="hfcMessages" aria-live="polite"></div>
            <form class="hfc-composer" id="hfcForm">
                <textarea id="hfcInput" class="hfc-input" rows="1" maxlength="300"
                    placeholder="Ask anything about Hash Future School…" aria-label="Ask Future Assist"></textarea>
                <button type="submit" class="hfc-send" id="hfcSend" aria-label="Send message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />
                    </svg>
                </button>
            </form>
            <div class="hfc-foot">
                <span>AI assistant · Verify key dates on linked pages</span>
                <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">WhatsApp →</a>
            </div>
        `;

        document.body.appendChild(launcher);
        document.body.appendChild(panel);

        const msgsEl = panel.querySelector('#hfcMessages');
        const form = panel.querySelector('#hfcForm');
        const input = panel.querySelector('#hfcInput');
        const sendBtn = panel.querySelector('#hfcSend');
        const clearBtn = panel.querySelector('#hfcClear');
        const closeBtn = panel.querySelector('#hfcClose');

        const scrollBottom = () => {
            msgsEl.scrollTop = msgsEl.scrollHeight;
        };

        const renderSources = sources => {
            if (!sources || !sources.length) return '';
            return `<div class="hfc-sources">${sources.map(s =>
                `<a class="hfc-source-chip" href="${esc(s.url)}">${esc(s.title)} →</a>`
            ).join('')}</div>`;
        };

        const appendMessageEl = (msg, animate = false) => {
            const wrap = document.createElement('div');
            wrap.className = `hfc-msg ${msg.role === 'user' ? 'hfc-msg-user' : 'hfc-msg-bot'}`;
            const bubble = document.createElement('div');
            bubble.className = 'hfc-bubble';
            wrap.appendChild(bubble);
            msgsEl.appendChild(wrap);

            if (!animate || msg.role === 'user') {
                bubble.innerHTML = formatRichText(msg.text);
                if (msg.sources && msg.sources.length) {
                    wrap.insertAdjacentHTML('beforeend', renderSources(msg.sources));
                }
                scrollBottom();
                return Promise.resolve();
            }

            // Smooth LLM-like typewriter reveal
            const words = String(msg.text || '').split(' ');
            let idx = 0;
            return new Promise(resolve => {
                const tick = () => {
                    idx = Math.min(words.length, idx + 3);
                    bubble.innerHTML = formatRichText(words.slice(0, idx).join(' '));
                    scrollBottom();
                    if (idx < words.length) {
                        setTimeout(tick, 22);
                    } else {
                        if (msg.sources && msg.sources.length) {
                            wrap.insertAdjacentHTML('beforeend', renderSources(msg.sources));
                        }
                        scrollBottom();
                        resolve();
                    }
                };
                tick();
            });
        };

        const renderWelcome = () => {
            msgsEl.innerHTML = '';
            const welcome = {
                role: 'assistant',
                text: "Hi! I'm **Future Assist** 👋 Ask me anything about Hash Future School — admissions, fees, **Embassy Attestation**, **Qatar MoEHE Learning Certificates**, **IIT Madras**, or **IJEC 2028**.",
            };
            appendMessageEl(welcome, false);
            const starters = document.createElement('div');
            starters.className = 'hfc-starters';
            starters.innerHTML = STARTERS.map(q =>
                `<button type="button" class="hfc-starter" data-hfc-q="${esc(q)}">${esc(q)}</button>`
            ).join('');
            msgsEl.appendChild(starters);
            scrollBottom();
        };

        const renderAll = () => {
            if (!state.messages.length) {
                renderWelcome();
                return;
            }
            msgsEl.innerHTML = '';
            state.messages.forEach(m => appendMessageEl(m, false));
        };

        const ask = async text => {
            const query = String(text || '').trim();
            if (!query || state.busy) return;
            state.busy = true;
            sendBtn.disabled = true;

            // Remove starter chips once conversation begins
            const starterWrap = msgsEl.querySelector('.hfc-starters');
            if (starterWrap) starterWrap.remove();

            const userMsg = { role: 'user', text: query };
            state.messages.push(userMsg);
            saveHistory();
            appendMessageEl(userMsg, false);

            const typing = document.createElement('div');
            typing.className = 'hfc-typing';
            typing.innerHTML = `<span class="hfc-typing-dot"></span><span class="hfc-typing-dot"></span><span class="hfc-typing-dot"></span> <span>Thinking…</span>`;
            msgsEl.appendChild(typing);
            scrollBottom();

            await loadIndex();
            const sources = retrieve(query);
            let reply = null;

            try {
                if (state.abort) state.abort.abort();
                state.abort = new AbortController();

                const res = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'same-origin',
                    signal: state.abort.signal,
                    body: JSON.stringify({
                        q: query,
                        sources: sources.map(s => ({
                            title: s.title,
                            url: s.url,
                            text: s.text,
                        })),
                    }),
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                if (data && data.answer) {
                    reply = {
                        role: 'assistant',
                        text: String(data.answer),
                        sources: Array.isArray(data.sources)
                            ? data.sources.map(s => ({ title: String(s.title || '').split('|')[0].trim(), url: s.url }))
                            : sources.slice(0, 3).map(s => ({ title: s.title.split('|')[0].trim(), url: s.url })),
                    };
                }
            } catch (err) {
                if (err.name === 'AbortError') return;
                // Graceful fallback when running locally without serverless LLM backend
                const fallback = buildLocalFallback(query, sources);
                reply = { role: 'assistant', text: fallback.text, sources: fallback.sources };
            } finally {
                typing.remove();
            }

            if (!reply) {
                const fallback = buildLocalFallback(query, sources);
                reply = { role: 'assistant', text: fallback.text, sources: fallback.sources };
            }

            state.messages.push(reply);
            saveHistory();
            await appendMessageEl(reply, true);

            state.busy = false;
            sendBtn.disabled = false;
            input.focus();
        };

        const open = () => {
            panel.hidden = false;
            launcher.hidden = true;
            renderAll();
            loadIndex();
            setTimeout(() => input.focus(), 60);
        };

        const close = () => {
            panel.hidden = true;
            launcher.hidden = false;
            if (state.abort) state.abort.abort();
        };

        launcher.addEventListener('click', open);
        closeBtn.addEventListener('click', close);
        clearBtn.addEventListener('click', () => {
            state.messages = [];
            saveHistory();
            renderWelcome();
        });

        msgsEl.addEventListener('click', event => {
            const chip = event.target.closest('[data-hfc-q]');
            if (chip) {
                ask(chip.getAttribute('data-hfc-q'));
            }
        });

        input.addEventListener('input', () => {
            input.style.height = 'auto';
            input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
        });

        input.addEventListener('keydown', event => {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                form.requestSubmit();
            }
        });

        form.addEventListener('submit', event => {
            event.preventDefault();
            const text = input.value;
            input.value = '';
            input.style.height = 'auto';
            ask(text);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !panel.hidden) close();
        });

        state.messages = loadHistory();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountUI);
    } else {
        mountUI();
    }
})();
