// Britishania v1.0 — Core Game Engine, Cross-Arc Linker, Lineage, System Gauge & Web Audio SFX
(function () {
  "use strict";

  const STORAGE_KEY = "britishania_save_v1";
  const DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [], roadmap: [], lineageChain: [], systemStages: [] };

  const state = {
    view: "hub", // 'hub' | 'story' | 'system' | 'lineage' | 'characters' | 'sources'
    activeArcId: DATA.arcs[0] ? DATA.arcs[0].id : null,
    activeChapterIndex: 0,
    activeSystemIndex: 0,
    charSearch: "",
    charHouseFilter: "ALL",
    lineageFilter: "ALL",
    sourceSearch: "",
    highlightedSourceId: null,
    completedChapters: {},
    dilemmaChoices: {},
    discoveredChars: {},
    quizAnswers: {},
    showQuiz: false,
    muted: false
  };

  const charAppearances = {};
  const sourceUsage = {};
  let audioCtx = null;

  const BADGE_THEMES = {
    amber: { cardBorder: "border-amber-500/40", pill: "bg-amber-500/15 text-amber-300 border-amber-500/30", btn: "bg-amber-500 hover:bg-amber-400 text-slate-950" },
    rose: { cardBorder: "border-rose-500/40", pill: "bg-rose-500/15 text-rose-300 border-rose-500/30", btn: "bg-rose-500 hover:bg-rose-400 text-white" },
    emerald: { cardBorder: "border-emerald-500/40", pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", btn: "bg-emerald-500 hover:bg-emerald-400 text-slate-950" },
    sky: { cardBorder: "border-sky-500/40", pill: "bg-sky-500/15 text-sky-300 border-sky-500/30", btn: "bg-sky-500 hover:bg-sky-400 text-slate-950" },
    violet: { cardBorder: "border-violet-500/40", pill: "bg-violet-500/15 text-violet-300 border-violet-500/30", btn: "bg-violet-500 hover:bg-violet-400 text-white" },
    cyan: { cardBorder: "border-cyan-500/40", pill: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30", btn: "bg-cyan-500 hover:bg-cyan-400 text-slate-950" },
    orange: { cardBorder: "border-orange-500/40", pill: "bg-orange-500/15 text-orange-300 border-orange-500/30", btn: "bg-orange-500 hover:bg-orange-400 text-slate-950" },
    pink: { cardBorder: "border-pink-500/40", pill: "bg-pink-500/15 text-pink-300 border-pink-500/30", btn: "bg-pink-500 hover:bg-pink-400 text-white" }
  };

  function getArcTheme(arc) {
    return BADGE_THEMES[arc && arc.badgeColor] || BADGE_THEMES.amber;
  }

  // Synthesized Web Audio feedback (zero external files, starts on user gesture)
  function playSfx(type) {
    if (state.muted) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "correct") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === "wrong") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(170, now + 0.15);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === "dossier") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(640, now);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (_) {
      // Audio safely ignored if blocked
    }
  }

  function updateSoundIcon() {
    const btn = document.getElementById("sound-toggle-btn");
    if (!btn) return;
    btn.innerHTML = `<i data-lucide="${state.muted ? "volume-x" : "volume-2"}" class="w-4 h-4"></i>`;
    btn.title = state.muted ? "Unmute sound effects" : "Mute sound effects";
    btn.className = state.muted
      ? "ml-1 p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800/80 border border-slate-800 transition"
      : "ml-1 p-2 rounded-lg text-amber-300 hover:text-amber-200 hover:bg-slate-800/80 border border-amber-500/30 transition";
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.completedChapters) state.completedChapters = saved.completedChapters;
      if (saved.dilemmaChoices) state.dilemmaChoices = saved.dilemmaChoices;
      if (saved.discoveredChars) state.discoveredChars = saved.discoveredChars;
      if (saved.quizAnswers) state.quizAnswers = saved.quizAnswers;
      if (typeof saved.muted === "boolean") state.muted = saved.muted;
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completedChapters: state.completedChapters,
        dilemmaChoices: state.dilemmaChoices,
        discoveredChars: state.discoveredChars,
        quizAnswers: state.quizAnswers,
        muted: state.muted
      }));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildIndices() {
    Object.keys(DATA.characters).forEach((id) => { charAppearances[id] = []; });
    Object.keys(DATA.sources).forEach((id) => { sourceUsage[id] = []; });

    const charRegex = /\[\[char:([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

    DATA.arcs.forEach((arc) => {
      arc.chapters.forEach((ch, idx) => {
        const textBlob = [
          ch.summary || "",
          ...(ch.body || []),
          ch.dilemma ? ch.dilemma.prompt : "",
          ch.dilemma ? ch.dilemma.whatActuallyHappened : "",
          ...(ch.dilemma ? ch.dilemma.options.map((o) => o.label + " " + o.feedback) : [])
        ].join(" ");

        const seenInChapter = new Set();
        let match;
        while ((match = charRegex.exec(textBlob)) !== null) {
          const cid = match[1];
          if (DATA.characters[cid] && !seenInChapter.has(cid)) {
            seenInChapter.add(cid);
            charAppearances[cid].push({
              arcId: arc.id,
              arcNumber: arc.number,
              arcTitle: arc.title,
              chapterIndex: idx,
              chapterId: ch.id,
              chapterTitle: ch.title,
              year: ch.year
            });
          }
        }

        (ch.sources || []).forEach((sid) => {
          if (sourceUsage[sid]) {
            sourceUsage[sid].push({
              type: "chapter",
              label: `Arc ${arc.number}: ${ch.title}`,
              arcId: arc.id,
              chapterIndex: idx
            });
          }
        });
      });
    });

    Object.values(DATA.characters).forEach((c) => {
      (c.sources || []).forEach((sid) => {
        if (sourceUsage[sid]) {
          sourceUsage[sid].push({ type: "character", label: c.name, charId: c.id });
        }
      });
    });
  }

  function renderRichText(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
    safe = safe.replace(/\*([^*]+)\*/g, '<em class="text-slate-200 italic">$1</em>');
    safe = safe.replace(/\[\[char:([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id, customLabel) => {
      const ch = DATA.characters[id];
      const label = customLabel || (ch ? ch.name : id);
      return `<button type="button" class="wiki-char-link" data-open-char="${id}" title="View ${escapeHtml(label)} across all arcs">${escapeHtml(label)}</button>`;
    });
    safe = safe.replace(/\[\[src:([A-Za-z0-9-]+)\]\]/g, (_, sid) => {
      const src = DATA.sources[sid];
      const title = src ? `${src.title} (${src.publisher})` : sid;
      return `<button type="button" class="wiki-src-pill" data-open-source="${sid}" title="Source: ${escapeHtml(title)}">${escapeHtml(sid)}</button>`;
    });
    return safe;
  }

  function getActiveArc() {
    return DATA.arcs.find((a) => a.id === state.activeArcId) || DATA.arcs[0];
  }

  function getStats() {
    const totalChapters = DATA.arcs.reduce((sum, a) => sum + a.chapters.length, 0);
    const doneChapters = Object.keys(state.completedChapters).length;
    const totalChars = Object.keys(DATA.characters).length;
    const metChars = Object.keys(state.discoveredChars).length;
    const totalSources = Object.keys(DATA.sources).length;
    return { totalChapters, doneChapters, totalChars, metChars, totalSources };
  }

  function updateNavHighlight() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isActive = btn.dataset.nav === state.view;
      btn.className = isActive
        ? "nav-btn px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40"
        : "nav-btn px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-transparent";
    });
  }

  function renderHub() {
    const stats = getStats();
    const pct = stats.totalChapters ? Math.round((stats.doneChapters / stats.totalChapters) * 100) : 0;

    const playableCards = DATA.arcs.map((arc) => {
      const theme = getArcTheme(arc);
      const doneInArc = arc.chapters.filter((c) => state.completedChapters[c.id]).length;
      return `
        <article class="rounded-2xl bg-slate-900/90 border ${theme.cardBorder} p-5 shadow-xl flex flex-col justify-between gap-5">
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold border ${theme.pill}">ARC ${arc.number} • PLAYABLE</span>
              <span class="text-xs font-mono text-slate-400">${escapeHtml(arc.era)}</span>
            </div>
            <h2 class="font-editorial text-xl font-bold text-white">${escapeHtml(arc.title)}</h2>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(arc.description)}</p>
            <div class="flex flex-wrap gap-1.5 pt-1 text-[11px] text-slate-400">
              <span class="px-2 py-1 rounded-md bg-slate-800/90">${arc.chapters.length} Chapters</span>
              <span class="px-2 py-1 rounded-md bg-slate-800/90">${doneInArc}/${arc.chapters.length} Done</span>
              <span class="px-2 py-1 rounded-md bg-slate-800/90">Fact Quiz</span>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-start-arc="${arc.id}" class="px-4 py-2.5 rounded-xl ${theme.btn} font-bold text-xs sm:text-sm transition flex items-center gap-2">
              <i data-lucide="play" class="w-4 h-4"></i>
              <span>${doneInArc > 0 ? `Continue Arc ${arc.number}` : `Play Arc ${arc.number}`}</span>
            </button>
            ${arc.id === "arc5-lineage" ? `<button type="button" data-jump-view="lineage" class="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-violet-300 text-xs font-semibold transition">Open Tree</button>` : ""}
            ${arc.id === "arc7-system" ? `<button type="button" data-jump-view="system" class="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-orange-300 text-xs font-semibold transition">Power Gauge</button>` : ""}
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="royal-hero-bg border-b border-slate-800/80 py-10 px-4">
        <div class="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6 items-center">
          <div class="lg:col-span-2 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              <span>Britishania v1.0 • All 8 Arcs • 54 Chapters • 57 Verified Sources</span>
            </div>
            <h1 class="font-editorial text-3xl sm:text-5xl font-bold text-white leading-tight">
              1,100+ Years of Crowns, Coups &amp; Chaos.
            </h1>
            <p class="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Play through the real history of the British monarchy—from Alfred the Great and the 1649 Commonwealth to the Crown-vs-Parliament Power Gauge and verified weird royal facts. Click any <span class="text-sky-400 font-semibold border-b border-dotted border-sky-400">highlighted name</span> to jump across arcs like Wikipedia.
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" data-start-arc="arc1-houses" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition flex items-center gap-2">
                <i data-lucide="play" class="w-4 h-4"></i>
                <span>Start Chronicle</span>
              </button>
              <button type="button" data-random-chapter="true" class="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-sm transition flex items-center gap-2">
                <i data-lucide="shuffle" class="w-4 h-4 text-sky-400"></i>
                <span>Surprise Me</span>
              </button>
            </div>
          </div>
          <div class="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Chronicle Progress</span>
              <span class="text-sm font-bold text-amber-400">${pct}%</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-amber-500 rounded-full transition-all duration-300" style="width:${pct}%"></div>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center pt-1">
              <div class="rounded-xl bg-slate-950/70 p-2.5 border border-slate-800">
                <div class="text-lg font-bold text-white">${stats.doneChapters}/${stats.totalChapters}</div>
                <div class="text-[11px] text-slate-400">Chapters</div>
              </div>
              <div class="rounded-xl bg-slate-950/70 p-2.5 border border-slate-800">
                <div class="text-lg font-bold text-sky-400">${stats.metChars}/${stats.totalChars}</div>
                <div class="text-[11px] text-slate-400">Dossiers</div>
              </div>
              <div class="rounded-xl bg-slate-950/70 p-2.5 border border-slate-800">
                <div class="text-lg font-bold text-amber-400">${stats.totalSources}</div>
                <div class="text-[11px] text-slate-400">Sources</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-sm font-bold uppercase tracking-wider text-amber-400">All 8 Playable Arcs</h2>
          <div class="flex flex-wrap items-center gap-4">
            <button type="button" data-jump-view="system" class="text-xs font-semibold text-orange-400 hover:text-orange-300 transition">System Power Gauge →</button>
            <button type="button" data-jump-view="lineage" class="text-xs font-semibold text-violet-400 hover:text-violet-300 transition">Ancestor Lineage →</button>
            <button type="button" data-jump-view="characters" class="text-xs font-semibold text-sky-400 hover:text-sky-300 transition">All ${stats.totalChars} Characters →</button>
          </div>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">${playableCards}</div>
      </section>
    `;
  }

  function renderSystem() {
    const stages = DATA.systemStages || [];
    const idx = Math.min(Math.max(state.activeSystemIndex, 0), Math.max(stages.length - 1, 0));
    const current = stages[idx];
    if (!current) return `<div class="p-8 text-center text-slate-400">No system data loaded.</div>`;

    const stageButtons = stages.map((st, i) => `
      <button type="button" data-system-stage="${i}" class="text-left p-3 rounded-xl border transition ${
        i === idx
          ? "bg-orange-500/15 border-orange-500/50 text-white"
          : "bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
      }">
        <div class="text-[11px] font-mono ${i === idx ? "text-orange-300" : "text-slate-500"}">${escapeHtml(st.year)}</div>
        <div class="text-xs font-bold mt-0.5">${escapeHtml(st.label)}</div>
      </button>
    `).join("");

    return `
      <section class="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-400">
              <i data-lucide="landmark" class="w-4 h-4"></i>
              <span>Constitutional Shift • 927 to Today</span>
            </div>
            <h1 class="font-editorial text-3xl font-bold text-white">Crown Power vs. Parliament Power</h1>
            <p class="text-sm text-slate-400">Scrub through 1,100 years to see how Britain's monarchical system went from near-absolute feudal control to today's strictly restrained constitutional monarchy.</p>
          </div>
          <button type="button" data-start-arc="arc7-system" class="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-xs font-bold transition">Play Arc 7 Chapters →</button>
        </div>

        <div class="rounded-2xl bg-slate-900/90 border border-orange-500/40 p-6 shadow-xl space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-xs font-mono text-orange-300">${escapeHtml(current.year)}</span>
              <h2 class="font-editorial text-2xl sm:text-3xl font-bold text-white">${escapeHtml(current.label)}</h2>
              <div class="text-sm text-amber-300 font-medium">${escapeHtml(current.shape)}</div>
            </div>
            <button type="button" data-open-source="${current.source}" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-xs font-bold transition">Source ${escapeHtml(current.source)} →</button>
          </div>

          <div class="space-y-2">
            <label for="system-range-slider" class="text-xs font-semibold uppercase tracking-wider text-slate-400">Slide through history (Stage ${idx + 1} of ${stages.length})</label>
            <input id="system-range-slider" type="range" min="0" max="${stages.length - 1}" value="${idx}" class="w-full accent-orange-500 cursor-pointer" />
          </div>

          <div class="space-y-4">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs font-bold">
                <span class="text-amber-400">Monarch / Crown Direct Governing Power</span>
                <span class="font-mono text-amber-300">${current.crownPower}%</span>
              </div>
              <div class="w-full h-4 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300" style="width:${current.crownPower}%"></div>
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs font-bold">
                <span class="text-sky-400">Parliament / Cabinet / Legal Restraint</span>
                <span class="font-mono text-sky-300">${current.parliamentPower}%</span>
              </div>
              <div class="w-full h-4 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300" style="width:${current.parliamentPower}%"></div>
              </div>
            </div>
            <p class="text-[11px] text-slate-500">Illustrative balance of practical governing authority (not a legal statute percentage), grounded in constitutional milestones.</p>
          </div>

          <div class="rounded-xl bg-slate-950/70 border border-slate-800 p-4 text-sm text-slate-200 leading-relaxed">
            <strong class="text-white">How the system worked here:</strong> ${escapeHtml(current.keyLimit)}
          </div>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">${stageButtons}</div>
      </section>
    `;
  }

  function renderStory() {
    const arc = getActiveArc();
    if (!arc) return `<div class="p-8 text-center text-slate-400">No playable arcs loaded.</div>`;

    const arcSwitcher = DATA.arcs.map((a) => {
      const isCurrent = a.id === arc.id;
      return `
        <button type="button" data-start-arc="${a.id}" class="px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
          isCurrent
            ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
            : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
        }">Arc ${a.number}: ${escapeHtml(a.title)}</button>
      `;
    }).join("");

    const sidebarItems = arc.chapters.map((ch, idx) => {
      const isCurrent = !state.showQuiz && idx === state.activeChapterIndex;
      const isDone = !!state.completedChapters[ch.id];
      return `
        <button type="button" data-select-chapter="${idx}" class="w-full text-left px-3 py-2.5 rounded-xl text-xs transition flex items-start gap-2.5 ${
          isCurrent
            ? "bg-amber-500/15 border border-amber-500/40 text-amber-200 font-semibold"
            : "hover:bg-slate-800/80 text-slate-300 border border-transparent"
        }">
          <span class="mt-0.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] ${
            isDone ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" : "bg-slate-800 text-slate-400"
          }">${isDone ? "✓" : idx + 1}</span>
          <span class="min-w-0">
            <span class="block truncate">${escapeHtml(ch.house)}</span>
            <span class="block text-[10px] font-mono text-slate-400">${escapeHtml(ch.year)}</span>
          </span>
        </button>
      `;
    }).join("");

    const quizBtnActive = state.showQuiz
      ? "bg-rose-500/20 border border-rose-500/40 text-rose-200 font-semibold"
      : "hover:bg-slate-800/80 text-slate-300 border border-transparent";

    let mainCardHtml = "";

    if (state.showQuiz) {
      mainCardHtml = renderArcQuiz(arc);
    } else {
      const ch = arc.chapters[state.activeChapterIndex] || arc.chapters[0];
      if (!state.completedChapters[ch.id]) {
        state.completedChapters[ch.id] = true;
        saveProgress();
      }

      const paragraphs = ch.body.map((p) => `<p class="text-slate-200 leading-relaxed text-[15px] sm:text-base">${renderRichText(p)}</p>`).join("");

      const pickedIdx = state.dilemmaChoices[ch.id];
      const hasPicked = pickedIdx !== undefined;
      const dilemmaOptions = ch.dilemma.options.map((opt, oIdx) => {
        let cls = "w-full text-left p-3.5 rounded-xl border text-sm transition ";
        if (!hasPicked) {
          cls += "bg-slate-950/70 border-slate-700/80 hover:border-amber-400/70 hover:bg-slate-800/70 text-slate-200";
        } else if (oIdx === pickedIdx) {
          cls += opt.isHistorical
            ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-100"
            : "bg-amber-500/15 border-amber-500/50 text-amber-100";
        } else {
          cls += "bg-slate-950/40 border-slate-800 text-slate-400 opacity-75";
        }
        return `
          <button type="button" data-pick-dilemma="${ch.id}" data-option-index="${oIdx}" class="${cls}">
            <div class="font-medium">${renderRichText(opt.label)}</div>
          </button>
        `;
      }).join("");

      const dilemmaOutcome = hasPicked ? `
        <div class="mt-4 rounded-xl bg-slate-950/80 border border-slate-700/80 p-4 space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider ${ch.dilemma.options[pickedIdx].isHistorical ? "text-emerald-400" : "text-amber-400"}">
            ${ch.dilemma.options[pickedIdx].isHistorical ? "You Matched Real History" : "Alternate Call — Here's How It Plays Out"}
          </div>
          <p class="text-sm text-slate-200 leading-relaxed">${renderRichText(ch.dilemma.options[pickedIdx].feedback)}</p>
          <div class="pt-2 border-t border-slate-800">
            <div class="text-[11px] font-bold uppercase tracking-wider text-sky-400 mb-1">What Actually Happened (Verified)</div>
            <p class="text-sm text-slate-300 leading-relaxed">${renderRichText(ch.dilemma.whatActuallyHappened)}</p>
          </div>
        </div>
      ` : "";

      const sourceChips = (ch.sources || []).map((sid) => {
        const s = DATA.sources[sid];
        if (!s) return "";
        return `<button type="button" data-open-source="${sid}" class="px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-500/40 text-xs text-amber-300 transition">${escapeHtml(sid)}: ${escapeHtml(s.publisher)}</button>`;
      }).join("");

      const hasPrev = state.activeChapterIndex > 0;
      const hasNext = state.activeChapterIndex < arc.chapters.length - 1;

      mainCardHtml = `
        <article class="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-8 shadow-xl space-y-6">
          <div class="space-y-2 border-b border-slate-800 pb-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">${escapeHtml(ch.house)}</span>
              <span class="text-xs font-mono text-slate-400">${escapeHtml(ch.year)}</span>
            </div>
            <h1 class="font-editorial text-2xl sm:text-3xl font-bold text-white">${escapeHtml(ch.title)}</h1>
            <p class="text-sm text-slate-400">${escapeHtml(ch.summary)}</p>
          </div>

          <div class="space-y-4">${paragraphs}</div>

          <div class="rounded-2xl bg-slate-950/60 border border-amber-500/30 p-5 space-y-3">
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <i data-lucide="scale" class="w-4 h-4"></i>
              <span>Royal Dilemma — Your Call</span>
            </div>
            <p class="text-sm sm:text-base font-medium text-white">${renderRichText(ch.dilemma.prompt)}</p>
            <div class="space-y-2.5 pt-1">${dilemmaOptions}</div>
            ${dilemmaOutcome}
          </div>

          <div class="pt-2 space-y-2">
            <div class="text-xs font-semibold uppercase tracking-wider text-slate-400">Sources backing this chapter</div>
            <div class="flex flex-wrap gap-2">${sourceChips}</div>
          </div>

          <div class="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <button type="button" data-step-chapter="-1" ${hasPrev ? "" : "disabled"} class="px-4 py-2 rounded-xl text-sm font-medium border transition ${
              hasPrev ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-white" : "bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed"
            }">← Previous</button>
            ${
              hasNext
                ? `<button type="button" data-step-chapter="1" class="px-5 py-2 rounded-xl text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition">Next Chapter →</button>`
                : `<button type="button" data-open-quiz="true" class="px-5 py-2 rounded-xl text-sm font-bold bg-rose-500 hover:bg-rose-400 text-white transition">Take Arc ${arc.number} Quiz →</button>`
            }
          </div>
        </article>
      `;
    }

    return `
      <div class="max-w-6xl mx-auto px-4 pt-5 pb-8 space-y-4">
        <div class="flex flex-wrap items-center gap-2">${arcSwitcher}</div>
        <div class="grid lg:grid-cols-4 gap-6 items-start">
          <aside class="lg:col-span-1 rounded-2xl bg-slate-900/80 border border-slate-800 p-3 space-y-1.5 lg:sticky lg:top-20">
            <div class="px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center justify-between">
              <span>Arc ${arc.number} Chapters</span>
              <span class="text-slate-500 font-mono">${arc.chapters.length}</span>
            </div>
            <div class="max-h-60 lg:max-h-[70vh] overflow-y-auto space-y-1 pr-1">
              ${sidebarItems}
              <button type="button" data-open-quiz="true" class="w-full text-left px-3 py-2.5 rounded-xl text-xs transition flex items-center gap-2 ${quizBtnActive}">
                <i data-lucide="award" class="w-4 h-4 text-rose-400"></i>
                <span>Arc ${arc.number} Fact Check Quiz</span>
              </button>
            </div>
          </aside>
          <section class="lg:col-span-3">${mainCardHtml}</section>
        </div>
      </div>
    `;
  }

  function renderArcQuiz(arc) {
    const answers = state.quizAnswers[arc.id] || {};
    let score = 0;
    let answeredCount = 0;
    arc.quiz.forEach((q, i) => {
      if (answers[i] !== undefined) {
        answeredCount++;
        if (answers[i] === q.correctIndex) score++;
      }
    });

    const qBlocks = arc.quiz.map((q, qIdx) => {
      const chosen = answers[qIdx];
      const opts = q.options.map((opt, oIdx) => {
        let cls = "w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition ";
        if (chosen === undefined) {
          cls += "bg-slate-950/70 border-slate-700 hover:border-amber-400 text-slate-200";
        } else if (oIdx === q.correctIndex) {
          cls += "bg-emerald-500/20 border-emerald-500/60 text-emerald-100 font-semibold";
        } else if (oIdx === chosen) {
          cls += "bg-rose-500/20 border-rose-500/60 text-rose-200";
        } else {
          cls += "bg-slate-950/40 border-slate-800 text-slate-500";
        }
        return `<button type="button" data-quiz-q="${qIdx}" data-quiz-opt="${oIdx}" class="${cls}">${escapeHtml(opt)}</button>`;
      }).join("");

      const fb = chosen !== undefined ? `
        <div class="text-xs text-slate-300 bg-slate-950/80 border border-slate-800 rounded-lg p-3">
          ${escapeHtml(q.explanation)}
          <button type="button" class="wiki-src-pill" data-open-source="${q.source}">${escapeHtml(q.source)}</button>
        </div>
      ` : "";

      return `
        <div class="rounded-xl bg-slate-950/50 border border-slate-800 p-4 space-y-3">
          <div class="font-semibold text-white text-sm">${qIdx + 1}. ${escapeHtml(q.question)}</div>
          <div class="grid sm:grid-cols-2 gap-2">${opts}</div>
          ${fb}
        </div>
      `;
    }).join("");

    return `
      <article class="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-8 shadow-xl space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-rose-400">Arc ${arc.number} Final Check</span>
            <h1 class="font-editorial text-2xl sm:text-3xl font-bold text-white">${escapeHtml(arc.title)} Quiz</h1>
          </div>
          <div class="px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm font-bold text-amber-400">
            Score: ${score} / ${arc.quiz.length}
          </div>
        </div>
        <div class="space-y-4">${qBlocks}</div>
        ${answeredCount === arc.quiz.length ? `
          <div class="rounded-xl bg-emerald-500/10 border border-emerald-500/40 p-4 text-sm text-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <span>Arc ${arc.number} Quiz complete! You scored <strong>${score}/${arc.quiz.length}</strong>.</span>
            <button type="button" data-jump-view="hub" class="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition">Back to Arc Hub</button>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderLineage() {
    const chain = DATA.lineageChain || [];
    const bridgeTypes = ["ALL", "Conquest", "Marriage / Bridge", "Act of Parliament", "Direct Heir"];

    const filtered = chain.filter((node) => {
      if (state.lineageFilter === "ALL") return true;
      const bt = node.bridgeType.toLowerCase();
      if (state.lineageFilter === "Conquest") return bt.includes("conquest") || bt.includes("coup") || bt.includes("war");
      if (state.lineageFilter === "Marriage / Bridge") return bt.includes("bridge") || bt.includes("marriage") || bt.includes("new name") || bt.includes("daughter");
      if (state.lineageFilter === "Act of Parliament") return bt.includes("parliament") || bt.includes("treaty") || bt.includes("rebrand") || bt.includes("abdication");
      if (state.lineageFilter === "Direct Heir") return bt.includes("son") || bt.includes("descendant") || bt.includes("grand") || bt.includes("founder");
      return true;
    });

    const pills = bridgeTypes.map((f) => `
      <button type="button" data-lineage-filter="${escapeHtml(f)}" class="px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
        state.lineageFilter === f
          ? "bg-violet-500/20 text-violet-300 border-violet-500/50"
          : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
      }">${escapeHtml(f)}</button>
    `).join("");

    const nodesHtml = filtered.map((node, i) => {
      const ch = DATA.characters[node.charId];
      const name = ch ? ch.name : node.charId;
      const apps = (charAppearances[node.charId] || []).length;
      return `
        <div class="relative pl-8 pb-6 last:pb-0">
          ${i < filtered.length - 1 ? `<div class="absolute left-3 top-6 bottom-0 w-0.5 bg-gradient-to-b from-violet-500/60 to-slate-800"></div>` : ""}
          <div class="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-violet-400 flex items-center justify-center text-[10px] font-bold text-violet-300">${i + 1}</div>
          <div class="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-violet-400/60 p-4 sm:p-5 transition space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30">${escapeHtml(node.house)}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 text-amber-300">${escapeHtml(node.bridgeType)}</span>
              </div>
              <span class="text-xs font-mono text-slate-400">${escapeHtml(node.era)}</span>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3">
              <button type="button" data-open-char="${node.charId}" class="font-editorial text-xl font-bold text-white hover:text-sky-300 transition text-left">${escapeHtml(name)} →</button>
              <span class="text-xs text-sky-400 font-semibold">${apps} linked scene${apps === 1 ? "" : "s"}</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              ${escapeHtml(node.bridgeNote)}
              <button type="button" class="wiki-src-pill" data-open-source="${node.source}">${escapeHtml(node.source)}</button>
            </p>
          </div>
        </div>
      `;
    }).join("");

    return `
      <section class="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-400">
              <i data-lucide="git-branch" class="w-4 h-4"></i>
              <span>Interactive Ancestor Lineage • 871–Present</span>
            </div>
            <h1 class="font-editorial text-3xl font-bold text-white">How the Crown Traveled Across 10 Houses</h1>
            <p class="text-sm text-slate-400">Click any royal in the chain to open their full cross-arc dossier, or filter by how power actually transferred.</p>
          </div>
          <button type="button" data-start-arc="arc5-lineage" class="px-4 py-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-xs font-bold transition">Play Arc 5 Story Chapters →</button>
        </div>
        <div class="flex flex-wrap gap-2">${pills}</div>
        <div class="pt-2">${nodesHtml}</div>
      </section>
    `;
  }

  function renderCharacters() {
    const allChars = Object.values(DATA.characters);
    const houses = ["ALL", ...Array.from(new Set(allChars.map((c) => c.house)))];
    const query = state.charSearch.trim().toLowerCase();

    const filtered = allChars.filter((c) => {
      const matchHouse = state.charHouseFilter === "ALL" || c.house === state.charHouseFilter;
      const matchQuery = !query || c.name.toLowerCase().includes(query) || c.house.toLowerCase().includes(query) || c.summary.toLowerCase().includes(query);
      return matchHouse && matchQuery;
    });

    const housePills = houses.map((h) => `
      <button type="button" data-filter-house="${escapeHtml(h)}" class="px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
        state.charHouseFilter === h
          ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
          : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
      }">${escapeHtml(h)}</button>
    `).join("");

    const cards = filtered.map((c) => {
      const apps = charAppearances[c.id] || [];
      return `
        <button type="button" data-open-char="${c.id}" class="text-left rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-400/60 p-4 transition flex flex-col justify-between gap-3 group">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-amber-300">${escapeHtml(c.house)}</span>
              <span class="text-[11px] text-sky-400 font-semibold">${apps.length} scene${apps.length === 1 ? "" : "s"} →</span>
            </div>
            <h3 class="font-editorial text-lg font-bold text-white group-hover:text-sky-300 transition">${escapeHtml(c.name)}</h3>
            <div class="text-xs font-mono text-slate-400">${escapeHtml(c.years)}</div>
            <p class="text-xs text-slate-300 leading-relaxed line-clamp-3">${escapeHtml(c.summary)}</p>
          </div>
        </button>
      `;
    }).join("");

    return `
      <section class="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div class="space-y-2">
          <h1 class="font-editorial text-3xl font-bold text-white">Britishania Character Wiki</h1>
          <p class="text-sm text-slate-400">Browse all ${allChars.length} royals and non-royal power players—click anyone to jump straight to every arc where they appear.</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3">
          <input id="char-search-input" type="search" value="${escapeHtml(state.charSearch)}" placeholder="Search monarchs, rebels, PMs, houses, or events..." class="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400" />
        </div>
        <div class="flex flex-wrap gap-2">${housePills}</div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cards || `<div class="col-span-full text-center py-10 text-slate-400">No characters match that filter.</div>`}
        </div>
      </section>
    `;
  }

  function renderSources() {
    const query = state.sourceSearch.trim().toLowerCase();
    const list = Object.values(DATA.sources).filter((s) => {
      if (!query) return true;
      return (
        s.id.toLowerCase().includes(query) ||
        s.title.toLowerCase().includes(query) ||
        s.publisher.toLowerCase().includes(query) ||
        s.covers.toLowerCase().includes(query)
      );
    });

    const cards = list.map((s) => {
      const isHighlighted = state.highlightedSourceId === s.id;
      const usages = sourceUsage[s.id] || [];
      const usageLinks = usages.slice(0, 10).map((u) => {
        if (u.type === "chapter") {
          return `<button type="button" data-jump-chapter="${u.arcId}:${u.chapterIndex}" class="px-2 py-1 rounded-md bg-slate-800 hover:bg-amber-500/20 text-[11px] text-slate-200 transition">${escapeHtml(u.label)}</button>`;
        }
        return `<button type="button" data-open-char="${u.charId}" class="px-2 py-1 rounded-md bg-sky-500/10 hover:bg-sky-500/25 text-[11px] text-sky-300 transition">${escapeHtml(u.label)}</button>`;
      }).join("");

      return `
        <article id="source-card-${s.id}" class="rounded-2xl bg-slate-900/90 border p-5 space-y-3 transition ${
          isHighlighted ? "border-amber-400 ring-2 ring-amber-500/30" : "border-slate-800"
        }">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/40">${escapeHtml(s.id)}</span>
                <span class="text-xs font-semibold text-slate-400">${escapeHtml(s.publisher)}</span>
              </div>
              <h2 class="font-semibold text-white text-base">${escapeHtml(s.title)}</h2>
            </div>
            <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 text-xs font-bold transition flex items-center gap-1.5 flex-shrink-0">
              <span>Open Source</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
          </div>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(s.covers)}</p>
          <div class="text-[11px] font-mono text-slate-500 break-all">${escapeHtml(s.url)}</div>
          ${usages.length ? `
            <div class="pt-2 border-t border-slate-800 space-y-1.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Supports these entries in Britishania:</div>
              <div class="flex flex-wrap gap-1.5">${usageLinks}</div>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    return `
      <section class="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div class="space-y-2">
          <div class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <i data-lucide="shield-check" class="w-4 h-4"></i>
            <span>Zero Invented History Guarantee • ${Object.keys(DATA.sources).length} Verified Sources</span>
          </div>
          <h1 class="font-editorial text-3xl font-bold text-white">Sources &amp; Fact Verification</h1>
          <p class="text-sm text-slate-300">Every single historical date, law, battle, royal quirk, and constitutional milestone in Britishania is backed by one of the verified sources below.</p>
        </div>
        <input id="source-search-input" type="search" value="${escapeHtml(state.sourceSearch)}" placeholder="Filter sources by ID (e.g. S51), publisher, or topic..." class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400" />
        <div class="space-y-4">${cards || `<div class="text-center py-10 text-slate-400">No sources match that filter.</div>`}</div>
      </section>
    `;
  }

  function openDossier(charId) {
    const ch = DATA.characters[charId];
    if (!ch) return;
    playSfx("dossier");

    if (!state.discoveredChars[charId]) {
      state.discoveredChars[charId] = true;
      saveProgress();
    }

    const apps = charAppearances[charId] || [];
    const appListHtml = apps.length
      ? apps.map((a) => `
          <button type="button" data-jump-chapter="${a.arcId}:${a.chapterIndex}" class="w-full text-left p-3 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 transition flex items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold text-amber-400">Arc ${a.arcNumber}: ${escapeHtml(a.arcTitle)}</div>
              <div class="text-sm font-semibold text-white">${escapeHtml(a.chapterTitle)}</div>
              <div class="text-[11px] font-mono text-slate-400">${escapeHtml(a.year)}</div>
            </div>
            <span class="text-xs font-semibold text-sky-400 flex-shrink-0">Jump →</span>
          </button>
        `).join("")
      : `<p class="text-xs text-slate-400">No story scenes linked yet.</p>`;

    const lineageLinks = (ids, label) => {
      if (!ids || !ids.length) return "";
      const buttons = ids
        .filter((id) => DATA.characters[id])
        .map((id) => `<button type="button" data-open-char="${id}" class="wiki-char-link text-xs">${escapeHtml(DATA.characters[id].name)}</button>`)
        .join(" ");
      if (!buttons) return "";
      return `<div class="text-xs text-slate-300"><span class="text-slate-400 font-semibold">${label}:</span> ${buttons}</div>`;
    };

    const sourcePills = (ch.sources || []).map((sid) => {
      const s = DATA.sources[sid];
      return `<button type="button" data-open-source="${sid}" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold transition">${escapeHtml(sid)}${s ? ` • ${escapeHtml(s.publisher)}` : ""}</button>`;
    }).join("");

    const content = document.getElementById("dossier-content");
    content.innerHTML = `
      <div class="space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">${escapeHtml(ch.house === "Non-Royal" || ch.house === "Commonwealth" ? ch.house : `House of ${ch.house}`)}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">${escapeHtml(ch.role)}</span>
        </div>
        <h2 class="font-editorial text-2xl font-bold text-white">${escapeHtml(ch.name)}</h2>
        <div class="text-sm text-sky-300 font-medium">${escapeHtml(ch.title)}</div>
        <div class="text-xs font-mono text-slate-400">${escapeHtml(ch.years)}</div>
      </div>

      <p class="text-sm text-slate-200 leading-relaxed bg-slate-950/60 border border-slate-800 rounded-xl p-4">${escapeHtml(ch.summary)}</p>

      ${(ch.parents && ch.parents.length) || (ch.children && ch.children.length) ? `
        <div class="space-y-2 bg-slate-950/40 border border-slate-800 rounded-xl p-4">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Direct Lineage Links</div>
          ${lineageLinks(ch.parents, "Parent(s)")}
          ${lineageLinks(ch.children, "Child(ren)")}
        </div>
      ` : ""}

      <div class="space-y-2.5">
        <div class="text-xs font-bold uppercase tracking-wider text-sky-400">Where ${escapeHtml(ch.name)} Stands Across Arcs (${apps.length})</div>
        <div class="space-y-2">${appListHtml}</div>
      </div>

      <div class="space-y-2 pt-2 border-t border-slate-800">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Verified Sources</div>
        <div class="flex flex-wrap gap-2">${sourcePills}</div>
      </div>
    `;

    const overlay = document.getElementById("dossier-overlay");
    const panel = document.getElementById("dossier-panel");
    overlay.classList.remove("hidden");
    requestAnimationFrame(() => {
      panel.classList.remove("drawer-closed");
      panel.classList.add("drawer-open");
    });
  }

  function closeDossier() {
    const overlay = document.getElementById("dossier-overlay");
    const panel = document.getElementById("dossier-panel");
    panel.classList.remove("drawer-open");
    panel.classList.add("drawer-closed");
    setTimeout(() => overlay.classList.add("hidden"), 200);
  }

  function openSourceView(srcId) {
    closeDossier();
    state.view = "sources";
    state.highlightedSourceId = srcId;
    state.sourceSearch = "";
    render();
    setTimeout(() => {
      const el = document.getElementById(`source-card-${srcId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  }

  function jumpRandomChapter() {
    if (!DATA.arcs.length) return;
    const allSlots = [];
    DATA.arcs.forEach((a) => {
      a.chapters.forEach((_, idx) => allSlots.push({ arcId: a.id, idx }));
    });
    if (!allSlots.length) return;
    const pick = allSlots[Math.floor(Math.random() * allSlots.length)];
    state.activeArcId = pick.arcId;
    state.activeChapterIndex = pick.idx;
    state.showQuiz = false;
    state.view = "story";
    playSfx("click");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    updateNavHighlight();
    const root = document.getElementById("app-root");
    if (state.view === "hub") root.innerHTML = renderHub();
    else if (state.view === "story") root.innerHTML = renderStory();
    else if (state.view === "system") root.innerHTML = renderSystem();
    else if (state.view === "lineage") root.innerHTML = renderLineage();
    else if (state.view === "characters") root.innerHTML = renderCharacters();
    else if (state.view === "sources") root.innerHTML = renderSources();

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function setupEvents() {
    document.getElementById("brand-home-btn").addEventListener("click", () => {
      playSfx("click");
      state.view = "hub";
      render();
    });

    const soundBtn = document.getElementById("sound-toggle-btn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        state.muted = !state.muted;
        saveProgress();
        updateSoundIcon();
        if (!state.muted) playSfx("click");
      });
    }

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSfx("click");
        state.view = btn.dataset.nav;
        state.highlightedSourceId = null;
        render();
      });
    });

    document.getElementById("close-dossier-btn").addEventListener("click", closeDossier);
    document.getElementById("dossier-backdrop").addEventListener("click", closeDossier);

    const resetModal = document.getElementById("reset-modal");
    const hideReset = () => {
      resetModal.classList.add("hidden");
      resetModal.classList.remove("flex");
    };
    document.getElementById("open-reset-modal-btn").addEventListener("click", () => {
      resetModal.classList.remove("hidden");
      resetModal.classList.add("flex");
    });
    document.getElementById("cancel-reset-btn").addEventListener("click", hideReset);
    document.getElementById("reset-backdrop").addEventListener("click", hideReset);
    document.getElementById("confirm-reset-btn").addEventListener("click", () => {
      state.completedChapters = {};
      state.dilemmaChoices = {};
      state.discoveredChars = {};
      state.quizAnswers = {};
      state.activeChapterIndex = 0;
      state.showQuiz = false;
      saveProgress();
      hideReset();
      render();
    });

    document.body.addEventListener("click", (e) => {
      const target = e.target.closest("button");
      if (!target) return;

      if (target.dataset.openChar) {
        openDossier(target.dataset.openChar);
        return;
      }
      if (target.dataset.openSource) {
        playSfx("click");
        openSourceView(target.dataset.openSource);
        return;
      }
      if (target.dataset.randomChapter) {
        jumpRandomChapter();
        return;
      }
      if (target.dataset.startArc) {
        playSfx("click");
        if (state.activeArcId !== target.dataset.startArc) {
          state.activeArcId = target.dataset.startArc;
          state.activeChapterIndex = 0;
        }
        state.view = "story";
        state.showQuiz = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (target.dataset.jumpView) {
        playSfx("click");
        state.view = target.dataset.jumpView;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (target.dataset.selectChapter !== undefined) {
        playSfx("click");
        state.activeChapterIndex = parseInt(target.dataset.selectChapter, 10);
        state.showQuiz = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (target.dataset.stepChapter !== undefined) {
        const delta = parseInt(target.dataset.stepChapter, 10);
        const arc = getActiveArc();
        const nextIdx = state.activeChapterIndex + delta;
        if (arc && nextIdx >= 0 && nextIdx < arc.chapters.length) {
          playSfx("click");
          state.activeChapterIndex = nextIdx;
          state.showQuiz = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      if (target.dataset.openQuiz) {
        playSfx("click");
        state.showQuiz = true;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (target.dataset.pickDilemma) {
        const chId = target.dataset.pickDilemma;
        const optIdx = parseInt(target.dataset.optionIndex, 10);
        const arc = getActiveArc();
        const ch = arc && arc.chapters.find((c) => c.id === chId);
        const isHist = ch && ch.dilemma.options[optIdx] && ch.dilemma.options[optIdx].isHistorical;
        playSfx(isHist ? "correct" : "click");
        state.dilemmaChoices[chId] = optIdx;
        saveProgress();
        render();
        return;
      }
      if (target.dataset.quizQ !== undefined) {
        const arc = getActiveArc();
        const qIdx = parseInt(target.dataset.quizQ, 10);
        const optIdx = parseInt(target.dataset.quizOpt, 10);
        const isRight = arc && arc.quiz[qIdx] && arc.quiz[qIdx].correctIndex === optIdx;
        playSfx(isRight ? "correct" : "wrong");
        state.quizAnswers[arc.id] = state.quizAnswers[arc.id] || {};
        state.quizAnswers[arc.id][qIdx] = optIdx;
        saveProgress();
        render();
        return;
      }
      if (target.dataset.filterHouse) {
        playSfx("click");
        state.charHouseFilter = target.dataset.filterHouse;
        render();
        return;
      }
      if (target.dataset.lineageFilter) {
        playSfx("click");
        state.lineageFilter = target.dataset.lineageFilter;
        render();
        return;
      }
      if (target.dataset.systemStage !== undefined) {
        playSfx("click");
        state.activeSystemIndex = parseInt(target.dataset.systemStage, 10);
        render();
        return;
      }
      if (target.dataset.jumpChapter) {
        playSfx("click");
        const [arcId, idxStr] = target.dataset.jumpChapter.split(":");
        state.activeArcId = arcId;
        state.activeChapterIndex = parseInt(idxStr, 10) || 0;
        state.showQuiz = false;
        state.view = "story";
        closeDossier();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.body.addEventListener("input", (e) => {
      if (e.target.id === "system-range-slider") {
        state.activeSystemIndex = parseInt(e.target.value, 10) || 0;
        render();
        const slider = document.getElementById("system-range-slider");
        if (slider) slider.focus();
      } else if (e.target.id === "char-search-input") {
        state.charSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const input = document.getElementById("char-search-input");
        if (input) {
          input.focus();
          input.setSelectionRange(pos, pos);
        }
      } else if (e.target.id === "source-search-input") {
        state.sourceSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const input = document.getElementById("source-search-input");
        if (input) {
          input.focus();
          input.setSelectionRange(pos, pos);
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDossier();
        hideReset();
        return;
      }
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (state.view === "story" && !state.showQuiz) {
        const arc = getActiveArc();
        if (!arc) return;
        if (e.key === "ArrowRight" && state.activeChapterIndex < arc.chapters.length - 1) {
          state.activeChapterIndex++;
          playSfx("click");
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (e.key === "ArrowLeft" && state.activeChapterIndex > 0) {
          state.activeChapterIndex--;
          playSfx("click");
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    loadProgress();
    buildIndices();
    setupEvents();
    updateSoundIcon();
    render();
  });
})();
