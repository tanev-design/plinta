/* ==========================================================================
   PLINTA AI HUB — INTERACTIVE FILTER, VRAM MATCHER, BOOKMARKS & EXPORT
   100% browser-local, zero external API calls, EN + BG bilingual reactive UI
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.PLINTA_AI_HUB;
  if (!DATA || !Array.isArray(DATA.items)) return;

  const SAVED_KEY = "plintaAiHubSavedV1";
  const PAGE_STEP = 60;

  const UI_COPY = {
    en: {
      allLabel: "All Resources",
      savedLabel: "Saved Stack",
      groupViews: "Views",
      groupCats: "Categories",
      allTitle: "Complete Open AI Index",
      allDesc: "Verified official courses, free inference APIs, local LLM engines, agent harnesses, MCP servers, GPU notebooks, multimodal models, and handbooks.",
      savedTitle: "Your Saved AI Stack",
      savedDesc: "Bookmarks stored locally in your browser. Export them as Markdown or JSON anytime.",
      searchPlaceholder: "Search 782 courses, models, MCPs, tools...",
      sortPopular: "Sort: Most Popular",
      sortFeatured: "Sort: Featured First",
      sortAlpha: "Sort: A to Z",
      sortVram: "Sort: Lowest VRAM",
      vramAny: "GPU VRAM: Any",
      vram8: "Fits <= 8 GB VRAM",
      vram12: "Fits <= 12 GB VRAM",
      vram16: "Fits <= 16 GB VRAM",
      vram24: "Fits <= 24 GB VRAM",
      chipOpen: "Open Source",
      chipFree: "Free / $0",
      chipBeginner: "Beginner",
      chipReset: "Reset filters",
      colResource: "Resource",
      colCategory: "Category",
      colSpecs: "Specs & Access",
      colAction: "Action",
      openBtn: "Open",
      saveAriaAdd: "Save to your stack",
      saveAriaRemove: "Remove from your stack",
      featuredHead: "Plinta Curated Highlights",
      vramCalcLink: "Calculate exact GPU fit ->",
      allSubs: "All topics",
      loadMore: "Load {n} more",
      showingOf: "Showing {shown} of {total}",
      matchedOne: "1 resource",
      matchedCount: "{n} resources",
      emptyTitle: "No matching resources",
      emptyDesc: "Try clearing one of the active filters or searching a broader term like llama, mcp, or course.",
      exportDone: "Exported {n} resources as Markdown",
      savedAdded: "Added to your local stack",
      savedRemoved: "Removed from your local stack",
      badgeOpen: "Open Source",
      badgeFree: "Free",
      badgeFreeTier: "Free Tier",
      badgePaid: "Paid",
      lvlBeginner: "Beginner",
      lvlIntermediate: "Intermediate",
      lvlAdvanced: "Advanced"
    },
    bg: {
      allLabel: "Всички ресурси",
      savedLabel: "Запазени",
      groupViews: "Изгледи",
      groupCats: "Категории",
      allTitle: "Пълен отворен AI индекс",
      allDesc: "Проверени официални курсове, безплатни API планове, локални модели, агенти, MCP сървъри, безплатни GPU среди, мултимодални модели и книги.",
      savedTitle: "Твоят запазен AI стек",
      savedDesc: "Запазени ресурси локално в браузъра ти. Можеш да ги изнесеш като Markdown или JSON по всяко време.",
      searchPlaceholder: "Търси 782 курса, модели, MCP, инструменти...",
      sortPopular: "Сортиране: Най-популярни",
      sortFeatured: "Сортиране: Препоръчани",
      sortAlpha: "Сортиране: А до Я",
      sortVram: "Сортиране: Най-малко VRAM",
      vramAny: "GPU VRAM: Всички",
      vram8: "До 8 GB VRAM",
      vram12: "До 12 GB VRAM",
      vram16: "До 16 GB VRAM",
      vram24: "До 24 GB VRAM",
      chipOpen: "Open Source",
      chipFree: "Безплатни ($0)",
      chipBeginner: "За начинаещи",
      chipReset: "Изчисти филтрите",
      colResource: "Ресурс",
      colCategory: "Категория",
      colSpecs: "Данни и достъп",
      colAction: "Действие",
      openBtn: "Отвори",
      saveAriaAdd: "Запази в стека",
      saveAriaRemove: "Премахни от стека",
      featuredHead: "Избрани от Plinta",
      vramCalcLink: "Калкулатор за видеокарта ->",
      allSubs: "Всички теми",
      loadMore: "Покажи още {n}",
      showingOf: "Показани {shown} от {total}",
      matchedOne: "1 ресурс",
      matchedCount: "{n} ресурса",
      emptyTitle: "Няма намерени ресурси",
      emptyDesc: "Премахни някой от филтрите или потърси по-обща дума като llama, mcp или course.",
      exportDone: "Изнесени {n} ресурса в Markdown",
      savedAdded: "Запазено в локалния ти стек",
      savedRemoved: "Премахнато от локалния ти стек",
      badgeOpen: "Open Source",
      badgeFree: "Безплатно",
      badgeFreeTier: "Free Tier",
      badgePaid: "Платено",
      lvlBeginner: "Начинаещи",
      lvlIntermediate: "Средно ниво",
      lvlAdvanced: "Напреднали"
    }
  };

  const state = {
    section: "all",
    sub: "",
    query: "",
    openOnly: false,
    freeOnly: false,
    beginnerOnly: false,
    maxVram: 0,
    sort: "popular",
    limit: PAGE_STEP,
    saved: loadSaved()
  };

  function loadSaved() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch {
      return new Set();
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify([...state.saved]));
    } catch {}
  }

  function isBg() {
    return document.documentElement.getAttribute("data-lang") === "bg" || document.documentElement.lang === "bg";
  }

  function t(key, vars) {
    const dict = isBg() ? UI_COPY.bg : UI_COPY.en;
    let s = dict[key] || UI_COPY.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.replace(`{${k}}`, String(vars[k]));
      });
    }
    return s;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sectionMeta(id) {
    return DATA.sections.find((s) => s.id === id) || null;
  }

  function sectionLabel(id) {
    const meta = sectionMeta(id);
    if (!meta) return id;
    return isBg() ? meta.bg : meta.en;
  }

  function readUrlState() {
    try {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("cat");
      if (cat && (cat === "all" || cat === "saved" || sectionMeta(cat))) {
        state.section = cat;
      }
      const q = params.get("q");
      if (q) state.query = q;
      const vram = Number(params.get("vram"));
      if ([8, 12, 16, 24].includes(vram)) state.maxVram = vram;
    } catch {}
  }

  function syncUrlState() {
    try {
      const params = new URLSearchParams();
      if (state.section !== "all") params.set("cat", state.section);
      if (state.query.trim()) params.set("q", state.query.trim());
      if (state.maxVram > 0) params.set("vram", String(state.maxVram));
      const qs = params.toString();
      const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, "", next);
    } catch {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("hub-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const filtered = DATA.items.filter((item) => {
      if (state.section === "saved") {
        if (!state.saved.has(item.id)) return false;
      } else if (state.section !== "all") {
        if (item.section !== state.section && !(item.alsoIn && item.alsoIn.includes(state.section))) {
          return false;
        }
      }

      if (state.sub && item.sub !== state.sub) return false;
      if (state.openOnly && item.access !== "open-source") return false;
      if (state.freeOnly && item.access === "paid") return false;
      if (state.beginnerOnly && item.level !== "beginner") return false;
      if (state.maxVram > 0) {
        if (item.vramGb === null || item.vramGb === undefined || item.vramGb > state.maxVram) return false;
      }

      if (tokens.length) {
        const hay = `${item.title} ${item.creator} ${item.sub} ${item.section} ${(item.alsoIn || []).join(" ")} ${item.license} ${item.domain} ${item.params} ${item.vramLabel} ${item.noteEn} ${item.noteBg}`.toLowerCase();
        for (let i = 0; i < tokens.length; i++) {
          if (!hay.includes(tokens[i])) return false;
        }
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === "featured") {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (b.stars !== a.stars) return b.stars - a.stars;
        return a.title.localeCompare(b.title);
      }
      if (state.sort === "alpha") {
        return a.title.localeCompare(b.title);
      }
      if (state.sort === "vram") {
        const av = a.vramGb ?? 9999;
        const bv = b.vramGb ?? 9999;
        if (av !== bv) return av - bv;
        return b.stars - a.stars;
      }
      // Default: popular (featured ties broken by stars)
      if (b.stars !== a.stars) return b.stars - a.stars;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.title.localeCompare(b.title);
    });

    return filtered;
  }

  function renderRail() {
    const rail = document.getElementById("hub-rail");
    if (!rail) return;

    const rows = [
      `<div class="hub-rail-group-label">${esc(t("groupViews"))}</div>`,
      `<button type="button" class="hub-cat-btn${state.section === "all" ? " is-active" : ""}" data-sec="all" aria-pressed="${state.section === "all"}">
        <span>${esc(t("allLabel"))}</span>
        <span class="hub-cat-count">${DATA.stats.totalUnique}</span>
      </button>`,
      `<button type="button" class="hub-cat-btn${state.section === "saved" ? " is-active" : ""}" data-sec="saved" aria-pressed="${state.section === "saved"}">
        <span>${esc(t("savedLabel"))}</span>
        <span class="hub-cat-count">${state.saved.size}</span>
      </button>`,
      `<div class="hub-rail-group-label">${esc(t("groupCats"))}</div>`
    ];

    DATA.sections.forEach((sec) => {
      const active = state.section === sec.id;
      rows.push(
        `<button type="button" class="hub-cat-btn${active ? " is-active" : ""}" data-sec="${esc(sec.id)}" aria-pressed="${active}">
          <span>${esc(isBg() ? sec.bg : sec.en)}</span>
          <span class="hub-cat-count">${sec.count}</span>
        </button>`
      );
    });

    rail.innerHTML = rows.join("");
  }

  function renderSectionHeaderAndSubs() {
    const titleEl = document.getElementById("hub-sec-title");
    const descEl = document.getElementById("hub-sec-desc");
    const subsEl = document.getElementById("hub-subchips");
    if (!titleEl || !descEl || !subsEl) return;

    if (state.section === "all") {
      titleEl.textContent = t("allTitle");
      descEl.textContent = t("allDesc");
    } else if (state.section === "saved") {
      titleEl.textContent = t("savedTitle");
      descEl.textContent = t("savedDesc");
    } else {
      const meta = sectionMeta(state.section);
      titleEl.textContent = meta ? (isBg() ? meta.bg : meta.en) : state.section;
      descEl.textContent = meta ? (isBg() ? meta.descBg : meta.descEn) : "";
    }

    // Build dynamic subcategory chips for the active category
    if (state.section === "all" || state.section === "saved") {
      subsEl.innerHTML = "";
      subsEl.hidden = true;
      return;
    }

    const counts = new Map();
    DATA.items.forEach((it) => {
      if (it.section !== state.section && !(it.alsoIn && it.alsoIn.includes(state.section))) return;
      if (!it.sub) return;
      counts.set(it.sub, (counts.get(it.sub) || 0) + 1);
    });

    const sortedSubs = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14);
    if (sortedSubs.length < 2) {
      subsEl.innerHTML = "";
      subsEl.hidden = true;
      return;
    }

    subsEl.hidden = false;
    subsEl.innerHTML = [
      `<button type="button" class="hub-subchip${!state.sub ? " is-active" : ""}" data-sub="">${esc(t("allSubs"))}</button>`
    ]
      .concat(
        sortedSubs.map(
          ([sub, cnt]) =>
            `<button type="button" class="hub-subchip${state.sub === sub ? " is-active" : ""}" data-sub="${esc(sub)}">${esc(sub)} (${cnt})</button>`
        )
      )
      .join("");
  }

  function renderFeaturedStrip() {
    const wrap = document.getElementById("hub-featured");
    const grid = document.getElementById("hub-featured-grid");
    const headTitle = document.getElementById("hub-featured-heading");
    const vramLink = document.getElementById("hub-vram-calc-link");
    if (!wrap || !grid) return;

    if (headTitle) headTitle.textContent = t("featuredHead");
    if (vramLink) vramLink.textContent = t("vramCalcLink");

    const hasActiveFilter =
      state.query.trim() || state.sub || state.openOnly || state.freeOnly || state.beginnerOnly || state.maxVram > 0;
    if (hasActiveFilter || state.section === "saved") {
      wrap.hidden = true;
      return;
    }

    const featured = DATA.items.filter((it) => {
      if (!it.featured || !it.noteEn) return false;
      if (state.section === "all") return true;
      return it.section === state.section || (it.alsoIn && it.alsoIn.includes(state.section));
    }).slice(0, 6);

    if (!featured.length) {
      wrap.hidden = true;
      return;
    }

    wrap.hidden = false;
    grid.innerHTML = featured
      .map((it) => {
        const note = isBg() ? it.noteBg : it.noteEn;
        const specs = [];
        if (it.license) specs.push(`<span class="hub-spec-ok">${esc(it.license)}</span>`);
        if (it.params) specs.push(`<span class="hub-spec-plain">${esc(it.params)}</span>`);
        if (it.vramLabel) specs.push(`<span class="hub-spec-plain">${esc(it.vramLabel)}</span>`);
        return `
          <article class="hub-feat-cell">
            <div class="hub-feat-top">
              <h3 class="hub-feat-title">
                <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.title)}</a>
              </h3>
              <span class="hub-tag hub-tag--sec">${esc(sectionLabel(it.section))}</span>
            </div>
            <p class="hub-feat-note">${esc(note)}</p>
            <div class="hub-row-specs">${specs.join("")}<span class="hub-row-host">${esc(it.domain)}</span></div>
          </article>`;
      })
      .join("");
  }

  function renderSpecsHtml(it) {
    const parts = [];
    if (it.license) {
      parts.push(`<span class="hub-spec-ok">${esc(it.license)}</span>`);
    } else if (it.access === "open-source") {
      parts.push(`<span class="hub-spec-ok">${esc(t("badgeOpen"))}</span>`);
    } else if (it.access === "free-tier") {
      parts.push(`<span class="hub-spec-plain">${esc(t("badgeFreeTier"))}</span>`);
    } else if (it.access === "paid") {
      parts.push(`<span class="hub-spec-warn">${esc(t("badgePaid"))}</span>`);
    } else {
      parts.push(`<span class="hub-spec-ok">${esc(t("badgeFree"))}</span>`);
    }

    if (it.starsLabel) {
      parts.push(`<span class="hub-spec-plain" title="GitHub stars / HF likes">${esc(it.starsLabel)} ★</span>`);
    }
    if (it.params) {
      parts.push(`<span class="hub-spec-plain">${esc(it.params)}</span>`);
    }
    if (it.vramLabel) {
      parts.push(`<span class="hub-spec-plain">${esc(it.vramLabel)}</span>`);
    }
    if (it.level) {
      const lvlKey = it.level === "beginner" ? "lvlBeginner" : it.level === "intermediate" ? "lvlIntermediate" : "lvlAdvanced";
      parts.push(`<span class="hub-spec-plain">${esc(t(lvlKey))}</span>`);
    }
    return parts.join("");
  }

  function renderLedger() {
    const listEl = document.getElementById("hub-ledger-body");
    const countEl = document.getElementById("hub-result-meta");
    const moreBar = document.getElementById("hub-more-bar");
    const moreText = document.getElementById("hub-more-text");
    const moreBtn = document.getElementById("hub-more-btn");
    if (!listEl) return;

    const items = getFilteredItems();
    const shown = items.slice(0, state.limit);

    if (countEl) {
      countEl.textContent = items.length === 1 ? t("matchedOne") : t("matchedCount", { n: items.length });
    }

    if (!items.length) {
      listEl.innerHTML = `
        <div class="hub-empty">
          <h3>${esc(t("emptyTitle"))}</h3>
          <p>${esc(t("emptyDesc"))}</p>
          <button type="button" class="hub-action-btn" id="hub-empty-reset">${esc(t("chipReset"))}</button>
        </div>`;
      if (moreBar) moreBar.hidden = true;
      const resetBtn = document.getElementById("hub-empty-reset");
      if (resetBtn) resetBtn.addEventListener("click", resetFilters);
      return;
    }

    const bookmarkSvg =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
    const bookmarkFilledSvg =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
    const extSvg =
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg>';

    listEl.innerHTML = shown
      .map((it) => {
        const isSaved = state.saved.has(it.id);
        const note = isBg() ? it.noteBg : it.noteEn;
        return `
          <div class="hub-row">
            <div class="hub-row-main">
              <div class="hub-row-title-line">
                <a class="hub-row-title" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.title)}</a>
                <span class="hub-row-host">${esc(it.domain)}</span>
              </div>
              ${it.creator ? `<div class="hub-row-creator">${esc(it.creator)}</div>` : ""}
              ${note ? `<div class="hub-row-note">${esc(note)}</div>` : ""}
            </div>
            <div class="hub-row-cat">
              <span class="hub-tag hub-tag--sec">${esc(sectionLabel(it.section))}</span>
              ${it.sub ? `<span class="hub-tag">${esc(it.sub)}</span>` : ""}
            </div>
            <div class="hub-row-specs">${renderSpecsHtml(it)}</div>
            <div class="hub-row-actions">
              <button type="button" class="hub-save-btn${isSaved ? " is-saved" : ""}" data-save-id="${esc(it.id)}" aria-pressed="${isSaved}" aria-label="${esc(isSaved ? t("saveAriaRemove") : t("saveAriaAdd"))}" title="${esc(isSaved ? t("saveAriaRemove") : t("saveAriaAdd"))}">
                ${isSaved ? bookmarkFilledSvg : bookmarkSvg}
              </button>
              <a class="hub-open-btn" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">
                <span>${esc(t("openBtn"))}</span>
                ${extSvg}
              </a>
            </div>
          </div>`;
      })
      .join("");

    if (moreBar && moreText && moreBtn) {
      moreBar.hidden = false;
      moreText.textContent = t("showingOf", { shown: shown.length, total: items.length });
      const remaining = items.length - shown.length;
      if (remaining > 0) {
        moreBtn.hidden = false;
        moreBtn.textContent = t("loadMore", { n: Math.min(PAGE_STEP, remaining) });
      } else {
        moreBtn.hidden = true;
      }
    }
  }

  function syncToolbarText() {
    const searchEl = document.getElementById("hub-search");
    if (searchEl) searchEl.placeholder = t("searchPlaceholder");

    const sortEl = document.getElementById("hub-sort");
    if (sortEl) {
      sortEl.options[0].textContent = t("sortPopular");
      sortEl.options[1].textContent = t("sortFeatured");
      sortEl.options[2].textContent = t("sortAlpha");
      sortEl.options[3].textContent = t("sortVram");
    }

    const vramEl = document.getElementById("hub-vram");
    if (vramEl) {
      vramEl.options[0].textContent = t("vramAny");
      vramEl.options[1].textContent = t("vram8");
      vramEl.options[2].textContent = t("vram12");
      vramEl.options[3].textContent = t("vram16");
      vramEl.options[4].textContent = t("vram24");
    }

    const map = [
      ["hub-chip-open", "chipOpen"],
      ["hub-chip-free", "chipFree"],
      ["hub-chip-beginner", "chipBeginner"],
      ["hub-chip-reset", "chipReset"],
      ["hub-col-resource", "colResource"],
      ["hub-col-category", "colCategory"],
      ["hub-col-specs", "colSpecs"],
      ["hub-col-action", "colAction"]
    ];
    map.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    });

    const clearBtn = document.getElementById("hub-search-clear");
    if (clearBtn) clearBtn.hidden = !state.query;

    const resetBtn = document.getElementById("hub-chip-reset");
    const dirty = Boolean(state.query || state.sub || state.openOnly || state.freeOnly || state.beginnerOnly || state.maxVram > 0);
    if (resetBtn) resetBtn.hidden = !dirty;

    document.getElementById("hub-chip-open")?.classList.toggle("is-active", state.openOnly);
    document.getElementById("hub-chip-open")?.setAttribute("aria-pressed", String(state.openOnly));
    document.getElementById("hub-chip-free")?.classList.toggle("is-active", state.freeOnly);
    document.getElementById("hub-chip-free")?.setAttribute("aria-pressed", String(state.freeOnly));
    document.getElementById("hub-chip-beginner")?.classList.toggle("is-active", state.beginnerOnly);
    document.getElementById("hub-chip-beginner")?.setAttribute("aria-pressed", String(state.beginnerOnly));
  }

  function renderAll() {
    syncToolbarText();
    renderRail();
    renderSectionHeaderAndSubs();
    renderFeaturedStrip();
    renderLedger();
    syncUrlState();
  }

  function resetFilters() {
    state.sub = "";
    state.query = "";
    state.openOnly = false;
    state.freeOnly = false;
    state.beginnerOnly = false;
    state.maxVram = 0;
    state.limit = PAGE_STEP;
    const searchEl = document.getElementById("hub-search");
    if (searchEl) searchEl.value = "";
    const vramEl = document.getElementById("hub-vram");
    if (vramEl) vramEl.value = "0";
    renderAll();
  }

  function exportMarkdown() {
    const items = getFilteredItems();
    const lines = [
      `# Plinta AI Hub Export (${items.length} resources)`,
      "",
      ...items.map((it) => {
        const meta = [sectionLabel(it.section), it.sub, it.license || it.access, it.vramLabel, it.starsLabel ? `${it.starsLabel} stars` : ""]
          .filter(Boolean)
          .join(" | ");
        return `- [${it.title}](${it.url}) (${meta})`;
      })
    ];
    const blob = new Blob([lines.join("\n") + "\n"], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `plinta-ai-hub-${state.section}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    showToast(t("exportDone", { n: items.length }));
  }

  function bindEvents() {
    document.getElementById("hub-rail")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sec]");
      if (!btn) return;
      state.section = btn.getAttribute("data-sec");
      state.sub = "";
      state.limit = PAGE_STEP;
      renderAll();
    });

    document.getElementById("hub-subchips")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sub]");
      if (!btn) return;
      state.sub = btn.getAttribute("data-sub") || "";
      state.limit = PAGE_STEP;
      renderAll();
    });

    const searchEl = document.getElementById("hub-search");
    if (searchEl) {
      searchEl.value = state.query;
      searchEl.addEventListener("input", () => {
        state.query = searchEl.value;
        state.limit = PAGE_STEP;
        renderAll();
      });
    }

    document.getElementById("hub-search-clear")?.addEventListener("click", () => {
      state.query = "";
      state.limit = PAGE_STEP;
      if (searchEl) {
        searchEl.value = "";
        searchEl.focus();
      }
      renderAll();
    });

    const sortEl = document.getElementById("hub-sort");
    if (sortEl) {
      sortEl.addEventListener("change", () => {
        state.sort = sortEl.value;
        state.limit = PAGE_STEP;
        renderAll();
      });
    }

    const vramEl = document.getElementById("hub-vram");
    if (vramEl) {
      vramEl.value = String(state.maxVram);
      vramEl.addEventListener("change", () => {
        state.maxVram = Number(vramEl.value) || 0;
        state.limit = PAGE_STEP;
        renderAll();
      });
    }

    document.getElementById("hub-chip-open")?.addEventListener("click", () => {
      state.openOnly = !state.openOnly;
      state.limit = PAGE_STEP;
      renderAll();
    });

    document.getElementById("hub-chip-free")?.addEventListener("click", () => {
      state.freeOnly = !state.freeOnly;
      state.limit = PAGE_STEP;
      renderAll();
    });

    document.getElementById("hub-chip-beginner")?.addEventListener("click", () => {
      state.beginnerOnly = !state.beginnerOnly;
      state.limit = PAGE_STEP;
      renderAll();
    });

    document.getElementById("hub-chip-reset")?.addEventListener("click", resetFilters);

    document.getElementById("hub-more-btn")?.addEventListener("click", () => {
      state.limit += PAGE_STEP;
      renderLedger();
    });

    document.getElementById("hub-export-md")?.addEventListener("click", exportMarkdown);

    document.getElementById("hub-ledger-body")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-save-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-save-id");
      if (!id) return;
      if (state.saved.has(id)) {
        state.saved.delete(id);
        showToast(t("savedRemoved"));
      } else {
        state.saved.add(id);
        showToast(t("savedAdded"));
      }
      persistSaved();
      renderRail();
      renderLedger();
    });

    document.addEventListener("craft:langchange", renderAll);
    const obs = new MutationObserver(renderAll);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang", "lang"] });
  }

  document.addEventListener("DOMContentLoaded", () => {
    readUrlState();
    bindEvents();
    renderAll();
  });
})();
