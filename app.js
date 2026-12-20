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
      about: "关于我",
      heroEpithet: "独立开发者\u00a0· macOS 应用与 AI 智能体",
      heroManifesto:
        "我在香港岭南大学读硕士，平时用 Swift 做 Mac 应用，也用 Python 和 C# 开发游戏里的 AI 队友。读英文时，我让译文跟着鼠标走。下矿前，我把农场交给大肥鱼。",
      ctaAtlas: "浏览作品图鉴",
      ctaGithub: "GitHub 主页",
      atlasEyebrow: "SELECTED WORKS · 作品图鉴",
      atlasTitle: "旅途作品录",
      atlasSub: "点击任意纹章卡片，查看项目详情、最新版本与下载链接",
      statLang: "技术栈",
      statRealm: "运行平台",
      statVersion: "版本",
      statStars: "开源协议",
      previewSectionTitle: "项目预览 · PREVIEW",
      previewZoomHint: "点击放大",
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
      about: "About me",
      heroEpithet: "Independent Developer\u00a0· macOS & AI Agents",
      heroManifesto:
        "I’m a master’s student at Lingnan University in Hong Kong. I build Mac apps in Swift and AI teammates in Python and C#. Two of my projects help me read English documents and keep my Stardew Valley farm running while I explore the mines.",
      ctaAtlas: "Browse Works",
      ctaGithub: "GitHub",
      atlasEyebrow: "SELECTED WORKS · ARCHIVE",
      atlasTitle: "Works Along the Way",
      atlasSub: "Select any crest card to view project highlights, release version, and direct downloads",
      statLang: "Stack",
      statRealm: "Platform",
      statVersion: "Release",
      statStars: "License",
      previewSectionTitle: "PROJECT PREVIEWS",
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
          src: "assets/previews/plates/transter.svg",
          illustrated: true,
          zh: { tab: "场景示意", caption: "把鼠标移到 kingfisher 上查看「翠鸟」的释义。下方同时展示双语字幕的排版。" },
          en: { tab: "Illustration", caption: "Hover over “kingfisher” to look it up. The two lines below illustrate the bilingual subtitle layout." }
        },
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
          src: "assets/previews/plates/farmguard.svg",
          illustrated: true,
          zh: { tab: "场景示意", caption: "大肥鱼在农场散步，接到采购请求后核对店铺营业时间和种子价格。场景与对话为示意，角色动作取自项目图集。" },
          en: { tab: "Illustration", caption: "A walk to the farm shop and an example seed order. The walk cycle and portrait come from FarmGuard." }
        },
        {
          src: "assets/previews/farmguard-anim.gif",
          isGif: true,
          zh: {
            tab: "四向行走与对话立绘",
            caption: "大肥鱼的四向行走帧、四套对话表情和采购应答示例。"
          },
          en: {
            tab: "4-Way Walk & Portraits",
            caption: "FarmGuard’s four-direction walk cycle and four dialogue portraits."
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
          src: "assets/previews/plates/macisland.svg",
          illustrated: true,
          zh: { tab: "场景示意", caption: "把窗口拖到屏幕顶部，选中左半屏，松手后窗口贴合左侧。" },
          en: { tab: "Illustration", caption: "Drag a window to the top edge, choose the left half, then release to snap it into place." }
        },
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
          src: "assets/previews/plates/gpt-assistant.svg",
          illustrated: true,
          zh: { tab: "场景示意", caption: "Codex 开始工作时，桌宠跟着敲键。动作沿用 Q 版原始图集与帧时长。" },
          en: { tab: "Illustration", caption: "The companion types while Codex works. This uses the original Chibi animation frames and timing." }
        },
        {
          src: "assets/previews/gpt-action.gif",
          isGif: true,
          zh: {
            tab: "桌宠动作合集",
            caption: "项目原始动作合集，展示敲键、等待与闲时互动等动作。"
          },
          en: {
            tab: "Animation gallery",
            caption: "Original animation sheet with typing, waiting and idle poses."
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
          src: "assets/previews/plates/501busweb.svg",
          illustrated: true,
          zh: { tab: "场景示意", caption: "B3A 开往深圳湾口岸。图中的三班到站时间为示例，实时数据请打开看板查看。" },
          en: { tab: "Illustration", caption: "Three sample arrivals on the B3A route to Shenzhen Bay Port. Open the board for current estimates." }
        },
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

  const motionBtn = document.getElementById("motion-toggle");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let userPaused = false;
  try { userPaused = localStorage.getItem("alec-still") === "yes"; } catch {}
  const updateSky = startSky(document.getElementById("sky"));
  const isStill = () => userPaused || reduced.matches;

  function syncMotion() {
    const paused = isStill();
    document.documentElement.toggleAttribute("data-still", paused);
    const label = currentLang === "zh"
      ? (paused ? "播放动效" : "暂停动效")
      : (paused ? "Play animations" : "Pause animations");
    motionBtn.title = label;
    motionBtn.setAttribute("aria-label", label);
    document.querySelector(".hero-art-backdrop").setAttribute("aria-label",
      currentLang === "zh" ? "晨光照亮云海和山城上空的金色法阵，黄色列车驶过高架桥" : "A yellow train crosses the clouds at sunrise beneath a golden ring above the mountain city");
    document.getElementById("preview-zoom-trigger").setAttribute("aria-label", currentLang === "zh" ? "放大预览" : "Enlarge preview");
    document.getElementById("lightbox-close").setAttribute("aria-label", currentLang === "zh" ? "关闭" : "Close");
    updateSky(paused);
  }

  function refreshMotion() {
    syncMotion();
    if (isStill()) {
      document.querySelectorAll(".tome-right, #tome-portrait, #preview-stage-img").forEach((element) => {
        element.getAnimations?.().forEach((animation) => animation.cancel());
      });
    }
    renderPreviews(PROJECTS.find((p) => p.id === activeId));
  }

  motionBtn.addEventListener("click", () => {
    userPaused = !userPaused;
    try { localStorage.setItem("alec-still", userPaused ? "yes" : "no"); } catch {}
    refreshMotion();
  });
  reduced.addEventListener?.("change", refreshMotion);

  const route = document.querySelector(".atlas-route");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!isStill()) route.classList.add("tracing");
    });
    observer.observe(route);
  }

  /* Project shields on the atlas */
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
          <linearGradient id="shine-${idx}">
            <stop stop-color="#fff4d2" stop-opacity="0"/>
            <stop offset=".58" stop-color="#fff4d2" stop-opacity=".42"/>
            <stop offset="1" stop-color="#fff4d2" stop-opacity="0"/>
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
          <g class="glint">
            <rect width="103" height="280" transform="skewX(-19)" fill="url(#shine-${idx})"/>
          </g>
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

  function renderLicense(project, meta) {
    document.getElementById("stat-stars-val").textContent =
      typeof meta.stars === "number" && meta.stars > 0
        ? `${project.defaultStars} · ★ ${meta.stars}`
        : project.defaultStars;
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
    renderLicense(project, meta);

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

  // Each illustration has a composed still frame. Legacy GIFs have no pause
  // control, so use the browser's default frame for the still view.
  const posters = new Map();
  function showSlide(image, slide) {
    const still = isStill();
    // Separate the cache entries so the lightbox cannot inherit a running SVG.
    const source = slide.src + (still && slide.illustrated ? "?view=static#still" : "");
    const key = source + (still && slide.isGif ? "#poster" : "");
    if (image.dataset.slide === key) return;
    image.dataset.slide = key;
    image.onload = null;
    if (still && slide.isGif && !posters.has(source)) {
      image.onload = () => {
        if (image.dataset.slide !== key) return;
        image.onload = null;
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        canvas.getContext("2d").drawImage(image, 0, 0);
        posters.set(source, canvas.toDataURL());
        image.src = posters.get(source);
      };
    }
    image.src = still && posters.has(source) ? posters.get(source) : source;
    if (!still) image.animate?.([{ opacity: .55 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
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
        tabsEl.querySelector(".is-active")?.focus({ preventScroll: true });
      });
    });

    const cur = slides[activePreviewIdx];
    const curCopy = cur[currentLang];
    const stageImg = document.getElementById("preview-stage-img");
    showSlide(stageImg, cur);
    stageImg.alt = project[currentLang].name + " · " + curCopy.tab;
    document.getElementById("preview-caption").textContent = curCopy.caption;
    document.getElementById("preview-zoom-trigger").setAttribute("aria-description", curCopy.caption);

    const lb = document.getElementById("preview-lightbox");
    if (lb && !lb.hidden) {
      showSlide(document.getElementById("lightbox-img"), cur);
      document.getElementById("lightbox-img").alt = curCopy.tab;
      document.getElementById("lightbox-caption").textContent = curCopy.caption;
    }
  }

  function applyStaticTranslations() {
    syncMotion();
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function selectProject(id, scrollToDetails) {
    if (!PROJECTS.some((p) => p.id === id)) return;
    const changed = activeId !== id;
    if (changed) {
      activePreviewIdx = 0;
    }
    activeId = id;
    if (history.replaceState) {
      history.replaceState(null, "", "#" + id);
    }
    crestGridEl.querySelectorAll(".crest-item").forEach((button) => {
      const selected = button.dataset.project === activeId;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderTome();
    if (changed && !isStill()) {
      const pane = document.querySelector(".tome-right");
      pane.animate?.([
        { opacity: .42, transform: "perspective(1100px) rotateY(-4deg) translateX(10px)", transformOrigin: "left" },
        { opacity: 1, transform: "none", transformOrigin: "left" }
      ], { duration: 460, easing: "cubic-bezier(.22,.8,.25,1)" });
      document.getElementById("tome-portrait").animate?.([{ opacity: .4 }, { opacity: 1 }], { duration: 420 });
    }
    if (scrollToDetails) {
      const tomeEl = document.getElementById("chronicle-tome");
      if (tomeEl) {
        const rect = tomeEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.45 || rect.top < 60) {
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
      const selected = PROJECTS.find((p) => p.id === activeId);
      renderLicense(selected, liveMeta[selected.repo] || {});
    } catch (_) {
      /* Graceful fallback to static metadata */
    }
  }

  function checkHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    const wantPreview = raw.endsWith("-preview");
    const key = raw.replace(/-preview$/, "");
    const matched = PROJECTS.find((p) => p.id === key || p.repo.toLowerCase() === key);
    if (matched) {
      activeId = matched.id;
      activePreviewIdx = 0;
      renderCrests();
      renderTome();
      setTimeout(() => {
        if (window.location.hash.toLowerCase() !== "#" + raw) return;
        const el = document.getElementById(wantPreview ? "gallery" : "chronicle-tome");
        if (el) el.scrollIntoView({ block: "start" });
      }, 150);
    }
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
      showSlide(document.getElementById("lightbox-img"), cur);
      document.getElementById("lightbox-img").alt = curCopy.tab;
      document.getElementById("lightbox-caption").textContent = curCopy.caption;
      lb.hidden = false;
      closeBtn.focus({ preventScroll: true });
    }

    function closeLightbox() {
      lb.hidden = true;
      const large = document.getElementById("lightbox-img");
      delete large.dataset.slide;
      large.removeAttribute("src");
      trigger.focus({ preventScroll: true });
    }

    trigger.addEventListener("click", openLightbox);
    closeBtn.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    window.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "Tab") {
        e.preventDefault();
        closeBtn.focus();
      }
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
})();
