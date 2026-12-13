(function () {
  "use strict";

  const I18N = {
    zh: {
      brandSub: "旅途与作品手记",
      navAtlas: "作品图鉴",
      navTome: "项目详情",
      navWaystones: "快捷下载",
      navGithub: "GitHub",
      langBtn: "EN / 中文",
      heroRubric: "FIELD NOTEBOOK · 旅途与作品手记",
      heroEpithet: "独立开发者 · macOS 应用与 AI 智能体",
      heroManifesto:
        "我在香港岭南大学读硕士，平时用 Swift 做 Mac 应用，也用 Python 和 C# 开发游戏里的 AI 队友。读英文时，我让译文跟着鼠标走。下矿前，我把农场交给大肥鱼。",
      ctaAtlas: "✦ 浏览作品图鉴",
      ctaGithub: "GitHub 主页 (@PoetHeart)",
      atlasEyebrow: "SELECTED WORKS · 作品图鉴",
      atlasTitle: "旅途作品录",
      atlasSub: "点击任意纹章卡片，查看项目详情、最新版本与下载链接",
      statLang: "技术栈",
      statRealm: "运行平台",
      statVersion: "版本",
      statStars: "开源协议",
      previewSectionTitle: "界面与动图预览 · APP PREVIEW",
      previewZoomHint: "点击放大查看高清界面",
      waystoneEyebrow: "QUICK ACCESS · 快捷入口",
      waystoneTitle: "常用下载与主页",
      waystoneSub: "直接获取最新 Mac 安装包，或前往 GitHub 查看全部源码",
      ws1Sub: "MACOS APP · DMG",
      ws1Title: "下载 Transter 实时翻译",
      ws1Desc: "悬停查词，按 ⌘⇧T 翻译屏幕选区，或把系统音频实时转成双语字幕。",
      ws1Go: "前往 Releases 下载 →",
      ws2Sub: "MACOS APP · DMG",
      ws2Title: "下载 MacIsland 灵动岛分屏",
      ws2Desc: "拖动窗口到屏幕顶部即刻预览分屏，菜单栏一个图标查看电量、Wi-Fi 与音量。",
      ws2Go: "前往 Releases 下载 →",
      ws3Sub: "GITHUB PROFILE",
      ws3Title: "前往 Alec 的 GitHub 主页",
      ws3Desc: "浏览全部开源仓库源码、版本更新记录，或通过 Issues 反馈使用问题。",
      ws3Go: "打开 github.com/PoetHeart →",
      footerText: "Alec (@PoetHeart) · 独立开发者 · macOS 应用与 AI 智能体"
    },
    en: {
      brandSub: "Field Notebook",
      navAtlas: "Works",
      navTome: "Details",
      navWaystones: "Downloads",
      navGithub: "GitHub",
      langBtn: "中文 / EN",
      heroRubric: "FIELD NOTEBOOK · SELECTED WORKS",
      heroEpithet: "Independent Developer · macOS & AI Agents",
      heroManifesto:
        "I’m a master’s student at Lingnan University in Hong Kong. I build Mac apps in Swift and AI teammates in Python and C#. Two of my projects help me read English documents and keep my Stardew Valley farm running while I explore the mines.",
      ctaAtlas: "✦ Browse Works",
      ctaGithub: "GitHub (@PoetHeart)",
      atlasEyebrow: "SELECTED WORKS · ARCHIVE",
      atlasTitle: "Works Along the Way",
      atlasSub: "Select any crest card to view project highlights, release version, and direct downloads",
      statLang: "Stack",
      statRealm: "Platform",
      statVersion: "Release",
      statStars: "License",
      previewSectionTitle: "APP UI & ANIMATED PREVIEW",
      previewZoomHint: "Click to enlarge",
      waystoneEyebrow: "QUICK ACCESS · DOWNLOADS",
      waystoneTitle: "Direct Downloads & GitHub",
      waystoneSub: "Grab the latest prebuilt Mac installers or browse full source code on GitHub",
      ws1Sub: "MACOS APP · DMG",
      ws1Title: "Download Transter for Mac",
      ws1Desc: "Look up words on hover, translate a screen region with ⌘⇧T, or watch a video with live bilingual subtitles.",
      ws1Go: "Go to Releases →",
      ws2Sub: "MACOS APP · DMG",
      ws2Title: "Download MacIsland for Mac",
      ws2Desc: "Drag windows to the top screen edge to snap with live preview, plus a 3-in-1 battery, Wi-Fi, and volume menu icon.",
      ws2Go: "Go to Releases →",
      ws3Sub: "GITHUB PROFILE",
      ws3Title: "Visit Alec on GitHub",
      ws3Desc: "Browse open-source repositories, release changelogs, and issue trackers.",
      ws3Go: "Open github.com/PoetHeart →",
      footerText: "Alec (@PoetHeart) · Independent Developer · macOS & AI Agents"
    }
  };

  const PROJECTS = [
    {
      id: "transter",
      repo: "transter",
      portrait: "assets/crest-transter.jpg?v=2",
      lang: "Swift 6",
      realm: "macOS 15+ (arm64)",
      defaultVersion: "v1.2.0",
      defaultStars: "MIT License",
      tags: ["Swift 6", "ScreenCaptureKit", "Vision OCR", "AXUIElement", "SpeechAnalyzer", "Ollama / LLM"],
      previews: [
        {
          src: "assets/previews/transter-overlays.jpg",
          isGif: false,
          zh: {
            tab: "三大实时浮层",
            caption: "悬停查词、⌘⇧T 选区翻译与系统音频双语字幕的界面示意"
          },
          en: {
            tab: "Live Overlays",
            caption: "Preview of word lookup, screen-region translation (⌘⇧T) and bilingual subtitles"
          }
        },
        {
          src: "assets/previews/transter-settings.jpg",
          isGif: false,
          zh: {
            tab: "原生设置与权限面板",
            caption: "macOS 原生引擎配置（内置 Ollama / OpenAI / DeepSeek 预设与连接测速）及「一键申请权限」引导窗口"
          },
          en: {
            tab: "Native Settings & Permissions",
            caption: "Native macOS engine settings (Ollama / OpenAI / DeepSeek presets with latency check) and guided permission checker"
          }
        }
      ],
      zh: {
        name: "Transter",
        job: "macOS 翻译工具",
        brief: "菜单栏实时屏幕与音频翻译",
        tagline: "macOS 菜单栏实时屏幕与系统音频双语翻译工具",
        lore: "把鼠标停在英文单词上就能看释义，框一块屏幕就能实时看译文，播视频或开会时屏幕底部直接出双语字幕。",
        highlights: [
          "默认悬停 0.22 秒后开始查词。Transter 优先通过辅助功能读取文字，遇到图片或视频时可用 Vision OCR 识别。",
          "按 ⌘⇧T 框选屏幕区域，让译文覆盖原文或显示在旁边。画面不变时，应用会跳过重复识别。",
          "系统音频可实时转写成双语字幕。翻译支持 Apple 离线引擎、本地 Ollama 和兼容 OpenAI 的服务。"
        ],
        primaryLabel: "✦ 下载 Mac 安装包 (.dmg)",
        primaryUrl: "https://github.com/PoetHeart/transter/releases/latest",
        secondaryLabel: "◈ 查看 GitHub 仓库",
        secondaryUrl: "https://github.com/PoetHeart/transter"
      },
      en: {
        name: "Transter",
        job: "macOS Translator",
        brief: "Live Screen & Audio Translator",
        tagline: "Word lookup, screen translation and live bilingual subtitles for macOS",
        lore: "Hover over any English word for an instant definition, frame any screen region for live translation, or turn speaker audio directly into floating bilingual subtitles.",
        highlights: [
          "Lookup starts after a default 0.22-second hover delay. Transter reads accessible text first and can use Vision OCR for images or video.",
          "Press ⌘⇧T to translate a region in place or alongside the original text. Unchanged frames skip repeat recognition.",
          "Transcribe system audio into live bilingual subtitles. Choose Apple’s offline translator, a local Ollama model, or an OpenAI-compatible service."
        ],
        primaryLabel: "✦ Download Mac Installer (.dmg)",
        primaryUrl: "https://github.com/PoetHeart/transter/releases/latest",
        secondaryLabel: "◈ View GitHub Repository",
        secondaryUrl: "https://github.com/PoetHeart/transter"
      }
    },
    {
      id: "farmguard",
      repo: "farmguard-stardew",
      portrait: "assets/crest-farmguard.jpg?v=2",
      lang: "C# & Python",
      realm: "Stardew 1.6 (SMAPI 4)",
      defaultVersion: "v1.0.0",
      defaultStars: "MIT License",
      tags: ["C#", "Python", "SMAPI 4.x", "Game Mod", "State Verification", "DeepSeek / OpenAI"],
      previews: [
        {
          src: "assets/previews/farmguard-anim.gif",
          isGif: true,
          zh: {
            tab: "四向行走与对话立绘",
            caption: "游戏内 HD 像素小人四向行走帧动画，以及大肥鱼四套对话表情立绘与采购应答示例"
          },
          en: {
            tab: "4-Way Walk & Portraits",
            caption: "In-game HD pixel companion 4-directional walk cycle alongside 4 dialogue expression portraits"
          }
        },
        {
          src: "assets/previews/farmguard-state.jpg",
          isGif: false,
          zh: {
            tab: "存档状态校验流程",
            caption: "C# Mod 导出存档实时快照 → Python 后端核对营业时间、金币与箱内库存 → 校验通过后执行，未通过则重试一次"
          },
          en: {
            tab: "Save-State Verification Flow",
            caption: "C# SMAPI snapshot extraction → Python precondition verification (shop hours, gold, chest items) → execution or one retry"
          }
        }
      ],
      zh: {
        name: "FarmGuard",
        job: "星露谷 AI 模组",
        brief: "星露谷存档驱动 AI 队友",
        tagline: "大肥鱼 ×《星露谷物语 1.6》基于真实存档状态校验的 AI 队友 Mod",
        lore: "比如你说「帮我买 20 个防风草种子」，她会先看当前存档里皮埃尔的店开没开门、金币够不够，校验通过才真正动手。",
        highlights: [
          "C# 模组采集作物、机器、箱子和商店的当前状态。Python 后端把状态摘要和玩家指令交给语言模型生成计划。",
          "执行购买前，后端核对营业时间、种子目录和金币。检查失败时，模型可以根据原因重新规划一次，仍不通过就跳过该动作。",
          "日常农活与出门随行：支持自动照料农作物与动物、按白名单给机器补料、海钓增益以及下矿战斗护航。"
        ],
        primaryLabel: "✦ 下载最新发行版 (.zip)",
        primaryUrl: "https://github.com/PoetHeart/farmguard-stardew/releases/latest",
        secondaryLabel: "◈ 查看 GitHub 仓库",
        secondaryUrl: "https://github.com/PoetHeart/farmguard-stardew"
      },
      en: {
        name: "FarmGuard",
        job: "Stardew AI Mod",
        brief: "Save-Grounded Stardew Companion",
        tagline: "Save-State Verified LLM Co-Op Companion Mod for Stardew Valley 1.6",
        lore: "Ask her to buy 20 parsnip seeds and she checks your actual save file first—whether Pierre's shop is open and whether you have enough gold—before acting.",
        highlights: [
          "A C# mod sends a snapshot of the farm and stores to a local Python service. A language model uses that snapshot and your request to plan actions.",
          "Before buying seeds, the service checks store hours, stock and available gold. The model gets one chance to revise an invalid action before it is skipped.",
          "Autonomous Farm Work & Escort: Helps tend crops and livestock, refills machines via configurable rules, grants fishing buffs, and escorts you in the mines."
        ],
        primaryLabel: "✦ Download Latest ZIP",
        primaryUrl: "https://github.com/PoetHeart/farmguard-stardew/releases/latest",
        secondaryLabel: "◈ View GitHub Repository",
        secondaryUrl: "https://github.com/PoetHeart/farmguard-stardew"
      }
    },
    {
      id: "macisland",
      repo: "MacIsland",
      portrait: "assets/crest-macisland.jpg?v=2",
      lang: "Swift",
      realm: "macOS 14+ (Universal)",
      defaultVersion: "v0.7.0",
      defaultStars: "MIT License",
      tags: ["Swift", "SwiftUI", "AppKit", "Window Snapping", "CoreWLAN", "IOBluetooth"],
      previews: [
        {
          src: "assets/previews/macisland-panel.jpg",
          isGif: false,
          zh: {
            tab: "原生连接与防误触面板",
            caption: "菜单栏三合一状态图标展开面板：直接开关 Wi-Fi、查看电量与音量，断开当前鼠标/键盘前自动弹出防误触确认"
          },
          en: {
            tab: "Connectivity & Safety Popover",
            caption: "Menu-bar trio icon popover with Wi-Fi toggle, battery/volume readout, and safety confirmation before disconnecting active mice/keyboards"
          }
        },
        {
          src: "assets/previews/macisland-snap.jpg",
          isGif: false,
          zh: {
            tab: "顶部灵动岛分屏栏",
            caption: "将窗口拖至刘海或屏幕顶部中央即展开整理栏，松手前实时预览左半屏、居中或右半屏布局"
          },
          en: {
            tab: "Top-Edge Island Snap Bar",
            caption: "Drag any window toward the notch or top screen edge to preview and snap left, center, right, or fullscreen"
          }
        }
      ],
      zh: {
        name: "MacIsland",
        job: "macOS 窗口与连接",
        brief: "灵动岛分屏与原生连接面板",
        tagline: "屏幕顶部灵动岛窗口整理栏 · 三合一状态图标与无线连接控制",
        lore: "把窗口拖到屏幕顶部即可分屏；菜单栏里一个图标就能查看电量、Wi-Fi 和音量，左键还能直接管理蓝牙设备。",
        highlights: [
          "顶部窗口整理栏：把窗口拖到刘海或屏幕顶部中央即展开布局栏，松手前可预览左半屏、居中或右半屏位置，再点一次即可恢复原尺寸。",
          "三合一动态状态图标：在菜单栏单个图标里同时呈现外圈电量弧线、中间 Wi-Fi 信号强度与底部音量亮点，自动适配深浅色菜单栏。",
          "原生连接控制面板：左键打开面板即可开关 Wi-Fi，或一键连接、断开已配对的蓝牙设备（断开鼠标和键盘前会先确认，防止误触）。"
        ],
        primaryLabel: "✦ 下载 Mac 通用版 (.dmg)",
        primaryUrl: "https://github.com/PoetHeart/MacIsland/releases/latest",
        secondaryLabel: "◈ 查看 GitHub 仓库",
        secondaryUrl: "https://github.com/PoetHeart/MacIsland"
      },
      en: {
        name: "MacIsland",
        job: "macOS Utility",
        brief: "Notch Window Snap & Connectivity",
        tagline: "Top-Edge Window Snapping, Trio Status Icon & Native Wi-Fi / Bluetooth Panel",
        lore: "Drag any window to the top of the screen to snap it into place. In the menu bar, one compact icon shows battery, Wi-Fi, and volume—with Bluetooth controls a click away.",
        highlights: [
          "Top-Edge Window Snapping: Drag or hover near the notch or top center to snap left, center, right, or maximize with live preview and one-click restore.",
          "3-in-1 Menu Bar Icon: Displays battery ring and charging state, Wi-Fi signal strength, and output volume dots in one adaptive icon.",
          "Native Connectivity Panel: Left-click to toggle Wi-Fi or connect/disconnect paired Bluetooth devices, with safety prompts before disconnecting active input devices."
        ],
        primaryLabel: "✦ Download Universal DMG",
        primaryUrl: "https://github.com/PoetHeart/MacIsland/releases/latest",
        secondaryLabel: "◈ View GitHub Repository",
        secondaryUrl: "https://github.com/PoetHeart/MacIsland"
      }
    },
    {
      id: "gpt-assistant",
      repo: "GPT-Assistant",
      portrait: "assets/crest-dragon.jpg?v=2",
      lang: "Swift",
      realm: "macOS (Apple Silicon)",
      defaultVersion: "3 Editions",
      defaultStars: "Scoped MIT",
      tags: ["Swift", "Core Animation", "Retina Sprite Atlas", "Codex Monitor"],
      previews: [
        {
          src: "assets/previews/gpt-action.gif",
          isGif: true,
          zh: {
            tab: "桌面实机动作演示",
            caption: "macOS 桌面悬浮实机动作演示：根据 Codex 任务状态在持续敲键、托腮等待与闲时互动之间平滑切换"
          },
          en: {
            tab: "Live Desktop Action",
            caption: "Live macOS floating companion transitioning smoothly between active typing, chin-resting input wait, and idle animations"
          }
        },
        {
          src: "assets/previews/gpt-three-editions.webp",
          isGif: false,
          zh: {
            tab: "原版 / 舰装 / Q 版三形态",
            caption: "仓库内置三套独立 macOS 应用（原版、舰装版、Q 版），均支持自由拖拽悬停与独立启动"
          },
          en: {
            tab: "Three Standalone Editions",
            caption: "Ships three standalone macOS apps—Original, Fleet-Rig, and Chibi Q—each supporting free desktop positioning"
          }
        },
        {
          src: "assets/previews/gpt-fleet-sheet.jpg",
          isGif: false,
          zh: {
            tab: "30 组高清动作图集",
            caption: "单形态完整 30 组 Retina 2× 动作规格总览（含 typing、waiting、review、reading、napping、tail-hug 等）"
          },
          en: {
            tab: "30 Retina Animations",
            caption: "Full 30-animation 2× Retina atlas specification including typing, waiting, review, reading, napping, and tail-hug"
          }
        }
      ],
      zh: {
        name: "GPT-Assistant",
        job: "macOS 桌面伴侣",
        brief: "跟随 Codex 状态的小龙娘桌宠",
        tagline: "跟随 Codex 工作状态切换动作的 macOS 桌宠",
        lore: "跑任务时持续认真敲键盘，停下来等你确认时托腮抬眼看着你，闲着的时候偶尔眨眼走动。",
        highlights: [
          "工作状态联动：自动感知本机 Codex 任务进度，把「执行中 / 等待回答 / 空闲待机」自然映射到桌面角色的动作节奏上。",
          "三套版本 × 30 组动作：提供原版、舰装版与 Q 版三个独立应用，均按 Retina 2× 物理像素导出高清图集并做部件级贴图去重。",
          "原版与舰装版的动画目标为 60 fps，Q 版使用逐帧精灵图。隐藏桌宠或屏幕休眠时会暂停动画。"
        ],
        primaryLabel: "✦ 前往仓库获取应用",
        primaryUrl: "https://github.com/PoetHeart/GPT-Assistant",
        secondaryLabel: "◈ 查看安装与动画说明",
        secondaryUrl: "https://github.com/PoetHeart/GPT-Assistant#readme"
      },
      en: {
        name: "GPT-Assistant",
        job: "Desktop Companion",
        brief: "Codex-Synced macOS Companion",
        tagline: "A macOS desktop pet that responds to Codex activity",
        lore: "Types away while tasks are running, rests her chin and looks up when waiting for your answer, and blinks or wanders quietly while idle.",
        highlights: [
          "Live Task Sync: Monitors local Codex state and maps active work, input-waiting, and idle moments into natural character animations.",
          "Three Editions × 30 Animations: Includes Original, Fleet, and Chibi Q standalone apps built on deduplicated 2× Retina sprite atlases.",
          "The Original and Fleet editions target 60 fps. The Chibi edition uses timed sprite frames. Animations pause when the pet is hidden or the display sleeps."
        ],
        primaryLabel: "✦ Open GitHub Repository",
        primaryUrl: "https://github.com/PoetHeart/GPT-Assistant",
        secondaryLabel: "◈ Setup & Animation Guide",
        secondaryUrl: "https://github.com/PoetHeart/GPT-Assistant#readme"
      }
    },
    {
      id: "501busweb",
      repo: "501busweb",
      portrait: "assets/crest-harbor.jpg?v=2",
      lang: "JavaScript",
      realm: "Web Live App",
      defaultVersion: "Live Web",
      defaultStars: "MIT License",
      tags: ["Vanilla JS", "DATA.GOV.HK API", "Citybus B3A", "Zero-Dependency", "Mobile Ready"],
      previews: [
        {
          src: "assets/previews/busweb-eta.jpg",
          isGif: false,
          zh: {
            tab: "实时三班车到站倒计时",
            caption: "直连香港政府开放数据 / 城巴官方 ETA 接口：左侧支持全线 15 站检索，右侧实时展示接下来三班车到站分钟数"
          },
          en: {
            tab: "Live 3-Bus ETA Countdown",
            caption: "Connected live to Hong Kong DATA.GOV.HK / Citybus APIs: full 15-stop search on the left and real-time arrival minutes for the next 3 buses"
          }
        },
        {
          src: "assets/previews/busweb-overview.jpg",
          isGif: false,
          zh: {
            tab: "过湾 BAYBOUND 主界面",
            caption: "零依赖纯前端页面，打开即显示香港时间（HKT）、路线方向与深圳湾大桥视觉卡片，每 30 秒自动刷新"
          },
          en: {
            tab: "Baybound Route Header",
            caption: "Zero-dependency frontend showing live HKT clock, B3A route header, and automatic 30-second refresh"
          }
        }
      ],
      zh: {
        name: "501busweb",
        job: "实时通勤网页",
        brief: "城巴 B3A 深圳湾实时到站看板",
        tagline: "香港城巴 B3A（山景邨 → 深圳湾口岸）零依赖实时到站预测看板",
        lore: "打开网页就能看所选车站接下来三班 B3A 还有几分钟到站，不用装依赖，也不用填任何 API 密钥。",
        highlights: [
          "直连官方实时接口：直接读取香港政府开放数据平台（DATA.GOV.HK / 城巴官方 ETA 接口），每 30 秒自动刷新并提示数据更新时间。",
          "顺手的通勤小细节：支持全线车站搜索、自动记住上次选过的上车站，并附带 Google 地图站牌位置一键跳转。",
          "手机与电脑即开即用：已部署在 GitHub Pages，出门前手机点开链接就能直接看班次。"
        ],
        primaryLabel: "✦ 在线打开实时到站看板",
        primaryUrl: "https://poetheart.github.io/501busweb/",
        secondaryLabel: "◈ 查看 GitHub 仓库",
        secondaryUrl: "https://github.com/PoetHeart/501busweb"
      },
      en: {
        name: "501busweb",
        job: "Live Transit Web",
        brief: "Citybus B3A Live ETA Board",
        tagline: "Zero-Dependency Real-Time Arrival Board for Hong Kong Citybus B3A to Shenzhen Bay",
        lore: "Open the page to check arrival minutes for the next three B3A buses at your stop—no dependencies to install and no API keys required.",
        highlights: [
          "Official Live ETA Feed: Queries Hong Kong DATA.GOV.HK / Citybus real-time APIs directly in the browser with 30-second auto-refresh.",
          "Practical Commuter Details: Full-route stop search, automatic last-selected stop memory, stale-data alerts, and Google Maps stop pin links.",
          "Instant Mobile & Desktop Access: Hosted on GitHub Pages so you can check upcoming buses right from your phone before heading out."
        ],
        primaryLabel: "✦ Open Live ETA Board",
        primaryUrl: "https://poetheart.github.io/501busweb/",
        secondaryLabel: "◈ View GitHub Repository",
        secondaryUrl: "https://github.com/PoetHeart/501busweb"
      }
    }
  ];

  let currentLang = "zh";
  let activeId = "transter";
  let activePreviewIdx = 0;
  const liveMeta = {};

  const crestGridEl = document.getElementById("crest-grid");
  const langBtnEl = document.getElementById("lang-toggle");

  /* Baroque Scalloped Octopath Shield SVG Template */
  function buildShieldSVG(project, idx) {
    const clipId = "shield-clip-" + idx;
    const gradId = "brass-grad-" + idx;
    const innerGradId = "inner-rim-" + idx;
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
    const meta = liveMeta[project.repo] ??= {};

    document.getElementById("tome-portrait").src = project.portrait;
    document.getElementById("tome-portrait").alt = copy.name;
    document.getElementById("tome-job").textContent = copy.job;
    document.getElementById("tome-title").textContent = copy.name;
    document.getElementById("tome-tagline").textContent = copy.tagline;
    document.getElementById("tome-lore").textContent = copy.lore;

    document.getElementById("stat-lang-val").textContent = project.lang;
    document.getElementById("stat-realm-val").textContent = project.realm;
    document.getElementById("stat-ver-val").textContent = meta.version || project.defaultVersion;
    if (copy.primaryUrl.endsWith("/releases/latest") && !meta.releaseRequested) {
      meta.releaseRequested = true;
      loadLatestRelease(project, meta);
    }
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

    renderPreviews(project);
  }

  function renderPreviews(project) {
    const slides = project.previews || [];
    if (!slides.length) return;
    if (activePreviewIdx >= slides.length) activePreviewIdx = 0;

    const tabsEl = document.getElementById("preview-tabs");
    tabsEl.innerHTML = slides
      .map((s, idx) => {
        const sc = s[currentLang];
        const isAct = idx === activePreviewIdx;
        const gifBadge = s.isGif ? '<span class="preview-gif-pill">GIF</span>' : "";
        return `<button type="button" class="preview-tab ${isAct ? "is-active" : ""}" data-pidx="${idx}" aria-pressed="${isAct}">${gifBadge}<span>${sc.tab}</span></button>`;
      })
      .join("");

    tabsEl.querySelectorAll(".preview-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePreviewIdx = Number(btn.getAttribute("data-pidx")) || 0;
        renderPreviews(project);
      });
    });

    const cur = slides[activePreviewIdx];
    const curCopy = cur[currentLang];
    const stageImg = document.getElementById("preview-stage-img");
    stageImg.src = cur.src;
    stageImg.alt = curCopy.tab;
    document.getElementById("preview-caption").textContent = curCopy.caption;

    const lb = document.getElementById("preview-lightbox");
    if (lb && !lb.hidden) {
      document.getElementById("lightbox-img").src = cur.src;
      document.getElementById("lightbox-img").alt = curCopy.tab;
      document.getElementById("lightbox-caption").textContent = curCopy.caption;
    }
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
    if (activeId !== id) {
      activePreviewIdx = 0;
    }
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
          tomeEl.scrollIntoView({ block: "start" });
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

  // Fetch once per viewed project. Never replace a different project's version
  // if the visitor switched cards while the request was in flight.
  async function loadLatestRelease(project, meta) {
    try {
      const response = await fetch(`https://api.github.com/repos/PoetHeart/${project.repo}/releases/latest`);
      if (!response.ok) return;
      const { tag_name } = await response.json();
      if (typeof tag_name !== "string" || !tag_name.trim()) return;
      meta.version = tag_name.trim();
      if (activeId === project.id) {
        document.getElementById("stat-ver-val").textContent = meta.version;
      }
    } catch {
      // The last known release and the direct GitHub download link still work.
    }
  }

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
      /* Graceful fallback to static metadata */
    }
  }

  function checkHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    const matched = PROJECTS.find((p) => p.id === raw || p.repo.toLowerCase() === raw);
    if (matched) {
      activeId = matched.id;
      activePreviewIdx = 0;
      renderCrests();
      renderTome();
      setTimeout(() => {
        const el = document.getElementById("chronicle-tome");
        if (el) el.scrollIntoView({ block: "start" });
      }, 150);
    }
  }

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

  /* Lightbox interactions */
  function initLightbox() {
    const trigger = document.getElementById("preview-zoom-trigger");
    const lb = document.getElementById("preview-lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    if (!trigger || !lb || !closeBtn) return;

    function openLightbox() {
      const project = PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];
      const cur = (project.previews || [])[activePreviewIdx];
      if (!cur) return;
      const curCopy = cur[currentLang];
      document.getElementById("lightbox-img").src = cur.src;
      document.getElementById("lightbox-img").alt = curCopy.tab;
      document.getElementById("lightbox-caption").textContent = curCopy.caption;
      lb.hidden = false;
    }

    function closeLightbox() {
      lb.hidden = true;
    }

    trigger.addEventListener("click", openLightbox);
    closeBtn.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    window.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const project = PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];
        const len = (project.previews || []).length;
        if (len > 1) {
          activePreviewIdx = (activePreviewIdx + (e.key === "ArrowRight" ? 1 : len - 1)) % len;
          renderPreviews(project);
        }
      }
    });
  }

  applyStaticTranslations();
  renderCrests();
  renderTome();
  initLightbox();
  checkHashRoute();
  window.addEventListener("hashchange", checkHashRoute);
  hydrateFromGitHub();
  initEmbers();
})();
