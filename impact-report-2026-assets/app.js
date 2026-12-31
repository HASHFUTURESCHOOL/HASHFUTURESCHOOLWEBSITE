// The Hash Future School Impact Report 2026 — Interactive App Logic

(function () {
  const D = window.IMPACT_DATA;
  if (!D) return;

  // Scroll Progress Bar
  const progressBar = document.getElementById("progressBar");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
  }, { passive: true });

  // Formatters
  const fmt = (n, dec = 0) =>
    Number(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

  // Animated Counters
  function animateCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      el.textContent = fmt(val, decimals) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target, decimals) + suffix;
    }
    requestAnimationFrame(tick);
  }

  // Reveal + Counter Observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll("[data-target]").forEach(animateCounter);
        if (entry.target.hasAttribute("data-target")) animateCounter(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Render Hero KPIs
  const kpiStrip = document.getElementById("heroKpis");
  if (kpiStrip) {
    kpiStrip.innerHTML = D.heroStats.map((s) => `
      <div class="kpi-card reveal">
        <div class="kpi-num" data-target="${s.value}" data-decimals="${s.decimals || 0}" data-suffix="${s.suffix || ""}">0</div>
        <div class="kpi-label">${s.label}</div>
        <div class="kpi-sub">${s.sub}</div>
      </div>
    `).join("");
  }

  // Render Complete 12-Month Breakdown Table
  const monthlyTable = document.getElementById("monthlyTable");
  if (monthlyTable && D.monthly) {
    const m = D.monthly;
    const sum = (arr) => arr.reduce((a, b) => a + b, 0);
    const thStyle = "text-align:right;padding:10px 10px;border-bottom:2px solid var(--border);font-weight:700;color:var(--navy-900);white-space:nowrap;";
    const tdStyle = "text-align:right;padding:9px 10px;border-bottom:1px solid var(--border);color:var(--text-muted);white-space:nowrap;";
    monthlyTable.innerHTML = `
      <thead>
        <tr>
          <th style="${thStyle}text-align:left;">Month</th>
          <th style="${thStyle}">Sessions</th>
          <th style="${thStyle}">Activities</th>
          <th style="${thStyle}">Submissions</th>
          <th style="${thStyle}">Positive Points</th>
          <th style="${thStyle}">Present Marks</th>
          <th style="${thStyle}">Messages</th>
        </tr>
      </thead>
      <tbody>
        ${m.labels.map((lbl, i) => `
          <tr>
            <td style="${tdStyle}text-align:left;font-weight:700;color:var(--navy-900);">${lbl} 2026</td>
            <td style="${tdStyle}">${fmt(m.sessions[i])}</td>
            <td style="${tdStyle}">${fmt(m.activities[i])}</td>
            <td style="${tdStyle}">${fmt(m.submissions[i])}</td>
            <td style="${tdStyle}font-weight:600;color:var(--emerald-600);">${fmt(m.points[i])}</td>
            <td style="${tdStyle}">${fmt(m.presentMarks[i])}</td>
            <td style="${tdStyle}">${fmt(m.messages[i])}</td>
          </tr>
        `).join("")}
        <tr style="background:var(--surface-alt);">
          <td style="${tdStyle}text-align:left;font-weight:800;color:var(--navy-900);border-bottom:none;">Full Year Total</td>
          <td style="${tdStyle}font-weight:800;color:var(--navy-900);border-bottom:none;">${fmt(sum(m.sessions))}</td>
          <td style="${tdStyle}font-weight:800;color:var(--navy-900);border-bottom:none;">${fmt(sum(m.activities))}</td>
          <td style="${tdStyle}font-weight:800;color:var(--navy-900);border-bottom:none;">${fmt(sum(m.submissions))}</td>
          <td style="${tdStyle}font-weight:800;color:var(--emerald-600);border-bottom:none;">${fmt(sum(m.points))}</td>
          <td style="${tdStyle}font-weight:800;color:var(--navy-900);border-bottom:none;">${fmt(sum(m.presentMarks))}</td>
          <td style="${tdStyle}font-weight:800;color:var(--navy-900);border-bottom:none;">${fmt(sum(m.messages))}</td>
        </tr>
      </tbody>
    `;
  }

  // Render Programs
  const programsEl = document.getElementById("programsGrid");
  if (programsEl) {
    programsEl.innerHTML = D.community.programs.map((p, i) => `
      <div class="card reveal">
        <span class="pill" style="margin-bottom:12px;">Track 0${i + 1}</span>
        <h3 style="font-size:1.2rem;margin-bottom:8px;">${p.name}</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">${p.desc}</p>
      </div>
    `).join("");
  }

  // Render Grade Rooms Cloud
  const gradeCloud = document.getElementById("gradeCloud");
  if (gradeCloud) {
    gradeCloud.innerHTML = D.community.gradeRooms.map((g) => `<span class="tag">${g}</span>`).join("");
  }

  // Render Badges Grid
  const badgeGrid = document.getElementById("badgeGrid");
  if (badgeGrid) {
    badgeGrid.innerHTML = D.badges.map((b) => `
      <div class="badge-tile">
        <div class="count">${fmt(b.count)}</div>
        <div class="name">${b.name}</div>
        <div class="desc">${b.desc}</div>
      </div>
    `).join("");
  }

  // Render Houses
  const houseList = document.getElementById("houseList");
  if (houseList) {
    houseList.innerHTML = D.houses.map((h) => `
      <div class="house-row">
        <div>
          <div class="name">${h.name}</div>
          <span style="font-size:0.72rem;color:rgba(255,255,255,0.58);">${h.group}</span>
        </div>
        <div class="members">${h.members}</div>
      </div>
    `).join("");
  }

  // Render Events with Interactive Filter + Search
  const eventGrid = document.getElementById("eventGrid");
  const eventChips = document.getElementById("eventChips");
  const eventSearch = document.getElementById("eventSearch");
  let activeEventCat = "All";

  function renderEvents() {
    if (!eventGrid) return;
    const q = (eventSearch?.value || "").trim().toLowerCase();
    const filtered = D.events.filter((ev) => {
      const catOk = activeEventCat === "All" || ev.category === activeEventCat;
      const qOk = !q || ev.title.toLowerCase().includes(q) || ev.highlight.toLowerCase().includes(q) || ev.month.toLowerCase().includes(q);
      return catOk && qOk;
    });
    eventGrid.innerHTML = filtered.length ? filtered.map((ev) => `
      <div class="event-card">
        <div class="event-meta">
          <span class="pill">${ev.category}</span>
          <span style="font-size:0.76rem;font-weight:600;color:var(--text-muted);">${ev.month}</span>
        </div>
        <h4>${ev.title}</h4>
        <p>${ev.highlight}</p>
        <div style="margin-top:auto;padding-top:6px;font-size:0.76rem;font-weight:700;color:var(--emerald-600);">
          ${ev.activities} sub-activities
        </div>
      </div>
    `).join("") : `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No events match your filter.</div>`;
  }

  if (eventChips) {
    const cats = ["All", ...new Set(D.events.map((e) => e.category))];
    eventChips.innerHTML = cats.map((c) => `<button class="chip ${c === "All" ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
    eventChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      activeEventCat = btn.dataset.cat;
      eventChips.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
      renderEvents();
    });
  }
  eventSearch?.addEventListener("input", renderEvents);
  renderEvents();

  // Render Competitions
  const compGrid = document.getElementById("compGrid");
  if (compGrid) {
    compGrid.innerHTML = D.competitions.map((c) => `
      <div class="event-card">
        <div class="event-meta">
          <span class="pill pill-navy">${c.tag}</span>
          ${c.regs > 0 ? `<span style="font-size:0.76rem;font-weight:700;color:var(--emerald-600);">${c.regs} registered</span>` : `<span style="font-size:0.74rem;color:var(--text-muted);">Featured</span>`}
        </div>
        <h4>${c.name}</h4>
      </div>
    `).join("");
  }

  // Render Student-Led Webinars
  const webinarGrid = document.getElementById("webinarGrid");
  if (webinarGrid) {
    webinarGrid.innerHTML = D.webinars.map((w) => `
      <div class="event-card">
        <div class="event-meta">
          <span class="pill">${w.tag}</span>
          <span style="font-size:0.76rem;font-weight:600;color:var(--text-muted);">${w.date}, 2026</span>
        </div>
        <h4>${w.topic}</h4>
        <p style="font-weight:600;color:var(--navy-900);margin-top:auto;">Presented by ${w.presenter}</p>
      </div>
    `).join("");
  }

  // Render Storyboard Spotlights with Filter + Search
  const spotGrid = document.getElementById("spotlightGrid");
  const spotChips = document.getElementById("spotlightChips");
  const spotSearch = document.getElementById("spotlightSearch");
  const spotCountHeading = document.getElementById("spotlightCountHeading");
  if (spotCountHeading) {
    spotCountHeading.textContent = `Storyboard & Social Recognitions (${D.spotlights.length} Spotlights)`;
  }
  let activeSpot = "All";

  function renderSpotlights() {
    if (!spotGrid) return;
    const q = (spotSearch?.value || "").trim().toLowerCase();
    const filtered = D.spotlights.filter((s) => {
      const catOk = activeSpot === "All" || s.badge === activeSpot;
      const qOk = !q || s.name.toLowerCase().includes(q) || s.period.toLowerCase().includes(q) || s.quote.toLowerCase().includes(q) || s.badge.toLowerCase().includes(q);
      return catOk && qOk;
    });
    spotGrid.innerHTML = filtered.length ? filtered.map((s) => {
      const cls = s.badge.includes("Gem") ? "gem" : s.badge.includes("Attendance") || s.badge.includes("Special") || s.badge.includes("Facilitator") ? "attendance" : "";
      return `
        <div class="spotlight-card ${cls}">
          <div class="event-meta">
            <span class="pill">${s.badge}</span>
            <span style="font-size:0.74rem;color:var(--text-muted);font-weight:600;white-space:nowrap;">${s.period}</span>
          </div>
          <div class="spotlight-name">${s.name}</div>
          <p class="spotlight-quote">${s.quote}</p>
        </div>
      `;
    }).join("") : `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No spotlights match your filter.</div>`;
  }
  if (spotChips) {
    const badges = ["All", "Student of the Month", "Gem of #Future School", "Facilitator & Mentor", "Special Honor", "Perfect Attendance"];
    spotChips.innerHTML = badges.map((b) => `<button class="chip ${b === "All" ? "active" : ""}" data-badge="${b}">${b}</button>`).join("");
    spotChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      activeSpot = btn.dataset.badge;
      spotChips.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
      renderSpotlights();
    });
  }
  spotSearch?.addEventListener("input", renderSpotlights);
  renderSpotlights();

  // Render Elected Student Council 2026–27
  const councilGrid = document.getElementById("councilGrid");
  if (councilGrid && D.studentCouncil) {
    councilGrid.innerHTML = D.studentCouncil.map((c) => `
      <div class="house-row">
        <div>
          <div class="name">${c.name}</div>
          <span style="font-size:0.72rem;color:rgba(163,230,53,0.9);font-weight:600;">${c.role}</span>
        </div>
      </div>
    `).join("");
  }

  // Render Top Positive Point Earners
  const earnersGrid = document.getElementById("earnersGrid");
  if (earnersGrid && D.topEarners) {
    earnersGrid.innerHTML = D.topEarners.map((e, i) => `
      <div class="mini-stat" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:0.72rem;font-weight:700;color:var(--emerald-600);text-transform:uppercase;">#${i + 1} · ${e.badges} Badges</div>
          <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.08rem;color:var(--navy-900);">${e.name}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem;color:var(--navy-900);">${fmt(e.pts)}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);">pts</div>
        </div>
      </div>
    `).join("");
  }

  // Render Official Skill Certificates
  const certGrid = document.getElementById("certGrid");
  if (certGrid && D.certificates) {
    certGrid.innerHTML = D.certificates.map((c) => `
      <div class="event-card">
        <div class="event-meta">
          <span class="pill">Skill Certificate</span>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:600;">${c.date}</span>
        </div>
        <h4>${c.name}</h4>
        <p style="font-weight:600;color:var(--emerald-600);">${c.skill}</p>
      </div>
    `).join("");
  }

  // Render Student-Built Projects Showcase
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid && D.projects) {
    projectsGrid.innerHTML = D.projects.map((p) => `
      <div class="event-card">
        <div class="event-meta">
          <span class="pill pill-navy">${p.tag}</span>
        </div>
        <h4>${p.title}</h4>
      </div>
    `).join("");
  }

  // Render 12-Month Stars of 2026 (Jan – Dec, live FA points leaderboard)
  const monthlyStarsGrid = document.getElementById("monthlyStarsGrid");
  if (monthlyStarsGrid && D.monthlyStars) {
    monthlyStarsGrid.innerHTML = D.monthlyStars.map((ms) => `
      <div class="spotlight-card">
        <div class="event-meta">
          <span class="pill">Monthly Stars</span>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:700;white-space:nowrap;">${ms.month}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;margin-top:4px;font-size:0.86rem;">
          <div style="font-weight:700;color:var(--navy-900);">★ ${ms.stars[0]}</div>
          <div style="color:var(--text-muted);">2. ${ms.stars[1]}</div>
          <div style="color:var(--text-muted);">3. ${ms.stars[2]}</div>
        </div>
      </div>
    `).join("");
  }

  // Render Parent Voices with Search
  const parentGrid = document.getElementById("parentGrid");
  const parentSearch = document.getElementById("parentSearch");
  const parentCountPill = document.getElementById("parentCountPill");
  if (parentCountPill) {
    parentCountPill.textContent = `${D.parentVoices.length} Positive Parent Stories · Mar – Dec 2026`;
  }
  function renderParents() {
    if (!parentGrid) return;
    const q = (parentSearch?.value || "").trim().toLowerCase();
    const filtered = D.parentVoices.filter((p) => !q || p.label.toLowerCase().includes(q) || p.quote.toLowerCase().includes(q) || p.date.toLowerCase().includes(q));
    if (parentCountPill) {
      parentCountPill.textContent = q
        ? `Showing ${filtered.length} of ${D.parentVoices.length} Parent Stories`
        : `${D.parentVoices.length} Positive Parent Stories · Mar – Dec 2026`;
    }
    parentGrid.innerHTML = filtered.length ? filtered.map((p) => `
      <div class="quote-card">
        <div class="quote-mark">“</div>
        <p>${p.quote}</p>
        <div class="quote-author">${p.label} · ${p.date}</div>
      </div>
    `).join("") : `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No parent stories match your search.</div>`;
  }
  parentSearch?.addEventListener("input", renderParents);
  renderParents();

  // Render Tech Highlights
  const techList = document.getElementById("techTags");
  if (techList) {
    techList.innerHTML = D.techHighlights.map((t) => `<span class="tag">${t}</span>`).join("");
  }

  // Render Instagram 2026 Section
  const igHeroStats = document.getElementById("igHeroStats");
  if (igHeroStats && D.instagram.heroWin) {
    igHeroStats.innerHTML = D.instagram.heroWin.stats.map((s) => `
      <div class="mini-stat">
        <div class="num">${s.num}</div>
        <div class="lbl">${s.label}</div>
      </div>
    `).join("");
  }
  const igHeroTimeline = document.getElementById("igHeroTimeline");
  if (igHeroTimeline && D.instagram.heroWin?.timeline) {
    igHeroTimeline.textContent = D.instagram.heroWin.timeline;
  }
  const igGrid = document.getElementById("igGrid");
  if (igGrid) {
    igGrid.innerHTML = D.instagram.highlights.map((h) => `
      <div class="ig-post">
        <span class="pill pill-lime" style="margin-bottom:8px;">${h.tag}</span>
        <h4>${h.title}</h4>
        <p>${h.detail}</p>
      </div>
    `).join("");
  }
  const igAcademicsGrid = document.getElementById("igAcademicsGrid");
  if (igAcademicsGrid && D.instagram.academicResults) {
    igAcademicsGrid.innerHTML = D.instagram.academicResults.map((a) => `
      <div class="ig-post">
        <span class="pill pill-lime" style="margin-bottom:8px;">${a.month} 2026</span>
        <h4>${a.learner}</h4>
        <p>${a.achievement}</p>
      </div>
    `).join("");
  }
  const igSportsArtsGrid = document.getElementById("igSportsArtsGrid");
  if (igSportsArtsGrid && D.instagram.sportsAndArts) {
    igSportsArtsGrid.innerHTML = D.instagram.sportsAndArts.map((s) => `
      <div class="ig-post">
        <span class="pill pill-lime" style="margin-bottom:8px;">${s.category} · ${s.month}</span>
        <h4>${s.learner}</h4>
        <p>${s.achievement}</p>
      </div>
    `).join("");
  }
  const igVenturesGrid = document.getElementById("igVenturesGrid");
  if (igVenturesGrid && D.instagram.ventures) {
    igVenturesGrid.innerHTML = D.instagram.ventures.map((v) => `
      <div class="ig-post">
        <span class="pill pill-lime" style="margin-bottom:8px;">${v.month}</span>
        <h4>${v.learner}</h4>
        <p>${v.venture}</p>
      </div>
    `).join("");
  }
  const igCelebrationsGrid = document.getElementById("igCelebrationsGrid");
  if (igCelebrationsGrid && D.instagram.celebrations) {
    igCelebrationsGrid.innerHTML = D.instagram.celebrations.map((c) => `
      <div class="ig-post">
        <span class="pill pill-lime" style="margin-bottom:8px;">${c.when}</span>
        <p style="color:#fff;font-weight:600;">${c.occasion}</p>
      </div>
    `).join("");
  }
  const igOutreachList = document.getElementById("igOutreachList");
  if (igOutreachList && D.instagram.outreachNotes) {
    igOutreachList.innerHTML = D.instagram.outreachNotes.map((n) => `<li>${n}</li>`).join("");
  }

  // Observe all reveal elements
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Charts (Chart.js)
  if (typeof Chart !== "undefined") {
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.color = "#4b5d70";

    // 1. Monthly Momentum Chart (Interactive dataset toggle!)
    const momentumCtx = document.getElementById("momentumChart");
    let momentumChart;
    if (momentumCtx) {
      const m = D.monthly;
      momentumChart = new Chart(momentumCtx, {
        type: "line",
        data: {
          labels: m.labels,
          datasets: [
            {
              label: "Student Submissions",
              data: m.submissions,
              borderColor: "#84cc16",
              backgroundColor: "rgba(132, 204, 22, 0.16)",
              fill: true,
              tension: 0.36,
              borderWidth: 3,
              pointRadius: 4,
              pointBackgroundColor: "#071b30"
            },
            {
              label: "Live Class Sessions",
              data: m.sessions,
              borderColor: "#071b30",
              backgroundColor: "rgba(7, 27, 48, 0.06)",
              fill: false,
              tension: 0.36,
              borderWidth: 3,
              pointRadius: 4,
              pointBackgroundColor: "#84cc16"
            },
            {
              label: "Activities Designed",
              data: m.activities,
              borderColor: "#10b981",
              borderDash: [6, 4],
              fill: false,
              tension: 0.36,
              borderWidth: 2.5,
              pointRadius: 3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: {
            legend: { position: "top", labels: { usePointStyle: true, padding: 18 } },
            tooltip: { backgroundColor: "#071b30", padding: 12, cornerRadius: 10 }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: "rgba(7,27,48,0.06)" } },
            x: { grid: { display: false } }
          }
        }
      });

      const momBtns = document.getElementById("momentumToggle");
      momBtns?.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        momBtns.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
        const mode = btn.dataset.mode;
        if (mode === "learning") {
          momentumChart.data.datasets = [
            { label: "Student Submissions", data: m.submissions, borderColor: "#84cc16", backgroundColor: "rgba(132,204,22,0.16)", fill: true, tension: 0.36, borderWidth: 3, pointRadius: 4 },
            { label: "Live Class Sessions", data: m.sessions, borderColor: "#071b30", fill: false, tension: 0.36, borderWidth: 3, pointRadius: 4 },
            { label: "Activities Designed", data: m.activities, borderColor: "#10b981", borderDash: [6, 4], fill: false, tension: 0.36, borderWidth: 2.5, pointRadius: 3 }
          ];
        } else if (mode === "points") {
          momentumChart.data.datasets = [
            { label: "Positive Skill Points Awarded", data: m.points, borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.18)", fill: true, tension: 0.36, borderWidth: 3, pointRadius: 5, pointBackgroundColor: "#071b30" }
          ];
        } else if (mode === "community") {
          momentumChart.data.datasets = [
            { label: "Community Messages", data: m.messages, borderColor: "#0284c7", backgroundColor: "rgba(2,132,199,0.15)", fill: true, tension: 0.36, borderWidth: 3, pointRadius: 4 },
            { label: "Attendance Check-Ins (Present)", data: m.presentMarks, borderColor: "#84cc16", fill: false, tension: 0.36, borderWidth: 3, pointRadius: 4 }
          ];
        }
        momentumChart.update();
      });
    }

    // 2. Top Positive Skills Horizontal Bar
    const skillsCtx = document.getElementById("skillsChart");
    if (skillsCtx) {
      const top10 = D.topSkills.slice(0, 10);
      const isNarrow = window.innerWidth < 520;
      const skillLabels = top10.map((s) => {
        if (!isNarrow || s.name.length <= 18) return s.name;
        const parts = s.name.split(" ");
        if (parts.length <= 1) return s.name;
        const mid = Math.ceil(parts.length / 2);
        return [parts.slice(0, mid).join(" "), parts.slice(mid).join(" ")];
      });
      new Chart(skillsCtx, {
        type: "bar",
        data: {
          labels: skillLabels,
          datasets: [{
            label: "Positive Points Earned",
            data: top10.map((s) => s.pts),
            backgroundColor: top10.map((_, i) => i < 3 ? "#84cc16" : i < 6 ? "#10b981" : "#0d2a47"),
            borderRadius: 8
          }]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { left: 8, right: 12 } },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#071b30",
              callbacks: {
                afterLabel: (ctx) => `${fmt(top10[ctx.dataIndex].awards)} recognition awards`
              }
            }
          },
          scales: {
            x: {
              grid: { color: "rgba(7,27,48,0.06)" },
              ticks: {
                callback: (v) => v >= 1000 ? `${Math.round(v / 1000)}k` : v,
                maxTicksLimit: isNarrow ? 4 : 7
              }
            },
            y: {
              grid: { display: false },
              ticks: { autoSkip: false, font: { size: isNarrow ? 10 : 11.5 } }
            }
          }
        }
      });
    }

    // 3. Post-Class Feeling Donut
    const feelCtx = document.getElementById("feelingsChart");
    if (feelCtx) {
      const f = D.feedback.positiveFeelings;
      new Chart(feelCtx, {
        type: "doughnut",
        data: {
          labels: f.map((x) => x.label),
          datasets: [{
            data: f.map((x) => x.count),
            backgroundColor: f.map((x) => x.color),
            borderWidth: 0,
            hoverOffset: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "66%",
          plugins: {
            legend: { position: "bottom", labels: { usePointStyle: true, padding: 14 } },
            tooltip: { backgroundColor: "#071b30" }
          }
        }
      });
    }

    // 4. Positive Ratings Breakdown
    const ratingCtx = document.getElementById("ratingsChart");
    if (ratingCtx) {
      const rDist = D.feedback.ratingsDistribution;
      new Chart(ratingCtx, {
        type: "bar",
        data: {
          labels: rDist.map((x) => x.label),
          datasets: [{
            label: "Session Reflections",
            data: rDist.map((x) => x.count),
            backgroundColor: ["#84cc16", "#10b981", "#38bdf8"],
            borderRadius: 10,
            maxBarThickness: 72
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: "#071b30" }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: "rgba(7,27,48,0.06)" } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }

  // Print / Save PDF Button
  document.getElementById("printBtn")?.addEventListener("click", () => window.print());
})();
