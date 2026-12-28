#!/usr/bin/env node
/**
 * Builds Plinta's sanitized, deduplicated, bilingual-ready AI Hub dataset:
 *   - D:\Plinta\data\ai-hub.json
 *   - D:\Plinta\js\data-ai-hub.js
 *
 * Strictly extracts only factual metadata (title, creator/org, category, license,
 * access tier, stars, VRAM/params, official external URL). Never copies third-party
 * prose descriptions and strips any non-official or self-referential links.
 */
import fs from "node:fs";
import path from "node:path";

const PLINTA_ROOT = path.resolve(process.argv[2] || ".");
const source = process.argv[3] || process.env.PLINTA_AI_HUB_SOURCE;
if (!source || !fs.existsSync(source)) {
  throw new Error("Provide the source directory with node scripts/build-ai-hub.mjs . <source-directory>");
}
const SRC_DIR = path.resolve(source);

const SECTIONS = [
  {
    id: "courses",
    en: "Courses",
    bg: "Курсове",
    descEn: "Official university lectures, notebooks, and self-paced AI curricula you can study at $0.",
    descBg: "Официални университетски лекции, тетрадки и безплатни AI курсове със свободен достъп."
  },
  {
    id: "free",
    en: "Free APIs & Tiers",
    bg: "Безплатни API",
    descEn: "Zero-cost inference APIs, playgrounds, and developer sandboxes with no credit card required.",
    descBg: "Безплатни AI API ключове, среди за тест и developer планове без кредитна карта."
  },
  {
    id: "local",
    en: "Local LLMs",
    bg: "Локални модели",
    descEn: "Runtimes, desktop apps, and inference engines for private offline AI on your own GPU.",
    descBg: "Сървъри, приложения и локални двигатели за напълно офлайн AI на собствена видеокарта."
  },
  {
    id: "agents",
    en: "Agents & Harnesses",
    bg: "Агенти",
    descEn: "Autonomous coding harnesses, multi-agent frameworks, and tool-calling orchestration runtimes.",
    descBg: "Автономни агентни системи, рамки за оркестрация и многостъпкова автоматизация."
  },
  {
    id: "coding",
    en: "AI Coding",
    bg: "AI Кодиране",
    descEn: "Open-source IDE extensions, CLI coding assistants, and code-specialized language models.",
    descBg: "Open-source разширения за IDE, терминални асистенти и специализирани модели за код."
  },
  {
    id: "mcp",
    en: "MCP Servers",
    bg: "MCP Сървъри",
    descEn: "Model Context Protocol servers connecting AI agents to browsers, docs, databases, and local tools.",
    descBg: "Model Context Protocol сървъри за връзка на AI агенти с браузъри, бази данни и инструменти."
  },
  {
    id: "gpu",
    en: "Free GPU & Cloud",
    bg: "Безплатни GPU",
    descEn: "Cloud notebooks, serverless GPU tiers, and compute grants for training and prototyping.",
    descBg: "Облачни тетрадки, безплатни GPU часове и compute ресурси за обучение и тестове."
  },
  {
    id: "image",
    en: "Image Generation",
    bg: "Изображения",
    descEn: "Open-weight diffusion models, node editors, and local pipelines for art, editing, and upscaling.",
    descBg: "Отворени модели за генериране и редакция на изображения, ComfyUI процеси и upscaling."
  },
  {
    id: "voice",
    en: "Voice & Audio",
    bg: "Глас и Аудио",
    descEn: "Local speech-to-text, neural TTS, voice cloning, and open-source music generation models.",
    descBg: "Локално разпознаване на реч (STT), синтез на глас (TTS) и отворени аудио модели."
  },
  {
    id: "video",
    en: "Video AI",
    bg: "Видео AI",
    descEn: "Open-weight text-to-video and image-to-video models, motion controls, and editing pipelines.",
    descBg: "Отворени модели за генериране и редакция на видео, контрол на движение и локален рендер."
  },
  {
    id: "phone",
    en: "On-Device & Mobile",
    bg: "Мобилен AI",
    descEn: "Compact quantized models and mobile runtimes engineered to run offline on phones and tablets.",
    descBg: "Компактни модели и мобилни приложения за офлайн AI директно на телефон и таблет."
  },
  {
    id: "books",
    en: "Books & Handbooks",
    bg: "Книги",
    descEn: "Foundational machine learning, deep learning, and AI engineering textbooks and open guides.",
    descBg: "Фундаментални книги и практически наръчници по машинно обучение и AI инженерство."
  },
  {
    id: "open-weights",
    en: "Open-Weight Models",
    bg: "Отворени тежести",
    descEn: "Community fine-tunes and open-weight Hugging Face checkpoints with Q4 VRAM estimates.",
    descBg: "Отворени Hugging Face модели и специализирани fine-tune версии с точни Q4 VRAM данни."
  }
];

const SOURCES = [
  ["courses", "step_36.json", "part1"],
  ["courses", "step_38.json", "courses_rest"],
  ["free", "step_42.json", "items"],
  ["local", "step_49.json", "items"],
  ["agents", "step_51.json", "items"],
  ["coding", "step_55.json", "items"],
  ["gpu", "step_57.json", "items"],
  ["mcp", "step_59.json", "items"],
  ["image", "step_65.json", "items"],
  ["voice", "step_69.json", "items"],
  ["video", "step_71.json", "items"],
  ["books", "step_38.json", "books_part1"],
  ["books", "step_40.json", "books_rest"],
  ["phone", "step_73.json", "items"],
  ["open-weights", "step_75.json", "items"]
];

// Curated flagship highlights natively authored for Plinta (including Bulgarian & Stoyan's open-source stack)
const PLINTA_ORIGINALS = [
  {
    section: "local",
    alsoIn: ["free", "open-weights"],
    title: "BgGPT 4 (BgGPT-4-Q3.8-27B)",
    creator: "INSAIT Institute (Sofia University)",
    sub: "Bulgarian Model",
    url: "https://models.bggpt.ai",
    license: "Apache-2.0",
    access: "open-source",
    params: "27B",
    vramGb: 10.3,
    vramLabel: "~10.3 GB IQ3_XXS",
    featured: true,
    noteEn: "Flagship open-weight Bulgarian reasoning and tool-calling model built on Qwen 3.8 27B, available as GGUF for 12 GB GPUs and free INSAIT API.",
    noteBg: "Водещият български отворен модел за разсъждение и tool calling (базиран на Qwen 3.8 27B), достъпен локално като GGUF за 12 GB карти и чрез безплатен INSAIT API."
  },
  {
    section: "local",
    alsoIn: ["free", "open-weights"],
    title: "BgGPT 4 (BgGPT-4-G4-31B)",
    creator: "INSAIT Institute (Sofia University)",
    sub: "Bulgarian Model",
    url: "https://huggingface.co/INSAIT-Institute/BgGPT-4-G4-31B",
    license: "Apache-2.0",
    access: "open-source",
    params: "31B",
    vramGb: 16.0,
    vramLabel: "~16 GB Q4",
    featured: true,
    noteEn: "Gemma 4 31B variant of INSAIT BgGPT 4 with matched speculative MTP drafter and strong Bulgarian text editing and tool execution.",
    noteBg: "Gemma 4 31B версията на INSAIT BgGPT 4 с ускорен MTP drafter, силна редакция на български текст и надеждно извикване на инструменти."
  },
  {
    section: "mcp",
    alsoIn: ["coding"],
    title: "Plinta MCP (plinta-mcp)",
    creator: "Stoyan Tanev",
    sub: "Verification & Local AI",
    url: "https://github.com/tanev-design/plinta-mcp",
    license: "MIT",
    access: "open-source",
    featured: true,
    noteEn: "Modular TypeScript stdio MCP server for real Playwright + axe-core visual verification, local LLM probing, VRAM planning, and BgGPT Bulgarian copy polish.",
    noteBg: "Модулен TypeScript MCP сървър за реална Playwright + axe-core визуална проверка, диагностика на локални модели, VRAM планиране и редакция на български чрез BgGPT."
  },
  {
    section: "coding",
    alsoIn: ["agents"],
    title: "Plinta AI Engineering Skill",
    creator: "Stoyan Tanev",
    sub: "Agent Skill",
    url: "https://github.com/tanev-design/plinta",
    license: "MIT",
    access: "open-source",
    featured: true,
    noteEn: "Single installable SKILL.md (npx skills add tanev-design/plinta) combining 13 auto-routed playbooks for design craft, motion, security, and SEO.",
    noteBg: "Единен SKILL.md (npx skills add tanev-design/plinta) с 13 автоматично насочвани наръчника за дизайн, анимация, сигурност и SEO."
  },
  {
    section: "agents",
    alsoIn: ["local"],
    title: "Hermes Agent",
    creator: "Nous Research",
    sub: "Agent Harness",
    url: "https://github.com/NousResearch/hermes-agent",
    license: "MIT",
    access: "open-source",
    featured: true,
    noteEn: "Local-first desktop and CLI agent harness with MCP server orchestration, persistent memory, cron tasks, and OpenAI-compatible local or cloud model routing.",
    noteBg: "Локален desktop и CLI агент с MCP оркестрация, постоянна памет, планирани задачи и поддръжка на локални и облачни OpenAI-съвместими модели."
  },
  {
    section: "local",
    alsoIn: ["coding"],
    title: "llama.cpp",
    creator: "ggml-org",
    sub: "Inference Engine",
    url: "https://github.com/ggml-org/llama.cpp",
    license: "MIT",
    access: "open-source",
    featured: true,
    noteEn: "High-performance C/C++ inference server with Vulkan, CUDA, Metal, GGUF quantization, NVMe lazy streaming, and MTP speculative decoding.",
    noteBg: "Високопроизводителен C/C++ сървър за локални модели с Vulkan, CUDA, Metal, GGUF квантизация, NVMe стриймване и MTP ускорение."
  }
];

function cleanSpaces(str) {
  return String(str || "")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanSubCategory(raw) {
  let s = cleanSpaces(raw);
  if (!s) return "";
  s = s.replace(/(New|Hot|Beta|Updated|Featured)$/i, (match, _p1, offset, full) => {
    if (offset > 0 && /[a-z0-9)]/.test(full[offset - 1])) return "";
    return match;
  });
  const normMap = {
    "deep learning": "Deep Learning",
    "machine learning": "Machine Learning",
    "reinforcement learning": "Reinforcement Learning",
    "chat model": "Chat Model",
    "code model": "Code Model",
    "editor plugin": "Editor Plugin",
    "free tier": "Free Tier"
  };
  const clean = cleanSpaces(s);
  return normMap[clean.toLowerCase()] || clean;
}

function cleanCreator(raw) {
  let s = cleanSpaces(raw);
  if (!s) return "";
  const parts = s
    .split(/\s*[·|]\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  const dedup = [];
  const seen = new Set();
  for (const p of parts) {
    const k = p.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      dedup.push(p);
    }
  }
  return dedup.join(", ");
}

function normalizeUrl(raw) {
  let u = cleanSpaces(raw);
  if (!/^https?:\/\//i.test(u)) return null;
  try {
    const parsed = new URL(u);
    if (/aileak\.zip$/i.test(parsed.hostname)) return null;
    // Strip tracking query params
    for (const key of [...parsed.searchParams.keys()]) {
      if (/^(utm_|ref$|fbclid$|gclid$)/i.test(key)) parsed.searchParams.delete(key);
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function urlKey(u) {
  try {
    const parsed = new URL(u);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    const p = parsed.pathname.replace(/\/+$/, "").toLowerCase();
    return host + p;
  } catch {
    return u.toLowerCase();
  }
}

function hostDomain(u) {
  try {
    return new URL(u).hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return "";
  }
}

function parseMeta(rawMeta, section, url) {
  const m = cleanSpaces(rawMeta);
  const lower = m.toLowerCase();

  // License extraction (ordered specific -> general)
  let license = "";
  const licensePatterns = [
    [/apache[\s-]?2\.0/i, "Apache-2.0"],
    [/agpl[\s-]?3(\.0)?/i, "AGPL-3.0"],
    [/gpl[\s-]?3(\.0)?/i, "GPL-3.0"],
    [/gpl[\s-]?2(\.0)?/i, "GPL-2.0"],
    [/lgpl/i, "LGPL"],
    [/bsd[\s-]?3/i, "BSD-3"],
    [/bsd[\s-]?2/i, "BSD-2"],
    [/mpl[\s-]?2(\.0)?/i, "MPL-2.0"],
    [/cc[\s-]?by[\s-]?nc/i, "CC-BY-NC"],
    [/cc[\s-]?by/i, "CC-BY-4.0"],
    [/llama\s*3\.?\d*\s*community/i, "Llama Community"],
    [/gemma/i, "Gemma License"],
    [/qwen/i, "Qwen License"],
    [/\bmit\b|mitopen/i, "MIT"],
    [/open\s*weights/i, "Open Weights"],
    [/open\s*source/i, "Open Source"]
  ];
  for (const [re, label] of licensePatterns) {
    if (re.test(m)) {
      license = label;
      break;
    }
  }

  // Stars / likes numeric parsing (e.g. "149k", "47k", "1.2k", or standalone likes on HF)
  let stars = 0;
  let starsLabel = "";
  const kMatch = m.match(/\b(\d+(?:\.\d+)?)\s*k\b/i);
  if (kMatch) {
    const val = parseFloat(kMatch[1]);
    stars = Math.round(val * 1000);
    starsLabel = `${kMatch[1]}k`;
  } else {
    // Check for standalone integer token not followed by GB/B/M/days/hours/min/ctx
    const tokens = m.split(/[,|]+/).map((t) => t.trim());
    for (const tok of tokens) {
      if (/^\d{3,5}$/.test(tok)) {
        const n = parseInt(tok, 10);
        if (n >= 100 && n <= 99999 && n !== 2024 && n !== 2025 && n !== 2026) {
          stars = n;
          starsLabel = String(n);
          break;
        }
      }
    }
  }

  // VRAM extraction (e.g. "~4.4 GB Q4", "8 GB VRAM", "16GB")
  let vramGb = null;
  let vramLabel = "";
  const vramMatch = m.match(/(~?\d+(?:\.\d+)?)\s*GB(?:\s*(Q\d|VRAM))?/i);
  if (vramMatch) {
    const num = parseFloat(vramMatch[1].replace("~", ""));
    if (!Number.isNaN(num) && num > 0 && num < 512) {
      vramGb = num;
      vramLabel = `${vramMatch[1]} GB${vramMatch[2] ? " " + vramMatch[2].toUpperCase() : ""}`;
    }
  }

  // Parameter count extraction (e.g. "8B", "27B", "35B-A3B", "0.5B", "120B", "405B", "671B")
  let params = "";
  const paramMatch = m.match(/\b(\d+(?:\.\d+)?[BM](?:-A\d+(?:\.\d+)?B)?)\b/);
  if (paramMatch && !/GB|MB/i.test(paramMatch[0])) {
    params = paramMatch[1];
  }

  // Level (Courses & Books)
  let level = "";
  if (/\bbeginner\b|\bstarter\b|\bintro\b/i.test(lower)) level = "beginner";
  else if (/\bintermediate\b/i.test(lower)) level = "intermediate";
  else if (/\badvanced\b|\bresearch\b|\bgraduate\b/i.test(lower)) level = "advanced";

  // Access tier
  let access = "free";
  if (/\bpaid\b/i.test(lower) && !/\bfree\b/i.test(lower)) {
    access = "paid";
  } else if (/free\s*tier|free\s*api|freemium|credits/i.test(lower)) {
    access = "free-tier";
  } else if (
    license ||
    /open\s*source|open\s*weights/i.test(lower) ||
    /github\.com|huggingface\.co/i.test(url)
  ) {
    access = "open-source";
  }

  const featured = /\bfeatured\b/i.test(lower);

  return { license, stars, starsLabel, vramGb, vramLabel, params, level, access, featured };
}

function buildFactualNote(item) {
  if (item.noteEn && item.noteBg) return { noteEn: item.noteEn, noteBg: item.noteBg };
  // Avoid repetitive templated sentences across 780+ rows; regular entries show crisp structured metadata
  return { noteEn: "", noteBg: "" };
}

function main() {
  const byUrl = new Map();
  let rawCount = 0;
  let skippedInvalid = 0;
  let mergedDupes = 0;

  function upsert(record) {
    const cleanUrl = normalizeUrl(record.url);
    if (!cleanUrl) {
      skippedInvalid++;
      return;
    }
    const key = urlKey(cleanUrl);
    const domain = hostDomain(cleanUrl);
    const existing = byUrl.get(key);
    if (existing) {
      mergedDupes++;
      if (record.section !== existing.section && !existing.alsoIn.includes(record.section)) {
        existing.alsoIn.push(record.section);
      }
      if (Array.isArray(record.alsoIn)) {
        for (const s of record.alsoIn) {
          if (s !== existing.section && !existing.alsoIn.includes(s)) existing.alsoIn.push(s);
        }
      }
      // Enrich missing fields
      if (!existing.creator && record.creator) existing.creator = record.creator;
      if (!existing.license && record.license) existing.license = record.license;
      if (!existing.params && record.params) existing.params = record.params;
      if (!existing.vramGb && record.vramGb) {
        existing.vramGb = record.vramGb;
        existing.vramLabel = record.vramLabel;
      }
      if ((record.stars || 0) > (existing.stars || 0)) {
        existing.stars = record.stars;
        existing.starsLabel = record.starsLabel;
      }
      if (record.featured) existing.featured = true;
      if (record.noteEn && record.noteBg) {
        existing.noteEn = record.noteEn;
        existing.noteBg = record.noteBg;
      }
      return;
    }

    const item = {
      id: "",
      section: record.section,
      alsoIn: Array.isArray(record.alsoIn) ? [...new Set(record.alsoIn.filter((s) => s !== record.section))] : [],
      title: cleanSpaces(record.title),
      creator: cleanCreator(record.creator || ""),
      sub: cleanSubCategory(record.sub || ""),
      url: cleanUrl,
      domain,
      license: record.license || "",
      access: record.access || "free",
      stars: record.stars || 0,
      starsLabel: record.starsLabel || "",
      vramGb: record.vramGb ?? null,
      vramLabel: record.vramLabel || "",
      params: record.params || "",
      level: record.level || "",
      featured: Boolean(record.featured),
      noteEn: record.noteEn || "",
      noteBg: record.noteBg || ""
    };
    if (!item.title) {
      skippedInvalid++;
      return;
    }
    const notes = buildFactualNote(item);
    item.noteEn = notes.noteEn;
    item.noteBg = notes.noteBg;
    byUrl.set(key, item);
  }

  // 1. Insert Plinta original highlights first so they retain curated priority & bilingual notes
  for (const orig of PLINTA_ORIGINALS) {
    upsert(orig);
  }

  // 2. Process all extracted public catalog JSON files
  for (const [section, file, prop] of SOURCES) {
    const filePath = path.join(SRC_DIR, file);
    if (!fs.existsSync(filePath)) {
      console.warn(`Missing source file: ${filePath}`);
      continue;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const rows = parsed?.value?.[prop] || [];
    for (const row of rows) {
      rawCount++;
      const title = row.title || row.t || "";
      const url = row.url || row.u || "";
      // Handle courses/books shape where `cat` is category and `c`/`creator` is author
      let sub = "";
      let creator = "";
      if (section === "courses" || section === "books") {
        sub = row.cat || "";
        creator = row.creator || row.c || "";
      } else {
        sub = row.cat || row.c || "";
        creator = row.creator || "";
      }
      const metaRaw = row.meta || row.m || "";
      const cleanUrl = normalizeUrl(url);
      if (!cleanUrl) {
        skippedInvalid++;
        continue;
      }
      const meta = parseMeta(metaRaw, section, cleanUrl);
      upsert({
        section,
        title,
        creator,
        sub,
        url: cleanUrl,
        ...meta
      });
    }
  }

  // Assign stable slug IDs and sort: featured first, then stars desc, then alphabetical
  const items = [...byUrl.values()].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (b.stars !== a.stars) return b.stars - a.stars;
    return a.title.localeCompare(b.title);
  });

  const usedIds = new Set();
  for (const item of items) {
    let base = item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "item";
    let id = base;
    let n = 2;
    while (usedIds.has(id)) {
      id = `${base}-${n++}`;
    }
    usedIds.add(id);
    item.id = id;
  }

  // Compute accurate per-section counts (including cross-listed items via alsoIn)
  const sectionsWithCounts = SECTIONS.map((sec) => {
    const count = items.filter((it) => it.section === sec.id || it.alsoIn.includes(sec.id)).length;
    return { ...sec, count };
  });

  const payload = {
    generatedAt: "2026-12-26",
    stats: {
      totalUnique: items.length,
      sectionCount: sectionsWithCounts.length,
      openSourceCount: items.filter((i) => i.access === "open-source").length,
      freeCount: items.filter((i) => i.access !== "paid").length,
      withVramCount: items.filter((i) => i.vramGb !== null).length
    },
    sections: sectionsWithCounts,
    items
  };

  // Sanity-check zero mojibake, zero aileak.zip links, zero em/en dashes
  const jsonText = JSON.stringify(payload, null, 2);
  const badChecks = {
    hasAileak: /aileak\.zip/i.test(jsonText),
    hasMojibake: /Â·|â€”|â€“/.test(jsonText),
    hasEmDash: /[\u2013\u2014]/.test(jsonText)
  };
  if (badChecks.hasAileak || badChecks.hasMojibake || badChecks.hasEmDash) {
    console.error("SANITY CHECK FAILED:", badChecks);
    process.exit(1);
  }

  fs.mkdirSync(path.join(PLINTA_ROOT, "data"), { recursive: true });
  fs.writeFileSync(path.join(PLINTA_ROOT, "data", "ai-hub.json"), jsonText, "utf8");

  const jsBundle = `/* Plinta AI Hub Curated Directory (${items.length} verified public resources, auto-built) */\nwindow.PLINTA_AI_HUB = ${JSON.stringify(payload)};\n`;
  fs.writeFileSync(path.join(PLINTA_ROOT, "js", "data-ai-hub.js"), jsBundle, "utf8");

  console.log("=== PLINTA AI HUB BUILD SUMMARY ===");
  console.log(`Raw extracted records : ${rawCount}`);
  console.log(`Merged duplicates     : ${mergedDupes}`);
  console.log(`Skipped invalid/self  : ${skippedInvalid}`);
  console.log(`Final unique entries  : ${items.length}`);
  console.log(`Open-source entries   : ${payload.stats.openSourceCount}`);
  console.log(`Free/open entries     : ${payload.stats.freeCount}`);
  console.log(`With VRAM metadata    : ${payload.stats.withVramCount}`);
  console.log(`Bundle size           : ${Math.round(Buffer.byteLength(jsBundle, "utf8") / 1024)} KB`);
  console.log("Per-section counts:");
  for (const s of sectionsWithCounts) {
    console.log(`  - ${s.id.padEnd(13)} : ${s.count}`);
  }
  console.log("Sanity checks:", badChecks);
}

main();
