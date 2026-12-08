(function () {
  "use strict";

  const I18N = {
    zh: {
      brandSub: "八方造物旅人志",
      navAtlas: "八方器物图鉴",
      navTome: "旅人详录",
      navWaystones: "联动传送门",
      navGithub: "GitHub 圣殿",
      langBtn: "EN / 中文",
      heroRubric: "CHAPTER I · 旅人序章 · 器物与灵智之卷",
      heroEpithet: "原生器物与智能体之旅人",
      heroManifesto:
        "以零依赖原生框架铸器，以真实状态驱动灵智同行——游历于 macOS 桌面交互与 AI 智能体疆域的独立造物者。每一件作品皆追求轻盈、克制与开箱即用的直觉体验。",
      ctaAtlas: "✦ 踏入八方器物图鉴",
      ctaGithub: "前往 GitHub 主页 (@PoetHeart)",
      atlasEyebrow: "OCTOPATH ATLAS · 器物纹章地图",
      atlasTitle: "八方造物 · 旅人纹章录",
      atlasSub: "点击任意纹章盾牌，展开该作品的固有能力、实时发行版本与直达下载传送门",
      statLang: "主语言",
      statRealm: "运行疆域",
      statVersion: "当前版本",
      statStars: "开源契约",
      waystoneEyebrow: "REALM WAYSTONES · 联动导流传送门",
      waystoneTitle: "双向传送 · 即刻启程",
      waystoneSub: "从主站直达安装包、在线应用与开源代码库",
      ws1Sub: "LATEST MAC RELEASE",
      ws1Title: "下载 Transter 实时翻译 (.dmg)",
      ws1Desc: "0.22 秒零录屏悬停查词、⌘⇧T 屏幕区域实时覆盖翻译与系统音频流式双语字幕。",
      ws1Go: "直达 GitHub Releases 下载 →",
      ws2Sub: "LATEST MAC RELEASE",
      ws2Title: "下载 MacIsland 灵动岛分屏 (.dmg)",
      ws2Desc: "拖拽窗口至屏幕顶部即刻预览分屏，菜单栏三合一电量·Wi-Fi·音量图标与蓝牙控制面板。",
      ws2Go: "直达 GitHub Releases 下载 →",
      ws3Sub: "GITHUB SANCTUARY",
      ws3Title: "访问 Evan Wei 的 GitHub 圣殿",
      ws3Desc: "查阅全部开源源码、Swift 6 严格并发架构设计、版本演进日志与提交Issue反馈。",
      ws3Go: "前往 github.com/PoetHeart →",
      footerText: "铸造者：Evan Wei (@PoetHeart) · 原生 macOS 器物与智能体交互 · 基于 GitHub Pages 驱动"
    },
    en: {
      brandSub: "Chronicles of Native Craft",
      navAtlas: "Crest Atlas",
      navTome: "Chronicle Tome",
      navWaystones: "Waystones",
      navGithub: "GitHub Sanctuary",
      langBtn: "中文 / EN",
      heroRubric: "CHAPTER I · THE ARTIFICER'S CHRONICLE",
      heroEpithet: "Traveler of Native Craft & Arcane Agents",
      heroManifesto:
        "Forging zero-bloat native macOS instruments and state-grounded AI companions across uncharted realms. Every creation is crafted for low-latency responsiveness, strict concurrency safety, and effortless daily flow.",
      ctaAtlas: "✦ Enter the Crest Atlas",
      ctaGithub: "Visit GitHub (@PoetHeart)",
      atlasEyebrow: "OCTOPATH ATLAS · PATHS OF CREATION",
      atlasTitle: "Crests of the Five Creations",
      atlasSub: "Select any sculpted crest medallion to inspect its Path Actions, live release version, and direct download portals",
      statLang: "Discipline",
      statRealm: "Realm",
      statVersion: "Release",
      statStars: "License",
      waystoneEyebrow: "REALM WAYSTONES · DIRECT PORTALS",
      waystoneTitle: "Cross-Realm Waystones",
      waystoneSub: "Jump directly to prebuilt Mac installers, live web tools, and source repositories",
      ws1Sub: "LATEST MAC RELEASE",
      ws1Title: "Download Transter for Mac (.dmg)",
      ws1Desc: "0.22s zero-recording hover word lookup, ⌘⇧T live screen-region overlay, and streaming system-audio bilingual subtitles.",
      ws1Go: "Go to Latest Release →",
      ws2Sub: "LATEST MAC RELEASE",
      ws2Title: "Download MacIsland for Mac (.dmg)",
      ws2Desc: "Top-edge notch window snapping with live preview, 3-in-1 battery/Wi-Fi/volume menu icon, and native Bluetooth control.",
      ws2Go: "Go to Latest Release →",
      ws3Sub: "GITHUB SANCTUARY",
      ws3Title: "Explore Evan Wei on GitHub",
      ws3Desc: "Browse full open-source repositories, Swift 6 concurrency architectures, changelogs, and issue trackers.",
      ws3Go: "Open github.com/PoetHeart →",
      footerText: "Crafted by Evan Wei (@PoetHeart) · Native macOS Utilities & Interactive AI Agents"
    }
  };

  const PROJECTS = [
    {
      id: "transter",
      repo: "transter",
      portrait: "assets/crest-transter.jpg",
      lang: "Swift 6",
      realm: "macOS 15+ (arm64)",
      defaultVersion: "v1.0.0",
      defaultStars: "MIT License",
      tags: ["Swift 6", "ScreenCaptureKit", "Vision OCR", "AXUIElement", "SpeechAnalyzer", "Ollama / LLM"],
      zh: {
        name: "Transter",
        job: "译言学者 · Scholar",
        brief: "菜单栏实时屏幕与音频翻译",
        tagline: "macOS 菜单栏实时屏幕与系统音频双语翻译工具",
        lore: "「驻足词句之上不过须臾，异邦之言便化作耳畔与眼前的母语低语，且不惊动任何录屏印记。」",
        highlights: [
          "全局悬停即指即译：0.22 秒极速响应，优先通过 AXUIElement 零录屏读取控件文本，图片与视频自动无缝回退双语 Vision OCR，支持按住 ⌘ 就地翻译整行。",
          "屏幕区域实时覆盖（⌘⇧T）：支持原位覆盖与选区旁防遮挡卡片两种布局，帧序号去重 + 9×8 感知哈希让静态画面接近 0% CPU 占用。",
          "系统音频流式双语字幕 + 双引擎：直接内录扬声器/耳机输出生成悬浮黄白双语字幕；内置 Apple 离线翻译与本地 Ollama / OpenAI / DeepSeek 无缝回退。"
        ],
        primaryLabel: "✦ 下载 Mac 安装包 (.dmg)",
        primaryUrl: "https://github.com/PoetHeart/transter/releases/latest",
        secondaryLabel: "◈ 查阅 GitHub 仓库与文档",
        secondaryUrl: "https://github.com/PoetHeart/transter"
      },
      en: {
        name: "Transter",
        job: "Scholar of Tongues",
        brief: "Live Screen & Audio Translator",
        tagline: "Real-Time Hover Word, Screen-Region & System-Audio Bilingual Translator for macOS",
        lore: "\"Pause upon any foreign glyph for a heartbeat, and meaning unfolds cleanly in place—without waking a single recording indicator.\"",
        highlights: [
          "0.22s Hybrid Hover Lookup: Extracts native UI text via AXUIElement with zero screen-recording dot, falling back to bilingual Vision OCR for images/canvas; hold ⌘ for full-line translation.",
          "Live Screen-Region Overlay (⌘⇧T): In-place or adaptive side-card layout powered by persistent SCStream deduplication and 9×8 dHash (~0% CPU on static frames).",
          "Streaming System-Audio Subtitles & Dual Engines: Captures speaker output directly into floating bilingual subtitles; pairs Apple on-device translation with local Ollama / OpenAI / DeepSeek."
        ],
        primaryLabel: "✦ Download Mac Installer (.dmg)",
        primaryUrl: "https://github.com/PoetHeart/transter/releases/latest",
        secondaryLabel: "◈ View Repository & Architecture",
        secondaryUrl: "https://github.com/PoetHeart/transter"
      }
    },
    {
      id: "macisland",
      repo: "MacIsland",
      portrait: "assets/crest-macisland.jpg",
      lang: "Swift",
      realm: "macOS 14+ (Universal)",
      defaultVersion: "v0.7.0",
      defaultStars: "MIT License",
      tags: ["Swift", "SwiftUI", "AppKit", "Dynamic Island", "CoreWLAN", "IOBluetooth"],
      zh: {
        name: "MacIsland",
        job: "星盘领航 · Navigator",
        brief: "灵动岛分屏与原生连接面板",
        tagline: "屏幕顶部灵动岛窗口整理栏 · 三合一状态图标与无线连接控制",
        lore: "「将散乱的视窗牵引至天穹边缘，风向、雷电与声息皆凝聚于方寸星盘之中。」",
        highlights: [
          "顶部灵动岛分屏：拖动窗口标题栏至刘海或屏幕顶部中央即展开整理栏，松手前实时预览左半屏、居中或右半屏布局，再次点击一键还原原始尺寸。",
          "三合一动态菜单栏图标：一个图标同时呈现外圈电量弧线（含充放电状态）、中间 Wi-Fi 信号强度与底部输出音量亮点。",
          "原生无线连接面板：左键即开原生面板，直接开关 Wi-Fi 或一键连接/断开已配对蓝牙外设（断开键鼠前带安全防误触确认）。"
        ],
        primaryLabel: "✦ 下载 Mac 通用版 (.dmg)",
        primaryUrl: "https://github.com/PoetHeart/MacIsland/releases/latest",
        secondaryLabel: "◈ 查阅 GitHub 仓库源码",
        secondaryUrl: "https://github.com/PoetHeart/MacIsland"
      },
      en: {
        name: "MacIsland",
        job: "Astrolabe Navigator",
        brief: "Notch Window Snap & Connectivity",
        tagline: "Dynamic Island Window Snapping, Trio Status Icon & Native Wi-Fi / Bluetooth Panel",
        lore: "\"Draw any wandering window toward the celestial ridge to snap it into harmony, while battery, wind, and chime converge in a single sigil.\"",
        highlights: [
          "Top-Edge Island Window Snapping: Drag or hover near the notch/top screen edge to snap left, center, right, or maximize with live ghost preview and one-click restore.",
          "3-in-1 Adaptive Menu Bar Sigil: Encodes battery ring & charging state, Wi-Fi signal strength, and output volume dots inside one crisp dark/light-aware icon.",
          "Native Connectivity Control: Left-click to toggle Wi-Fi or connect/disconnect paired Bluetooth devices with confirmation guards for active mice and keyboards."
        ],
        primaryLabel: "✦ Download Universal DMG",
        primaryUrl: "https://github.com/PoetHeart/MacIsland/releases/latest",
        secondaryLabel: "◈ View GitHub Repository",
        secondaryUrl: "https://github.com/PoetHeart/MacIsland"
      }
    },
    {
      id: "farmguard",
      repo: "farmguard-stardew",
      portrait: "assets/crest-farmguard.jpg",
      lang: "C# & Python",
      realm: "Stardew 1.6 (SMAPI 4)",
      defaultVersion: "v1.0.0",
      defaultStars: "MIT License",
      tags: ["C#", "Python", "SMAPI 4.x", "LLM Agent", "World-State Grounding", "DeepSeek / OpenAI"],
      zh: {
        name: "FarmGuard",
        job: "丰饶守望 · Warden",
        brief: "星露谷状态驱动 AI 伙伴",
        tagline: "大肥鱼 ×《星露谷物语 1.6》真实存档状态校验 LLM 共斗队友 Mod",
        lore: "「真正的同行者从不凭空臆断——她知晓谷仓的余粮、商铺的晨昏，也愿陪你深入幽暗矿脉。」",
        highlights: [
          "真实存档状态锚定：C# Mod 实时提取作物、动物、机器、箱子与商店营业快照交由 Python 大脑规划，彻底杜绝大模型脱离存档胡乱承诺。",
          "双重前置条件校验与自愈：每个动作执行前严格核验金币、库存与营业时间；若校验未通过自动把失败原因交回模型重规划，仍不满足则优雅汇报原因。",
          "全天候农场与冒险协力：支持自主农耕收纳、畜牧照料、机器白名单自动补料、蓝鲸海钓增益与矿洞战斗随行护航。"
        ],
        primaryLabel: "✦ 下载 v1.0.0 开箱即用版",
        primaryUrl: "https://github.com/PoetHeart/farmguard-stardew/releases/latest",
        secondaryLabel: "◈ 查阅架构与 Mod 源码",
        secondaryUrl: "https://github.com/PoetHeart/farmguard-stardew"
      },
      en: {
        name: "FarmGuard",
        job: "Warden of Harvest",
        brief: "State-Grounded Stardew AI Mod",
        tagline: "World-State Grounded LLM Co-Op Companion Mod for Stardew Valley 1.6",
        lore: "\"A true companion never hallucinates a harvest—she reads the granary ledger, respects shop hours, and guards your lantern in the mines.\"",
        highlights: [
          "Live Save-State Grounding: C# SMAPI mod streams structured snapshots of crops, livestock, chests, and shop state to a Python planning brain.",
          "Precondition Verification & Retry Loop: Validates gold, inventory, and store hours before executing actions, feeding rejection reasons back for one self-healing retry.",
          "Autonomous Homestead & Escort: Handles farming, animal care, whitelist machine refilling, blue-whale fishing buffs, and mine combat escort."
        ],
        primaryLabel: "✦ Download v1.0.0 Release",
        primaryUrl: "https://github.com/PoetHeart/farmguard-stardew/releases/latest",
        secondaryLabel: "◈ View Mod & Brain Source",
        secondaryUrl: "https://github.com/PoetHeart/farmguard-stardew"
      }
    },
    {
      id: "gpt-assistant",
      repo: "GPT-Assistant",
      portrait: "assets/crest-dragon.jpg",
      lang: "Swift",
      realm: "macOS Native (60fps)",
      defaultVersion: "3 Editions",
      defaultStars: "Scoped MIT",
      tags: ["Swift", "Core Animation", "Retina Sprite Atlas", "Codex Monitor", "60fps Zero-Drop"],
      zh: {
        name: "GPT-Assistant",
        job: "龙裔机关 · Artificer",
        brief: "Codex 状态联动小龙娘桌宠",
        tagline: "跟随 Codex 工作状态实时互动的 macOS 60fps 原生小龙娘桌面伴侣",
        lore: "「炉火旁的小龙娘随你的思绪一同敲击机关；当你停笔沉吟，她便托腮抬眼静候佳音。」",
        highlights: [
          "Codex 任务状态实时感知：AI 编码执行期间持续专注敲键，等待你确认回答时托腮抬眼凝视，闲暇时自然眨眼漫步。",
          "三形态 × 30 组高清动作：提供原版、舰装版与 Q 版三套独立应用，按 Retina 2× 物理像素点对点导出图集并结合部件去重与光流补帧。",
          "极致流畅帧率与低内存：基于 Core Animation 分层动态帧率驱动，实测窗口回调稳定 16.67ms（60fps 零丢帧），舰装版常驻内存仅 ~108 MiB。"
        ],
        primaryLabel: "✦ 前往仓库获取三形态应用",
        primaryUrl: "https://github.com/PoetHeart/GPT-Assistant",
        secondaryLabel: "◈ 查看图集工具与实测数据",
        secondaryUrl: "https://github.com/PoetHeart/GPT-Assistant#readme"
      },
      en: {
        name: "GPT-Assistant",
        job: "Dragon-Kin Artificer",
        brief: "Codex-Aware macOS Companion",
        tagline: "60fps Native macOS Dragon-Maiden Companion Synced with Live Codex Activity",
        lore: "\"Beside the alchemist's desk she types in rhythm with active tasks, resting her chin to look up the moment your counsel is awaited.\"",
        highlights: [
          "Live Codex State Awareness: Types energetically while tasks run, rests her chin awaiting your prompt reply, and wanders or blinks gently while idle.",
          "Three Editions × 30 Retina Animations: Ships Original, Fleet-Rig, and Chibi Q apps backed by deduplicated 2× Retina sprite atlases and optical-flow interpolation.",
          "Locked 60fps Core Animation Engine: Measured 16.67ms median frame interval with zero dropped frames and ~108–157 MiB RSS footprint."
        ],
        primaryLabel: "✦ Open GitHub Repository",
        primaryUrl: "https://github.com/PoetHeart/GPT-Assistant",
        secondaryLabel: "◈ Read Performance Benchmarks",
        secondaryUrl: "https://github.com/PoetHeart/GPT-Assistant#readme"
      }
    },
    {
      id: "501busweb",
      repo: "501busweb",
      portrait: "assets/crest-harbor.jpg",
      lang: "JavaScript",
      realm: "Web Live App",
      defaultVersion: "Live Web",
      defaultStars: "MIT License",
      tags: ["Vanilla JS", "DATA.GOV.HK API", "Citybus B3A", "Zero-Dependency", "Mobile Ready"],
      zh: {
        name: "501busweb",
        job: "港湾驿使 · Wayfarer",
        brief: "城巴 B3A 深圳湾实时看板",
        tagline: "香港城巴 B3A（山景邨 → 深圳湾口岸）零依赖实时到站预测看板",
        lore: "「跨海长桥与口岸驿站之间，分秒皆有据可循，令每一次启程从容不迫。」",
        highlights: [
          "官方实时 ETA 直连：无需密钥与第三方框架，直接读取香港政府开放数据平台（DATA.GOV.HK / 城巴官方接口）接下来三班车实时到站分钟数。",
          "贴心通勤交互：全线站点搜索、自动记忆上次乘车站、一键跳转 Google 地图站牌定位，每 30 秒自动刷新并具备数据过期与断网提示。",
          "即点即用跨端适配：已在 GitHub Pages 部署在线版，手机与桌面浏览器均可秒开查看。"
        ],
        primaryLabel: "✦ 在线打开实时到站看板",
        primaryUrl: "https://poetheart.github.io/501busweb/",
        secondaryLabel: "◈ 查阅 GitHub 仓库源码",
        secondaryUrl: "https://github.com/PoetHeart/501busweb"
      },
      en: {
        name: "501busweb",
        job: "Harbor Wayfarer",
        brief: "Citybus B3A Live ETA Board",
        tagline: "Zero-Dependency Real-Time Arrival Board for Hong Kong Citybus B3A to Shenzhen Bay",
        lore: "\"Across misty harbor bridges and border post stations, every approaching carriage is tracked to the minute.\"",
        highlights: [
          "Official Live Government ETA Feed: Queries Hong Kong DATA.GOV.HK / Citybus real-time APIs directly in the browser with zero API keys or build steps.",
          "Commuter-First UX: Full-route stop search, persistent favorite stop memory, Google Maps stop pin links, 30s auto-refresh, and stale-data warnings.",
          "Instant Web Access: Hosted live on GitHub Pages with responsive mobile and desktop layouts."
        ],
        primaryLabel: "✦ Launch Live ETA Web App",
        primaryUrl: "https://poetheart.github.io/501busweb/",
        secondaryLabel: "◈ View GitHub Repository",
        secondaryUrl: "https://github.com/PoetHeart/501busweb"
      }
    }
  ];

  let currentLang = "zh";
  let activeId = "transter";
  const liveMeta = {};

  const crestGridEl = document.getElementById("crest-grid");
  const langBtnEl = document.getElementById("lang-toggle");

  /* Baroque Scalloped Octopath Shield SVG Template */
  function buildShieldSVG(project, idx) {
    const clipId = "shield-clip-" + idx;
    const gradId = "brass-grad-" + idx;
    const innerGradId = "inner-rim-" + idx;
    /* Classic Octopath scalloped baroque shield path in 220x280 viewBox */
    const outerPath =
      "M 110 6 " +
      "C 134 6, 152 15, 166 26 " +
      "C 178 19, 194 22, 206 34 " +
      "C 202 52, 204 72, 212 90 " +
      "L 212 192 " +
      "C 204 208, 201 225, 205 240 " +
      "C 188 249, 168 255, 148 263 " +
      "C 132 269, 120 273, 110 276 " +
      "C 100 273, 88 269, 72 263 " +
      "C 52 255, 32 249, 15 240 " +
      "C 19 225, 16 208, 8 192 " +
      "L 8 90 " +
      "C 16 72, 18 52, 14 34 " +
      "C 26 22, 42 19, 54 26 " +
      "C 68 15, 86 6, 110 6 Z";

    const innerPath =
      "M 110 15 " +
      "C 131 15, 148 23, 161 33 " +
      "C 172 28, 185 30, 196 40 " +
      "C 193 56, 195 75, 202 92 " +
      "L 202 189 " +
      "C 195 205, 192 220, 195 233 " +
      "C 180 241, 162 247, 144 254 " +
      "C 129 260, 119 264, 110 267 " +
      "C 101 264, 91 260, 76 254 " +
      "C 58 247, 40 241, 25 233 " +
      "C 28 220, 25 205, 18 189 " +
      "L 18 92 " +
      "C 25 75, 27 56, 24 40 " +
      "C 35 30, 48 28, 59 33 " +
      "C 72 23, 89 15, 110 15 Z";

    return `
      <svg class="crest-svg" viewBox="0 0 220 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f2deb0"/>
            <stop offset="28%" stop-color="#b89047"/>
            <stop offset="55%" stop-color="#e5c888"/>
            <stop offset="82%" stop-color="#7c5b22"/>
            <stop offset="100%" stop-color="#cfa75c"/>
          </linearGradient>
          <linearGradient id="${innerGradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3b2d1d"/>
            <stop offset="50%" stop-color="#6e532b"/>
            <stop offset="100%" stop-color="#271d12"/>
          </linearGradient>
          <clipPath id="${clipId}">
            <path d="${innerPath}"/>
          </clipPath>
        </defs>
        <path d="${outerPath}" fill="url(#${gradId})" stroke="#2a1e11" stroke-width="2.2"/>
        <path d="${innerPath}" fill="#1b1510" stroke="url(#${innerGradId})" stroke-width="3"/>
        <g clip-path="url(#${clipId})">
          <image href="${project.portrait}" x="8" y="10" width="204" height="262" preserveAspectRatio="xMidYMid slice"/>
          <rect x="8" y="10" width="204" height="262" fill="url(#vignette-overlay)" opacity="0.24"/>
        </g>
        <path d="${innerPath}" fill="none" stroke="#f5e3b8" stroke-opacity="0.48" stroke-width="1.1"/>
      </svg>
    `;
  }

  function renderCrests() {
    crestGridEl.innerHTML = PROJECTS.map((p, idx) => {
      const copy = p[currentLang];
      const isActive = p.id === activeId;
      return `
        <button
          type="button"
          class="crest-item ${isActive ? "is-active" : ""}"
          data-project="${p.id}"
          aria-pressed="${isActive}"
        >
          <div class="crest-shield-wrap">
            <span class="crest-job-ribbon">${copy.job}</span>
            ${buildShieldSVG(p, idx)}
          </div>
          <div class="hex-nameplate">
            <svg class="hex-border-svg" viewBox="0 0 200 44" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="16,2 184,2 198,22 184,42 16,42 2,22"/>
            </svg>
            <span class="hex-nameplate-label">${copy.name}</span>
            <span class="hex-caret">▾</span>
          </div>
          <span class="crest-brief">${copy.brief}</span>
        </button>
      `;
    }).join("");

    crestGridEl.querySelectorAll(".crest-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project");
        selectProject(id, true);
      });
    });
  }

  function renderTome() {
    const project = PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];
    const copy = project[currentLang];
    const meta = liveMeta[project.repo] || {};

    document.getElementById("tome-portrait").src = project.portrait;
    document.getElementById("tome-portrait").alt = copy.name;
    document.getElementById("tome-job").textContent = copy.job;
    document.getElementById("tome-title").textContent = copy.name;
    document.getElementById("tome-tagline").textContent = copy.tagline;
    document.getElementById("tome-lore").textContent = copy.lore;

    document.getElementById("stat-lang-val").textContent = project.lang;
    document.getElementById("stat-realm-val").textContent = project.realm;
    document.getElementById("stat-ver-val").textContent = meta.version || project.defaultVersion;
    document.getElementById("stat-stars-val").textContent =
      typeof meta.stars === "number" && meta.stars > 0
        ? `${project.defaultStars} · ★ ${meta.stars}`
        : project.defaultStars;

    document.getElementById("tome-highlights").innerHTML = copy.highlights
      .map((line) => `<li>${line}</li>`)
      .join("");

    document.getElementById("tome-tags").innerHTML = project.tags
      .map((t) => `<span class="tome-tag">${t}</span>`)
      .join("");

    const primaryBtn = document.getElementById("tome-primary-btn");
    primaryBtn.textContent = copy.primaryLabel;
    primaryBtn.href = copy.primaryUrl;

    const secondaryBtn = document.getElementById("tome-secondary-btn");
    secondaryBtn.textContent = copy.secondaryLabel;
    secondaryBtn.href = copy.secondaryUrl;
  }

  function applyStaticTranslations() {
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function selectProject(id, scrollIntoViewOnMobile) {
    if (!PROJECTS.some((p) => p.id === id)) return;
    activeId = id;
    if (history.replaceState) {
      history.replaceState(null, "", "#" + id);
    }
    renderCrests();
    renderTome();
    if (scrollIntoViewOnMobile) {
      const tomeEl = document.getElementById("chronicle-tome");
      if (tomeEl) {
        const rect = tomeEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.78 || rect.bottom < 120) {
          tomeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    }
  }

  langBtnEl.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    applyStaticTranslations();
    renderCrests();
    renderTome();
  });

  /* Hydrate live star count & latest release tag from GitHub public API */
  async function hydrateFromGitHub() {
    try {
      const res = await fetch("https://api.github.com/users/PoetHeart/repos?per_page=30");
      if (!res.ok) return;
      const repos = await res.json();
      repos.forEach((r) => {
        liveMeta[r.name] = liveMeta[r.name] || {};
        liveMeta[r.name].stars = r.stargazers_count;
      });
      renderTome();
    } catch (_) {
      /* Graceful fallback to pre-baked metadata */
    }
  }

  /* Handle URL hash deep-linking (e.g. poetheart.github.io/#transter) */
  function checkHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    const matched = PROJECTS.find((p) => p.id === raw || p.repo.toLowerCase() === raw);
    if (matched) {
      activeId = matched.id;
      renderCrests();
      renderTome();
      setTimeout(() => {
        const el = document.getElementById("chronicle-tome");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }

  /* Subtle HD-2D Golden Ember Particle Drift */
  function initEmbers() {
    const canvas = document.getElementById("ember-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.7,
      vx: (Math.random() - 0.35) * 0.28,
      vy: -(Math.random() * 0.38 + 0.12),
      alpha: Math.random() * 0.55 + 0.18,
      phase: Math.random() * Math.PI * 2
    }));

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.02;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, `rgba(246, 217, 146, ${glowAlpha})`);
        grad.addColorStop(0.5, `rgba(214, 158, 72, ${glowAlpha * 0.45})`);
        grad.addColorStop(1, "rgba(214, 158, 72, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  applyStaticTranslations();
  renderCrests();
  renderTome();
  checkHashRoute();
  window.addEventListener("hashchange", checkHashRoute);
  hydrateFromGitHub();
  initEmbers();
})();
