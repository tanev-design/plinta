/* ==========================================================================
   PLINTA GLOBAL SHELL — CTRL+K COMMAND PALETTE, MOBILE 5-SLOT THUMB DOCK,
   OFFLINE PWA SERVICE WORKER & UNIVERSAL QUICK-JUMP SEARCH
   ========================================================================== */

(function () {
  "use strict";

  const BASE = document.documentElement.getAttribute("data-base") || "";

  const STATIC_ITEMS = [
    { title: "Plinta Home & 9 Visual Labs", sub: "Atmospheric showcase, Launch Gate & 660-term encyclopedia", cat: "Page", url: BASE + "index.html" },
    { title: "Open AI Hub (782 Verified Resources)", sub: "Free AI courses, zero-cost APIs, local LLMs, MCP servers, agents, coding tools, GPUs & books", cat: "AI Hub", url: BASE + "ai-hub.html" },
    { title: "AI Hub: 67 Free AI Courses", sub: "Official university lectures, notebooks, and self-paced ML/LLM courses at $0", cat: "AI Hub", url: BASE + "ai-hub.html?cat=courses" },
    { title: "AI Hub: 68 Free APIs & Tiers", sub: "Zero-cost inference APIs, playgrounds, and developer sandboxes", cat: "AI Hub", url: BASE + "ai-hub.html?cat=free" },
    { title: "AI Hub: 76 Local LLMs & Runtimes", sub: "llama.cpp, Ollama, BgGPT 4, and private offline engines", cat: "AI Hub", url: BASE + "ai-hub.html?cat=local" },
    { title: "AI Hub: 57 MCP Servers", sub: "Model Context Protocol servers including plinta-mcp", cat: "AI Hub", url: BASE + "ai-hub.html?cat=mcp" },
    { title: "AI Hub: 73 Agents & Harnesses", sub: "Hermes Agent, OpenCode, LangGraph, and autonomous frameworks", cat: "AI Hub", url: BASE + "ai-hub.html?cat=agents" },
    { title: "Plinta Local Tools OS (47 Tools)", sub: "100% browser-local AI/LLM, Image, CSS, Dev, Crypto, Text, Audio & Invoice studios", cat: "OS", url: BASE + "tools.html" },
    { title: "Engineering Articles (EN + BG)", sub: "Local Qwen 4 35B-A3B on 12 GB GPU & Ground-Truth UI Verification via plinta-mcp", cat: "Articles", url: BASE + "articles.html" },
    { title: "Running Qwen 4 35B-A3B Locally on a 12 GB GPU", sub: "llama.cpp Vulkan lazy NVMe streaming: 378 -> 950 tok/s prefill & 12.7 -> 4.8 GB RAM", cat: "Article", url: BASE + "articles/01-qwen4-local-12gb-gpu.html" },
    { title: "Why AI Coding Agents Lie About UI", sub: "How plinta-mcp + Playwright + axe-core + anti-slop checks replace guesswork with proof", cat: "Article", url: BASE + "articles/02-why-ai-agents-lie-about-ui.html" },
    { title: "Design & Art History Museum + Sketching Lab", sub: "13 historical movements, Perspective & Chiaroscuro simulators, Rams & Vitruvius", cat: "History", url: BASE + "history.html" },
    { title: "Zero-to-God-Mode Animated Tutorial", sub: "10 interactive animated engineering steps + live Plinta skill router", cat: "Guide", url: BASE + "godmode.html" },
    { title: "30 Step-by-Step Production AI Prompts", sub: "Live-customizable blueprints for websites, Next.js, GSAP, 3D, Auth & SEO", cat: "Prompts", url: BASE + "prompts.html" },
    { title: "7-Phase Mastery Roadmap", sub: "Tracked self-study curriculum from newbie to production", cat: "Plan", url: BASE + "roadmap.html" },
    { title: "Install Plinta Viral AI Skill (SKILL.md)", sub: "npx skills add tanev-design/plinta — 13 auto-routed playbooks + plinta-mcp", cat: "Skill", url: BASE + "godmode.html#skill-router" }
  ];

  const TOOL_QUICK_LIST = [
    ["ai-vram", "Local LLM VRAM, RAM & KV-Cache Calc", "AI & LLM", "Dense & MoE GGUF presets (Qwen 4 35B-A3B, BgGPT 4) + llama-server flags"],
    ["ai-tokens", "Prompt Token, Context & Cost Estimator", "AI & LLM", "BPE tokens, context fill & 13K mega-prompt vs Plinta routing cost"],
    ["ai-mcp-schema", "MCP Schema & Prompt Injection Tester", "AI & LLM", "Validate MCP JSON Schema, scan tool poisoning & export Hermes/OpenClaw/Claude configs"],
    ["img-compress", "Image Compressor & Converter", "Image", "PNG / JPG / WebP live quality + pipe output"],
    ["img-resize", "Image Resizer & Cropper", "Image", "Exact px, % or 1:1 / 16:9 / OG 1200x630 crop"],
    ["img-filters", "12-Filter & Duotone Effects Studio", "Image", "Duotone, grain, sepia, vignette, blur, posterize"],
    ["img-bg", "Remove Solid / White Background", "Image", "Chroma tolerance knockout to transparent PNG"],
    ["img-mockup", "Device & Browser Mockup Studio", "Image", "macOS / browser / phone frame + 2x PNG export"],
    ["img-favicon", "Favicon & PWA App Icon Generator", "Image", "16/32/180/192/512 PNG icons + HTML tags"],
    ["img-palette", "Color & Palette Extractor from Image", "Image", "Extract dominant swatches + CSS variables"],
    ["img-exif", "Image Inspector & Metadata Stripper", "Image", "Inspect dimensions & strip EXIF/GPS safely"],
    ["img-watermark", "Image Watermark & Caption Studio", "Image", "Tiled or corner brand watermark overlay"],
    ["img-base64", "Image to Base64 / ASCII Art", "Image", "Data URI encoder & monochrome ASCII art"],
    ["css-color", "Color Picker, Harmonies & 50-950 Scale", "Design", "EyeDropper, OKLCH, Tailwind scale & lockable palettes"],
    ["css-gradient", "Gradient & Mesh Generator", "Design", "Linear, radial, conic + shareable URL preset"],
    ["css-surface", "Glass, Neumorphism & Neo-Brutalism Lab", "Design", "Live blur, tactile offset shadow & copy CSS"],
    ["css-shadow", "Layered Shadow & Concentric Radius Builder", "Design", "R_inner = R_outer - padding optical calculator"],
    ["css-clamp", "CSS clamp() Fluid Type & 8px Grid Math", "Design", "Zero-breakpoint fluid typography + Golden Ratio"],
    ["css-font", "Type Scale & Local Font Specimen Tester", "Design", "Drop local .woff2/.ttf font files to preview"],
    ["css-svg", "SVG Inspector, Optimizer & PNG Rasterizer", "Design", "Minify SVG paths & export 1x/2x/4x PNG"],
    ["css-pattern", "CSS Pattern, Noise Grain & Blob Studio", "Design", "Procedural geometric backgrounds & film grain"],
    ["css-social", "Social Banner & OG Image Maker (13 Presets)", "Design", "IG, X, LinkedIn, YouTube, OG 1200x630 PNG export"],
    ["css-cvd", "Color Blindness (CVD) Simulator", "Design", "Test Protanopia, Deuteranopia, Tritanopia live"],
    ["dev-json", "JSON Studio (Format / Tree / TS / CSV)", "Dev", "Beautify, minify, sort keys, JSON to TypeScript & CSV"],
    ["dev-regex", "Regex Live Tester & Replace Studio", "Dev", "Match highlights, capture groups & 12 presets"],
    ["dev-jwt", "JWT Decoder & Claims Inspector", "Dev", "Inspect header/payload/exp & alg:none checks"],
    ["dev-codeimg", "Code-to-Image Carbon Studio", "Dev", "Export crisp 2x syntax-framed code screenshots"],
    ["dev-play", "HTML / CSS / JS Sandboxed Playground", "Dev", "Instant live preview + console log output"],
    ["dev-diff", "Text & Code Side-by-Side Diff Checker", "Dev", "Highlight exact added & removed lines"],
    ["dev-encode", "Base64 / URL / HTML / Hex / Binary Studio", "Dev", "All common developer encodings in one panel"],
    ["dev-cron", "Cron Expression & Unix Timestamp Tool", "Dev", "Human-readable cron & epoch/ISO converter"],
    ["dev-ids", "UUID v4/v7, NanoID, SHA Hash & Commits", "Dev", "Web Crypto SHA-256/512 & Conventional Commits"],
    ["sec-pass", "CSPRNG Password & Passphrase Generator", "Security", "Web Crypto entropy bits & brute-force estimate"],
    ["sec-aes", "AES-256-GCM Local Text Encrypt / Decrypt", "Security", "Zero-server password-authenticated Web Crypto"],
    ["sec-headers", "CSP & HSTS Security Headers Generator", "Security", "Ready-to-paste Vercel & Cloudflare headers"],
    ["sec-redact", "PII Text Redactor (Emails / Cards / Keys)", "Security", "Auto-mask sensitive data before sharing with AI"],
    ["sec-privacy", "Privacy Center & Local Storage Inspector", "Security", "Live browser capability & storage wipe controls"],
    ["txt-md", "Markdown Live Editor, TOC & HTML Export", "Text", "Sanitized GFM preview + .md/.html download"],
    ["txt-stats", "Deep Word, Reading Time & Keyword Analyzer", "Text", "Words, chars, UTF-8 bytes & top 12 frequencies"],
    ["txt-case", "14-Mode Case & URL Slug Converter", "Text", "camelCase, snake_case, kebab-case, Title Case"],
    ["txt-clean", "Line Cleaner, Dedupe & URL/Email Extractor", "Text", "Sort, shuffle, remove blanks, strip HTML"],
    ["txt-qr", "Local QR Code & Wi-Fi / vCard Generator", "Text", "Pure local SVG/PNG QR with zero tracking"],
    ["biz-invoice", "Client-Side Invoice & Receipt PDF Builder", "Business", "Multi-currency, tax, drawn signature & Print/PDF"],
    ["biz-calc", "Unit, Aspect Ratio, DPI & Freelance Calc", "Utilities", "Instant conversions + print DPI & margin math"],
    ["med-timer", "Stopwatch, Countdown & Pomodoro Studio", "Utilities", "Space to pause + Web Audio chime alerts"],
    ["med-synth", "Web Audio Tone, Noise & Metronome Synth", "Media", "Sine/square, white/pink/brown noise + WAV export"],
    ["med-media", "Video Frame Grabber & Voice Recorder", "Media", "Capture crisp PNG video frames & record audio"]
  ];

  window.PlintaCatalog = { pages: STATIC_ITEMS, tools: TOOL_QUICK_LIST };

  function buildSearchIndex() {
    const list = STATIC_ITEMS.slice();
    TOOL_QUICK_LIST.forEach(([id, title, cat, sub]) => {
      list.push({ title, sub, cat: `Tool · ${cat}`, url: `${BASE}tools.html#${id}` });
    });
    if (Array.isArray(window.CRAFT_DESIGN_HISTORY)) {
      window.CRAFT_DESIGN_HISTORY.forEach((era) => {
        list.push({ title: `${era.name} (${era.era})`, sub: `${era.origin} — ${era.eli5}`, cat: "History", url: `${BASE}history.html#${era.id}` });
      });
    }
    if (window.PLINTA_AI_HUB && Array.isArray(window.PLINTA_AI_HUB.items)) {
      window.PLINTA_AI_HUB.items.forEach((it) => {
        list.push({
          title: it.title,
          sub: [it.creator, it.sub, it.license || it.access, it.vramLabel, it.domain].filter(Boolean).join(", "),
          cat: "AI Hub",
          url: it.url
        });
      });
    }
    const termPools = [
      window.CRAFT_TERMS, window.CRAFT_AI_TERMS, window.CRAFT_EXPANDED_TERMS,
      window.CRAFT_DEEP_TERMS, window.CRAFT_2026_TERMS, window.CRAFT_STACK_TERMS,
      window.CRAFT_BACKEND_TERMS, window.CRAFT_DEVOPS_TERMS, window.CRAFT_AIENG_TERMS,
      window.CRAFT_ART_ARCH_TERMS
    ];
    termPools.forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((t) => {
        list.push({ title: t.en, sub: t.eli5En || t.defEn, cat: t.catLabelEn || "Term", url: `${BASE}index.html#encyclopedia`, query: t.en });
      });
    });
    return list;
  }

  function initCommandPalette() {
    const backdrop = document.createElement("div");
    backdrop.id = "plinta-cmdk";
    backdrop.className = "cmdk-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Plinta Command Palette");
    backdrop.innerHTML = `
      <div class="cmdk-dialog">
        <div class="cmdk-input-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input id="plinta-cmdk-input" class="cmdk-input" type="search" autocomplete="off">
          <button type="button" class="cmdk-close">×</button>
        </div>
        <div id="plinta-cmdk-list" class="cmdk-list"></div>
        <div class="cmdk-foot">
          <span>↑↓ Navigate · Enter Open · 100% Local</span>
          <span id="plinta-cmdk-count">Plinta OS</span>
        </div>
      </div>`;
    document.body.appendChild(backdrop);

    const input = document.getElementById("plinta-cmdk-input");
    const listEl = document.getElementById("plinta-cmdk-list");
    const countEl = document.getElementById("plinta-cmdk-count");
    const closeButton = backdrop.querySelector(".cmdk-close");
    closeButton.addEventListener("click", close);
    const viewport = window.visualViewport;
    function fitViewport() {
      if (!viewport) return;
      backdrop.style.setProperty("--keyboard-top", viewport.offsetTop + "px");
      backdrop.style.setProperty("--keyboard-height", viewport.height + "px");
    }

    let index = [];
    let matches = [];
    let activeIdx = 0;
    let returnTarget;

    function open() {
      returnTarget = document.activeElement;
      const bg = document.documentElement.lang === "bg";
      input.placeholder = bg ? "Търси в Plinta" : "Search Plinta";
      input.setAttribute("aria-label", input.placeholder);
      closeButton.setAttribute("aria-label", bg ? "Затвори" : "Close search");
      index = buildSearchIndex();
      backdrop.classList.add("is-open");
      fitViewport();
      viewport?.addEventListener("resize", fitViewport);
      viewport?.addEventListener("scroll", fitViewport);
      input.value = "";
      activeIdx = 0;
      render("");
      if (document.getElementById("terms-ledger") && !window.CRAFT_TERMS) {
        window.CRAFT_LOAD_TERMS().then(() => {
          if (!backdrop.classList.contains("is-open")) return;
          index = buildSearchIndex();
          render(input.value);
        });
      }
      input.focus({ preventScroll: true });
    }

    function close() {
      backdrop.classList.remove("is-open");
      viewport?.removeEventListener("resize", fitViewport);
      viewport?.removeEventListener("scroll", fitViewport);
      returnTarget?.focus({ preventScroll: true });
    }

    function escapeH(s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function activate(item) {
      if (!item) return;
      close();
      if (item.query && document.getElementById("terms-ledger")) {
        const gs = document.getElementById("glossary-search");
        if (gs) {
          gs.value = item.query;
          gs.dispatchEvent(new Event("input", { bubbles: true }));
          const sec = document.getElementById("encyclopedia");
          if (sec) {
            if (location.hash !== "#encyclopedia") location.hash = "encyclopedia";
            else sec.scrollIntoView();
          }
          return;
        }
      }
      if (item.url.startsWith("tools.html#") && window.location.pathname.endsWith("tools.html")) {
        window.location.hash = item.url.split("#")[1];
        return;
      }
      window.location.href = item.url;
    }

    function render(raw) {
      const q = (raw || "").trim().toLowerCase();
      matches = q
        ? index.filter((i) => `${i.title} ${i.sub} ${i.cat}`.toLowerCase().includes(q)).slice(0, 24)
        : index.slice(0, 14);
      if (activeIdx >= matches.length) activeIdx = 0;
      if (countEl) countEl.textContent = `${matches.length} shown · ${index.length} indexed`;

      if (!matches.length) {
        listEl.innerHTML = `<div style="padding:24px;text-align:center;color:var(--muted);font-size:13.5px;">No matching tool, era, or term for "${escapeH(raw)}".</div>`;
        return;
      }

      listEl.innerHTML = matches
        .map((m, idx) => `
          <button type="button" class="cmdk-item${idx === activeIdx ? " is-active" : ""}" data-cmdk-idx="${idx}">
            <span class="cmdk-item-main">
              <span class="cmdk-item-title">${escapeH(m.title)}</span>
              <span class="cmdk-item-sub">${escapeH(m.sub)}</span>
            </span>
            <span class="cmdk-cat-pill">${escapeH(m.cat)}</span>
          </button>`)
        .join("");
    }

    input.addEventListener("input", () => { activeIdx = 0; render(input.value); });
    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmdk-idx]");
      if (btn) activate(matches[Number(btn.dataset.cmdkIdx)]);
    });
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("is-open")) close();
        else open();
        return;
      }
      if (!backdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        const last = listEl.lastElementChild?.matches("button") ? listEl.lastElementChild : closeButton;
        if (e.shiftKey && document.activeElement === input) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); input.focus(); }
        return;
      }
      if (e.target.closest("button") && e.key === "Enter") return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % Math.max(1, matches.length);
        render(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + Math.max(1, matches.length)) % Math.max(1, matches.length);
        render(input.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        activate(matches[activeIdx]);
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        input.focus();
        listEl.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
      }
    });

    window.PLINTA_OPEN_CMDK = open;
    document.querySelectorAll("[data-open-cmdk]").forEach((btn) => btn.addEventListener("click", open));
  }

  function injectHeaderCmdkAndMobileDock() {
    // Bind static Ctrl+K button (rendered in HTML to prevent ANY header layout shift on reload!)
    const existingBtn = document.getElementById("header-cmdk-trigger");
    if (existingBtn) {
      existingBtn.addEventListener("click", () => window.PLINTA_OPEN_CMDK && window.PLINTA_OPEN_CMDK());
    } else {
      const controls = document.querySelector(".header-controls");
      if (controls) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "header-cmdk-trigger";
        btn.className = "header-cmdk-btn";
        btn.setAttribute("title", "Search everything (Ctrl+K)");
        btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="sr-only">Search everything </span><span>Ctrl K</span>`;
        btn.addEventListener("click", () => window.PLINTA_OPEN_CMDK && window.PLINTA_OPEN_CMDK());
        controls.insertBefore(btn, controls.firstChild);
      }
    }

    // Inject Mobile 5-slot Fixed Bottom Thumb Dock across every page
    if (!document.getElementById("plinta-mobile-dock")) {
      const p = window.location.pathname;
      const isHub = p.endsWith("ai-hub.html");
      const isTools = p.endsWith("tools.html");
      const isArticles = p.endsWith("articles.html") || p.includes("/articles/");
      const isHome = !!document.getElementById("labs");

      const dock = document.createElement("nav");
      dock.id = "plinta-mobile-dock";
      dock.className = "plinta-mobile-dock";
      dock.setAttribute("aria-label", "Mobile Quick Dock");
      dock.innerHTML = `
        <a href="${BASE}index.html" class="dock-item${isHome ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>
          <span>Home</span>
        </a>
        <a href="${BASE}ai-hub.html" class="dock-item${isHub ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
          <span>AI Hub</span>
        </a>
        <button type="button" class="dock-item dock-fab" id="dock-cmdk-btn" aria-label="Search everything">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Search</span>
        </button>
        <a href="${BASE}tools.html" class="dock-item${isTools ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          <span>Tools</span>
        </a>
        <a href="${BASE}articles.html" class="dock-item${isArticles ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>
          <span>Articles</span>
        </a>`;
      document.body.appendChild(dock);
      const localizeDock = () => {
        const bg = document.documentElement.lang === "bg";
        const labels = bg ? ["Начало","AI Хъб","Инструменти","Статии"] : ["Home","AI Hub","Tools","Articles"];
        dock.querySelectorAll("a span").forEach((span,i) => span.textContent = labels[i]);
        dock.querySelector("button").setAttribute("aria-label", bg ? "Търси" : "Search everything");
      };
      localizeDock();
      document.addEventListener("craft:langchange", localizeDock);
      const fab = document.getElementById("dock-cmdk-btn");
      if (fab) fab.addEventListener("click", () => window.PLINTA_OPEN_CMDK && window.PLINTA_OPEN_CMDK());
    }
  }

  function initPwaOffline() {
    if (!("serviceWorker" in navigator)) return;
    const isLocal = location.hostname === "127.0.0.1" || location.hostname === "localhost";
    if (isLocal) {
      // Drop async SW interception on localhost so F5 reloads hit Chromium's synchronous RAM cache with ZERO flash
      navigator.serviceWorker.getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {});
      if (window.caches && caches.keys) {
        caches.keys().then((keys) => keys.filter((k) => k.startsWith("plinta-os-")).forEach((k) => caches.delete(k))).catch(() => {});
      }
      return;
    }
    if (location.protocol === "https:") {
      navigator.serviceWorker.register(BASE + "sw.js").catch(() => {});
    }
    let deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      document.querySelectorAll("[data-install-pwa]").forEach((btn) => {
        btn.style.display = "inline-flex";
        btn.addEventListener("click", async () => {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCommandPalette();
    injectHeaderCmdkAndMobileDock();
    initPwaOffline();
  });
})();
