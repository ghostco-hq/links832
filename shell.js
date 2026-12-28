// The template set: every page renders with exactly one theme id, plus optional design
// overrides that the owner picks in the design tab. A missing key means "use the template's
// own default", so the renderer always has a complete design to work from.
//
// Contract shared with the accounts worker (pages.design JSON):
//   theme   template id from this list        (his page today: "liquid-glass")
//   accent  any CSS colour
//   bg      any CSS colour
//   text    any CSS colour
//   font    system | serif | rounded
//   buttons pill | rounded | square
//   layout  list | grid
//   effect  none | glass | glow

const TEMPLATES = [
  {
    id: "hicazi832",
    name: "قالب hicazi832",
    swatch: ["#05070c", "#e11d2e"],
    defaults: { accent: "#e11d2e", bg: "#05070c", text: "#f5f8fc", font: "system", buttons: "rounded", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "halo-glass",
    name: "هالة زجاجية",
    swatch: ["#070912", "#f472b6"],
    defaults: { accent: "#f472b6", bg: "#070912", text: "#ffffff", font: "system", buttons: "rounded", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "violet-sol",
    name: "بنفسجي سائل",
    swatch: ["#22083a", "#c084fc"],
    defaults: { accent: "#c084fc", bg: "#22083a", text: "#fdf6ff", font: "system", buttons: "rounded", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "bordeaux-arch",
    name: "قوس نبيذي",
    swatch: ["#40080f", "#c9a227"],
    defaults: { accent: "#c9a227", bg: "#40080f", text: "#f7ece4", font: "serif", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "ice-frost",
    name: "صقيع أزرق",
    swatch: ["#bfe6f7", "#0284c7"],
    defaults: { accent: "#0284c7", bg: "#bfe6f7", text: "#06364a", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "noir-line",
    name: "خط أسود",
    swatch: ["#0a0a0b", "#f5f5f5"],
    defaults: { accent: "#f5f5f5", bg: "#0a0a0b", text: "#f7f7f7", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "lime-gym",
    name: "طاقة خضراء",
    swatch: ["#08130c", "#a3e635"],
    defaults: { accent: "#a3e635", bg: "#08130c", text: "#f2ffe6", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "marble-gold",
    name: "رخام وذهب",
    swatch: ["#101010", "#d4af37"],
    defaults: { accent: "#d4af37", bg: "#101010", text: "#f6e9c6", font: "serif", buttons: "pill", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "sand-editorial",
    name: "رملي",
    swatch: ["#efe6d8", "#b08968"],
    defaults: { accent: "#b08968", bg: "#efe6d8", text: "#2c211a", font: "serif", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "terracotta",
    name: "تراكوتا",
    swatch: ["#c98a6b", "#8a4b2f"],
    defaults: { accent: "#8a4b2f", bg: "#c98a6b", text: "#33200f", font: "system", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "olive-press",
    name: "زيتوني",
    swatch: ["#5f6b4a", "#e08a3c"],
    defaults: { accent: "#e08a3c", bg: "#5f6b4a", text: "#f3f1e2", font: "serif", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "peach-paper",
    name: "ورق خوخي",
    swatch: ["#2b2b2c", "#f0b493"],
    defaults: { accent: "#f0b493", bg: "#2b2b2c", text: "#fff3e9", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "aqua-pool",
    name: "مسبح",
    swatch: ["#2a8b99", "#0e7490"],
    defaults: { accent: "#0e7490", bg: "#2a8b99", text: "#04313a", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "hot-pink",
    name: "وردي صارخ",
    swatch: ["#f45ba0", "#ff2d78"],
    defaults: { accent: "#ff2d78", bg: "#f45ba0", text: "#141414", font: "system", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "card-deck",
    name: "بطاقات بيضاء",
    swatch: ["#e9e6e3", "#605878"],
    defaults: { accent: "#605878", bg: "#e9e6e3", text: "#1a1a1f", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "liquid-glass",
    name: "زجاج سائل",
    swatch: ["#05070c", "#e11d2e"],
    defaults: { accent: "#e11d2e", bg: "#05070c", text: "#f5f8fc", font: "system", buttons: "rounded", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "paper",
    name: "ورقي",
    swatch: ["#f4efe6", "#1c1a17"],
    defaults: { accent: "#8a5a2b", bg: "#f4efe6", text: "#1c1a17", font: "serif", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "transparent",
    name: "شفاف",
    swatch: ["#000000", "#ffffff"],
    defaults: { accent: "#ffffff", bg: "#000000", text: "#ffffff", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "natural",
    name: "طبيعي",
    swatch: ["#e8e3d5", "#4b5d3a"],
    defaults: { accent: "#4b5d3a", bg: "#e8e3d5", text: "#26301f", font: "serif", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "midnight",
    name: "منتصف الليل",
    swatch: ["#0b1026", "#7aa2ff"],
    defaults: { accent: "#7aa2ff", bg: "#0b1026", text: "#e8eeff", font: "system", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "pure-white",
    name: "أبيض صريح",
    swatch: ["#ffffff", "#111111"],
    defaults: { accent: "#111111", bg: "#ffffff", text: "#111111", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "pure-black",
    name: "أسود صريح",
    swatch: ["#000000", "#ffffff"],
    defaults: { accent: "#ffffff", bg: "#000000", text: "#ffffff", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "red-line",
    name: "خط أحمر",
    swatch: ["#0c0c0d", "#e11d2e"],
    defaults: { accent: "#e11d2e", bg: "#0c0c0d", text: "#f7f7f8", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "neon",
    name: "نيون",
    swatch: ["#07030f", "#c026d3"],
    defaults: { accent: "#c026d3", bg: "#07030f", text: "#f4e9ff", font: "system", buttons: "pill", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "soft-ui",
    name: "واجهة ناعمة",
    swatch: ["#eef1f6", "#3b82f6"],
    defaults: { accent: "#3b82f6", bg: "#eef1f6", text: "#1f2937", font: "rounded", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "clay",
    name: "طيني",
    swatch: ["#efe4dd", "#b45309"],
    defaults: { accent: "#b45309", bg: "#efe4dd", text: "#3b2a20", font: "rounded", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "mesh",
    name: "تدرّج شبكي",
    swatch: ["#1b1035", "#22d3ee"],
    defaults: { accent: "#22d3ee", bg: "#1b1035", text: "#f2f0ff", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "dots",
    name: "نقاط",
    swatch: ["#101014", "#f59e0b"],
    defaults: { accent: "#f59e0b", bg: "#101014", text: "#f6f6f7", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "blueprint",
    name: "مخطط هندسي",
    swatch: ["#0d2a4a", "#7dd3fc"],
    defaults: { accent: "#7dd3fc", bg: "#0d2a4a", text: "#e6f4ff", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "gold",
    name: "ذهبي فاخر",
    swatch: ["#0a0a0a", "#d4af37"],
    defaults: { accent: "#d4af37", bg: "#0a0a0a", text: "#f7f1df", font: "serif", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "brutal",
    name: "خشن",
    swatch: ["#f5f500", "#000000"],
    defaults: { accent: "#000000", bg: "#f5f500", text: "#000000", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "pastel",
    name: "باستيل",
    swatch: ["#fdf2f8", "#db2777"],
    defaults: { accent: "#db2777", bg: "#fdf2f8", text: "#3f2a37", font: "rounded", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "acid",
    name: "حمضي",
    swatch: ["#0a0f0a", "#a3e635"],
    defaults: { accent: "#a3e635", bg: "#0a0f0a", text: "#eefbe0", font: "system", buttons: "square", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "sticker",
    name: "ملصقات",
    swatch: ["#fff7ed", "#f97316"],
    defaults: { accent: "#f97316", bg: "#fff7ed", text: "#2a1a10", font: "rounded", buttons: "pill", layout: "grid", effect: "none", bgType: "color" },
  },
  {
    id: "minimal",
    name: "بسيط",
    swatch: ["#fafafa", "#525252"],
    defaults: { accent: "#525252", bg: "#fafafa", text: "#171717", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "cinema",
    name: "سينما",
    swatch: ["#000000", "#f5c542"],
    defaults: { accent: "#f5c542", bg: "#000000", text: "#f7f7f7", font: "serif", buttons: "rounded", layout: "list", effect: "glass", bgType: "color" },
  },

  { id: "stadium", name: "ملعب", swatch: ["#0b1220", "#e11d2e"], defaults: { accent: "#e11d2e", bg: "#0b1220", text: "#eef3fb", font: "system", buttons: "pill", layout: "list", effect: "none", bgType: "color" } },
  { id: "ticket", name: "تذكرة", swatch: ["#f3ece1", "#8a5a2b"], defaults: { accent: "#8a5a2b", bg: "#f3ece1", text: "#2a2018", font: "rounded", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "ledger", name: "دفتر", swatch: ["#fbfbf8", "#1c1c1c"], defaults: { accent: "#1c1c1c", bg: "#fbfbf8", text: "#1c1c1c", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "tile-split", name: "بلاطة", swatch: ["#101014", "#22d3ee"], defaults: { accent: "#22d3ee", bg: "#101014", text: "#eaf6ff", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "ribbon", name: "شريط", swatch: ["#0d0d0f", "#f59e0b"], defaults: { accent: "#f59e0b", bg: "#0d0d0f", text: "#f7f7f8", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "arc", name: "قوس", swatch: ["#0a0713", "#a855f7"], defaults: { accent: "#a855f7", bg: "#0a0713", text: "#f3ecff", font: "rounded", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "mono-grid", name: "شبكة حروف", swatch: ["#0a0a0b", "#e5e7eb"], defaults: { accent: "#e5e7eb", bg: "#0a0a0b", text: "#f4f4f5", font: "system", buttons: "square", layout: "grid", effect: "none", bgType: "color" } },
  { id: "photo-hero", name: "غلاف", swatch: ["#2a1d3d", "#f472b6"], defaults: { accent: "#f472b6", bg: "#2a1d3d", text: "#ffffff", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" } },
  { id: "stack-cards", name: "بطاقات", swatch: ["#14110f", "#f59e0b"], defaults: { accent: "#f59e0b", bg: "#14110f", text: "#f7f3ee", font: "rounded", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "neon-outline", name: "نيون مخطط", swatch: ["#050508", "#22d3ee"], defaults: { accent: "#22d3ee", bg: "#050508", text: "#e8fdff", font: "system", buttons: "pill", layout: "list", effect: "glow", bgType: "color" } },

  { id: "tag", name: "وسم", swatch: ["#f5f2ec", "#b4552b"], defaults: { accent: "#b4552b", bg: "#f5f2ec", text: "#241d18", font: "rounded", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "sheet-stack", name: "رزمة", swatch: ["#0f1216", "#8b7cf6"], defaults: { accent: "#8b7cf6", bg: "#0f1216", text: "#eef0f7", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "slab", name: "لوح", swatch: ["#f2f2f0", "#111111"], defaults: { accent: "#111111", bg: "#f2f2f0", text: "#111111", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "arrow-row", name: "سهم", swatch: ["#0a0b0d", "#e0b34a"], defaults: { accent: "#e0b34a", bg: "#0a0b0d", text: "#f2f2ef", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "bracket", name: "قوسان", swatch: ["#07090c", "#3ddc97"], defaults: { accent: "#3ddc97", bg: "#07090c", text: "#e9fff6", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "index-list", name: "فهرس", swatch: ["#f7f4ee", "#1f3a5f"], defaults: { accent: "#1f3a5f", bg: "#f7f4ee", text: "#1a1a1a", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "chip-cloud", name: "شرائح", swatch: ["#101826", "#7dd3fc"], defaults: { accent: "#7dd3fc", bg: "#101826", text: "#eaf4ff", font: "rounded", buttons: "pill", layout: "list", effect: "none", bgType: "color" } },
  { id: "cap-split", name: "نصف دائرة", swatch: ["#12100f", "#ef6c4d"], defaults: { accent: "#ef6c4d", bg: "#12100f", text: "#fbf3ee", font: "rounded", buttons: "pill", layout: "list", effect: "none", bgType: "color" } },
  { id: "duo-zone", name: "منطقتان", swatch: ["#0b0b0c", "#d946ef"], defaults: { accent: "#d946ef", bg: "#0b0b0c", text: "#f6f2fb", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "mosaic", name: "فسيفساء", swatch: ["#0d1414", "#2dd4bf"], defaults: { accent: "#2dd4bf", bg: "#0d1414", text: "#eafaf7", font: "rounded", buttons: "rounded", layout: "grid", effect: "none", bgType: "color" } },
  { id: "strip-full", name: "شريط عريض", swatch: ["#0c0c0e", "#f43f5e"], defaults: { accent: "#f43f5e", bg: "#0c0c0e", text: "#f7f7f9", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "poster", name: "بوستر", swatch: ["#141013", "#f97362"], defaults: { accent: "#f97362", bg: "#141013", text: "#fdf2f0", font: "rounded", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "orbit", name: "مدار", swatch: ["#06080f", "#8ab4ff"], defaults: { accent: "#8ab4ff", bg: "#06080f", text: "#e9f0ff", font: "system", buttons: "pill", layout: "list", effect: "none", bgType: "color" } },
  { id: "bevel", name: "مشطوف", swatch: ["#101215", "#ffd166"], defaults: { accent: "#ffd166", bg: "#101215", text: "#f4f4f2", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "terminal", name: "طرفية", swatch: ["#06090a", "#5ee08a"], defaults: { accent: "#5ee08a", bg: "#06090a", text: "#d8f5e2", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "float-glass", name: "زجاج عائم", swatch: ["#0a0f16", "#c9d7ff"], defaults: { accent: "#c9d7ff", bg: "#0a0f16", text: "#f2f6ff", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" } },
  { id: "band", name: "لافتة", swatch: ["#f6f4f1", "#c1121f"], defaults: { accent: "#c1121f", bg: "#f6f4f1", text: "#171412", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "thumb-rail", name: "معرض", swatch: ["#f4f4f6", "#4f46e5"], defaults: { accent: "#4f46e5", bg: "#f4f4f6", text: "#15161a", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "stamp", name: "ختم", swatch: ["#f0ece4", "#b3261e"], defaults: { accent: "#b3261e", bg: "#f0ece4", text: "#2a1f1c", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },


  {
    id: "christmas",
    name: "\u0639\u064a\u062f \u0627\u0644\u0645\u064a\u0644\u0627\u062f",
    swatch: ["#0a1d15", "#b91c1c"],
    defaults: { accent: "#b91c1c", bg: "#0a1d15", text: "#f6f1e7", font: "serif", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },

  {
    id: "nature-organic",
    name: "طبيعة عضوية",
    swatch: ["#eef2e6", "#5c7a5a"],
    defaults: { accent: "#5c7a5a", bg: "#eef2e6", text: "#22301f", font: "amiri", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "editorial-grid",
    name: "مجلة",
    swatch: ["#f7f4ee", "#b3261e"],
    defaults: { accent: "#b3261e", bg: "#f7f4ee", text: "#17130f", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "futura-3d",
    name: "ثلاثي الأبعاد",
    swatch: ["#060a12", "#7dd3fc"],
    defaults: { accent: "#7dd3fc", bg: "#060a12", text: "#eaf2ff", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "zen-ink",
    name: "زين",
    swatch: ["#f4f1ea", "#2b2b2b"],
    defaults: { accent: "#2b2b2b", bg: "#f4f1ea", text: "#1c1c1c", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "street-sticker",
    name: "شارع",
    swatch: ["#2a2b2e", "#f5c518"],
    defaults: { accent: "#f5c518", bg: "#2a2b2e", text: "#f4f4f4", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "pastel-cloud",
    name: "حلم باستيل",
    swatch: ["#fdf2f8", "#f9a8d4"],
    defaults: { accent: "#f9a8d4", bg: "#fdf2f8", text: "#3b2a3a", font: "rounded", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "swiss-grid",
    name: "سويسري",
    swatch: ["#f2f2ef", "#e5352b"],
    defaults: { accent: "#e5352b", bg: "#f2f2ef", text: "#111111", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "y2k-chrome",
    name: "يوكو",
    swatch: ["#0b1030", "#8bd3ff"],
    defaults: { accent: "#8bd3ff", bg: "#0b1030", text: "#f0f4ff", font: "cairo", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "maison",
    name: "مايزون",
    swatch: ["#f6f4f0", "#111111"],
    defaults: { accent: "#111111", bg: "#f6f4f0", text: "#141414", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "hud-game",
    name: "واجهة لاعب",
    swatch: ["#070c0a", "#5ef08a"],
    defaults: { accent: "#5ef08a", bg: "#070c0a", text: "#e6fff0", font: "cairo", buttons: "square", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "tty-green",
    name: "طرفية خضراء",
    swatch: ["#050a07", "#54e08a"],
    defaults: { accent: "#54e08a", bg: "#050a07", text: "#d6f5e0", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "gallery-wall",
    name: "معرض",
    swatch: ["#efece4", "#8a6f4a"],
    defaults: { accent: "#8a6f4a", bg: "#efece4", text: "#1e1b17", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "liquid-flow",
    name: "سائل",
    swatch: ["#0b0718", "#7c5cff"],
    defaults: { accent: "#7c5cff", bg: "#0b0718", text: "#f3eeff", font: "system", buttons: "pill", layout: "list", effect: "glass", bgType: "color" },
  },
  {
    id: "blueprint-plan",
    name: "مخطط",
    swatch: ["#0a2036", "#7cc4ff"],
    defaults: { accent: "#7cc4ff", bg: "#0a2036", text: "#e6f3ff", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "pop-comic",
    name: "كوميك",
    swatch: ["#fff8e7", "#ffd400"],
    defaults: { accent: "#ffd400", bg: "#fff8e7", text: "#111111", font: "cairo", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "dark-editorial",
    name: "تحرير داكن",
    swatch: ["#141414", "#ff5a3c"],
    defaults: { accent: "#ff5a3c", bg: "#141414", text: "#f2f0ec", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "mediterranean",
    name: "متوسطي",
    swatch: ["#f7e8d3", "#c2603c"],
    defaults: { accent: "#c2603c", bg: "#f7e8d3", text: "#3b2418", font: "amiri", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "chrome-liquid",
    name: "كروم سائل",
    swatch: ["#0a0b0e", "#d7dde6"],
    defaults: { accent: "#d7dde6", bg: "#0a0b0e", text: "#eef2f7", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "dash-modular",
    name: "لوحة مدمجة",
    swatch: ["#eef0f4", "#4f46e5"],
    defaults: { accent: "#4f46e5", bg: "#eef0f4", text: "#101322", font: "system", buttons: "rounded", layout: "grid", effect: "none", bgType: "color" },
  },
  {
    id: "newsprint",
    name: "صحيفة",
    swatch: ["#f2e9d8", "#8c2f1f"],
    defaults: { accent: "#8c2f1f", bg: "#f2e9d8", text: "#241c14", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "color-blocks",
    name: "كتل لونية",
    swatch: ["#ffdd00", "#ff3b30"],
    defaults: { accent: "#ff3b30", bg: "#ffdd00", text: "#101010", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "soft-clay",
    name: "طين ناعم",
    swatch: ["#e9eef7", "#9db4ff"],
    defaults: { accent: "#9db4ff", bg: "#e9eef7", text: "#2b3550", font: "rounded", buttons: "pill", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "avant-split",
    name: "طليعي",
    swatch: ["#0e0e10", "#f2ff4d"],
    defaults: { accent: "#f2ff4d", bg: "#0e0e10", text: "#f4f4f4", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "deep-space",
    name: "فضاء",
    swatch: ["#05060f", "#a78bfa"],
    defaults: { accent: "#a78bfa", bg: "#05060f", text: "#eef1ff", font: "system", buttons: "pill", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "luxe-min",
    name: "مينيمال فاخر",
    swatch: ["#f5f3ef", "#1a1a1a"],
    defaults: { accent: "#1a1a1a", bg: "#f5f3ef", text: "#1a1a1a", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "memphis-play",
    name: "ممفيس",
    swatch: ["#fdf6e3", "#ff4d6d"],
    defaults: { accent: "#ff4d6d", bg: "#fdf6e3", text: "#1b1b1b", font: "rounded", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "corporate-clean",
    name: "مؤسسي",
    swatch: ["#eef1f6", "#1d4ed8"],
    defaults: { accent: "#1d4ed8", bg: "#eef1f6", text: "#101828", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "handmade-paper",
    name: "يدوي",
    swatch: ["#f3ead8", "#9c6644"],
    defaults: { accent: "#9c6644", bg: "#f3ead8", text: "#33261a", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  // ---- the 34 page layouts (src/layouts34.js) ---- (src/layouts34.js) ----
  {
    id: "noir-gold",
    name: "أسود وذهب",
    swatch: ["#08070a", "#c9a227"],
    defaults: { accent: "#c9a227", bg: "#08070a", text: "#f4efe3", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "white-ink",
    name: "أبيض وحبر",
    swatch: ["#ffffff", "#111111"],
    defaults: { accent: "#111111", bg: "#ffffff", text: "#111111", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "cyber-neon",
    name: "نيون سايبر",
    swatch: ["#07030f", "#ff2d95"],
    defaults: { accent: "#ff2d95", bg: "#07030f", text: "#eaf6ff", font: "cairo", buttons: "square", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "glass-deck",
    name: "زجاج مقسّم",
    swatch: ["#101a33", "#8ab4ff"],
    defaults: { accent: "#8ab4ff", bg: "#101a33", text: "#f2f7ff", font: "system", buttons: "rounded", layout: "grid", effect: "glass", bgType: "color" },
  },
  {
    id: "brutal-raw",
    name: "وحشي خام",
    swatch: ["#f2efe6", "#0b0b0b"],
    defaults: { accent: "#111111", bg: "#f2efe6", text: "#0b0b0b", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  {
    id: "retro-90s",
    name: "تسعينات",
    swatch: ["#c3c7cd", "#1a3ea8"],
    defaults: { accent: "#1a3ea8", bg: "#c3c7cd", text: "#101018", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" },
  },
  // ---------------------------------------------------------------- 50 franchise layouts
  { id: "naruto", name: "قرية الورق", swatch: ["#0b0a0c", "#ff7a18"], defaults: { accent: "#ff7a18", bg: "#0b0a0c", text: "#f6efe6", font: "cairo", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "one-piece", name: "ورقة المكافأة", swatch: ["#071a2b", "#d8a13a"], defaults: { accent: "#d8a13a", bg: "#071a2b", text: "#f4e7cf", font: "tajawal", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "dragon-ball", name: "مستوى القوة", swatch: ["#0a1226", "#ffb01f"], defaults: { accent: "#ffb01f", bg: "#0a1226", text: "#eaf2ff", font: "cairo", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" } },
  { id: "hunter-license", name: "رخصة صياد", swatch: ["#0b1512", "#d8b45a"], defaults: { accent: "#d8b45a", bg: "#0b1512", text: "#e9f0e6", font: "tajawal", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "titan-regiment", name: "سجل الفيلق", swatch: ["#16140f", "#c8d3a8"], defaults: { accent: "#c8d3a8", bg: "#16140f", text: "#ece7d9", font: "tajawal", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "demon-slayer", name: "حدّ السيف", swatch: ["#0d0b0c", "#e0402c"], defaults: { accent: "#e0402c", bg: "#0d0b0c", text: "#f5ece2", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "jujutsu", name: "طاقة ملعونة", swatch: ["#08070c", "#8b5cf6"], defaults: { accent: "#8b5cf6", bg: "#08070c", text: "#efeaff", font: "cairo", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" } },
  { id: "death-note", name: "دفتر الأحكام", swatch: ["#0b0b0b", "#c8102e"], defaults: { accent: "#c8102e", bg: "#0b0b0b", text: "#f2f2f2", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "solo-leveling", name: "نافذة النظام", swatch: ["#050914", "#4f7cff"], defaults: { accent: "#4f7cff", bg: "#050914", text: "#e6edff", font: "reem", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" } },
  { id: "bleach", name: "خط الفرشاة", swatch: ["#0a0a0a", "#e8e6e1"], defaults: { accent: "#e8e6e1", bg: "#0a0a0a", text: "#f4f2ee", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "tokyo-ghoul", name: "قناع", swatch: ["#0c0b0d", "#b3122b"], defaults: { accent: "#b3122b", bg: "#0c0b0d", text: "#d9d6d2", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "chainsaw-man", name: "حديد ودم", swatch: ["#100c0a", "#e23b2e"], defaults: { accent: "#e23b2e", bg: "#100c0a", text: "#efe4d4", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "jojo", name: "بوز طليعي", swatch: ["#1a1030", "#f0c33c"], defaults: { accent: "#f0c33c", bg: "#1a1030", text: "#fdf3ff", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "vinland-saga", name: "حجر النورس", swatch: ["#101820", "#9fb4c7"], defaults: { accent: "#9fb4c7", bg: "#101820", text: "#ece6d8", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "blue-lock", name: "ملعب أزرق", swatch: ["#05070d", "#2f7bff"], defaults: { accent: "#2f7bff", bg: "#05070d", text: "#eaf1ff", font: "cairo", buttons: "rounded", layout: "grid", effect: "glow", bgType: "color" } },
  { id: "gta-vi", name: "مدينة الغروب", swatch: ["#14071f", "#ff3d8b"], defaults: { accent: "#ff3d8b", bg: "#14071f", text: "#ffe9f3", font: "cairo", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" } },
  { id: "gta-v", name: "اختيار الشخصية", swatch: ["#0b0d0b", "#7fd13b"], defaults: { accent: "#7fd13b", bg: "#0b0d0b", text: "#f2f2ea", font: "cairo", buttons: "square", layout: "grid", effect: "none", bgType: "color" } },
  { id: "cod-mw", name: "مهمة سرية", swatch: ["#0d0f0c", "#b8c26a"], defaults: { accent: "#b8c26a", bg: "#0d0f0c", text: "#e8eae0", font: "tajawal", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "resident-evil", name: "ملف سري", swatch: ["#0a0f0b", "#a01b1b"], defaults: { accent: "#a01b1b", bg: "#0a0f0b", text: "#e6e8e0", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "god-of-war", name: "نقش نورسي", swatch: ["#101215", "#c9a24a"], defaults: { accent: "#c9a24a", bg: "#101215", text: "#e9eef2", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "cyberpunk-2077", name: "شريحة مستقبل", swatch: ["#0b0a0d", "#f2ff3c"], defaults: { accent: "#f2ff3c", bg: "#0b0a0d", text: "#f6ffe9", font: "cairo", buttons: "square", layout: "list", effect: "glow", bgType: "color" } },
  { id: "rdr2", name: "دفتر الغرب", swatch: ["#16100b", "#b45a2b"], defaults: { accent: "#b45a2b", bg: "#16100b", text: "#efe0c8", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "minecraft", name: "بلوك", swatch: ["#101410", "#7cb342"], defaults: { accent: "#7cb342", bg: "#101410", text: "#f2f5ee", font: "cairo", buttons: "square", layout: "grid", effect: "none", bgType: "color" } },
  { id: "fortnite", name: "اختيار النادر", swatch: ["#0b1020", "#7b2ff7"], defaults: { accent: "#7b2ff7", bg: "#0b1020", text: "#ffffff", font: "rounded", buttons: "rounded", layout: "grid", effect: "none", bgType: "color" } },
  { id: "pubg", name: "صندوق الإمداد", swatch: ["#10120d", "#c9a227"], defaults: { accent: "#c9a227", bg: "#10120d", text: "#e9e6d6", font: "tajawal", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "valorant", name: "بطاقة عميل", swatch: ["#0b0c10", "#ff4655"], defaults: { accent: "#ff4655", bg: "#0b0c10", text: "#f4f4f6", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "elden-ring", name: "حلقة ذهبية", swatch: ["#0a0906", "#c9a227"], defaults: { accent: "#c9a227", bg: "#0a0906", text: "#efe6d2", font: "serif", buttons: "square", layout: "list", effect: "glow", bgType: "color" } },
  { id: "assassin-creed", name: "رق وذهب", swatch: ["#0d0b0a", "#7b1f2b"], defaults: { accent: "#7b1f2b", bg: "#0d0b0a", text: "#f2e9d8", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "forza", name: "عداد السرعة", swatch: ["#0a0f18", "#ff7a00"], defaults: { accent: "#ff7a00", bg: "#0a0f18", text: "#eaf1ff", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "mortal-kombat", name: "بطاقة قتال", swatch: ["#0c0a0a", "#d4a017"], defaults: { accent: "#d4a017", bg: "#0c0a0a", text: "#f0e6d2", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "black-myth", name: "غيمة ذهبية", swatch: ["#0b0906", "#d9a441"], defaults: { accent: "#d9a441", bg: "#0b0906", text: "#f4e8d2", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "last-of-us", name: "دفتر النجاة", swatch: ["#12140f", "#8a9a6b"], defaults: { accent: "#8a9a6b", bg: "#12140f", text: "#e8e4d6", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "need-for-speed", name: "لوحة القيادة", swatch: ["#07080b", "#e11d2e"], defaults: { accent: "#e11d2e", bg: "#07080b", text: "#e9edf5", font: "cairo", buttons: "square", layout: "list", effect: "glow", bgType: "color" } },
  { id: "ghost-tsushima", name: "ضربة فرشاة", swatch: ["#0a0908", "#c8322b"], defaults: { accent: "#c8322b", bg: "#0a0908", text: "#f0ece2", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "silent-hill", name: "ضباب", swatch: ["#0d0f0f", "#9aa3a3"], defaults: { accent: "#9aa3a3", bg: "#0d0f0f", text: "#dfe3e0", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "dark-knight", name: "نوار غوثام", swatch: ["#08090b", "#d8b23a"], defaults: { accent: "#d8b23a", bg: "#08090b", text: "#e9ebef", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "matrix", name: "مطر رقمي", swatch: ["#04070a", "#39ff88"], defaults: { accent: "#39ff88", bg: "#04070a", text: "#d8ffe6", font: "system", buttons: "square", layout: "list", effect: "glow", bgType: "color" } },
  { id: "john-wick", name: "كونتيننتال", swatch: ["#0a0a0b", "#c9a227"], defaults: { accent: "#c9a227", bg: "#0a0a0b", text: "#f2eee6", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "interstellar", name: "مهمة فضائية", swatch: ["#060a12", "#e8a33d"], defaults: { accent: "#e8a33d", bg: "#060a12", text: "#e6ecf7", font: "system", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "stranger-things", name: "ثمانينات", swatch: ["#0b0a14", "#ff2b2b"], defaults: { accent: "#ff2b2b", bg: "#0b0a14", text: "#f5e9e0", font: "cairo", buttons: "rounded", layout: "list", effect: "glow", bgType: "color" } },
  { id: "harry-potter", name: "رق سحري", swatch: ["#1b0f12", "#c9a227"], defaults: { accent: "#c9a227", bg: "#1b0f12", text: "#f2e8cf", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "peaky-blinders", name: "صحيفة ١٩٢٠", swatch: ["#14120f", "#b9b2a4"], defaults: { accent: "#b9b2a4", bg: "#14120f", text: "#e9e4d8", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "fast-furious", name: "خط سرعة", swatch: ["#0a0b0d", "#b8c2cc"], defaults: { accent: "#b8c2cc", bg: "#0a0b0d", text: "#eef2f6", font: "cairo", buttons: "rounded", layout: "list", effect: "none", bgType: "color" } },
  { id: "transformers", name: "صفيحة معدنية", swatch: ["#0c1016", "#e2762b"], defaults: { accent: "#e2762b", bg: "#0c1016", text: "#e9eef4", font: "cairo", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "lotr", name: "خريطة قديمة", swatch: ["#14100a", "#c9a227"], defaults: { accent: "#c9a227", bg: "#14100a", text: "#efe4c8", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "walking-dead", name: "صفحة ممزقة", swatch: ["#12100d", "#8c3b2a"], defaults: { accent: "#8c3b2a", bg: "#12100d", text: "#e7dfd0", font: "tajawal", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "game-of-thrones", name: "بيوت ومخطوط", swatch: ["#0b0d10", "#c9a227"], defaults: { accent: "#c9a227", bg: "#0b0d10", text: "#e8e6df", font: "serif", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "squid-game", name: "أشكال هندسية", swatch: ["#0b0b0d", "#ff2d78"], defaults: { accent: "#ff2d78", bg: "#0b0b0d", text: "#f2f2f4", font: "cairo", buttons: "square", layout: "grid", effect: "none", bgType: "color" } },
  { id: "dune", name: "كثيب", swatch: ["#120e0a", "#d9a066"], defaults: { accent: "#d9a066", bg: "#120e0a", text: "#f0e6d6", font: "system", buttons: "square", layout: "list", effect: "none", bgType: "color" } },
  { id: "spiderverse", name: "هافتون كوميك", swatch: ["#0a0a12", "#e2213a"], defaults: { accent: "#e2213a", bg: "#0a0a12", text: "#ffe9ea", font: "cairo", buttons: "square", layout: "grid", effect: "none", bgType: "color" } },
  {
    id: "cover-flow",
    name: "أغلفة دوّارة",
    swatch: ["#05060c", "#e83535"],
    defaults: { accent: "#e83535", bg: "#05060c", text: "#ffffff", font: "cairo", buttons: "pill", layout: "list", effect: "glow", bgType: "color" },
  },
  {
    id: "calm",
    name: "هدوء",
    swatch: ["#e6d3d3", "#5b2b4a"],
    defaults: { accent: "#5b2b4a", bg: "#e6d3d3", text: "#3a1f33", font: "tajawal", buttons: "rounded", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
  {
    id: "lilac",
    name: "ليلك",
    swatch: ["#efe7fb", "#d9558c"],
    defaults: { accent: "#bf3a74", bg: "#efe7fb", text: "#2a2140", font: "tajawal", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
  {
    id: "index",
    name: "دليل",
    swatch: ["#fbf8f2", "#9a7b3f"],
    defaults: { accent: "#9a7b3f", bg: "#fbf8f2", text: "#1f1b16", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
  {
    id: "grad",
    name: "تدرّج",
    swatch: ["#f6d9e6", "#7c5cff"],
    defaults: { accent: "#7c5cff", bg: "#f6d9e6", text: "#2c2340", font: "tajawal", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
  {
    id: "nimr",
    name: "نمر",
    swatch: ["#f7efe1", "#8a4b2a"],
    defaults: { accent: "#8a4b2a", bg: "#f7efe1", text: "#2b1d13", font: "amiri", buttons: "rounded", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
  {
    id: "petal",
    name: "بتلة",
    swatch: ["#f6e3e9", "#b5587a"],
    defaults: { accent: "#b5587a", bg: "#f6e3e9", text: "#3d2530", font: "tajawal", buttons: "rounded", layout: "grid", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
  {
    id: "silk",
    name: "حرير",
    swatch: ["#fdf1f0", "#c98a92"],
    defaults: { accent: "#c98a92", bg: "#fdf1f0", text: "#3a2b2e", font: "amiri", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" },
  },
];

const DEFAULT_TEMPLATE = "liquid-glass";

const BY_ID = new Map(TEMPLATES.map((t) => [t.id, t]));

function templateById(id) {
  return BY_ID.get(String(id || "")) || BY_ID.get(DEFAULT_TEMPLATE);
}

const FONTS = new Set(["system", "serif", "rounded", "cairo", "tajawal", "almarai", "amiri", "reem"]);
const BUTTONS = new Set(["pill", "rounded", "square"]);
const LAYOUTS = new Set(["list", "grid"]);
const EFFECTS = new Set(["none", "glass", "glow"]);
const BG_TYPES = new Set(["color", "image", "video"]);
const LANGS = new Set(["ar", "en"]);
const APPEARANCES = new Set(["dark", "light", "auto"]);
const MOTIONS = new Set(["on", "off"]);
const BOOLS = new Set([true, false]);
// "soft" is the friendly name for the middle step; "rounded" is the same thing
const RADIUS = new Map([["square", "square"], ["soft", "soft"], ["rounded", "soft"], ["pill", "pill"]]);

function url(value) {
  const s = String(value == null ? "" : value).trim();
  if (!s || s.length > 500) return null;
  return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : null;
}

function size(value, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(40, Math.max(10, Math.round(n * 10) / 10));
}

function colour(value, fallback) {
  const s = String(value == null ? "" : value).trim();
  if (!s || s.length > 64) return fallback;
  return /^#([0-9a-f]{3,8})$/i.test(s) || /^rgba?\([\d\s.,%]+\)$/i.test(s) || /^[a-z]{3,20}$/i.test(s) ? s : fallback;
}

// one complete design: the template's defaults with the owner's choices laid over them
// The badge inherits the template's accent unless the owner sets one. A very light accent
// would swallow the white check, so it is darkened to a readable tone; a dark accent is
// already fine. Hue is preserved so the badge still reads as part of the template.
// Templates whose composition can carry a cover image behind the avatar: a centred header
// with the avatar at the top and room above it. The graphic ones (ruled paper, tickets,
// hard-edged tiles, banded rows, two-column grid) would be broken by a full-bleed band.
const BANNER_TEMPLATES = new Set([
  "liquid-glass", "paper", "natural", "midnight", "gold", "cinema", "soft-ui", "clay",
  "mesh", "pastel", "stadium", "photo-hero", "stack-cards", "arc", "dots", "red-line"
]);

const MASCOT_OPTIONS = ["cat", "ninja", "mochi", "crane", "noqta", "lasso"];
function mascotDefault() {
  return "cat";
}

function badgeColour(accent) {
  const hex = colour(accent, "#e41d2b").replace("#", "");
  const n = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
  const L = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const f = (v) => Math.max(0, Math.min(255, Math.round(v)));
  if (L > 0.6) {
    const k = 0.42 / L;
    return "#" + [f(r * k), f(g * k), f(b * k)].map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  return "#" + n.toLowerCase();
}

function resolveDesign(design) {
  const d = design && typeof design === "object" ? design : {};
  const t = templateById(d.theme);
  const base = t.defaults;
  const radius = RADIUS.get(String(d.buttons || d.radius || base.buttons || "soft")) || "soft";
  let bgType = BG_TYPES.has(d.bgType) ? d.bgType : base.bgType || "color";
  let bgUrl = url(d.bgUrl);
  // a video background only exists when there is a URL: no URL means no video, so the page
  // must not paint a poster, ship a sound button or reserve the layer for one
  if ((bgType === "image" || bgType === "video") && !bgUrl) bgType = "color";
  if (bgType === "color") bgUrl = null;
  return {
    theme: t.id,
    accent: colour(d.accent, base.accent),
    bg: colour(d.bg, base.bg),
    text: colour(d.text, base.text),
    font: FONTS.has(d.font) ? d.font : base.font,
    buttons: BUTTONS.has(d.buttons) ? d.buttons : base.buttons,
    radius,
    fontSize: size(d.fontSize, 15.5),
    layout: LAYOUTS.has(d.layout) ? d.layout : base.layout,
    effect: EFFECTS.has(d.effect) ? d.effect : base.effect,
    bgType,
    bgUrl,
    btnBg: colour(d.btnBg, ""),
    btnText: colour(d.btnText, ""),
    lang: LANGS.has(d.lang) ? d.lang : "ar",
    appearance: APPEARANCES.has(d.appearance) ? d.appearance : "dark",
    showSocial: BOOLS.has(d.showSocial) ? d.showSocial : true,
    showFollowers: BOOLS.has(d.showFollowers) ? d.showFollowers : true,
    motion: MOTIONS.has(d.motion) ? d.motion : "on",
    notify: BOOLS.has(d.notify) ? d.notify : false,
    glowRings: Math.max(0, Math.min(8, Number.isFinite(+d.glowRings) ? Math.round(+d.glowRings) : 3)),
    glowSize: Math.max(0, Math.min(40, Number.isFinite(+d.glowSize) ? Math.round(+d.glowSize) : 14)),
    glowSpeed: ["slow", "medium", "fast", "still"].indexOf(d.glowSpeed) >= 0 ? d.glowSpeed : "medium",
    glowTarget: ["profile", "buttons", "both"].indexOf(d.glowTarget) >= 0 ? d.glowTarget : "profile",
    badge: colour(d.badge, ""),
    banner: BANNER_TEMPLATES.has(t.id) ? url(d.banner) : null,
    badgeInherited: badgeColour(colour(d.accent, base.accent)),
    badgeShape: d.badgeShape === "circle" ? "circle" : "seal",
    mascot: d.mascot === true || d.mascot === "on",
    mascotChar: MASCOT_OPTIONS.includes(d.mascotChar) ? d.mascotChar : "cat",
    mascotSet: d.mascotSet === "b" ? "b" : "a",
  };
}

// One place that turns a design into the attributes and CSS variables the page reads.
// The renderer writes them into the first paint; the live preview sends the same object and
// the page applies them without a reload.
function designAttrs(design) {
  const d = resolveDesign(design);
  const style = [
    `--accent:${d.accent}`,
    `--badge:${d.badge || d.badgeInherited}`,
    `--bg:${d.bg}`,
    `--text:${d.text}`,
    `--fs:${d.fontSize}px`,
    `--glow-rings:${d.glowRings}`,
    `--glow-size:${d.glowSize}px`,
    `--glow-dur:${({ slow: "9s", medium: "5s", fast: "2.2s", still: "0s" })[d.glowSpeed]}`,
    d.btnBg ? `--btn-bg:${d.btnBg}` : "",
    d.btnText ? `--btn-text:${d.btnText}` : ""
  ].filter(Boolean).join(";");
  const tpl = (TEMPLATES.find((t) => t.id === d.theme) || {}).defaults || {};
  const differs = (a, b) => String(a || "").toLowerCase() !== String(b || "").toLowerCase();
  return {
    design: d,
    attrs: {
      // these four switch on only when the owner picks something other than the
      // template's own default, so a template keeps its look until he changes it
      "data-textset": differs(d.text, tpl.text) ? "1" : "0",
      "data-fontset": differs(d.font, tpl.font) ? "1" : "0",
      "data-btnset": differs(d.buttons, tpl.buttons) ? "1" : "0",
      "data-accentset": differs(d.accent, tpl.accent) ? "1" : "0",
      lang: d.lang,
      dir: d.lang === "en" ? "ltr" : "rtl",
      "data-theme": d.theme === "hicazi832" ? "liquid-glass" : d.theme,
      "data-bgtype": d.bgType,
      "data-glow": d.glowRings > 0 && d.glowSize > 0 ? "on" : "off",
      "data-glow-target": d.glowTarget,
      "data-badge-shape": d.badgeShape,
      "data-banner": d.banner ? "on" : "off",
      "data-font": d.font,
      "data-radius": d.radius,
      "data-layout": d.layout,
      "data-effect": d.effect,
      "data-btn": d.btnBg ? "custom" : "theme",
      "data-appearance": d.appearance,
      "data-motion": d.motion,
      "data-social": d.showSocial ? "on" : "off",
      "data-followers": d.showFollowers ? "on" : "off",
      "data-notify": d.notify ? "on" : "off",
      "data-mascot": d.mascot ? "on" : "off",
      "data-mascot-char": d.mascotChar,
      style
    }
  };
}

// 34 page layouts, each one its own composition - not a surface swap.
//
// The 66 templates in templates.css change the row, the surface and the palette, and every
// one of them keeps the same page shape: centred avatar, name, tagline, socials, a stack of
// rows. These 34 change the shape itself: where the profile sits, how the links are arranged,
// how the page reads on a desktop, what the page does when you touch it. The content is the
// same data the renderer already has.
//
// Contract:
//   LAYOUTS34[id] = { id, name, cat, tokens, stage(data, d, H) }
//     stage() returns the markup that replaces <div class="stage">...</div>.
//     H = { esc, svg, av, badge, socials, cover, cta, base }  (helpers from render.js)
//   CSS for every id lives in public/layouts34.css, scoped by html[data-theme="<id>"].
//   tokens are only the defaults the renderer needs before CSS loads; the real values are in
//   src/templates.js so the panel card and the design record agree with the page.
//
// Rules the layouts keep:
//   - the owner's colour controls still win: every surface reads var(--accent), var(--bg),
//     var(--text) with the template value as fallback;
//   - no layout depends on a link having a subtitle, a photo or a bio, and one link renders;
//   - every row is an <a> when it has a URL and a <button data-placeholder> when it does not,
//     so the page's "no destination yet" toast still fires;
//   - motion is off when html[data-motion="off"], and reduced-motion is honoured.

var L34_AR = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
function l34ar(n) { return String(n).replace(/\d/g, function (c) { return L34_AR[+c]; }); }
function l34pad(n) { return (n < 10 ? "0" : "") + n; }

// one row: an anchor with a destination, a button without one
function l34row(link, H, cls, inner) {
  var body = inner || `<span class="${cls}__l">${H.esc(link.label)}</span>`;
  if (link.url) return `<a class="${cls}" href="${H.esc(link.url)}" target="_blank" rel="noopener" data-brand="${H.esc(link.brand || "site")}">${body}</a>`;
  return `<button type="button" class="${cls}" data-placeholder data-brand="${H.esc(link.brand || "site")}">${body}</button>`;
}
function l34soc(list, H, cls) {
  return list.map(function (s) {
    var inner = H.svg(s.brand) + `<span class="sr">${H.esc(s.label || s.brand)}</span>`;
    if (s.url) return `<a class="${cls}" href="${H.esc(s.url)}" target="_blank" rel="noopener" data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}">${inner}</a>`;
    return `<button type="button" class="${cls}" data-placeholder data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}">${inner}</button>`;
  }).join("");
}

var LAYOUTS34 = {

  /* ---------------------------------------------------------------- 1 luxury black */
  "noir-gold": {
    id: "noir-gold", name: "أسود وذهب", cat: "فخم",
    tokens: { accent: "#c9a227", bg: "#08070a", text: "#f4efe3" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "ng-row",
          `<span class="ng-t"><span class="ng-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ng-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="ng-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
           <span class="ng-n">${l34ar(l34pad(i + 1))}</span>`);
      }).join("");
      return `<div class="stage l34 l34--noir-gold">
  <div class="ng-frame">
    <header class="ng-head">
      ${H.cover}
      <span class="ng-seal">${H.av("ng-av")}</span>
      <h1 class="ng-name">${H.esc(data.name)}</h1>
      <p class="ng-id"><span>${H.esc(data.handle)}</span>${data.verified ? H.badge("ng-bdg") : ""}</p>
      <span class="ng-orn" aria-hidden="true"><i></i><b>\u25c6</b><i></i></span>
      ${data.tagline ? `<p class="ng-tag">${H.esc(data.tagline)}</p>` : ""}
      ${H.socials.length ? `<nav class="ng-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "ng-sb")}</nav>` : ""}
    </header>
    <nav class="ng-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ng-foot">
      ${data.followers ? `<span class="ng-fol">${H.esc(data.followers)}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 2 minimal white */
  "white-ink": {
    id: "white-ink", name: "أبيض وحبر", cat: "مينيمال",
    tokens: { accent: "#111111", bg: "#ffffff", text: "#111111" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "wi-row",
          `<span class="wi-t"><span class="wi-l">${H.esc(l.label)}</span>${l.sub ? `<span class="wi-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="wi-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`);
      }).join("");
      var soc = H.socials.map(function (s) {
        var t = `<span class="wi-st">${H.esc((s.label || s.brand))}</span>`;
        if (s.url) return `<a class="wi-sa" href="${H.esc(s.url)}" target="_blank" rel="noopener" data-brand="${H.esc(s.brand)}">${t}</a>`;
        return `<button type="button" class="wi-sa" data-placeholder data-brand="${H.esc(s.brand)}">${t}</button>`;
      }).join("");
      return `<div class="stage l34 l34--white-ink">
  <div class="wi-wrap">
    ${H.cover}
    <header class="wi-top">
      <span class="wi-avw">${H.av("wi-av")}</span>
      <div class="wi-id">
        <h1 class="wi-name">${H.esc(data.name)}</h1>
        <p class="wi-hand">${H.esc(data.handle)}${data.verified ? H.badge("wi-bdg") : ""}</p>
      </div>
    </header>
    ${data.tagline || data.bio ? `<p class="wi-lede">${H.esc(data.bio || data.tagline)}</p>` : ""}
    <nav class="wi-list" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="wi-foot">
      ${soc ? `<nav class="wi-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${soc}</nav>` : ""}
      ${data.followers ? `<p class="wi-fol">${H.esc(data.followers)}</p>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 3 cyberpunk neon */
  "cyber-neon": {
    id: "cyber-neon", name: "نيون سايبر", cat: "مستقبلي",
    tokens: { accent: "#ff2d95", bg: "#07030f", text: "#eaf6ff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "cn-row",
          `<span class="cn-idx">${l34pad(i + 1)}</span>
           <span class="cn-t"><span class="cn-l">${H.esc(l.label)}</span>${l.sub ? `<span class="cn-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="cn-meter" aria-hidden="true"><i style="width:${38 + ((i * 17) % 55)}%"></i></span>`);
      }).join("");
      return `<div class="stage l34 l34--cyber-neon">
  <div class="cn-scan" aria-hidden="true"></div>
  ${H.socials.length ? `<nav class="cn-rail" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "cn-sb")}</nav>` : ""}
  <div class="cn-body">
    <header class="cn-head">
      ${H.cover}
      <span class="cn-avw"><span class="cn-corner" aria-hidden="true"></span>${H.av("cn-av")}</span>
      <div class="cn-titles">
        <h1 class="cn-name" data-txt="${H.esc(data.name)}">${H.esc(data.name)}</h1>
        <p class="cn-hand">${H.esc(data.handle)}${data.verified ? H.badge("cn-bdg") : ""}</p>
        ${data.tagline ? `<p class="cn-tag">${H.esc(data.tagline)}</p>` : ""}
      </div>
    </header>
    <nav class="cn-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="cn-foot">
      <span class="cn-live"><i aria-hidden="true"></i> SYSTEM ONLINE</span>
      ${data.followers ? `<span class="cn-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 4 glassmorphism */
  "glass-deck": {
    id: "glass-deck", name: "زجاج عائم", cat: "زجاجي",
    tokens: { accent: "#8ab4ff", bg: "#101a33", text: "#f2f7ff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "gd-tile" + (i === 0 ? " gd-tile--wide" : ""),
          `<span class="gd-ic">${H.svg(l.brand || "site")}</span>
           <span class="gd-t"><span class="gd-l">${H.esc(l.label)}</span>${l.sub ? `<span class="gd-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--glass-deck">
  <div class="gd-blobs" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="gd-card">
    ${H.cover}
    <div class="gd-top">
      <span class="gd-avw">${H.av("gd-av")}</span>
      <h1 class="gd-name">${H.esc(data.name)}</h1>
      <p class="gd-hand">${H.esc(data.handle)}${data.verified ? H.badge("gd-bdg") : ""}</p>
      ${data.tagline ? `<p class="gd-tag">${H.esc(data.tagline)}</p>` : ""}
      ${H.socials.length ? `<nav class="gd-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "gd-sb")}</nav>` : ""}
    </div>
    <nav class="gd-grid" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <div class="gd-foot">
      ${data.followers ? `<span class="gd-fol">${H.esc(data.followers)}</span>` : ""}
      ${H.cta}
    </div>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 5 brutalist */
  "brutal-raw": {
    id: "brutal-raw", name: "وحشي خام", cat: "وحشي",
    tokens: { accent: "#111111", bg: "#f2efe6", text: "#0b0b0b" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "br-row",
          `<span class="br-n">${l34pad(i + 1)}</span>
           <span class="br-t"><span class="br-l">${H.esc(l.label)}</span>${l.sub ? `<span class="br-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="br-arrow" aria-hidden="true">\u2197</span>`);
      }).join("");
      return `<div class="stage l34 l34--brutal-raw">
  <div class="br-wrap">
    ${H.cover}
    <header class="br-head">
      <h1 class="br-name">${H.esc(data.name)}</h1>
      <div class="br-meta">
        <span class="br-avw">${H.av("br-av")}</span>
        <p class="br-hand">${H.esc(data.handle)}${data.verified ? H.badge("br-bdg") : ""}</p>
      </div>
    </header>
    ${data.tagline ? `<p class="br-strip">${H.esc(data.tagline)}</p>` : ""}
    <nav class="br-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="br-foot">
      ${H.socials.length ? `<nav class="br-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "br-sb")}</nav>` : ""}
      <span class="br-fol">${H.esc(data.followers || "")}</span>
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 6 retro 90s */
  "retro-90s": {
    id: "retro-90s", name: "تسعينات", cat: "ريترو",
    tokens: { accent: "#1a3ea8", bg: "#c3c7cd", text: "#101018" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "r9-btn",
          `<span class="r9-ic">${H.svg(l.brand || "site")}</span><span class="r9-l">${H.esc(l.label)}</span>${l.sub ? `<span class="r9-s">${H.esc(l.sub)}</span>` : ""}`);
      }).join("");
      return `<div class="stage l34 l34--retro-90s">
  <div class="r9-win">
    <div class="r9-bar"><span class="r9-t">links.exe</span><span class="r9-btns" aria-hidden="true"><i>_</i><i>\u25a1</i><i>\u00d7</i></span></div>
    <div class="r9-body">
      ${H.cover}
      <header class="r9-head">
        <span class="r9-avw">${H.av("r9-av")}<em>88\u00d788</em></span>
        <div class="r9-id">
          <h1 class="r9-name">${H.esc(data.name)}</h1>
          <p class="r9-hand">${H.esc(data.handle)}${data.verified ? H.badge("r9-bdg") : ""}</p>
        </div>
      </header>
      ${data.tagline ? `<div class="r9-marquee"><span>${H.esc(data.tagline)} \u00b7 ${H.esc(data.tagline)} \u00b7 ${H.esc(data.tagline)} \u00b7 </span></div>` : ""}
      <nav class="r9-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <div class="r9-foot">
        ${H.socials.length ? `<nav class="r9-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "r9-sb")}</nav>` : ""}
        <p class="r9-count">\u0627\u0644\u0632\u0648\u0627\u0631: <b>001337</b></p>
      </div>
      <div class="r9-under"><span aria-hidden="true"></span> قيد الإنشاء دائماً</div>
    </div>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 7 nature organic */
  "nature-organic": {
    id: "nature-organic", name: "\u0637\u0628\u064a\u0639\u0629 \u0639\u0636\u0648\u064a\u0629", cat: "\u0637\u0628\u064a\u0639\u064a",
    tokens: { accent: "#5c7a5a", bg: "#eef2e6", text: "#22301f" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "no-row" + (i % 2 ? " no-row--in" : ""),
          `<span class="no-dot" aria-hidden="true"></span>
           <span class="no-t"><span class="no-l">${H.esc(l.label)}</span>${l.sub ? `<span class="no-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--nature-organic">
  <div class="no-leaf" aria-hidden="true"><svg viewBox="0 0 120 160"><path d="M60 158C60 96 22 74 10 22c54 6 92 40 96 96 2 24-14 40-46 40Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M60 156c0-56 20-86 44-120" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></div>
  <div class="no-leaf2" aria-hidden="true"><svg viewBox="0 0 120 160"><path d="M60 158C60 96 22 74 10 22c54 6 92 40 96 96 2 24-14 40-46 40Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M60 156c0-56 20-86 44-120" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></div>
  <div class="no-wrap">
    ${H.cover}
    <header class="no-head">
      <span class="no-avw">${H.av("no-av")}</span>
      <h1 class="no-name">${H.esc(data.name)}</h1>
      <p class="no-hand">${H.esc(data.handle)}${data.verified ? H.badge("no-bdg") : ""}</p>
      ${data.tagline ? `<p class="no-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="no-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="no-foot">
      ${H.socials.length ? `<nav class="no-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "no-sb")}</nav>` : ""}
      ${data.followers ? `<span class="no-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 8 editorial magazine */
  "editorial-grid": {
    id: "editorial-grid", name: "\u0645\u062c\u0644\u0629", cat: "\u062a\u062d\u0631\u064a\u0631\u064a",
    tokens: { accent: "#b3261e", bg: "#f7f4ee", text: "#17130f" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "ed-row",
          `<span class="ed-n">${l34pad(i + 1)}</span>
           <span class="ed-t"><span class="ed-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ed-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="ed-go" aria-hidden="true">\u2190</span>`);
      }).join("");
      return `<div class="stage l34 l34--editorial-grid">
  <div class="ed-wrap">
    ${H.cover}
    <header class="ed-mast">
      <div class="ed-kicker"><span>\u0627\u0644\u0639\u062f\u062f \u0660\u0667</span><span>\u0635\u0641\u062d\u0629 \u0634\u062e\u0635\u064a\u0629</span></div>
      <h1 class="ed-name">${H.esc(data.name)}</h1>
      <div class="ed-by">
        <span class="ed-avw">${H.av("ed-av")}</span>
        <span class="ed-byline">${H.esc(data.handle)}${data.verified ? H.badge("ed-bdg") : ""}</span>
        ${data.followers ? `<span class="ed-fol">${H.esc(data.followers)}</span>` : ""}
      </div>
    </header>
    <div class="ed-body">
      ${data.tagline || data.bio ? `<p class="ed-lede">${H.esc(data.bio || data.tagline)}</p>` : ""}
      <nav class="ed-index" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    </div>
    <footer class="ed-foot">
      ${H.socials.length ? `<nav class="ed-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "ed-sb")}</nav>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 9 3d futuristic */
  "futura-3d": {
    id: "futura-3d", name: "\u062b\u0644\u0627\u062b\u064a \u0627\u0644\u0623\u0628\u0639\u0627\u062f", cat: "\u0645\u0633\u062a\u0642\u0628\u0644\u064a",
    tokens: { accent: "#7dd3fc", bg: "#060a12", text: "#eaf2ff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "f3-row",
          `<span class="f3-face"><span class="f3-ic">${H.svg(l.brand || "site")}</span>
           <span class="f3-t"><span class="f3-l">${H.esc(l.label)}</span>${l.sub ? `<span class="f3-s">${H.esc(l.sub)}</span>` : ""}</span></span>`);
      }).join("");
      return `<div class="stage l34 l34--futura-3d">
  <div class="f3-floor" aria-hidden="true"></div>
  <div class="f3-scene">
    <header class="f3-head">
      ${H.cover}
      <span class="f3-orb"><span class="f3-ring" aria-hidden="true"></span>${H.av("f3-av")}</span>
      <h1 class="f3-name">${H.esc(data.name)}</h1>
      <p class="f3-hand">${H.esc(data.handle)}${data.verified ? H.badge("f3-bdg") : ""}</p>
      ${data.tagline ? `<p class="f3-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="f3-stack" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="f3-foot">
      ${H.socials.length ? `<nav class="f3-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "f3-sb")}</nav>` : ""}
      ${data.followers ? `<span class="f3-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 10 japanese zen */
  "zen-ink": {
    id: "zen-ink", name: "\u0632\u064a\u0646", cat: "\u0647\u0627\u062f\u0626",
    tokens: { accent: "#2b2b2b", bg: "#f4f1ea", text: "#1c1c1c" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "zn-row",
          `<span class="zn-dot" aria-hidden="true"></span><span class="zn-l">${H.esc(l.label)}</span>`);
      }).join("");
      return `<div class="stage l34 l34--zen-ink">
  <div class="zn-wrap">
    ${H.cover}
    <header class="zn-head">
      <span class="zn-enso" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="252 32" transform="rotate(-38 50 50)"/></svg></span>
      <span class="zn-avw">${H.av("zn-av")}</span>
      <h1 class="zn-name">${H.esc(data.name)}</h1>
      <p class="zn-hand">${H.esc(data.handle)}${data.verified ? H.badge("zn-bdg") : ""}</p>
    </header>
    <span class="zn-rule" aria-hidden="true"></span>
    ${data.tagline ? `<p class="zn-tag">${H.esc(data.tagline)}</p>` : ""}
    <nav class="zn-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="zn-foot">
      ${H.socials.length ? `<nav class="zn-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "zn-sb")}</nav>` : ""}
      ${data.followers ? `<span class="zn-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 11 streetwear */
  "street-sticker": {
    id: "street-sticker", name: "\u0634\u0627\u0631\u0639", cat: "\u062d\u0636\u0631\u064a",
    tokens: { accent: "#f5c518", bg: "#2a2b2e", text: "#f4f4f4" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        var tilt = [-1.6, 1.1, -0.7, 1.8, -1.2, 0.8][i % 6];
        var w = [100, 86, 94, 78, 100, 90][i % 6];
        return l34row(l, H, "st-row",
          `<span class="st-t"><span class="st-l">${H.esc(l.label)}</span>${l.sub ? `<span class="st-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="st-tag" aria-hidden="true">${l34pad(i + 1)}</span>`).replace('class="st-row"', `class="st-row" style="--tilt:${tilt}deg;--w:${w}%"`);
      }).join("");
      return `<div class="stage l34 l34--street-sticker">
  <div class="st-ghost" aria-hidden="true">832</div>
  <div class="st-wrap">
    ${H.cover}
    <header class="st-head">
      <span class="st-avw">${H.av("st-av")}<i aria-hidden="true">\u2605</i></span>
      <h1 class="st-name" data-txt="${H.esc(data.name)}">${H.esc(data.name)}</h1>
      <p class="st-hand">${H.esc(data.handle)}${data.verified ? H.badge("st-bdg") : ""}</p>
      ${data.tagline ? `<p class="st-tape">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="st-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="st-foot">
      ${H.socials.length ? `<nav class="st-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "st-sb")}</nav>` : ""}
      ${data.followers ? `<span class="st-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 12 pastel dream */
  "pastel-cloud": {
    id: "pastel-cloud", name: "\u062d\u0644\u0645 \u0628\u0627\u0633\u062a\u064a\u0644", cat: "\u0646\u0627\u0639\u0645",
    tokens: { accent: "#f9a8d4", bg: "#fdf2f8", text: "#3b2a3a" },
    stage: function (data, d, H) {
      var tones = ["lilac", "mint", "peach", "sky", "rose", "butter"];
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "pc-bub pc-bub--" + tones[i % 6] + " pc-bub--" + (["s", "e", "c"][i % 3]),
          `<span class="pc-ic">${H.svg(l.brand || "site")}</span>
           <span class="pc-t"><span class="pc-l">${H.esc(l.label)}</span>${l.sub ? `<span class="pc-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--pastel-cloud">
  <div class="pc-blobs" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="pc-wrap">
    ${H.cover}
    <header class="pc-head">
      <span class="pc-avw">${H.av("pc-av")}</span>
      <h1 class="pc-name">${H.esc(data.name)}</h1>
      <p class="pc-hand">${H.esc(data.handle)}${data.verified ? H.badge("pc-bdg") : ""}</p>
      ${data.tagline ? `<p class="pc-tag">${H.esc(data.tagline)}</p>` : ""}
      ${H.socials.length ? `<nav class="pc-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "pc-sb")}</nav>` : ""}
    </header>
    <nav class="pc-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    ${data.followers ? `<p class="pc-fol">${H.esc(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 13 swiss design */
  "swiss-grid": {
    id: "swiss-grid", name: "\u0633\u0648\u064a\u0633\u0631\u064a", cat: "\u0634\u0628\u0643\u064a",
    tokens: { accent: "#e5352b", bg: "#f2f2ef", text: "#111111" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "sw-row",
          `<span class="sw-n">${l34pad(i + 1)}</span>
           <span class="sw-t"><span class="sw-l">${H.esc(l.label)}</span>${l.sub ? `<span class="sw-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--swiss-grid">
  <div class="sw-grid-lines" aria-hidden="true"></div>
  <div class="sw-wrap">
    ${H.cover}
    <header class="sw-head">
      <span class="sw-mark" aria-hidden="true"></span>
      <div class="sw-id">
        <p class="sw-kicker">\u0641\u0647\u0631\u0633 \u0627\u0644\u0631\u0648\u0627\u0628\u0637</p>
        <h1 class="sw-name">${H.esc(data.name)}</h1>
        <p class="sw-hand">${H.esc(data.handle)}${data.verified ? H.badge("sw-bdg") : ""}</p>
      </div>
      <span class="sw-avw">${H.av("sw-av")}</span>
    </header>
    ${data.tagline ? `<p class="sw-lede">${H.esc(data.tagline)}</p>` : ""}
    <nav class="sw-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="sw-foot">
      <span class="sw-fol">${H.esc(data.followers || "")}</span>
      ${H.socials.length ? `<nav class="sw-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "sw-sb")}</nav>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 14 y2k digital */
  "y2k-chrome": {
    id: "y2k-chrome", name: "\u064a\u0648\u0643\u0648", cat: "\u0631\u064a\u062a\u0631\u0648",
    tokens: { accent: "#8bd3ff", bg: "#0b1030", text: "#f0f4ff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "yk-btn",
          `<span class="yk-shine" aria-hidden="true"></span>
           <span class="yk-ic">${H.svg(l.brand || "site")}</span>
           <span class="yk-t"><span class="yk-l">${H.esc(l.label)}</span>${l.sub ? `<span class="yk-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--y2k-chrome">
  <div class="yk-stars" aria-hidden="true"></div>
  <div class="yk-panel">
    <div class="yk-bar"><span class="yk-title">\u066b \u0645\u0644\u0641\u064a \u0627\u0644\u0634\u062e\u0635\u064a \u066b</span></div>
    <div class="yk-body">
      ${H.cover}
      <header class="yk-head">
        <span class="yk-avw"><span class="yk-avring" aria-hidden="true"></span>${H.av("yk-av")}<i class="yk-spark" aria-hidden="true">\u2726</i></span>
        <h1 class="yk-name">${H.esc(data.name)}</h1>
        <p class="yk-hand">${H.esc(data.handle)}${data.verified ? H.badge("yk-bdg") : ""}</p>
        ${data.tagline ? `<p class="yk-tag">${H.esc(data.tagline)}</p>` : ""}
        ${H.socials.length ? `<nav class="yk-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "yk-sb")}</nav>` : ""}
      </header>
      <nav class="yk-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <p class="yk-foot">${data.followers ? `<span>${H.esc(data.followers)}</span>` : ""}<span class="yk-blink">\u258c</span></p>
    </div>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 15 luxury fashion */
  "maison": {
    id: "maison", name: "\u0645\u0627\u064a\u0632\u0648\u0646", cat: "\u0641\u062e\u0645",
    tokens: { accent: "#111111", bg: "#f6f4f0", text: "#141414" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "ms-row",
          `<span class="ms-l">${H.esc(l.label)}</span>
           <span class="ms-s">${H.esc(l.sub || "")}</span>
           <span class="ms-go" aria-hidden="true">\u2014</span>`);
      }).join("");
      return `<div class="stage l34 l34--maison">
  <div class="ms-hero">
    ${H.av("ms-portrait")}
    <div class="ms-veil" aria-hidden="true"></div>
    <header class="ms-head">
      <p class="ms-house">${H.esc(data.handle)}</p>
      <h1 class="ms-name">${H.esc(data.name)}${data.verified ? H.badge("ms-bdg") : ""}</h1>
    </header>
  </div>
  <div class="ms-body">
    ${data.tagline ? `<p class="ms-tag">${H.esc(data.tagline)}</p>` : ""}
    <nav class="ms-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ms-foot">
      ${H.socials.length ? `<nav class="ms-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "ms-sb")}</nav>` : ""}
      ${data.followers ? `<span class="ms-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 16 gaming interface */
  "hud-game": {
    id: "hud-game", name: "\u0648\u0627\u062c\u0647\u0629 \u0644\u0627\u0639\u0628", cat: "\u062a\u0642\u0646\u064a",
    tokens: { accent: "#5ef08a", bg: "#070c0a", text: "#e6fff0" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "hg-row",
          `<span class="hg-corner" aria-hidden="true"></span>
           <span class="hg-ic">${H.svg(l.brand || "site")}</span>
           <span class="hg-t"><span class="hg-l">${H.esc(l.label)}</span>${l.sub ? `<span class="hg-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="hg-lv" aria-hidden="true">LV.${l34pad(i + 1)}</span>`);
      }).join("");
      return `<div class="stage l34 l34--hud-game">
  <span class="hg-frame" aria-hidden="true"></span>
  <div class="hg-top">
    <span class="hg-tag">PROFILE</span>
    <span class="hg-xp"><i aria-hidden="true"></i><b>${data.followers ? H.esc(data.followers) : "12.4K"}</b></span>
  </div>
  <header class="hg-head">
    ${H.cover}
    <span class="hg-avw"><span class="hg-avframe" aria-hidden="true"></span>${H.av("hg-av")}</span>
    <h1 class="hg-name">${H.esc(data.name)}</h1>
    <p class="hg-hand">${H.esc(data.handle)}${data.verified ? H.badge("hg-bdg") : ""}</p>
    ${data.tagline ? `<p class="hg-tag2">${H.esc(data.tagline)}</p>` : ""}
  </header>
  <nav class="hg-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
  <footer class="hg-foot">
    ${H.socials.length ? `<nav class="hg-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "hg-sb")}</nav>` : ""}
    <span class="hg-hint">SELECT \u25b8</span>
  </footer>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 17 terminal */
  "tty-green": {
    id: "tty-green", name: "\u0637\u0631\u0641\u064a\u0629 \u062e\u0636\u0631\u0627\u0621", cat: "\u062a\u0642\u0646\u064a",
    tokens: { accent: "#54e08a", bg: "#050a07", text: "#d6f5e0" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "tt-row",
          `<span class="tt-pr" aria-hidden="true">&gt;</span>
           <span class="tt-t"><span class="tt-l">${H.esc(l.label)}</span>${l.sub ? `<span class="tt-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="tt-x" aria-hidden="true">${l34pad(i + 1)}</span>`);
      }).join("");
      return `<div class="stage l34 l34--tty-green">
  <div class="tt-win">
    <div class="tt-bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span>~/profile \u2014 bash</span></div>
    <div class="tt-body">
      ${H.cover}
      <header class="tt-head">
        <p class="tt-cmd">$ whoami</p>
        <span class="tt-avw">${H.av("tt-av")}</span>
        <h1 class="tt-name">${H.esc(data.name)}</h1>
        <p class="tt-hand">${H.esc(data.handle)}${data.verified ? H.badge("tt-bdg") : ""}</p>
        ${data.tagline ? `<p class="tt-tag"># ${H.esc(data.tagline)}</p>` : ""}
        <p class="tt-cmd">$ ls links/</p>
      </header>
      <nav class="tt-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="tt-foot">
        ${H.socials.length ? `<nav class="tt-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "tt-sb")}</nav>` : ""}
        <p class="tt-cur">${data.followers ? H.esc(data.followers) : ""}<span aria-hidden="true">\u2588</span></p>
      </footer>
    </div>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 18 art gallery */
  "gallery-wall": {
    id: "gallery-wall", name: "\u0645\u0639\u0631\u0636", cat: "\u062a\u062d\u0631\u064a\u0631\u064a",
    tokens: { accent: "#8a6f4a", bg: "#efece4", text: "#1e1b17" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "gw-work",
          `<span class="gw-frame"><span class="gw-in">${H.svg(l.brand || "site")}</span></span>
           <span class="gw-cap"><span class="gw-n">\u0631\u0642\u0645 ${l34ar(l34pad(i + 1))}</span><span class="gw-l">${H.esc(l.label)}</span>${l.sub ? `<span class="gw-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--gallery-wall">
  <div class="gw-spot" aria-hidden="true"></div>
  <div class="gw-wrap">
    ${H.cover}
    <header class="gw-head">
      <span class="gw-port"><span class="gw-portin">${H.av("gw-av")}</span></span>
      <h1 class="gw-name">${H.esc(data.name)}</h1>
      <p class="gw-hand">${H.esc(data.handle)}${data.verified ? H.badge("gw-bdg") : ""}</p>
      ${data.tagline ? `<p class="gw-plaque">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="gw-grid" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="gw-foot">
      ${H.socials.length ? `<nav class="gw-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "gw-sb")}</nav>` : ""}
      ${data.followers ? `<span class="gw-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 19 liquid design */
  "liquid-flow": {
    id: "liquid-flow", name: "\u0633\u0627\u0626\u0644", cat: "\u0639\u0636\u0648\u064a",
    tokens: { accent: "#7c5cff", bg: "#0b0718", text: "#f3eeff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "lq-row" + (i % 2 ? " lq-row--b" : ""),
          `<span class="lq-l">${H.esc(l.label)}</span>${l.sub ? `<span class="lq-s">${H.esc(l.sub)}</span>` : ""}`);
      }).join("");
      return `<div class="stage l34 l34--liquid-flow">
  <div class="lq-goo" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="lq-wrap">
    ${H.cover}
    <header class="lq-head">
      <span class="lq-avw">${H.av("lq-av")}</span>
      <h1 class="lq-name">${H.esc(data.name)}</h1>
      <p class="lq-hand">${H.esc(data.handle)}${data.verified ? H.badge("lq-bdg") : ""}</p>
      ${data.tagline ? `<p class="lq-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="lq-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="lq-foot">
      ${H.socials.length ? `<nav class="lq-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "lq-sb")}</nav>` : ""}
      ${data.followers ? `<span class="lq-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 20 architecture */
  "blueprint-plan": {
    id: "blueprint-plan", name: "\u0645\u062e\u0637\u0637", cat: "\u0647\u0646\u062f\u0633\u064a",
    tokens: { accent: "#7cc4ff", bg: "#0a2036", text: "#e6f3ff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "bp-row",
          `<span class="bp-tick" aria-hidden="true"></span>
           <span class="bp-n">${l34pad(i + 1)}</span>
           <span class="bp-t"><span class="bp-l">${H.esc(l.label)}</span>${l.sub ? `<span class="bp-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="bp-lead" aria-hidden="true"></span>`);
      }).join("");
      return `<div class="stage l34 l34--blueprint-plan">
  <div class="bp-wrap">
    ${H.cover}
    <header class="bp-head">
      <span class="bp-cross"><span>${H.av("bp-av")}</span></span>
      <div class="bp-id">
        <p class="bp-kicker">SHEET 01 / PROFILE</p>
        <h1 class="bp-name">${H.esc(data.name)}</h1>
        <p class="bp-hand">${H.esc(data.handle)}${data.verified ? H.badge("bp-bdg") : ""}</p>
      </div>
    </header>
    ${data.tagline ? `<p class="bp-tag">${H.esc(data.tagline)}</p>` : ""}
    <nav class="bp-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="bp-foot">
      <div class="bp-sheet">
        <span>832 LINKS</span><span>SCALE 1:1</span><span>${H.esc(data.followers || "")}</span>
      </div>
      ${H.socials.length ? `<nav class="bp-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "bp-sb")}</nav>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 21 comic pop art */
  "pop-comic": {
    id: "pop-comic", name: "\u0643\u0648\u0645\u064a\u0643", cat: "\u062c\u0631\u0627\u0641\u064a\u0643\u064a",
    tokens: { accent: "#ffd400", bg: "#fff8e7", text: "#111111" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "po-bub" + (i % 2 ? " po-bub--alt" : ""),
          `<span class="po-l">${H.esc(l.label)}</span>${l.sub ? `<span class="po-s">${H.esc(l.sub)}</span>` : ""}`);
      }).join("");
      return `<div class="stage l34 l34--pop-comic">
  <div class="po-dots" aria-hidden="true"></div>
  <div class="po-wrap">
    ${H.cover}
    <header class="po-head">
      <span class="po-burst" aria-hidden="true"></span>
      <span class="po-avw">${H.av("po-av")}</span>
      <h1 class="po-name">${H.esc(data.name)}</h1>
      <p class="po-hand">${H.esc(data.handle)}${data.verified ? H.badge("po-bdg") : ""}</p>
      ${data.tagline ? `<p class="po-tag">${H.esc(data.tagline)}</p>` : ""}
      ${H.socials.length ? `<nav class="po-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "po-sb")}</nav>` : ""}
    </header>
    <nav class="po-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    ${data.followers ? `<p class="po-fol">${H.esc(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 22 dark editorial */
  "dark-editorial": {
    id: "dark-editorial", name: "\u062a\u062d\u0631\u064a\u0631 \u062f\u0627\u0643\u0646", cat: "\u062a\u062d\u0631\u064a\u0631\u064a",
    tokens: { accent: "#ff5a3c", bg: "#141414", text: "#f2f0ec" },
    stage: function (data, d, H) {
      var parts = String(data.name || "").trim().split(/\s+/);
      var first = parts[0] || "", rest = parts.slice(1).join(" ");
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "de-row",
          `<span class="de-n">${l34pad(i + 1)}</span>
           <span class="de-t"><span class="de-l">${H.esc(l.label)}</span>${l.sub ? `<span class="de-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="de-go" aria-hidden="true">\u2192</span>`);
      }).join("");
      return `<div class="stage l34 l34--dark-editorial">
  <div class="de-wrap">
    ${H.cover}
    <header class="de-head">
      <p class="de-kicker"><span>\u0645\u0644\u0641</span><span>${H.esc(data.followers || "")}</span></p>
      <h1 class="de-name"><span>${H.esc(first)}</span>${rest ? `<span class="de-name2">${H.esc(rest)}</span>` : ""}</h1>
      <div class="de-by">
        <span class="de-avw">${H.av("de-av")}</span>
        <span class="de-hand">${H.esc(data.handle)}${data.verified ? H.badge("de-bdg") : ""}</span>
      </div>
    </header>
    ${data.tagline ? `<p class="de-lede">${H.esc(data.tagline)}</p>` : ""}
    <nav class="de-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="de-foot">
      ${H.socials.length ? `<nav class="de-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "de-sb")}</nav>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 23 mediterranean */
  "mediterranean": {
    id: "mediterranean", name: "\u0645\u062a\u0648\u0633\u0637\u064a", cat: "\u062f\u0627\u0641\u0626",
    tokens: { accent: "#c2603c", bg: "#f7e8d3", text: "#3b2418" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "md-arch",
          `<span class="md-ic">${H.svg(l.brand || "site")}</span>
           <span class="md-t"><span class="md-l">${H.esc(l.label)}</span>${l.sub ? `<span class="md-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--mediterranean">
  <div class="md-tiles" aria-hidden="true"></div>
  <div class="md-wrap">
    ${H.cover}
    <span class="md-sun" aria-hidden="true"></span>
    <header class="md-head">
      <span class="md-avw">${H.av("md-av")}</span>
      <h1 class="md-name">${H.esc(data.name)}</h1>
      <p class="md-hand">${H.esc(data.handle)}${data.verified ? H.badge("md-bdg") : ""}</p>
      ${data.tagline ? `<p class="md-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="md-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="md-foot">
      ${H.socials.length ? `<nav class="md-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "md-sb")}</nav>` : ""}
      ${data.followers ? `<span class="md-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 24 space exploration */
  "deep-space": {
    id: "deep-space", name: "\u0641\u0636\u0627\u0621", cat: "\u0645\u0633\u062a\u0642\u0628\u0644\u064a",
    tokens: { accent: "#a78bfa", bg: "#05060f", text: "#eef1ff" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "ds-row",
          `<span class="ds-m">M-${l34pad(i + 1)}</span>
           <span class="ds-t"><span class="ds-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ds-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="ds-go" aria-hidden="true">\u25b8</span>`);
      }).join("");
      return `<div class="stage l34 l34--deep-space">
  <div class="ds-stars" aria-hidden="true"></div>
  <div class="ds-wrap">
    ${H.cover}
    <header class="ds-head">
      <span class="ds-orb"><span class="ds-orbit" aria-hidden="true"></span><span class="ds-orbit ds-orbit--2" aria-hidden="true"></span>${H.av("ds-av")}</span>
      <h1 class="ds-name">${H.esc(data.name)}</h1>
      <p class="ds-hand">${H.esc(data.handle)}${data.verified ? H.badge("ds-bdg") : ""}</p>
      ${data.tagline ? `<p class="ds-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="ds-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ds-foot">
      ${H.socials.length ? `<nav class="ds-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "ds-sb")}</nav>` : ""}
      ${data.followers ? `<span class="ds-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 25 luxury minimal */
  "luxe-min": {
    id: "luxe-min", name: "\u0645\u064a\u0646\u064a\u0645\u0627\u0644 \u0641\u0627\u062e\u0631", cat: "\u0645\u064a\u0646\u064a\u0645\u0627\u0644",
    tokens: { accent: "#1a1a1a", bg: "#f5f3ef", text: "#1a1a1a" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "lm-row",
          `<span class="lm-l">${H.esc(l.label)}</span><span class="lm-go" aria-hidden="true">\u2192</span>`);
      }).join("");
      return `<div class="stage l34 l34--luxe-min">
  <div class="lm-wrap">
    ${H.cover}
    <header class="lm-head">
      <span class="lm-avw">${H.av("lm-av")}</span>
      <p class="lm-kicker">${H.esc(data.handle)}</p>
      <h1 class="lm-name">${H.esc(data.name)}${data.verified ? H.badge("lm-bdg") : ""}</h1>
      ${data.tagline ? `<p class="lm-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="lm-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="lm-foot">
      ${H.socials.length ? `<nav class="lm-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "lm-sb")}</nav>` : ""}
      ${data.followers ? `<span class="lm-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 26 memphis */
  "memphis-play": {
    id: "memphis-play", name: "\u0645\u0645\u0641\u064a\u0633", cat: "\u0645\u0631\u062d",
    tokens: { accent: "#ff4d6d", bg: "#fdf6e3", text: "#1b1b1b" },
    stage: function (data, d, H) {
      var tones = ["#ffd166", "#8ecae6", "#ff9ec7", "#b8e986", "#c3b1ff", "#ffb703"];
      var rows = data.links.map(function (l, i) {
        var tilt = [-2.4, 1.8, -1.2, 2.6, -1.8, 1.2][i % 6];
        return l34row(l, H, "mp-card", `<span class="mp-l">${H.esc(l.label)}</span>${l.sub ? `<span class="mp-s">${H.esc(l.sub)}</span>` : ""}`)
          .replace('class="mp-card"', `class="mp-card" style="--tilt:${tilt}deg;--fill:${tones[i % 6]}"`);
      }).join("");
      return `<div class="stage l34 l34--memphis-play">
  <span class="mp-shape mp-shape--1" aria-hidden="true"></span>
  <span class="mp-shape mp-shape--2" aria-hidden="true"></span>
  <span class="mp-squig" aria-hidden="true"><svg viewBox="0 0 120 20"><path d="M2 12c10-14 20 14 30 0s20 14 30 0 20 14 30 0 20 14 28 2" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span>
  <div class="mp-wrap">
    ${H.cover}
    <header class="mp-head">
      <span class="mp-avw">${H.av("mp-av")}</span>
      <h1 class="mp-name">${H.esc(data.name)}</h1>
      <p class="mp-hand">${H.esc(data.handle)}${data.verified ? H.badge("mp-bdg") : ""}</p>
      ${data.tagline ? `<p class="mp-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="mp-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="mp-foot">
      ${H.socials.length ? `<nav class="mp-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "mp-sb")}</nav>` : ""}
      ${data.followers ? `<span class="mp-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 27 corporate professional */
  "corporate-clean": {
    id: "corporate-clean", name: "\u0645\u0624\u0633\u0633\u064a", cat: "\u0627\u062d\u062a\u0631\u0627\u0641\u064a",
    tokens: { accent: "#1d4ed8", bg: "#eef1f6", text: "#101828" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "co-row",
          `<span class="co-ic">${H.svg(l.brand || "site")}</span>
           <span class="co-t"><span class="co-l">${H.esc(l.label)}</span>${l.sub ? `<span class="co-s">${H.esc(l.sub)}</span>` : ""}</span>
           <span class="co-chev" aria-hidden="true">\u203a</span>`);
      }).join("");
      return `<div class="stage l34 l34--corporate-clean">
  <div class="co-card">
    <div class="co-band">
      ${H.cover}
      <span class="co-avw">${H.av("co-av")}</span>
    </div>
    <div class="co-body">
      <header class="co-head">
        <h1 class="co-name">${H.esc(data.name)}${data.verified ? H.badge("co-bdg") : ""}</h1>
        <p class="co-hand">${H.esc(data.handle)}</p>
        ${data.tagline ? `<p class="co-tag">${H.esc(data.tagline)}</p>` : ""}
      </header>
      <nav class="co-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="co-foot">
        ${H.socials.length ? `<nav class="co-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "co-sb")}</nav>` : ""}
        ${data.followers ? `<span class="co-fol">${H.esc(data.followers)}</span>` : ""}
      </footer>
    </div>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 28 handmade craft */
  "handmade-paper": {
    id: "handmade-paper", name: "\u064a\u062f\u0648\u064a", cat: "\u062f\u0627\u0641\u0626",
    tokens: { accent: "#9c6644", bg: "#f3ead8", text: "#33261a" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "hm-row" + (i % 2 ? " hm-row--alt" : ""),
          `<span class="hm-stitch" aria-hidden="true"></span>
           <span class="hm-l">${H.esc(l.label)}</span>${l.sub ? `<span class="hm-s">${H.esc(l.sub)}</span>` : ""}`);
      }).join("");
      return `<div class="stage l34 l34--handmade-paper">
  <div class="hm-sheet">
    <span class="hm-tape" aria-hidden="true"></span>
    ${H.cover}
    <header class="hm-head">
      <span class="hm-avw">${H.av("hm-av")}</span>
      <h1 class="hm-name">${H.esc(data.name)}</h1>
      <p class="hm-hand">${H.esc(data.handle)}${data.verified ? H.badge("hm-bdg") : ""}</p>
      ${data.tagline ? `<p class="hm-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="hm-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="hm-foot">
      ${H.socials.length ? `<nav class="hm-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "hm-sb")}</nav>` : ""}
      <span class="hm-stamp" aria-hidden="true">832</span>
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 29 liquid chrome */
  "chrome-liquid": {
    id: "chrome-liquid", name: "\u0643\u0631\u0648\u0645 \u0633\u0627\u0626\u0644", cat: "\u0645\u0639\u062f\u0646\u064a",
    tokens: { accent: "#d7dde6", bg: "#0a0b0e", text: "#eef2f7" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "cl-slab",
          `<span class="cl-sheen" aria-hidden="true"></span>
           <span class="cl-l">${H.esc(l.label)}</span>${l.sub ? `<span class="cl-s">${H.esc(l.sub)}</span>` : ""}
           <span class="cl-go" aria-hidden="true">\u2192</span>`);
      }).join("");
      return `<div class="stage l34 l34--chrome-liquid">
  <div class="cl-haze" aria-hidden="true"></div>
  <div class="cl-wrap">
    ${H.cover}
    <header class="cl-head">
      <span class="cl-avw">${H.av("cl-av")}<i class="cl-gloss" aria-hidden="true"></i></span>
      <h1 class="cl-name">${H.esc(data.name)}</h1>
      <p class="cl-hand">${H.esc(data.handle)}${data.verified ? H.badge("cl-bdg") : ""}</p>
      ${data.tagline ? `<p class="cl-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="cl-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="cl-foot">
      ${H.socials.length ? `<nav class="cl-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "cl-sb")}</nav>` : ""}
      ${data.followers ? `<span class="cl-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 30 neo dashboard */
  "dash-modular": {
    id: "dash-modular", name: "\u0644\u0648\u062d\u0629 \u0645\u062f\u0645\u062c\u0629", cat: "\u062a\u0642\u0646\u064a",
    tokens: { accent: "#4f46e5", bg: "#eef0f4", text: "#101322" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "dm-row",
          `<span class="dm-ic">${H.svg(l.brand || "site")}</span>
           <span class="dm-t"><span class="dm-l">${H.esc(l.label)}</span>${l.sub ? `<span class="dm-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--dash-modular">
  <div class="dm-grid">
    <section class="dm-card dm-profile">
      ${H.cover}
      <span class="dm-avw">${H.av("dm-av")}</span>
      <h1 class="dm-name">${H.esc(data.name)}${data.verified ? H.badge("dm-bdg") : ""}</h1>
      <p class="dm-hand">${H.esc(data.handle)}</p>
      ${data.followers ? `<p class="dm-stat"><b>${H.esc(data.followers)}</b><span>\u0645\u062a\u0627\u0628\u0639</span></p>` : ""}
    </section>
    <section class="dm-card dm-links-card">
      <p class="dm-cap">\u0627\u0644\u0631\u0648\u0627\u0628\u0637</p>
      <nav class="dm-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    </section>
    ${data.tagline ? `<section class="dm-card dm-note"><p class="dm-cap">\u0646\u0628\u0630\u0629</p><p class="dm-tag">${H.esc(data.tagline)}</p></section>` : ""}
    ${H.socials.length ? `<section class="dm-card dm-soc-card"><p class="dm-cap">\u0627\u0644\u0645\u0646\u0635\u0627\u062a</p><nav class="dm-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "dm-sb")}</nav></section>` : ""}
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 31 vintage newspaper */
  "newsprint": {
    id: "newsprint", name: "\u0635\u062d\u064a\u0641\u0629", cat: "\u0631\u064a\u062a\u0631\u0648",
    tokens: { accent: "#8c2f1f", bg: "#f2e9d8", text: "#241c14" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "np-ad",
          `<span class="np-l">${H.esc(l.label)}</span>${l.sub ? `<span class="np-s">${H.esc(l.sub)}</span>` : ""}`);
      }).join("");
      return `<div class="stage l34 l34--newsprint">
  <div class="np-paper">
    ${H.cover}
    <header class="np-mast">
      <p class="np-line">\u0627\u0644\u0639\u062f\u062f \u0660\u0667 \u00b7 \u062f\u0645\u0634\u0642 \u00b7 \u0662\u0660\u0662\u0666</p>
      <h1 class="np-name">${H.esc(data.name)}</h1>
      <p class="np-sub">${H.esc(data.handle)}${data.verified ? H.badge("np-bdg") : ""}</p>
    </header>
    ${data.tagline ? `<p class="np-lead"><span class="np-drop">\u2756</span>${H.esc(data.tagline)}</p>` : ""}
    <div class="np-rule" aria-hidden="true"></div>
    <nav class="np-ads" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="np-foot">
      ${H.socials.length ? `<nav class="np-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "np-sb")}</nav>` : ""}
      ${data.followers ? `<span class="np-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 32 brutal color */
  "color-blocks": {
    id: "color-blocks", name: "\u0643\u062a\u0644 \u0644\u0648\u0646\u064a\u0629", cat: "\u0648\u062d\u0634\u064a",
    tokens: { accent: "#ff3b30", bg: "#ffdd00", text: "#101010" },
    stage: function (data, d, H) {
      var tones = ["#ff3b30", "#1d4ed8", "#00a878", "#ff6b00", "#7b2ff7", "#101010"];
      var inks = ["#fff8e7", "#fff8e7", "#fff8e7", "#101010", "#fff8e7", "#ffdd00"];
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "cb-band", `<span class="cb-l">${H.esc(l.label)}</span><span class="cb-go" aria-hidden="true">\u2197</span>`)
          .replace('class="cb-band"', `class="cb-band" style="--fill:${tones[i % 6]};--ink:${inks[i % 6]}"`);
      }).join("");
      return `<div class="stage l34 l34--color-blocks">
  <header class="cb-head">
    ${H.cover}
    <span class="cb-avw">${H.av("cb-av")}</span>
    <h1 class="cb-name">${H.esc(data.name)}</h1>
    <p class="cb-hand">${H.esc(data.handle)}${data.verified ? H.badge("cb-bdg") : ""}</p>
    ${data.tagline ? `<p class="cb-tag">${H.esc(data.tagline)}</p>` : ""}
  </header>
  <nav class="cb-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
  <footer class="cb-foot">
    ${H.socials.length ? `<nav class="cb-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "cb-sb")}</nav>` : ""}
    ${data.followers ? `<span class="cb-fol">${H.esc(data.followers)}</span>` : ""}
  </footer>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 33 soft 3d */
  "soft-clay": {
    id: "soft-clay", name: "\u0637\u064a\u0646 \u0646\u0627\u0639\u0645", cat: "\u0646\u0627\u0639\u0645",
    tokens: { accent: "#9db4ff", bg: "#e9eef7", text: "#2b3550" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l) {
        return l34row(l, H, "sc-pill",
          `<span class="sc-ic">${H.svg(l.brand || "site")}</span>
           <span class="sc-t"><span class="sc-l">${H.esc(l.label)}</span>${l.sub ? `<span class="sc-s">${H.esc(l.sub)}</span>` : ""}</span>`);
      }).join("");
      return `<div class="stage l34 l34--soft-clay">
  <div class="sc-wrap">
    ${H.cover}
    <header class="sc-head">
      <span class="sc-avw">${H.av("sc-av")}</span>
      <h1 class="sc-name">${H.esc(data.name)}</h1>
      <p class="sc-hand">${H.esc(data.handle)}${data.verified ? H.badge("sc-bdg") : ""}</p>
      ${data.tagline ? `<p class="sc-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="sc-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="sc-foot">
      ${H.socials.length ? `<nav class="sc-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "sc-sb")}</nav>` : ""}
      ${data.followers ? `<span class="sc-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  },

  /* ---------------------------------------------------------------- 34 experimental */
  "avant-split": {
    id: "avant-split", name: "\u0637\u0644\u064a\u0639\u064a", cat: "\u062a\u062c\u0631\u064a\u0628\u064a",
    tokens: { accent: "#f2ff4d", bg: "#0e0e10", text: "#f4f4f4" },
    stage: function (data, d, H) {
      var rows = data.links.map(function (l, i) {
        return l34row(l, H, "av-chip",
          `<span class="av-n">${l34pad(i + 1)}</span><span class="av-l">${H.esc(l.label)}</span>`);
      }).join("");
      return `<div class="stage l34 l34--avant-split">
  <div class="av-split" aria-hidden="true"></div>
  <div class="av-side">
    <span class="av-vname" aria-hidden="true">${H.esc(data.name)}</span>
    <span class="av-avw">${H.av("av-av")}</span>
    <span class="av-mark" aria-hidden="true">832 \u2014 \u0662\u0660\u0662\u0666</span>
  </div>
  <div class="av-main">
    ${H.cover}
    <header class="av-head">
      <h1 class="av-name">${H.esc(data.name)}</h1>
      <p class="av-hand">${H.esc(data.handle)}${data.verified ? H.badge("av-bdg") : ""}</p>
      ${data.tagline ? `<p class="av-tag">${H.esc(data.tagline)}</p>` : ""}
    </header>
    <nav class="av-rail" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="av-foot">
      ${H.socials.length ? `<nav class="av-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l34soc(H.socials, H, "av-sb")}</nav>` : ""}
      ${data.followers ? `<span class="av-fol">${H.esc(data.followers)}</span>` : ""}
    </footer>
  </div>
</div>`;
    }
  }

};


// 50 franchise-inspired page layouts - the universe's visual language, drawn from scratch.
//
// Second collection, kept fully separate from the 34 in layouts34.js: own file, own CSS sheet,
// own ids, own helpers. Nothing here imports from the 34 and nothing in the 34 is touched.
//
// Contract (same shape as the 34, so the renderer dispatch stays one table lookup):
//   LAYOUTS50[id] = { id, name, cat, tokens, stage(data, d, H) }
//     stage() returns the markup that replaces <div class="stage">...</div>.
//     H = { esc, svg, av, badge, socials, cover, cta, base }  (helpers from render.js)
//   CSS for every id lives in public/layouts50.css, scoped by html[data-theme="<id>"].
//   tokens are only the defaults the renderer needs before CSS loads; the real values live in
//   src/templates.js so the panel card and the design record agree with the page.
//
// Rules every layout keeps:
//   - no official logo, character art or screenshot: the recognition comes from palette,
//     type, symbol geometry, composition and motion, all drawn here;
//   - the owner's own image slots (profile photo, cover) stay large and obvious, so any
//     artwork he wants can sit on top;
//   - the owner's colour controls win: every surface reads var(--accent), var(--bg),
//     var(--text) with the template value as the fallback;
//   - no layout depends on a link having a subtitle, a photo or a bio, and one link renders;
//   - every row is an <a> when it has a URL and a <button data-placeholder> when it does not,
//     so the page's "no destination yet" toast still fires;
//   - motion is off when html[data-motion="off"], and reduced-motion is honoured.

var L50_AR = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
function l50ar(n) { return String(n).replace(/\d/g, function (c) { return L50_AR[+c]; }); }
function l50pad(n) { return (n < 10 ? "0" : "") + n; }
function l50cls(x) { return String(x == null ? "" : x).replace(/[^a-z0-9_-]/gi, ""); }

// one row: an anchor with a destination, a button without one
function l50row(link, H, cls, inner) {
  var body = inner || `<span class="${cls}__l">${H.esc(link.label)}</span>`;
  if (link.url) return `<a class="${cls}" href="${H.esc(link.url)}" target="_blank" rel="noopener" data-brand="${H.esc(link.brand || "site")}">${body}</a>`;
  return `<button type="button" class="${cls}" data-placeholder data-brand="${H.esc(link.brand || "site")}">${body}</button>`;
}

// the social strip: icons only, each one still a real link or a placeholder
function l50soc(list, H, cls) {
  return list.map(function (s) {
    var inner = H.svg(s.brand) + `<span class="sr">${H.esc(s.label || s.brand)}</span>`;
    if (s.url) return `<a class="${cls}" href="${H.esc(s.url)}" target="_blank" rel="noopener" data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}">${inner}</a>`;
    return `<button type="button" class="${cls}" data-placeholder data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}">${inner}</button>`;
  }).join("");
}

// the primitives a layout needs: avatar with the mono fallback, verified badge, cover, cta.
// Everything the owner can replace is a background-image slot, so his own photo or artwork
// drops straight in.
function l50h(data, d, H) {
  var mono = H.esc(String(data.monogram || data.name || "L").trim().slice(0, 2));
  return {
    esc: H.esc, svg: H.svg, base: H.base, socials: H.socials || [], cover: H.cover, cta: H.cta,
    photo: !!data.photo,
    name: H.esc(data.name),
    handle: H.esc(data.handle || ""),
    tagline: H.esc(data.tagline || ""),
    bio: H.esc(data.bio || data.tagline || ""),
    followers: H.esc(data.followers || ""),
    links: data.links || [],
    av: function (cls) {
      return `<span class="l50avbox ${l50cls(cls)}" role="img" aria-label="${H.esc(data.name)}"><span class="l50av l50av--mono">${mono}</span>${data.photo ? `<span class="l50av l50av--photo" style="background-image:url(&quot;${H.esc(data.photo)}&quot;)"></span>` : ""}</span>`;
    },
    badge: function (cls) {
      return `<svg class="l50bdg ${l50cls(cls)}" viewBox="0 0 24 24" role="img" aria-label="\u0645\u0648\u062b\u0651\u0642"><circle cx="12" cy="12" r="10" fill="var(--badge,#e41d2b)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
  };
}

// every entry is built here so a layout body is only its composition
function L50(id, name, cat, tokens, body) {
  return {
    id: id, name: name, cat: cat, tokens: tokens,
    stage: function (data, d, H) { return body(data, d, l50h(data, d, H)); }
  };
}

var LAYOUTS50 = {
  /* ============================================================ 1 · naruto */
  "naruto": L50("naruto", "قرية الورق", "أنمي", { accent: "#ff7a18", bg: "#0b0a0c", text: "#f6efe6" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "nr-row",
        `<span class="nr-no" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="nr-t"><span class="nr-l">${H.esc(l.label)}</span>${l.sub ? `<span class="nr-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="nr-go" aria-hidden="true">\u276f</span>`);
    }).join("");
    return `<div class="stage l50 l50--naruto">
  <div class="nr-chakra" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="nr-scroll">
    <span class="nr-rod nr-rod--top" aria-hidden="true"></span>
    <div class="nr-paper">
      <header class="nr-id">
        <span class="nr-seal">${H.av("nr-av")}</span>
        <div class="nr-idt">
          <span class="nr-kicker">\u0634\u064a\u0646\u0648\u0628\u064a \u00b7 012</span>
          <h1 class="nr-name">${H.name}</h1>
          <p class="nr-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("nr-bdg") : ""}</p>
        </div>
        <span class="nr-rank" aria-hidden="true">\u5fcd</span>
      </header>
      ${H.tagline ? `<p class="nr-tag">${H.tagline}</p>` : ""}
      <nav class="nr-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="nr-foot">
        ${H.socials.length ? `<nav class="nr-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "nr-sb")}</nav>` : ""}
        ${H.followers ? `<span class="nr-fol">${H.followers}</span>` : ""}
        ${H.cta}
      </footer>
    </div>
    <span class="nr-rod nr-rod--bot" aria-hidden="true"></span>
  </div>
</div>`;
  }),

  /* ============================================================ 2 · one piece */
  "one-piece": L50("one-piece", "ورقة المكافأة", "أنمي", { accent: "#d8a13a", bg: "#071a2b", text: "#f4e7cf" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "op-row",
        `<span class="op-nail" aria-hidden="true"></span>
         <span class="op-t"><span class="op-l">${H.esc(l.label)}</span>${l.sub ? `<span class="op-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="op-go" aria-hidden="true">\u2693</span>`);
    }).join("");
    return `<div class="stage l50 l50--one-piece">
  <div class="op-waves" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="op-grid">
    <article class="op-poster">
      <p class="op-word" aria-hidden="true">WANTED</p>
      <div class="op-frame"><span class="op-port">${H.av("op-av")}</span></div>
      <h1 class="op-name">${H.name}</h1>
      <p class="op-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("op-bdg") : ""}</p>
      <p class="op-bounty"><span>\u0645\u0643\u0627\u0641\u0623\u0629</span><b>300,000,000</b><i aria-hidden="true">\u0628\u0631\u064a</i></p>
      ${H.tagline ? `<p class="op-tag">${H.tagline}</p>` : ""}
    </article>
    <div class="op-side">
      <nav class="op-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="op-foot">
        ${H.socials.length ? `<nav class="op-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "op-sb")}</nav>` : ""}
        ${H.followers ? `<span class="op-fol">${H.followers}</span>` : ""}
        ${H.cta}
      </footer>
    </div>
  </div>
</div>`;
  }),

  /* ============================================================ 3 · dragon ball */
  "dragon-ball": L50("dragon-ball", "مستوى القوة", "أنمي", { accent: "#ffb01f", bg: "#0a1226", text: "#eaf2ff" }, function (data, d, H) {
    var top = Math.max(1000, H.links.length * 2400);
    var rows = H.links.map(function (l, i) {
      var power = top - i * Math.round(top / Math.max(4, H.links.length + 1));
      var pct = 96 - i * Math.round(70 / Math.max(1, H.links.length));
      return l50row(l, H, "db-row",
        `<span class="db-head"><span class="db-l">${H.esc(l.label)}</span><span class="db-p">${l50ar(String(power))}</span></span>
         <span class="db-bar" aria-hidden="true"><i style="--w:${Math.max(18, pct)}%"></i></span>
         ${l.sub ? `<span class="db-s">${H.esc(l.sub)}</span>` : ""}`);
    }).join("");
    return `<div class="stage l50 l50--dragon-ball">
  <div class="db-aura" aria-hidden="true"><i></i></div>
  <div class="db-hud">
    <span class="db-hudbar" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    <span class="db-hudtxt" aria-hidden="true">SCOUTER \u00b7 07</span>
  </div>
  <header class="db-id">
    <span class="db-ring">${H.av("db-av")}</span>
    <div class="db-idt">
      <h1 class="db-name">${H.name}</h1>
      <p class="db-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("db-bdg") : ""}</p>
      ${H.tagline ? `<p class="db-tag">${H.tagline}</p>` : ""}
    </div>
  </header>
  <nav class="db-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
  <footer class="db-foot">
    ${H.socials.length ? `<nav class="db-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "db-sb")}</nav>` : ""}
    <span class="db-stats">${H.followers ? `<b>${H.followers}</b>` : ""}<b>${l50ar(String(H.links.length))} \u0631\u0648\u0627\u0628\u0637</b></span>
    ${H.cta}
  </footer>
</div>`;
  }),

  /* ============================================================ 4 · hunter x hunter */
  "hunter-license": L50("hunter-license", "رخصة صياد", "أنمي", { accent: "#d8b45a", bg: "#0b1512", text: "#e9f0e6" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "hl-row",
        `<span class="hl-i" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="hl-t"><span class="hl-l">${H.esc(l.label)}</span>${l.sub ? `<span class="hl-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="hl-go" aria-hidden="true">\u2731</span>`);
    }).join("");
    return `<div class="stage l50 l50--hunter-license">
  <div class="hl-topo" aria-hidden="true"></div>
  <div class="hl-wrap">
    <article class="hl-card">
      <div class="hl-photo"><span class="hl-port">${H.av("hl-av")}</span><span class="hl-scan" aria-hidden="true"></span></div>
      <div class="hl-data">
        <span class="hl-kicker">HUNTER LICENSE \u00b7 2 \u2605</span>
        <h1 class="hl-name">${H.name}</h1>
        <p class="hl-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("hl-bdg") : ""}</p>
        <dl class="hl-fields">
          <div><dt>\u0627\u0644\u0631\u0642\u0645</dt><dd dir="ltr">832-0416-77</dd></div>
          <div><dt>\u0627\u0644\u0646\u0648\u0639</dt><dd>\u0645\u0639\u0632\u0632</dd></div>
        </dl>
      </div>
      <span class="hl-band" aria-hidden="true"></span>
    </article>
    ${H.tagline || H.bio ? `<p class="hl-bio">${H.bio}</p>` : ""}
    <nav class="hl-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="hl-foot">
      ${H.socials.length ? `<nav class="hl-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "hl-sb")}</nav>` : ""}
      ${H.followers ? `<span class="hl-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 5 · attack on titan */
  "titan-regiment": L50("titan-regiment", "سجل الفيلق", "أنمي", { accent: "#c8d3a8", bg: "#16140f", text: "#ece7d9" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "tr-row",
        `<span class="tr-box" aria-hidden="true"></span>
         <span class="tr-no" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="tr-t"><span class="tr-l">${H.esc(l.label)}</span>${l.sub ? `<span class="tr-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="tr-stamp" aria-hidden="true">\u0645\u064f\u0639\u062a\u0645\u062f</span>`);
    }).join("");
    return `<div class="stage l50 l50--titan-regiment">
  <div class="tr-vign" aria-hidden="true"></div>
  <div class="tr-doc">
    <header class="tr-band">
      <svg class="tr-wings" viewBox="0 0 64 24" aria-hidden="true">
        <path d="M2 20c6-1 10-5 13-10 3 4 5 6 8 7-1-4-1-7 0-11 3 5 6 8 9 9-2-4-2-7-1-10 4 6 8 9 13 10-5 2-11 3-16 3H18C11 18 6 19 2 20Z" fill="currentColor"/>
        <path d="M62 20c-6-1-10-5-13-10-3 4-5 6-8 7 1-4 1-7 0-11-3 5-6 8-9 9 2-4 2-7 1-10-4 6-8 9-13 10 5 2 11 3 16 3h16c7 0 12 1 16 2Z" fill="currentColor" opacity=".55"/>
      </svg>
      <span class="tr-reg">\u0641\u064a\u0644\u0642 \u0627\u0644\u0627\u0633\u062a\u0637\u0644\u0627\u0639</span>
      <span class="tr-file" aria-hidden="true">FILE \u2116 05-832</span>
    </header>
    <div class="tr-body">
      <div class="tr-idrow">
        <span class="tr-port">${H.av("tr-av")}</span>
        <div class="tr-idt">
          <h1 class="tr-name">${H.name}</h1>
          <p class="tr-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("tr-bdg") : ""}</p>
          ${H.tagline ? `<p class="tr-tag">${H.tagline}</p>` : ""}
        </div>
      </div>
      <nav class="tr-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="tr-foot">
        ${H.socials.length ? `<nav class="tr-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "tr-sb")}</nav>` : ""}
        ${H.followers ? `<span class="tr-fol">${H.followers}</span>` : ""}
        ${H.cta}
      </footer>
    </div>
  </div>
</div>`;
  }),
  /* ============================================================ 6 · demon slayer */
  "demon-slayer": L50("demon-slayer", "حدّ السيف", "أنمي", { accent: "#e0402c", bg: "#0d0b0c", text: "#f5ece2" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "ds-row",
        `<span class="ds-edge" aria-hidden="true"></span>
         <span class="ds-t"><span class="ds-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ds-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="ds-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--demon-slayer">
  <div class="ds-pattern" aria-hidden="true"></div>
  <div class="ds-blade" aria-hidden="true"><span class="ds-guard"></span><span class="ds-steel"></span></div>
  <div class="ds-wrap">
    <header class="ds-head">
      <span class="ds-port">${H.av("ds-av")}</span>
      <div class="ds-idt">
        <span class="ds-kicker" aria-hidden="true">\u5200</span>
        <h1 class="ds-name">${H.name}</h1>
        <p class="ds-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("ds-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="ds-tag">${H.tagline}</p>` : ""}
    <nav class="ds-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ds-foot">
      ${H.socials.length ? `<nav class="ds-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "ds-sb")}</nav>` : ""}
      ${H.followers ? `<span class="ds-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 7 · jujutsu */
  "jujutsu": L50("jujutsu", "طاقة ملعونة", "أنمي", { accent: "#8b5cf6", bg: "#08070c", text: "#efeaff" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "jk-row",
        `<span class="jk-t"><span class="jk-l">${H.esc(l.label)}</span>${l.sub ? `<span class="jk-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="jk-vein" aria-hidden="true"></span>`);
    }).join("");
    return `<div class="stage l50 l50--jujutsu">
  <div class="jk-domain" aria-hidden="true"><i></i><i></i></div>
  <div class="jk-wrap">
    <header class="jk-head">
      <span class="jk-ring">${H.av("jk-av")}</span>
      <h1 class="jk-name" data-txt="${H.name}">${H.name}</h1>
      <p class="jk-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("jk-bdg") : ""}</p>
      ${H.tagline ? `<p class="jk-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="jk-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="jk-foot">
      ${H.socials.length ? `<nav class="jk-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "jk-sb")}</nav>` : ""}
      ${H.followers ? `<span class="jk-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 8 · death note */
  "death-note": L50("death-note", "دفتر الأحكام", "أنمي", { accent: "#c8102e", bg: "#0b0b0b", text: "#f2f2f2" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "dn-row",
        `<span class="dn-x" aria-hidden="true">\u2717</span>
         <span class="dn-t"><span class="dn-l">${H.esc(l.label)}</span>${l.sub ? `<span class="dn-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--death-note">
  <article class="dn-page">
    <span class="dn-margin" aria-hidden="true"></span>
    <header class="dn-head">
      <span class="dn-port">${H.av("dn-av")}</span>
      <div class="dn-idt">
        <h1 class="dn-name">${H.name}</h1>
        <p class="dn-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("dn-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="dn-tag">${H.tagline}</p>` : ""}
    <nav class="dn-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="dn-foot">
      ${H.socials.length ? `<nav class="dn-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "dn-sb")}</nav>` : ""}
      ${H.followers ? `<span class="dn-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </article>
</div>`;
  }),

  /* ============================================================ 9 · solo leveling */
  "solo-leveling": L50("solo-leveling", "نافذة النظام", "أنمي", { accent: "#4f7cff", bg: "#050914", text: "#e6edff" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "sl-row",
        `<span class="sl-bar" aria-hidden="true"><i></i></span>
         <span class="sl-t"><span class="sl-l">${H.esc(l.label)}</span>${l.sub ? `<span class="sl-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="sl-go" aria-hidden="true">\u25b8</span>
         <span class="sl-tag" aria-hidden="true">0${i + 1}</span>`);
    }).join("");
    return `<div class="stage l50 l50--solo-leveling">
  <div class="sl-grid" aria-hidden="true"></div>
  <div class="sl-wrap">
    <div class="sl-status">
      <span class="sl-sig" aria-hidden="true">\u25c8</span>
      <div class="sl-id">
        <span class="sl-kicker">STATUS \u00b7 WINDOW</span>
        <h1 class="sl-name">${H.name}</h1>
        <p class="sl-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("sl-bdg") : ""}</p>
      </div>
      <span class="sl-port">${H.av("sl-av")}</span>
      <dl class="sl-meters">
        <div><dt>LV</dt><dd>${l50ar("27")}</dd></div>
        <div class="sl-meter"><dt>HP</dt><dd><i style="--v:86%"></i></dd></div>
        <div class="sl-meter"><dt>MP</dt><dd><i style="--v:64%"></i></dd></div>
      </dl>
    </div>
    ${H.tagline ? `<p class="sl-tagline">${H.tagline}</p>` : ""}
    <nav class="sl-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="sl-foot">
      ${H.socials.length ? `<nav class="sl-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "sl-sb")}</nav>` : ""}
      ${H.followers ? `<span class="sl-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 10 · bleach */
  "bleach": L50("bleach", "خط الفرشاة", "أنمي", { accent: "#e8e6e1", bg: "#0a0a0a", text: "#f4f2ee" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "bl-row",
        `<span class="bl-dot" aria-hidden="true"></span>
         <span class="bl-t"><span class="bl-l">${H.esc(l.label)}</span>${l.sub ? `<span class="bl-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="bl-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--bleach">
  <svg class="bl-stroke" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
    <path d="M12 128C70 96 96 58 148 54c40-3 56 22 92 18 34-4 60-26 88-40 16-8 34-4 40 10" fill="none" stroke="currentColor" stroke-width="26" stroke-linecap="round" opacity=".16"/>
    <path d="M6 120C64 92 92 62 146 60c42-2 58 18 92 14 32-4 58-24 86-36" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity=".5"/>
  </svg>
  <div class="bl-wrap">
    <header class="bl-head">
      <h1 class="bl-name">${H.name}</h1>
      <p class="bl-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("bl-bdg") : ""}</p>
      <span class="bl-port">${H.av("bl-av")}</span>
    </header>
    ${H.tagline ? `<p class="bl-tag">${H.tagline}</p>` : ""}
    <nav class="bl-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="bl-foot">
      ${H.socials.length ? `<nav class="bl-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "bl-sb")}</nav>` : ""}
      ${H.followers ? `<span class="bl-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 11 · tokyo ghoul */
  "tokyo-ghoul": L50("tokyo-ghoul", "قناع", "أنمي", { accent: "#b3122b", bg: "#0c0b0d", text: "#d9d6d2" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "tg-row",
        `<span class="tg-ix" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="tg-t"><span class="tg-l">${H.esc(l.label)}</span>${l.sub ? `<span class="tg-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--tokyo-ghoul">
  <div class="tg-split" aria-hidden="true"></div>
  <div class="tg-wrap">
    <header class="tg-head">
      <div class="tg-mask">
        <span class="tg-eye" aria-hidden="true"></span>
        <span class="tg-port">${H.av("tg-av")}</span>
      </div>
      <div class="tg-idt">
        <h1 class="tg-name">${H.name}</h1>
        <p class="tg-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("tg-bdg") : ""}</p>
        ${H.tagline ? `<p class="tg-tag">${H.tagline}</p>` : ""}
      </div>
    </header>
    <nav class="tg-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="tg-foot">
      ${H.socials.length ? `<nav class="tg-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "tg-sb")}</nav>` : ""}
      ${H.followers ? `<span class="tg-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 12 · chainsaw man */
  "chainsaw-man": L50("chainsaw-man", "حديد ودم", "أنمي", { accent: "#e23b2e", bg: "#100c0a", text: "#efe4d4" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "cm-row",
        `<i class="cm-riv" aria-hidden="true"></i><i class="cm-riv cm-riv--b" aria-hidden="true"></i>
         <span class="cm-t"><span class="cm-l">${H.esc(l.label)}</span>${l.sub ? `<span class="cm-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="cm-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--chainsaw-man">
  <div class="cm-hazard cm-hazard--top" aria-hidden="true"></div>
  <div class="cm-plate">
    <header class="cm-head">
      <span class="cm-port">${H.av("cm-av")}</span>
      <div class="cm-idt">
        <h1 class="cm-name">${H.name}</h1>
        <p class="cm-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("cm-bdg") : ""}</p>
      </div>
      <span class="cm-stencil" aria-hidden="true">P-07</span>
    </header>
    ${H.tagline ? `<p class="cm-tag">${H.tagline}</p>` : ""}
    <nav class="cm-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="cm-foot">
      ${H.socials.length ? `<nav class="cm-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "cm-sb")}</nav>` : ""}
      ${H.followers ? `<span class="cm-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
  <div class="cm-hazard cm-hazard--bot" aria-hidden="true"></div>
</div>`;
  }),

  /* ============================================================ 13 · jojo */
  "jojo": L50("jojo", "بوز طليعي", "أنمي", { accent: "#f0c33c", bg: "#1a1030", text: "#fdf3ff" }, function (data, d, H) {
    var tones = ["#f0c33c", "#ff6fae", "#57d9a3", "#9d7bff", "#ffb02e", "#68c8ff"];
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "jj-row",
        `<span class="jj-burst" aria-hidden="true"></span>
         <span class="jj-t"><span class="jj-l">${H.esc(l.label)}</span>${l.sub ? `<span class="jj-s">${H.esc(l.sub)}</span>` : ""}</span>`)
        .replace('class="jj-row"', `class="jj-row jj-row--${i % 3}" style="--tone:${tones[i % 6]}"`);
    }).join("");
    return `<div class="stage l50 l50--jojo">
  <div class="jj-rays" aria-hidden="true"></div>
  <div class="jj-wrap">
    <header class="jj-head">
      <span class="jj-port">${H.av("jj-av")}</span>
      <h1 class="jj-name"><span>${H.name}</span></h1>
      <p class="jj-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("jj-bdg") : ""}</p>
      ${H.tagline ? `<p class="jj-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="jj-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="jj-foot">
      ${H.socials.length ? `<nav class="jj-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "jj-sb")}</nav>` : ""}
      ${H.followers ? `<span class="jj-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 14 · vinland saga */
  "vinland-saga": L50("vinland-saga", "حجر النورس", "أنمي", { accent: "#9fb4c7", bg: "#101820", text: "#ece6d8" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "vs-row",
        `<span class="vs-rune" aria-hidden="true"><i></i></span>
         <span class="vs-t"><span class="vs-l">${H.esc(l.label)}</span>${l.sub ? `<span class="vs-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--vinland-saga">
  <div class="vs-stone">
    <span class="vs-notch vs-notch--l" aria-hidden="true"></span>
    <span class="vs-notch vs-notch--r" aria-hidden="true"></span>
    <header class="vs-head">
      <span class="vs-port">${H.av("vs-av")}</span>
      <h1 class="vs-name">${H.name}</h1>
      <p class="vs-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("vs-bdg") : ""}</p>
      ${H.tagline ? `<p class="vs-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="vs-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="vs-foot">
      ${H.socials.length ? `<nav class="vs-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "vs-sb")}</nav>` : ""}
      ${H.followers ? `<span class="vs-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 15 · blue lock */
  "blue-lock": L50("blue-lock", "ملعب أزرق", "أنمي", { accent: "#2f7bff", bg: "#05070d", text: "#eaf1ff" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "blk-row",
        `<span class="blk-num" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="blk-t"><span class="blk-l">${H.esc(l.label)}</span>${l.sub ? `<span class="blk-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="blk-go" aria-hidden="true">\u2197</span>`);
    }).join("");
    return `<div class="stage l50 l50--blue-lock">
  <div class="blk-pitch" aria-hidden="true"><i class="blk-circle"></i><i class="blk-box"></i><i class="blk-line"></i></div>
  <div class="blk-wrap">
    <header class="blk-head">
      <span class="blk-port">${H.av("blk-av")}</span>
      <div class="blk-idt">
        <span class="blk-kicker" aria-hidden="true">STRIKER \u00b7 11</span>
        <h1 class="blk-name">${H.name}</h1>
        <p class="blk-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("blk-bdg") : ""}</p>
      </div>
      <span class="blk-score" aria-hidden="true"><b>${l50ar("9")}</b><i>GOALS</i></span>
    </header>
    ${H.tagline ? `<p class="blk-tag">${H.tagline}</p>` : ""}
    <nav class="blk-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="blk-foot">
      ${H.socials.length ? `<nav class="blk-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "blk-sb")}</nav>` : ""}
      ${H.followers ? `<span class="blk-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 16 · gta vi */
  "gta-vi": L50("gta-vi", "مدينة الغروب", "ألعاب", { accent: "#ff3d8b", bg: "#14071f", text: "#ffe9f3" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "gv-row",
        `<span class="gv-ix" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="gv-t"><span class="gv-l">${H.esc(l.label)}</span>${l.sub ? `<span class="gv-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="gv-go" aria-hidden="true">\u2197</span>`);
    }).join("");
    return `<div class="stage l50 l50--gta-vi">
  <div class="gv-sky" aria-hidden="true"><i class="gv-sun"></i><i class="gv-horizon"></i>
    <svg class="gv-palm" viewBox="0 0 80 140" aria-hidden="true">
      <path d="M40 140c-1-38-1-64 1-84" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <g fill="currentColor">
        <ellipse cx="40" cy="50" rx="26" ry="7" transform="rotate(-16 40 50)"/>
        <ellipse cx="40" cy="50" rx="26" ry="7" transform="rotate(16 40 50)"/>
        <ellipse cx="40" cy="46" rx="22" ry="6.5" transform="rotate(-52 40 46)"/>
        <ellipse cx="40" cy="46" rx="22" ry="6.5" transform="rotate(52 40 46)"/>
        <ellipse cx="40" cy="42" rx="17" ry="6" transform="rotate(-84 40 42)"/>
        <ellipse cx="40" cy="42" rx="17" ry="6" transform="rotate(84 40 42)"/>
        <ellipse cx="40" cy="54" rx="13" ry="9"/>
      </g>
    </svg>
    <svg class="gv-palm gv-palm--b" viewBox="0 0 80 140" aria-hidden="true">
      <path d="M40 140c-1-32-1-54 1-70" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <g fill="currentColor">
        <ellipse cx="40" cy="62" rx="22" ry="6" transform="rotate(-18 40 62)"/>
        <ellipse cx="40" cy="62" rx="22" ry="6" transform="rotate(18 40 62)"/>
        <ellipse cx="40" cy="58" rx="18" ry="5.5" transform="rotate(-56 40 58)"/>
        <ellipse cx="40" cy="58" rx="18" ry="5.5" transform="rotate(56 40 58)"/>
        <ellipse cx="40" cy="54" rx="13" ry="5" transform="rotate(-88 40 54)"/>
        <ellipse cx="40" cy="54" rx="13" ry="5" transform="rotate(88 40 54)"/>
      </g>
    </svg>
  </div>
  <div class="gv-wrap">
    <header class="gv-head">
      <span class="gv-port">${H.av("gv-av")}</span>
      <h1 class="gv-name">${H.name}</h1>
      <p class="gv-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("gv-bdg") : ""}</p>
      ${H.tagline ? `<p class="gv-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="gv-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="gv-foot">
      ${H.socials.length ? `<nav class="gv-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "gv-sb")}</nav>` : ""}
      ${H.followers ? `<span class="gv-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 17 · gta v */
  "gta-v": L50("gta-v", "اختيار الشخصية", "ألعاب", { accent: "#7fd13b", bg: "#0b0d0b", text: "#f2f2ea" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "g5-row",
        `<span class="g5-t"><span class="g5-l">${H.esc(l.label)}</span>${l.sub ? `<span class="g5-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="g5-go" aria-hidden="true">\u25b6</span>`);
    }).join("");
    return `<div class="stage l50 l50--gta-v">
  <div class="g5-bar" aria-hidden="true"><span class="g5-stars">\u2605\u2605\u2605\u2605\u2606</span><span class="g5-cash">$ 832,000</span></div>
  <div class="g5-wrap">
    <header class="g5-head">
      <div class="g5-slots" aria-hidden="true">
        <span class="g5-slot g5-slot--on"><span class="g5-port">${H.av("g5-av")}</span></span>
        <span class="g5-slot g5-slot--off"><b>${H.esc(String(data.monogram || "L").slice(0, 1))}</b></span>
        <span class="g5-slot g5-slot--off"><b>+</b></span>
      </div>
      <div class="g5-idt">
        <span class="g5-kicker" aria-hidden="true">SELECT CHARACTER</span>
        <h1 class="g5-name">${H.name}</h1>
        <p class="g5-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("g5-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="g5-tag">${H.tagline}</p>` : ""}
    <nav class="g5-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="g5-foot">
      ${H.socials.length ? `<nav class="g5-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "g5-sb")}</nav>` : ""}
      ${H.followers ? `<span class="g5-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 18 · call of duty */
  "cod-mw": L50("cod-mw", "مهمة سرية", "ألعاب", { accent: "#b8c26a", bg: "#0d0f0c", text: "#e8eae0" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "cw-row",
        `<span class="cw-check" aria-hidden="true"></span>
         <span class="cw-t"><span class="cw-l">${H.esc(l.label)}</span>
           <span class="cw-meta">${l.sub ? H.esc(l.sub) : ""}<span class="cw-coord" aria-hidden="true">${l50ar("34")}.${l50ar(String(10 + i))} / ${l50ar("36")}.${l50ar(String(20 + i))}</span></span>
         </span>
         <span class="cw-pct" aria-hidden="true">${l50ar(String(96 - i * 7))}%</span>`);
    }).join("");
    return `<div class="stage l50 l50--cod-mw">
  <div class="cw-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="cw-wrap">
    <div class="cw-status" aria-hidden="true"><span class="cw-live"></span>OP \u00b7 ACTIVE<span class="cw-sig">SIG \u25ae\u25ae\u25ae\u25af</span></div>
    <header class="cw-head">
      <span class="cw-port">${H.av("cw-av")}</span>
      <div class="cw-idt">
        <span class="cw-kicker">CALLSIGN</span>
        <h1 class="cw-name">${H.name}</h1>
        <p class="cw-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("cw-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="cw-tag">${H.tagline}</p>` : ""}
    <p class="cw-label" aria-hidden="true">\u0627\u0644\u0623\u0647\u062f\u0627\u0641 \u00b7 OBJECTIVES</p>
    <nav class="cw-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="cw-foot">
      ${H.socials.length ? `<nav class="cw-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "cw-sb")}</nav>` : ""}
      ${H.followers ? `<span class="cw-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 19 · resident evil */
  "resident-evil": L50("resident-evil", "ملف سري", "ألعاب", { accent: "#a01b1b", bg: "#0a0f0b", text: "#e6e8e0" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "re-cell",
        `<span class="re-slot" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="re-t"><span class="re-l">${H.esc(l.label)}</span>${l.sub ? `<span class="re-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--resident-evil">
  <article class="re-doc">
    <span class="re-stamp" aria-hidden="true">CLASSIFIED</span>
    <header class="re-head">
      <span class="re-port">${H.av("re-av")}</span>
      <div class="re-idt">
        <span class="re-kicker">FILE \u2116 0${l50ar("4")}-832 \u00b7 R.P.D.</span>
        <h1 class="re-name">${H.name}</h1>
        <p class="re-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("re-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="re-tag">${H.tagline}</p>` : ""}
    <p class="re-label" aria-hidden="true">\u0627\u0644\u062d\u0627\u0648\u064a\u0629 \u00b7 INVENTORY</p>
    <nav class="re-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="re-foot">
      ${H.socials.length ? `<nav class="re-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "re-sb")}</nav>` : ""}
      ${H.followers ? `<span class="re-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </article>
</div>`;
  }),

  /* ============================================================ 20 · god of war */
  "god-of-war": L50("god-of-war", "نقش نورسي", "ألعاب", { accent: "#c9a24a", bg: "#101215", text: "#e9eef2" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "gw-row",
        `<span class="gw-inlay" aria-hidden="true"><i></i></span>
         <span class="gw-t"><span class="gw-l">${H.esc(l.label)}</span>${l.sub ? `<span class="gw-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="gw-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--god-of-war">
  <div class="gw-ash" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="gw-wrap">
    <header class="gw-head">
      <span class="gw-ring"><span class="gw-port">${H.av("gw-av")}</span><i class="gw-rot" aria-hidden="true"></i></span>
      <h1 class="gw-name">${H.name}</h1>
      <p class="gw-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("gw-bdg") : ""}</p>
      ${H.tagline ? `<p class="gw-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="gw-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="gw-foot">
      ${H.socials.length ? `<nav class="gw-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "gw-sb")}</nav>` : ""}
      ${H.followers ? `<span class="gw-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 21 · cyberpunk */
  "cyberpunk-2077": L50("cyberpunk-2077", "شريحة مستقبل", "ألعاب", { accent: "#f2ff3c", bg: "#0b0a0d", text: "#f6ffe9" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "cp-chip",
        `<span class="cp-pin" aria-hidden="true"></span>
         <span class="cp-t"><span class="cp-l">${H.esc(l.label)}</span>${l.sub ? `<span class="cp-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="cp-ix" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--cyberpunk-2077">
  <div class="cp-scan" aria-hidden="true"></div>
  <div class="cp-rail" aria-hidden="true"><span>NET</span><span>2077</span><span>NC</span></div>
  <div class="cp-wrap">
    <header class="cp-head">
      <span class="cp-port">${H.av("cp-av")}</span>
      <div class="cp-idt">
        <span class="cp-kicker" aria-hidden="true">// DOSSIER \\\\</span>
        <h1 class="cp-name" data-txt="${H.name}">${H.name}</h1>
        <p class="cp-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("cp-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="cp-tag">${H.tagline}</p>` : ""}
    <nav class="cp-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="cp-foot">
      ${H.socials.length ? `<nav class="cp-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "cp-sb")}</nav>` : ""}
      ${H.followers ? `<span class="cp-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 22 · red dead */
  "rdr2": L50("rdr2", "دفتر الغرب", "ألعاب", { accent: "#b45a2b", bg: "#16100b", text: "#efe0c8" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "rd-row",
        `<span class="rd-bullet" aria-hidden="true">\u2022</span>
         <span class="rd-t"><span class="rd-l">${H.esc(l.label)}</span>${l.sub ? `<span class="rd-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--rdr2">
  <div class="rd-book">
    <span class="rd-spine" aria-hidden="true"></span>
    <div class="rd-page rd-page--a">
      <span class="rd-stamp" aria-hidden="true">WANTED</span>
      <span class="rd-port">${H.av("rd-av")}</span>
      <h1 class="rd-name">${H.name}</h1>
      <p class="rd-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("rd-bdg") : ""}</p>
      ${H.tagline ? `<p class="rd-tag">${H.tagline}</p>` : ""}
      ${H.followers ? `<p class="rd-fol">${H.followers}</p>` : ""}
    </div>
    <div class="rd-page rd-page--b">
      <nav class="rd-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="rd-foot">
        ${H.socials.length ? `<nav class="rd-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "rd-sb")}</nav>` : ""}
        ${H.cta}
      </footer>
    </div>
  </div>
</div>`;
  }),

  /* ============================================================ 23 · minecraft */
  "minecraft": L50("minecraft", "بلوك", "ألعاب", { accent: "#7cb342", bg: "#101410", text: "#f2f5ee" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "mc-slot",
        `<span class="mc-ico" aria-hidden="true"><i></i></span>
         <span class="mc-t"><span class="mc-l">${H.esc(l.label)}</span>${l.sub ? `<span class="mc-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="mc-cnt" aria-hidden="true">${l50ar(String((i + 1) * 16))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--minecraft">
  <div class="mc-sky" aria-hidden="true"><i class="mc-sun"></i><i class="mc-cloud mc-cloud--a"></i><i class="mc-cloud mc-cloud--b"></i></div>
  <div class="mc-wrap">
    <header class="mc-head">
      <span class="mc-port">${H.av("mc-av")}</span>
      <div class="mc-idt">
        <span class="mc-kicker" aria-hidden="true">PLAYER</span>
        <h1 class="mc-name">${H.name}</h1>
        <p class="mc-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("mc-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="mc-tag">${H.tagline}</p>` : ""}
    <nav class="mc-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="mc-foot">
      ${H.socials.length ? `<nav class="mc-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "mc-sb")}</nav>` : ""}
      ${H.followers ? `<span class="mc-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 24 · fortnite */
  "fortnite": L50("fortnite", "اختيار النادر", "ألعاب", { accent: "#7b2ff7", bg: "#0b1020", text: "#ffffff" }, function (data, d, H) {
    var rar = [
      { n: "\u0639\u0627\u062f\u064a", c: "#8d9aa8" },
      { n: "\u063a\u064a\u0631 \u0634\u0627\u0626\u0639", c: "#3fa64a" },
      { n: "\u0646\u0627\u062f\u0631", c: "#3b82f6" },
      { n: "\u0645\u0644\u062d\u0645\u064a", c: "#a855f7" },
      { n: "\u0623\u0633\u0637\u0648\u0631\u064a", c: "#f59e0b" },
      { n: "\u0645\u064a\u062b\u064a", c: "#eab308" }
    ];
    var rows = H.links.map(function (l, i) {
      var r = rar[i % rar.length];
      return l50row(l, H, "fn-card",
        `<span class="fn-top"><span class="fn-rar">${r.n}</span><span class="fn-stars" aria-hidden="true"><i></i><i></i><i></i></span></span>
         <span class="fn-l">${H.esc(l.label)}</span>
         ${l.sub ? `<span class="fn-s">${H.esc(l.sub)}</span>` : ""}`)
        .replace('class="fn-card"', `class="fn-card" style="--rar:${r.c}"`);
    }).join("");
    return `<div class="stage l50 l50--fortnite">
  <div class="fn-sky" aria-hidden="true"></div>
  <div class="fn-wrap">
    <header class="fn-head">
      <span class="fn-port">${H.av("fn-av")}</span>
      <div class="fn-idt">
        <span class="fn-kicker" aria-hidden="true">SEASON 06 \u00b7 LV 42</span>
        <h1 class="fn-name">${H.name}</h1>
        <p class="fn-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("fn-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="fn-tag">${H.tagline}</p>` : ""}
    <nav class="fn-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="fn-foot">
      ${H.socials.length ? `<nav class="fn-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "fn-sb")}</nav>` : ""}
      ${H.followers ? `<span class="fn-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 25 · pubg */
  "pubg": L50("pubg", "صندوق الإمداد", "ألعاب", { accent: "#c9a227", bg: "#10120d", text: "#e9e6d6" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "pg-row",
        `<span class="pg-t"><span class="pg-l">${H.esc(l.label)}</span>${l.sub ? `<span class="pg-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="pg-qty" aria-hidden="true">x${l50ar(String(2 + i))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--pubg">
  <div class="pg-map" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="pg-crate">
    <div class="pg-lid" aria-hidden="true"><span class="pg-band"></span><span class="pg-stencil">SUPPLY</span><span class="pg-band pg-band--b"></span></div>
    <div class="pg-body">
      <header class="pg-head">
        <span class="pg-port">${H.av("pg-av")}</span>
        <div class="pg-idt">
          <h1 class="pg-name">${H.name}</h1>
          <p class="pg-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("pg-bdg") : ""}</p>
          ${H.tagline ? `<p class="pg-tag">${H.tagline}</p>` : ""}
        </div>
      </header>
      <nav class="pg-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
      <footer class="pg-foot">
        ${H.socials.length ? `<nav class="pg-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "pg-sb")}</nav>` : ""}
        ${H.followers ? `<span class="pg-fol">${H.followers}</span>` : ""}
        ${H.cta}
      </footer>
    </div>
  </div>
</div>`;
  }),
  /* ============================================================ 26 · valorant */
  "valorant": L50("valorant", "بطاقة عميل", "ألعاب", { accent: "#ff4655", bg: "#0b0c10", text: "#f4f4f6" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "vl-row",
        `<span class="vl-ix" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="vl-t"><span class="vl-l">${H.esc(l.label)}</span>${l.sub ? `<span class="vl-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="vl-go" aria-hidden="true"></span>`);
    }).join("");
    return `<div class="stage l50 l50--valorant">
  <div class="vl-card">
    <span class="vl-diag" aria-hidden="true"></span>
    <header class="vl-head">
      <div class="vl-idt">
        <span class="vl-kicker" aria-hidden="true">AGENT \u00b7 21</span>
        <h1 class="vl-name">${H.name}</h1>
        <p class="vl-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("vl-bdg") : ""}</p>
      </div>
      <span class="vl-port">${H.av("vl-av")}</span>
    </header>
    ${H.tagline ? `<p class="vl-tag">${H.tagline}</p>` : ""}
    <div class="vl-abil" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <nav class="vl-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="vl-foot">
      ${H.socials.length ? `<nav class="vl-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "vl-sb")}</nav>` : ""}
      ${H.followers ? `<span class="vl-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 27 · elden ring */
  "elden-ring": L50("elden-ring", "حلقة ذهبية", "ألعاب", { accent: "#c9a227", bg: "#0a0906", text: "#efe6d2" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "er-row",
        `<span class="er-grace" aria-hidden="true"><i></i></span>
         <span class="er-t"><span class="er-l">${H.esc(l.label)}</span>${l.sub ? `<span class="er-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--elden-ring">
  <svg class="er-sigil" viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="150" cy="150" r="120" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".55"/>
    <circle cx="150" cy="150" r="96" fill="none" stroke="currentColor" stroke-width=".8" opacity=".35" stroke-dasharray="3 7"/>
    <path d="M150 34c34 40 34 80 0 116-34 36-34 76 0 116" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".6"/>
    <path d="M60 150h180M150 20v260" stroke="currentColor" stroke-width=".7" opacity=".22"/>
  </svg>
  <div class="er-wrap">
    <header class="er-head">
      <span class="er-port">${H.av("er-av")}</span>
      <h1 class="er-name">${H.name}</h1>
      <p class="er-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("er-bdg") : ""}</p>
      ${H.tagline ? `<p class="er-tag">${H.tagline}</p>` : ""}
      <span class="er-rule" aria-hidden="true"></span>
    </header>
    <nav class="er-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="er-foot">
      ${H.socials.length ? `<nav class="er-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "er-sb")}</nav>` : ""}
      ${H.followers ? `<span class="er-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 28 · assassin's creed */
  "assassin-creed": L50("assassin-creed", "رق وذهب", "ألعاب", { accent: "#7b1f2b", bg: "#0d0b0a", text: "#f2e9d8" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "ac-row",
        `<span class="ac-t"><span class="ac-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ac-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="ac-seal" aria-hidden="true"></span>`);
    }).join("");
    return `<div class="stage l50 l50--assassin-creed">
  <div class="ac-blade" aria-hidden="true"></div>
  <div class="ac-wrap">
    <header class="ac-head">
      <span class="ac-port">${H.av("ac-av")}</span>
      <h1 class="ac-name">${H.name}</h1>
      <p class="ac-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("ac-bdg") : ""}</p>
      ${H.tagline ? `<p class="ac-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="ac-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ac-foot">
      ${H.socials.length ? `<nav class="ac-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "ac-sb")}</nav>` : ""}
      ${H.followers ? `<span class="ac-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 29 · forza */
  "forza": L50("forza", "عداد السرعة", "ألعاب", { accent: "#ff7a00", bg: "#0a0f18", text: "#eaf1ff" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "fz-row",
        `<span class="fz-gear" aria-hidden="true">${l50ar(String(i + 1))}</span>
         <span class="fz-t"><span class="fz-l">${H.esc(l.label)}</span>${l.sub ? `<span class="fz-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="fz-rpm" aria-hidden="true"><i style="--w:${88 - i * 11}%"></i></span>`);
    }).join("");
    return `<div class="stage l50 l50--forza">
  <div class="fz-dial" aria-hidden="true">
    <span class="fz-arc"></span><span class="fz-needle"></span><span class="fz-hub"></span>
    <b class="fz-num">287</b><i class="fz-unit">KM/H</i>
  </div>
  <div class="fz-wrap">
    <header class="fz-head">
      <span class="fz-port">${H.av("fz-av")}</span>
      <div class="fz-idt">
        <h1 class="fz-name">${H.name}</h1>
        <p class="fz-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("fz-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="fz-tag">${H.tagline}</p>` : ""}
    <nav class="fz-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="fz-foot">
      ${H.socials.length ? `<nav class="fz-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "fz-sb")}</nav>` : ""}
      ${H.followers ? `<span class="fz-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 30 · mortal kombat */
  "mortal-kombat": L50("mortal-kombat", "بطاقة قتال", "ألعاب", { accent: "#d4a017", bg: "#0c0a0a", text: "#f0e6d2" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      var seq = ["\u2190", "\u2193", "\u2192", "\u2191"][i % 4];
      return l50row(l, H, "mk-row",
        `<span class="mk-move" aria-hidden="true">${seq}${seq}\u00b7${seq}</span>
         <span class="mk-t"><span class="mk-l">${H.esc(l.label)}</span>${l.sub ? `<span class="mk-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="mk-dmg" aria-hidden="true">${l50ar(String(12 + i * 3))}%</span>`);
    }).join("");
    return `<div class="stage l50 l50--mortal-kombat">
  <div class="mk-wrap">
    <div class="mk-bars" aria-hidden="true">
      <span class="mk-bar"><i style="--v:92%"></i></span>
      <span class="mk-vs">VS</span>
      <span class="mk-bar mk-bar--b"><i style="--v:78%"></i></span>
    </div>
    <header class="mk-head">
      <span class="mk-port">${H.av("mk-av")}</span>
      <div class="mk-idt">
        <span class="mk-kicker" aria-hidden="true">FIGHTER</span>
        <h1 class="mk-name">${H.name}</h1>
        <p class="mk-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("mk-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="mk-tag">${H.tagline}</p>` : ""}
    <p class="mk-label" aria-hidden="true">\u0627\u0644\u062d\u0631\u0643\u0627\u062a \u00b7 MOVES</p>
    <nav class="mk-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="mk-foot">
      ${H.socials.length ? `<nav class="mk-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "mk-sb")}</nav>` : ""}
      ${H.followers ? `<span class="mk-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 31 · black myth */
  "black-myth": L50("black-myth", "غيمة ذهبية", "ألعاب", { accent: "#d9a441", bg: "#0b0906", text: "#f4e8d2" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "bm-row",
        `<span class="bm-seal" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="bm-t"><span class="bm-l">${H.esc(l.label)}</span>${l.sub ? `<span class="bm-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--black-myth">
  <svg class="bm-cloud" viewBox="0 0 320 120" aria-hidden="true">
    <path d="M10 96c14-2 18-14 30-14s14 10 26 10 16-12 30-12 16 12 28 12 16-10 28-10 16 14 30 14" fill="none" stroke="currentColor" stroke-width="2" opacity=".5"/>
    <path d="M22 74c10-8 20-8 28-2 6-12 20-16 30-8 8-10 22-10 30 0 10-6 20-2 24 6 8-4 16 0 18 8" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".35"/>
    <path d="M40 46c8-10 20-12 28-4 8-8 20-6 24 4 10-4 18 2 20 10" fill="none" stroke="currentColor" stroke-width="1" opacity=".22"/>
  </svg>
  <div class="bm-wrap">
    <header class="bm-head">
      <span class="bm-ring"><span class="bm-port">${H.av("bm-av")}</span></span>
      <h1 class="bm-name">${H.name}</h1>
      <p class="bm-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("bm-bdg") : ""}</p>
      ${H.tagline ? `<p class="bm-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="bm-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="bm-foot">
      ${H.socials.length ? `<nav class="bm-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "bm-sb")}</nav>` : ""}
      ${H.followers ? `<span class="bm-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 32 · the last of us */
  "last-of-us": L50("last-of-us", "دفتر النجاة", "ألعاب", { accent: "#8a9a6b", bg: "#12140f", text: "#e8e4d6" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "lu-row",
        `<span class="lu-tape" aria-hidden="true"></span>
         <span class="lu-t"><span class="lu-l">${H.esc(l.label)}</span>${l.sub ? `<span class="lu-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="lu-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--last-of-us">
  <div class="lu-book">
    <header class="lu-head">
      <span class="lu-photo">${H.av("lu-av")}<i class="lu-tape lu-tape--a" aria-hidden="true"></i></span>
      <div class="lu-idt">
        <h1 class="lu-name">${H.name}</h1>
        <p class="lu-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("lu-bdg") : ""}</p>
        ${H.tagline ? `<p class="lu-tag">${H.tagline}</p>` : ""}
      </div>
    </header>
    <p class="lu-rule" aria-hidden="true"></p>
    <nav class="lu-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="lu-foot">
      ${H.socials.length ? `<nav class="lu-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "lu-sb")}</nav>` : ""}
      ${H.followers ? `<span class="lu-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 33 · need for speed */
  "need-for-speed": L50("need-for-speed", "لوحة القيادة", "ألعاب", { accent: "#e11d2e", bg: "#07080b", text: "#e9edf5" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "ns-row",
        `<span class="ns-gear" aria-hidden="true">${l50ar(String(i + 1))}</span>
         <span class="ns-t"><span class="ns-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ns-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="ns-red" aria-hidden="true"><i style="--w:${92 - i * 12}%"></i></span>`);
    }).join("");
    return `<div class="stage l50 l50--need-for-speed">
  <div class="ns-gauges" aria-hidden="true">
    <span class="ns-seg"></span><span class="ns-seg"></span><span class="ns-seg"></span><span class="ns-seg"></span>
    <span class="ns-seg"></span><span class="ns-seg"></span><span class="ns-seg"></span><span class="ns-seg"></span>
  </div>
  <div class="ns-wrap">
    <header class="ns-head">
      <span class="ns-port">${H.av("ns-av")}</span>
      <div class="ns-idt">
        <span class="ns-kicker" aria-hidden="true">GEAR 6 \u00b7 NITRO</span>
        <h1 class="ns-name">${H.name}</h1>
        <p class="ns-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("ns-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="ns-tag">${H.tagline}</p>` : ""}
    <nav class="ns-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ns-foot">
      ${H.socials.length ? `<nav class="ns-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "ns-sb")}</nav>` : ""}
      ${H.followers ? `<span class="ns-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 34 · ghost of tsushima */
  "ghost-tsushima": L50("ghost-tsushima", "ضربة فرشاة", "ألعاب", { accent: "#c8322b", bg: "#0a0908", text: "#f0ece2" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "gt-row",
        `<span class="gt-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="gt-t"><span class="gt-l">${H.esc(l.label)}</span>${l.sub ? `<span class="gt-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="gt-go" aria-hidden="true"></span>`);
    }).join("");
    return `<div class="stage l50 l50--ghost-tsushima">
  <svg class="gt-stroke" viewBox="0 0 420 200" preserveAspectRatio="none" aria-hidden="true">
    <path d="M6 150C58 128 92 86 150 78c54-8 78 20 122 12 34-6 66-28 96-46" fill="none" stroke="currentColor" stroke-width="34" stroke-linecap="round" opacity=".12"/>
    <path d="M14 142C64 122 96 90 152 84c52-6 76 14 118 8 32-4 62-22 92-38" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" opacity=".4"/>
  </svg>
  <div class="gt-wrap">
    <span class="gt-seal" aria-hidden="true">${H.av("gt-av")}</span>
    <h1 class="gt-name">${H.name}</h1>
    <p class="gt-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("gt-bdg") : ""}</p>
    ${H.tagline ? `<p class="gt-tag">${H.tagline}</p>` : ""}
    <nav class="gt-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="gt-foot">
      ${H.socials.length ? `<nav class="gt-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "gt-sb")}</nav>` : ""}
      ${H.followers ? `<span class="gt-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 35 · silent hill */
  "silent-hill": L50("silent-hill", "ضباب", "ألعاب", { accent: "#9aa3a3", bg: "#0d0f0f", text: "#dfe3e0" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "sh-sign",
        `<span class="sh-bolt" aria-hidden="true"></span>
         <span class="sh-t"><span class="sh-l">${H.esc(l.label)}</span>${l.sub ? `<span class="sh-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="sh-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--silent-hill">
  <div class="sh-fog" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="sh-wrap">
    <header class="sh-head">
      <span class="sh-port">${H.av("sh-av")}</span>
      <h1 class="sh-name" data-txt="${H.name}">${H.name}</h1>
      <p class="sh-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("sh-bdg") : ""}</p>
      ${H.tagline ? `<p class="sh-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="sh-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="sh-foot">
      ${H.socials.length ? `<nav class="sh-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "sh-sb")}</nav>` : ""}
      ${H.followers ? `<span class="sh-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 36 · the dark knight */
  "dark-knight": L50("dark-knight", "نوار غوثام", "سينما", { accent: "#d8b23a", bg: "#08090b", text: "#e9ebef" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "dk-row",
        `<span class="dk-case" aria-hidden="true">CASE ${l50ar(l50pad(i + 1))}</span>
         <span class="dk-t"><span class="dk-l">${H.esc(l.label)}</span>${l.sub ? `<span class="dk-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--dark-knight">
  <div class="dk-spot" aria-hidden="true"></div>
  <div class="dk-wrap">
    <header class="dk-head">
      <span class="dk-port">${H.av("dk-av")}</span>
      <h1 class="dk-name">${H.name}</h1>
      <p class="dk-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("dk-bdg") : ""}</p>
      ${H.tagline ? `<p class="dk-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="dk-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="dk-foot">
      ${H.socials.length ? `<nav class="dk-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "dk-sb")}</nav>` : ""}
      ${H.followers ? `<span class="dk-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 37 · the matrix */
  "matrix": L50("matrix", "مطر رقمي", "سينما", { accent: "#39ff88", bg: "#04070a", text: "#d8ffe6" }, function (data, d, H) {
    var rain = "";
    for (var c = 0; c < 14; c++) rain += `<i style="--x:${c * 7 + 2}%;--d:${(c % 5) * 1.6}s;--s:${9 + (c % 4) * 3}s"></i>`;
    var rows = H.links.map(function (l) {
      return l50row(l, H, "mx-row",
        `<span class="mx-prompt" aria-hidden="true">&gt;</span>
         <span class="mx-t"><span class="mx-l">${H.esc(l.label)}</span>${l.sub ? `<span class="mx-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="mx-cur" aria-hidden="true"></span>`);
    }).join("");
    return `<div class="stage l50 l50--matrix">
  <div class="mx-rain" aria-hidden="true">${rain}</div>
  <div class="mx-term">
    <div class="mx-bar" aria-hidden="true"><span class="mx-dot"></span><span class="mx-dot"></span><span class="mx-dot"></span><span class="mx-path">~/profile</span></div>
    <header class="mx-head">
      <span class="mx-port">${H.av("mx-av")}</span>
      <div class="mx-idt">
        <h1 class="mx-name"><span class="mx-sign" aria-hidden="true">$</span> ${H.name}</h1>
        <p class="mx-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("mx-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="mx-tag">${H.tagline}</p>` : ""}
    <nav class="mx-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="mx-foot">
      ${H.socials.length ? `<nav class="mx-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "mx-sb")}</nav>` : ""}
      ${H.followers ? `<span class="mx-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 38 · john wick */
  "john-wick": L50("john-wick", "كونتيننتال", "سينما", { accent: "#c9a227", bg: "#0a0a0b", text: "#f2eee6" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "jw-row",
        `<span class="jw-coin" aria-hidden="true"></span>
         <span class="jw-t"><span class="jw-l">${H.esc(l.label)}</span>${l.sub ? `<span class="jw-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="jw-go" aria-hidden="true">\u2014</span>`);
    }).join("");
    return `<div class="stage l50 l50--john-wick">
  <div class="jw-frame" aria-hidden="true"></div>
  <div class="jw-wrap">
    <header class="jw-head">
      <span class="jw-port">${H.av("jw-av")}</span>
      <h1 class="jw-name">${H.name}</h1>
      <p class="jw-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("jw-bdg") : ""}</p>
      ${H.tagline ? `<p class="jw-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="jw-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="jw-foot">
      ${H.socials.length ? `<nav class="jw-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "jw-sb")}</nav>` : ""}
      ${H.followers ? `<span class="jw-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 39 · interstellar */
  "interstellar": L50("interstellar", "مهمة فضائية", "سينما", { accent: "#e8a33d", bg: "#060a12", text: "#e6ecf7" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "is-row",
        `<span class="is-tc" aria-hidden="true">T+${l50ar(l50pad(i))}:${l50ar(l50pad(12 + i * 7))}</span>
         <span class="is-t"><span class="is-l">${H.esc(l.label)}</span>${l.sub ? `<span class="is-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--interstellar">
  <div class="is-orbit" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="is-horizon" aria-hidden="true"></div>
  <div class="is-wrap">
    <header class="is-head">
      <span class="is-port">${H.av("is-av")}</span>
      <span class="is-kicker" aria-hidden="true">MISSION LOG</span>
      <h1 class="is-name">${H.name}</h1>
      <p class="is-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("is-bdg") : ""}</p>
      ${H.tagline ? `<p class="is-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="is-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="is-foot">
      ${H.socials.length ? `<nav class="is-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "is-sb")}</nav>` : ""}
      ${H.followers ? `<span class="is-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 40 · stranger things */
  "stranger-things": L50("stranger-things", "ثمانينات", "سينما", { accent: "#ff2b2b", bg: "#0b0a14", text: "#f5e9e0" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "st-row",
        `<span class="st-reel" aria-hidden="true"><i></i><i></i></span>
         <span class="st-t"><span class="st-l">${H.esc(l.label)}</span>${l.sub ? `<span class="st-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="st-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--stranger-things">
  <div class="st-grid" aria-hidden="true"></div>
  <div class="st-wrap">
    <header class="st-head">
      <span class="st-port">${H.av("st-av")}</span>
      <h1 class="st-name" data-txt="${H.name}">${H.name}</h1>
      <p class="st-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("st-bdg") : ""}</p>
      ${H.tagline ? `<p class="st-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="st-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="st-foot">
      ${H.socials.length ? `<nav class="st-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "st-sb")}</nav>` : ""}
      ${H.followers ? `<span class="st-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 41 · harry potter */
  "harry-potter": L50("harry-potter", "رق سحري", "سينما", { accent: "#c9a227", bg: "#1b0f12", text: "#f2e8cf" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "hp-row",
        `<span class="hp-ch" aria-hidden="true">${["\u2160", "\u2161", "\u2162", "\u2163", "\u2164", "\u2165"][i % 6]}</span>
         <span class="hp-t"><span class="hp-l">${H.esc(l.label)}</span>${l.sub ? `<span class="hp-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--harry-potter">
  <div class="hp-page">
    <svg class="hp-crest" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 6 108 26v34c0 26-20 44-48 54C32 104 12 86 12 60V26Z" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".5"/>
      <path d="M60 22 92 36v24c0 18-13 31-32 38-19-7-32-20-32-38V36Z" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/>
      <path d="M60 40v42M42 58h36" stroke="currentColor" stroke-width="1.2" opacity=".55"/>
      <circle cx="60" cy="58" r="9" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/>
    </svg>
    <span class="hp-wax" aria-hidden="true"></span>
    <header class="hp-head">
      <span class="hp-port">${H.av("hp-av")}</span>
      <h1 class="hp-name">${H.name}</h1>
      <p class="hp-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("hp-bdg") : ""}</p>
      ${H.tagline ? `<p class="hp-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="hp-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="hp-foot">
      ${H.socials.length ? `<nav class="hp-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "hp-sb")}</nav>` : ""}
      ${H.followers ? `<span class="hp-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 42 · peaky blinders */
  "peaky-blinders": L50("peaky-blinders", "صحيفة ١٩٢٠", "سينما", { accent: "#b9b2a4", bg: "#14120f", text: "#e9e4d8" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "pb-row",
        `<span class="pb-t"><span class="pb-l">${H.esc(l.label)}</span>${l.sub ? `<span class="pb-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="pb-go" aria-hidden="true">\u00bb</span>`);
    }).join("");
    return `<div class="stage l50 l50--peaky-blinders">
  <div class="pb-paper">
    <header class="pb-mast">
      <span class="pb-rule" aria-hidden="true"></span>
      <p class="pb-title" aria-hidden="true">THE LEDGER</p>
      <p class="pb-date" aria-hidden="true">\u00b7 \u0661\u0669\u0662\u0660 \u00b7 BIRMINGHAM \u00b7</p>
      <span class="pb-rule pb-rule--d" aria-hidden="true"></span>
    </header>
    <div class="pb-idrow">
      <span class="pb-port">${H.av("pb-av")}</span>
      <div class="pb-idt">
        <h1 class="pb-name">${H.name}</h1>
        <p class="pb-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("pb-bdg") : ""}</p>
        ${H.tagline ? `<p class="pb-tag">${H.tagline}</p>` : ""}
      </div>
    </div>
    <nav class="pb-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="pb-foot">
      ${H.socials.length ? `<nav class="pb-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "pb-sb")}</nav>` : ""}
      ${H.followers ? `<span class="pb-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 43 · fast & furious */
  "fast-furious": L50("fast-furious", "خط سرعة", "سينما", { accent: "#b8c2cc", bg: "#0a0b0d", text: "#eef2f6" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "ff-row",
        `<span class="ff-t"><span class="ff-l">${H.esc(l.label)}</span>${l.sub ? `<span class="ff-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="ff-nos" aria-hidden="true"><i style="--w:${90 - i * 12}%"></i></span>`);
    }).join("");
    return `<div class="stage l50 l50--fast-furious">
  <div class="ff-streaks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="ff-wrap">
    <header class="ff-head">
      <span class="ff-port">${H.av("ff-av")}</span>
      <div class="ff-idt">
        <h1 class="ff-name">${H.name}</h1>
        <p class="ff-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("ff-bdg") : ""}</p>
      </div>
    </header>
    ${H.tagline ? `<p class="ff-tag">${H.tagline}</p>` : ""}
    <nav class="ff-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="ff-foot">
      ${H.socials.length ? `<nav class="ff-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "ff-sb")}</nav>` : ""}
      ${H.followers ? `<span class="ff-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 44 · transformers */
  "transformers": L50("transformers", "صفيحة معدنية", "سينما", { accent: "#e2762b", bg: "#0c1016", text: "#e9eef4" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "tf-plate",
        `<i class="tf-bolt" aria-hidden="true"></i><i class="tf-bolt tf-bolt--b" aria-hidden="true"></i>
         <span class="tf-t"><span class="tf-l">${H.esc(l.label)}</span>${l.sub ? `<span class="tf-s">${H.esc(l.sub)}</span>` : ""}</span>`);
    }).join("");
    return `<div class="stage l50 l50--transformers">
  <div class="tf-wrap">
    <header class="tf-head">
      <span class="tf-eye" aria-hidden="true"><i></i></span>
      <span class="tf-port">${H.av("tf-av")}</span>
      <div class="tf-idt">
        <h1 class="tf-name">${H.name}</h1>
        <p class="tf-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("tf-bdg") : ""}</p>
        ${H.tagline ? `<p class="tf-tag">${H.tagline}</p>` : ""}
      </div>
    </header>
    <nav class="tf-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="tf-foot">
      ${H.socials.length ? `<nav class="tf-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "tf-sb")}</nav>` : ""}
      ${H.followers ? `<span class="tf-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 45 · lord of the rings */
  "lotr": L50("lotr", "خريطة قديمة", "سينما", { accent: "#c9a227", bg: "#14100a", text: "#efe4c8" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "lr-row",
        `<span class="lr-dot" aria-hidden="true"><i></i></span>
         <span class="lr-t"><span class="lr-l">${H.esc(l.label)}</span>${l.sub ? `<span class="lr-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="lr-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--lotr">
  <div class="lr-contour" aria-hidden="true"></div>
  <div class="lr-wrap">
    <header class="lr-head">
      <span class="lr-ring"><span class="lr-port">${H.av("lr-av")}</span></span>
      <h1 class="lr-name">${H.name}</h1>
      <p class="lr-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("lr-bdg") : ""}</p>
      ${H.tagline ? `<p class="lr-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="lr-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="lr-foot">
      ${H.socials.length ? `<nav class="lr-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "lr-sb")}</nav>` : ""}
      ${H.followers ? `<span class="lr-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),
  /* ============================================================ 46 · the walking dead */
  "walking-dead": L50("walking-dead", "صفحة ممزقة", "سينما", { accent: "#8c3b2a", bg: "#12100d", text: "#e7dfd0" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "wd-row",
        `<span class="wd-t"><span class="wd-l">${H.esc(l.label)}</span>${l.sub ? `<span class="wd-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="wd-x" aria-hidden="true"></span>`);
    }).join("");
    return `<div class="stage l50 l50--walking-dead">
  <div class="wd-wrap">
    <header class="wd-head">
      <span class="wd-port">${H.av("wd-av")}</span>
      <div class="wd-idt">
        <span class="wd-kicker" aria-hidden="true">SURVIVOR \u00b7 07</span>
        <h1 class="wd-name">${H.name}</h1>
        <p class="wd-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("wd-bdg") : ""}</p>
        ${H.tagline ? `<p class="wd-tag">${H.tagline}</p>` : ""}
      </div>
    </header>
    <nav class="wd-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="wd-foot">
      ${H.socials.length ? `<nav class="wd-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "wd-sb")}</nav>` : ""}
      ${H.followers ? `<span class="wd-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 47 · game of thrones */
  "game-of-thrones": L50("game-of-thrones", "بيوت ومخطوط", "سينما", { accent: "#c9a227", bg: "#0b0d10", text: "#e8e6df" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "gt2-row",
        `<span class="gt2-crest" aria-hidden="true"><i></i></span>
         <span class="gt2-t"><span class="gt2-l">${H.esc(l.label)}</span>${l.sub ? `<span class="gt2-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="gt2-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--game-of-thrones">
  <div class="gt2-wrap">
    <header class="gt2-head">
      <span class="gt2-shield"><span class="gt2-port">${H.av("gt2-av")}</span></span>
      <h1 class="gt2-name">${H.name}</h1>
      <p class="gt2-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("gt2-bdg") : ""}</p>
      ${H.tagline ? `<p class="gt2-tag">${H.tagline}</p>` : ""}
      <span class="gt2-rule" aria-hidden="true"></span>
    </header>
    <nav class="gt2-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="gt2-foot">
      ${H.socials.length ? `<nav class="gt2-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "gt2-sb")}</nav>` : ""}
      ${H.followers ? `<span class="gt2-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 48 · squid game */
  "squid-game": L50("squid-game", "أشكال هندسية", "سينما", { accent: "#ff2d78", bg: "#0b0b0d", text: "#f2f2f4" }, function (data, d, H) {
    var shapes = ["<i class=\"sq-sh-c\"></i>", "<i class=\"sq-sh-t\"></i>", "<i class=\"sq-sh-s\"></i>"];
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "sq-card",
        `<span class="sq-no" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>
         <span class="sq-t"><span class="sq-l">${H.esc(l.label)}</span>${l.sub ? `<span class="sq-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="sq-shape" aria-hidden="true">${shapes[i % 3]}</span>`);
    }).join("");
    return `<div class="stage l50 l50--squid-game">
  <div class="sq-stairs" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="sq-wrap">
    <header class="sq-head">
      <span class="sq-port">${H.av("sq-av")}</span>
      <div class="sq-idt">
        <span class="sq-kicker" aria-hidden="true">PLAYER 832</span>
        <h1 class="sq-name">${H.name}</h1>
        <p class="sq-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("sq-bdg") : ""}</p>
        ${H.tagline ? `<p class="sq-tag">${H.tagline}</p>` : ""}
      </div>
    </header>
    <nav class="sq-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="sq-foot">
      ${H.socials.length ? `<nav class="sq-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "sq-sb")}</nav>` : ""}
      ${H.followers ? `<span class="sq-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 49 · dune */
  "dune": L50("dune", "كثيب", "سينما", { accent: "#d9a066", bg: "#120e0a", text: "#f0e6d6" }, function (data, d, H) {
    var rows = H.links.map(function (l) {
      return l50row(l, H, "dn2-row",
        `<span class="dn2-t"><span class="dn2-l">${H.esc(l.label)}</span>${l.sub ? `<span class="dn2-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="dn2-go" aria-hidden="true">\u2192</span>`);
    }).join("");
    return `<div class="stage l50 l50--dune">
  <div class="dn2-dunes" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="dn2-wrap">
    <header class="dn2-head">
      <span class="dn2-port">${H.av("dn2-av")}</span>
      <h1 class="dn2-name">${H.name}</h1>
      <p class="dn2-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("dn2-bdg") : ""}</p>
      ${H.tagline ? `<p class="dn2-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="dn2-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="dn2-foot">
      ${H.socials.length ? `<nav class="dn2-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "dn2-sb")}</nav>` : ""}
      ${H.followers ? `<span class="dn2-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

  /* ============================================================ 50 · spider-verse */
  "spiderverse": L50("spiderverse", "هافتون كوميك", "سينما", { accent: "#e2213a", bg: "#0a0a12", text: "#ffe9ea" }, function (data, d, H) {
    var rows = H.links.map(function (l, i) {
      return l50row(l, H, "sv-panel",
        `<span class="sv-burst" aria-hidden="true"></span>
         <span class="sv-t"><span class="sv-l">${H.esc(l.label)}</span>${l.sub ? `<span class="sv-s">${H.esc(l.sub)}</span>` : ""}</span>
         <span class="sv-n" aria-hidden="true">${l50ar(l50pad(i + 1))}</span>`);
    }).join("");
    return `<div class="stage l50 l50--spiderverse">
  <div class="sv-halftone" aria-hidden="true"></div>
  <div class="sv-wrap">
    <header class="sv-head">
      <span class="sv-port">${H.av("sv-av")}</span>
      <h1 class="sv-name" data-txt="${H.name}">${H.name}</h1>
      <p class="sv-hand" dir="ltr"><span class="l50-iso">${H.handle}</span>${data.verified ? H.badge("sv-bdg") : ""}</p>
      ${H.tagline ? `<p class="sv-tag">${H.tagline}</p>` : ""}
    </header>
    <nav class="sv-links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">${rows}</nav>
    <footer class="sv-foot">
      ${H.socials.length ? `<nav class="sv-soc" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062a">${l50soc(H.socials, H, "sv-sb")}</nav>` : ""}
      ${H.followers ? `<span class="sv-fol">${H.followers}</span>` : ""}
      ${H.cta}
    </footer>
  </div>
</div>`;
  }),

};


// Third layout collection, kept separate from the 34 and the 50: own file, own CSS sheet,
// own classes. Nothing here reaches a page that is not using this template.
//
// LAYOUTS51[id] = { id, name, cat, tokens, stage(data, d, H) }
// Integration (two lines, no other change):
//   LAYOUT_SETS.push({ map: LAYOUTS51, sheet: "/links832/layouts51.css" });
// The renderer injects the sheet itself, so a preview page needs no extra <link>.
//
// Design source: the cover-flow profile page the owner sent (weso.live/wesogaming), rebuilt
// from its own geometry and motion: a portrait cover carousel in 3D, one colour per card,
// a starburst face, an extruded icon, a soft accent halo, floating outline symbols and a
// single white pill action. No logo, image, name or text of theirs is used.

var LAYOUTS51 = {};

(function () {
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (c) { return AR[+c]; }); }
  function cls(x) { return String(x == null ? "" : x).replace(/[^a-z0-9_-]/gi, ""); }

  // one colour per card, in the order the links are listed; a page whose owner picked his
  // own accent drops the palette (see html[data-accentset="1"] in the sheet)
  var PAL = ["#e83535", "#7c6cff", "#2aabee", "#ff2a6d", "#5865f2", "#ffb23e", "#2f7bff", "#8b95ff", "#ff4f9a"];

  function socLink(s, H) {
    var inner = H.svg(s.brand) + `<span class="sr">${H.esc(s.label || s.brand)}</span>`;
    if (s.url) return `<a class="cf-sb" href="${H.esc(s.url)}" target="_blank" rel="noopener" data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}">${inner}</a>`;
    return `<button type="button" class="cf-sb" data-placeholder data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}">${inner}</button>`;
  }

  function helpers(data, H) {
    var mono = H.esc(String(data.monogram || data.name || "L").trim().slice(0, 2));
    return {
      esc: H.esc, svg: H.svg, base: H.base, socials: H.socials || [], cover: H.cover,
      name: H.esc(data.name),
      handle: H.esc(data.handle || ""),
      tagline: H.esc(data.tagline || ""),
      bio: H.esc(data.bio || data.tagline || ""),
      followers: H.esc(data.followers || ""),
      links: data.links || [],
      verified: !!data.verified,
      av: function (c) {
        return `<span class="cf-avbox ${cls(c)}" role="img" aria-label="${H.esc(data.name)}"><span class="cf-av cf-av--mono">${mono}</span>${data.photo ? `<span class="cf-av cf-av--photo" style="background-image:url(&quot;${H.esc(data.photo)}&quot;)"></span>` : ""}</span>`;
      },
      badge: function (c) {
        return `<svg class="cf-bdg ${cls(c)}" viewBox="0 0 24 24" role="img" aria-label="موثّق"><circle cx="12" cy="12" r="10" fill="var(--badge,#e41d2b)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      }
    };
  }

  LAYOUTS51["cover-flow"] = {
    id: "cover-flow", name: "أغلفة دوّارة", cat: "حركي",
    tokens: { accent: "#e83535", bg: "#05060c", text: "#ffffff" },
    stage: function (data, d, H) {
      var h = helpers(data, H);
      var esc = h.esc;
      var cards = h.links.map(function (l, i) {
        var art = h.svg(l.brand || "site");
        var ex = "";
        for (var z = 0; z < 6; z++) ex += `<i class="cf-ex__l" style="--z:${8 + z * 5}px" aria-hidden="true">${art}</i>`;
        var cap = `<b class="cf-l">${esc(l.label)}</b>` + (l.sub ? `<small class="cf-s">${esc(l.sub)}</small>` : "");
        var inner = `<i class="cf-halo" aria-hidden="true"></i>
        <span class="cf-face" aria-hidden="true"></span>
        <span class="cf-ex" aria-hidden="true">${ex}</span>
        <span class="cf-cap">${cap}</span>`;
        var k = PAL[i % PAL.length];
        if (l.url) return `<a class="cf-card" href="${esc(l.url)}" target="_blank" rel="noopener" data-brand="${esc(l.brand || "site")}" style="--k:${k};--n:${i}">${inner}</a>`;
        return `<button type="button" class="cf-card" data-placeholder data-brand="${esc(l.brand || "site")}" style="--k:${k};--n:${i}">${inner}</button>`;
      }).join("");

      var soc = h.socials.map(function (s) { return socLink(s, h); }).join("");
      // the quick bar: the same links as the covers, one tap each, for a page with more covers
      // than the rail shows at once (and the only way through them without a swipe on desktop)
      var jump = h.links.map(function (l) {
        var inner = h.svg(l.brand || "site") + `<span class="sr">${esc(l.label)}</span>`;
        var common = `class="cf-jump__b" data-brand="${esc(l.brand || "site")}" aria-label="${esc(l.label)}"`;
        return l.url
          ? `<a ${common} href="${esc(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${common} data-placeholder>${inner}</button>`;
      }).join("");
      var hint = h.links.length > 2
        ? `<p class="cf-hint" aria-hidden="true"><span class="cf-hint__i">↔</span> اسحب لتشوف الـ${ar(h.links.length)} روابط</p>`
        : "";

      return `<div class="stage l50 l50--cover-flow">
  <div class="cf-glow" aria-hidden="true"><i></i><i></i></div>
  <div class="cf-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="cf-app">
    <header class="cf-top">
      <span class="cf-avw">${h.av("cf-av")}</span>
      <div class="cf-id">
        <h1 class="cf-name">${h.name}</h1>
        <p class="cf-hand"><span class="l50-iso">${h.handle}</span>${data.verified ? h.badge("cf-b") : ""}</p>
        ${h.tagline ? `<p class="cf-bio">${h.tagline}</p>` : ""}
      </div>
    </header>

    <nav class="cf-rail" aria-label="الروابط">${cards}</nav>

    <div class="cf-info">
      ${hint}
      <a class="cf-cta" href="${esc(h.base)}/#up" data-cta="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9.5 7H17v7.5" fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-i18n="cta">اصنع قالبك الخاص</span></a>
      ${jump ? `<nav class="cf-jump" aria-label="كل الروابط">${jump}</nav>` : ""}
      ${soc ? `<nav class="cf-dock" aria-label="المنصات">${soc}</nav>` : ""}
      ${h.followers ? `<p class="cf-fol">${h.followers}</p>` : ""}
    </div>
  </div>
  <div class="cf-shade" aria-hidden="true"></div>
</div>`;
    }
  };
})();

// ---------- the gallery card ----------
// Every template in the catalogue is a record in TEMPLATES; this is the same record, written
// here so the template ships as one file. If the page agent prefers, paste it into TEMPLATES
// by hand instead and delete this block - the values are identical.
(function () {
  var card = {
    id: "cover-flow",
    name: "أغلفة دوّارة",
    swatch: ["#05060c", "#e83535"],
    defaults: { accent: "#e83535", bg: "#05060c", text: "#ffffff", font: "cairo", buttons: "pill", layout: "list", effect: "glow", bgType: "color" }
  };
  if (typeof TEMPLATES !== "undefined" && !TEMPLATES.some(function (t) { return t.id === card.id; })) TEMPLATES.push(card);
  if (typeof BY_ID !== "undefined" && BY_ID && !BY_ID.has(card.id)) BY_ID.set(card.id, card);
})();

// ---------- the fan ----------
// The covers turn and recede as they leave the centre of the rail, and the page glow takes the
// colour of the card nearest the centre. It reads the rail's own scroll position, so the swipe
// and the snap stay native and the fan is only the paint on top of them. A page without this
// script - or with motion off - still shows the same covers, flat, in the same rail.
(function () {
  // the same file is loaded by the worker for the server render: no DOM there, nothing to do
  if (typeof window === "undefined" || typeof document === "undefined" || !document.querySelector) return;
  if (typeof requestAnimationFrame !== "function") return;
  var MAX = 3;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function start() {
    var rail = document.querySelector('.cf-rail');
    if (!rail) return false;
    if (rail.dataset.cfOn) return true;
    rail.dataset.cfOn = '1';
    var glow = document.querySelector('.cf-glow i');
    var cards = [].slice.call(rail.querySelectorAll('.cf-card'));
    if (!cards.length) return true;
    var still = false;
    function motion() {
      still = document.documentElement.getAttribute('data-motion') === 'off' ||
        (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    }
    motion();
    var near = -1;
    function paint() {
      var r = rail.getBoundingClientRect();
      var mid = r.left + r.width / 2;
      var best = -1, bestD = 1e9;
      cards.forEach(function (c, i) {
        var w = c.offsetWidth || 1;
        var b = c.getBoundingClientRect();
        // the rect already carries last frame's translate: take it back out, or the measurement
        // feeds on itself and the covers drift outward
        var center = b.left + b.width / 2 - (c._tx || 0);
        var d = (center - mid) / (w + 16);
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
        if (still) { c.style.transform = ''; c.style.opacity = ''; c._tx = 0; return; }
        var a = Math.min(Math.abs(d), MAX), sgn = d < 0 ? -1 : 1;
        var tx = -sgn * a * 0.34 * w;
        c._tx = tx;
        c.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + (a * 3).toFixed(2) + '%,' + (-a * 110).toFixed(0) +
          'px) rotateY(' + (sgn * Math.min(a, 1) * 46).toFixed(1) + 'deg) scale(' + (1 - a * 0.085).toFixed(3) + ')';
        c.style.opacity = String(clamp(1 - (a - 0.5) * 0.34, 0.22, 1).toFixed(3));
        c.style.zIndex = String(100 - Math.round(a * 10));
      });
      if (best >= 0 && best !== near && glow) {
        near = best;
        var col = cards[best].style.getPropertyValue('--k') || '#e83535';
        glow.style.background = 'radial-gradient(circle at 50% 38%, ' + col + ', transparent 62%), radial-gradient(circle at 12% 82%, ' + col + ', transparent 38%)';
        glow.style.opacity = '0.5';
      }
    }
    // ---- automatic motion ----
    // The fan drifts on its own and steps to the next cover every few seconds, and it lets go
    // the moment a hand, a wheel or a key touches it. Nothing runs while the tab is hidden, and
    // nothing runs at all when motion is off or the reader asked for reduced motion.
    var AUTO_MS = 5600, IDLE_MS = 4200;
    var autoT = 0, holdT = 0, held = false;
    function nearest() {
      var r = rail.getBoundingClientRect(), mid = r.left + r.width / 2, best = 0, bd = 1e9;
      cards.forEach(function (c, i) {
        var b = c.getBoundingClientRect();
        var d = Math.abs(b.left + b.width / 2 - (c._tx || 0) - mid);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    }
    function advance() {
      autoT = 0;
      if (held || still || document.hidden || !cards.length) return;
      var next = cards[(nearest() + 1) % cards.length];
      var r = rail.getBoundingClientRect(), b = next.getBoundingClientRect();
      // the rect carries the card's own fan offset: take it out, or the step lands short
      var delta = (b.left + b.width / 2 - (next._tx || 0)) - (r.left + r.width / 2);
      try { rail.scrollBy({ left: delta, behavior: 'smooth' }); }
      catch (e) { rail.scrollLeft += delta; }
      schedule();
    }
    function schedule() {
      clearTimeout(autoT); autoT = 0;
      if (held || still || document.hidden) return;
      autoT = setTimeout(advance, AUTO_MS);
    }
    function hold() {
      held = true;
      document.documentElement.setAttribute('data-cf-hold', '1');
      clearTimeout(autoT); autoT = 0;
      clearTimeout(holdT);
      holdT = setTimeout(release, IDLE_MS);
    }
    function release() {
      holdT = 0;
      if (still || document.hidden) return;
      held = false;
      document.documentElement.removeAttribute('data-cf-hold');
      schedule();
    }
    function wireAuto() {
      ['pointerdown', 'touchstart', 'wheel', 'keydown', 'focusin'].forEach(function (t) {
        rail.addEventListener(t, hold, { passive: true });
      });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { clearTimeout(autoT); autoT = 0; }
        else if (!held) schedule();
      });
      if (still) document.documentElement.removeAttribute('data-cf-hold');
      schedule();
    }
    wireAuto();

    // the scroll event paints at once; a short frame loop then follows the rail until it stops,
    // so a swipe, a wheel or a snap that lands without a final event still ends up painted right
    var lastSl = null, idle = 0, ticking = false;
    function tick() {
      var sl = rail.scrollLeft;
      if (sl !== lastSl) { lastSl = sl; paint(); idle = 0; }
      else if (++idle > 70) { ticking = false; return; }
      requestAnimationFrame(tick);
    }
    function kick() { if (ticking) return; ticking = true; idle = 0; lastSl = rail.scrollLeft; requestAnimationFrame(tick); }
    function onScroll() { paint(); kick(); }
    rail.addEventListener('scroll', onScroll, { passive: true });
    rail.addEventListener('pointerdown', kick, { passive: true });
    rail.addEventListener('touchstart', kick, { passive: true });
    rail.addEventListener('wheel', kick, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    document.addEventListener('l832:design', function () {
      motion(); paint();
      if (still) { clearTimeout(autoT); autoT = 0; document.documentElement.removeAttribute('data-cf-hold'); }
      else if (!held) schedule();
    });
    paint();
    // a fresh render replaces the stage: pick the new rail up again
    new MutationObserver(function () {
      var next = document.querySelector('.cf-rail');
      if (next && next !== rail) { rail = next; cards = [].slice.call(rail.querySelectorAll('.cf-card')); rail.dataset.cfOn = '1'; rail.addEventListener('scroll', onScroll, { passive: true }); paint(); }
    }).observe(document.body, { childList: true, subtree: true });
    return true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  if (!start()) {
    var tries = 0;
    (function wait() {
      if (start() || ++tries > 180) return;
      requestAnimationFrame(wait);
    })();
  }
})();


// Feminine set, wave 1: original designs in the soft/feminine language, built into the same
// collection as cover-flow so the page owner adds nothing new. Every template here declares
// what it uses (uses: [...]) and paints only from its own tokens, so an owner's accent, bg and
// text always win.
//
//   LAYOUTS51["<id>"] = { id, name, cat, tokens, uses, stage(data, d, H) }

(function () {
  function esc(x) { return String(x == null ? "" : x); }
  function statRow(stats) {
    if (!stats || !stats.length) return "";
    var cells = stats.slice(0, 3).map(function (s) {
      return `<div class="fk-stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`;
    }).join("");
    return `<div class="fk-stats">${cells}</div>`;
  }
  function socRow(list, H, cls) {
    return (list || []).map(function (s) {
      var inner = H.svg(s.brand) + `<span class="sr">${H.esc(s.label || s.brand)}</span>`;
      var c = `${cls}" data-brand="${H.esc(s.brand)}" aria-label="${H.esc(s.label || s.brand)}`;
      if (s.url) return `<a class="${c}" href="${H.esc(s.url)}" target="_blank" rel="noopener">${inner}</a>`;
      return `<button type="button" class="${c}" data-placeholder>${inner}</button>`;
    }).join("");
  }

  // ---------------------------------------------------------------- 1 · silk (حرير)
  LAYOUTS51["silk"] = {
    id: "silk", name: "حرير", cat: "ناعم",
    tokens: { accent: "#c98a92", bg: "#fdf1f0", text: "#3a2b2e" },
    uses: ["stats"],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<span class="fk-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>
          <span class="fk-ic" aria-hidden="true">${H.svg(l.brand || "site")}</span>`;
        var c = `class="fk-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="fk-av" src="${e(data.photo)}" alt="${e(data.name)}" width="96" height="96" decoding="async" />`
        : `<span class="fk-av fk-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--silk">
  <div class="fk-wash" aria-hidden="true"><i></i><i></i></div>
  <div class="fk-app">
    <header class="fk-head">
      <span class="fk-ring">${av}<i class="fk-spark" aria-hidden="true"></i></span>
      <h1 class="fk-name">${e(data.name)}</h1>
      <p class="fk-kick"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="fk-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#c98a92)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="fk-bio">${e(data.tagline)}</p>` : ""}
    </header>
    ${statRow(data.stats)}
    <nav class="fk-links" aria-label="الروابط">${rows}</nav>
    <a class="fk-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="fk-soc" aria-label="المنصات">${socRow(H.socials, H, "fk-sb")}</nav>` : ""}
    ${data.followers ? `<p class="fk-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };
  // ---------------------------------------------------------------- 2 · petal (بتلة)
  // Dusty-pink shop page: labelled sections of product cards. The card is an image panel with
  // the price on it and a label strip under it, so a link with a picture and a price reads as a
  // product and a link without them still reads as a row. Uses image + price + section.
  LAYOUTS51["petal"] = {
    id: "petal", name: "بتلة", cat: "ناعم",
    tokens: { accent: "#b5587a", bg: "#f6e3e9", text: "#3d2530" },
    uses: ["image", "price", "section"],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var groups = [], cur = null;
      links.forEach(function (l) {
        var key = String(l.section || "").trim();
        if (!cur || cur.key !== key) { cur = { key: key, items: [] }; groups.push(cur); }
        cur.items.push(l);
      });
      var cards = function (items) {
        return items.map(function (l, i) {
          var pic = l.image
            ? `<img class="pt-pic" src="${e(l.image)}" alt="" width="180" height="180" loading="lazy" decoding="async" />`
            : `<span class="pt-glyph">${H.svg(l.brand || "site")}</span>`;
          var price = l.price ? `<span class="pt-price">${e(l.price)}</span>` : "";
          var inner = `<span class="pt-shot">${pic}${price}</span>
            <span class="pt-strip"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>`;
          var c = `class="pt-card reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
          return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
            : `<button type="button" ${c} data-placeholder>${inner}</button>`;
        }).join("");
      };
      var body = groups.map(function (g) {
        return `<section class="pt-sec">${g.key ? `<h2 class="pt-h">${e(g.key)}</h2>` : ""}
          <div class="pt-grid">${cards(g.items)}</div></section>`;
      }).join("");
      var av = data.photo
        ? `<img class="pt-av" src="${e(data.photo)}" alt="${e(data.name)}" width="84" height="84" decoding="async" />`
        : `<span class="pt-av pt-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--petal">
  <div class="pt-app">
    <header class="pt-head">
      <span class="pt-ring">${av}</span>
      <h1 class="pt-name">${e(data.name)}</h1>
      <p class="pt-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="pt-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#b5587a)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="pt-bio">${e(data.tagline)}</p>` : ""}
      ${(H.socials || []).length ? `<nav class="pt-soc" aria-label="المنصات">${socRow(H.socials, H, "pt-sb")}</nav>` : ""}
    </header>
    <main class="pt-body">${body}</main>
    <a class="pt-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${data.followers ? `<p class="pt-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 3 · nimr (نمر)
  // A cream card dropped on a leopard ground, with the rows as hairline-ruled lines instead of
  // pills: serif name, small-caps handle, a rule between every link. Draws nothing that needs a
  // field, so its uses list is empty and the panel shows the template alone.
  LAYOUTS51["nimr"] = {
    id: "nimr", name: "نمر", cat: "ناعم",
    tokens: { accent: "#8a4b2a", bg: "#f7efe1", text: "#2b1d13" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<span class="nm-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>
          <span class="nm-ic" aria-hidden="true">${H.svg(l.brand || "site")}</span>`;
        var c = `class="nm-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="nm-av" src="${e(data.photo)}" alt="${e(data.name)}" width="92" height="92" decoding="async" />`
        : `<span class="nm-av nm-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--nimr">
  <div class="nm-print" aria-hidden="true"></div>
  <div class="nm-card">
    <header class="nm-head">
      <span class="nm-ring">${av}</span>
      <h1 class="nm-name">${e(data.name)}</h1>
      <p class="nm-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="nm-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#8a4b2a)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="nm-bio">${e(data.tagline)}</p>` : ""}
    </header>
    <nav class="nm-links" aria-label="الروابط">${rows}</nav>
    <a class="nm-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span><i aria-hidden="true"></i></a>
    ${(H.socials || []).length ? `<nav class="nm-soc" aria-label="المنصات">${socRow(H.socials, H, "nm-sb")}</nav>` : ""}
    ${data.followers ? `<p class="nm-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 4 · grad (تدرّج)
  // A soft two-stop page with glass ovals: the label sits centred in every oval and the brand
  // glyph rides at the trailing end, so the page reads as one continuous curve rather than a
  // stack of cards. Drawn entirely from --accent and --bg.
  LAYOUTS51["grad"] = {
    id: "grad", name: "تدرّج", cat: "ناعم",
    tokens: { accent: "#7c5cff", bg: "#f6d9e6", text: "#2c2340" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<span class="gr-ic" aria-hidden="true">${H.svg(l.brand || "site")}</span>
          <span class="gr-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>`;
        var c = `class="gr-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="gr-av" src="${e(data.photo)}" alt="${e(data.name)}" width="90" height="90" decoding="async" />`
        : `<span class="gr-av gr-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--grad">
  <div class="gr-glow" aria-hidden="true"></div>
  <div class="gr-app">
    <header class="gr-head">
      <span class="gr-ring">${av}</span>
      <h1 class="gr-name">${e(data.name)}</h1>
      <p class="gr-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="gr-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#7c5cff)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="gr-bio">${e(data.tagline)}</p>` : ""}
    </header>
    <nav class="gr-links" aria-label="الروابط">${rows}</nav>
    <a class="gr-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="gr-soc" aria-label="المنصات">${socRow(H.socials, H, "gr-sb")}</nav>` : ""}
    ${data.followers ? `<p class="gr-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 5 · index (فهرس)
  // A printed index page: hairline rules, tiny caps and dotted leaders carrying the eye from the
  // label to the brand mark. No cards, no fills - the type and the rules are the whole design.
  LAYOUTS51["index"] = {
    id: "index", name: "دليل", cat: "ناعم",
    tokens: { accent: "#9a7b3f", bg: "#fbf8f2", text: "#1f1b16" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<span class="ix-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>
          <span class="ix-lead" aria-hidden="true"></span>
          <span class="ix-ic" aria-hidden="true">${H.svg(l.brand || "site")}</span>`;
        var c = `class="ix-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="ix-av" src="${e(data.photo)}" alt="${e(data.name)}" width="72" height="72" decoding="async" />`
        : `<span class="ix-av ix-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--index">
  <div class="ix-app">
    <header class="ix-head">
      <p class="ix-kick">الروابط</p>
      <span class="ix-ring">${av}</span>
      <h1 class="ix-name">${e(data.name)}</h1>
      <p class="ix-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="ix-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#9a7b3f)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="ix-bio">${e(data.tagline)}</p>` : ""}
    </header>
    <nav class="ix-links" aria-label="الروابط">${rows}</nav>
    <a class="ix-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="ix-soc" aria-label="المنصات">${socRow(H.socials, H, "ix-sb")}</nav>` : ""}
    ${data.followers ? `<p class="ix-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 6 · lilac (ليلك)
  // Flat lavender with solid pink pills: white type on the accent, the label at the start and the
  // brand mark in a lighter disc at the trailing end. No glass and no gradient, so it never reads
  // as the same card as تدرّج.
  LAYOUTS51["lilac"] = {
    id: "lilac", name: "ليلك", cat: "ناعم",
    tokens: { accent: "#bf3a74", bg: "#efe7fb", text: "#2a2140" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<span class="ll-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>
          <span class="ll-ic" aria-hidden="true">${H.svg(l.brand || "site")}</span>`;
        var c = `class="ll-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="ll-av" src="${e(data.photo)}" alt="${e(data.name)}" width="88" height="88" decoding="async" />`
        : `<span class="ll-av ll-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--lilac">
  <div class="ll-app">
    <header class="ll-head">
      <span class="ll-ring">${av}</span>
      <h1 class="ll-name">${e(data.name)}</h1>
      <p class="ll-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="ll-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#d9558c)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="ll-bio">${e(data.tagline)}</p>` : ""}
      ${(H.socials || []).length ? `<nav class="ll-soc" aria-label="المنصات">${socRow(H.socials, H, "ll-sb")}</nav>` : ""}
    </header>
    <nav class="ll-links" aria-label="الروابط">${rows}</nav>
    <a class="ll-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${data.followers ? `<p class="ll-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 7 · calm (هدوء)
  // Mauve ground with a large tonal watermark, a round portrait and a short stack of tall solid
  // pills with centred labels. The reference it follows carries four links and nothing else, so
  // the pills are allowed to be big; with more links they stay the same shape and the page grows.
  LAYOUTS51["calm"] = {
    id: "calm", name: "هدوء", cat: "ناعم",
    tokens: { accent: "#5b2b4a", bg: "#e6d3d3", text: "#3a1f33" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<b>${e(l.label)}</b>`;
        var c = `class="cm-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="cm-av" src="${e(data.photo)}" alt="${e(data.name)}" width="104" height="104" decoding="async" />`
        : `<span class="cm-av cm-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--calm">
  <div class="cm-mark" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="cm-app">
    <header class="cm-head">
      <span class="cm-ring">${av}</span>
      <h1 class="cm-name">${e(data.name)}</h1>
      <p class="cm-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="cm-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#5b2b4a)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="cm-bio">${e(data.tagline)}</p>` : ""}
    </header>
    <nav class="cm-links" aria-label="الروابط">${rows}</nav>
    <a class="cm-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="cm-soc" aria-label="المنصات">${socRow(H.socials, H, "cm-sb")}</nav>` : ""}
    ${data.followers ? `<p class="cm-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 8 · slate (حجر)
  // Cool pale grey page, white rows with a leading thumbnail and a centred label. This is the
  // only design in the set that puts a picture on a row, so it is the one that uses the link's
  // image field: a link with a picture gets a thumbnail, a link without one gets its brand mark
  // on the same tile so the column of leading squares never breaks.
  LAYOUTS51["slate"] = {
    id: "slate", name: "حجر", cat: "هادئ",
    tokens: { accent: "#2f6bff", bg: "#e9ebef", text: "#171a1f" },
    uses: ["image"],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var badge = data.verified ? '<svg class="sl-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--accent,#2f6bff)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : "";
      var rows = links.map(function (l, i) {
        var thumb = l.image
          ? `<img class="sl-th" src="${e(l.image)}" alt="" width="40" height="40" loading="lazy" decoding="async" />`
          : `<span class="sl-th sl-th--mark" aria-hidden="true">${H.svg(l.brand || "site")}</span>`;
        var inner = `<span class="sl-lead">${thumb}</span>
          <span class="sl-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>
          <span class="sl-trail" aria-hidden="true"></span>`;
        var c = `class="sl-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="sl-av" src="${e(data.photo)}" alt="${e(data.name)}" width="96" height="96" decoding="async" />`
        : `<span class="sl-av sl-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--slate">
  <div class="sl-app">
    <header class="sl-head">
      <span class="sl-ring">${av}</span>
      <h1 class="sl-name">${e(data.name)}</h1>
      <p class="sl-hand"><span dir="ltr">${e(data.handle || "")}</span>${badge}</p>
      ${data.tagline ? `<p class="sl-bio">${e(data.tagline)}</p>` : ""}
    </header>
    <nav class="sl-links" aria-label="الروابط">${rows}</nav>
    <a class="sl-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="sl-soc" aria-label="المنصات">${socRow(H.socials, H, "sl-sb")}</nav>` : ""}
    ${data.followers ? `<p class="sl-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 9 · lime (كلس)
  // Black page with the portrait as a full-width hero and one acid lime accent. The lime does two
  // jobs only - the block behind the portrait and the icon tile at the head of each row - so the
  // page reads as black with a signal colour rather than as a coloured page.
  LAYOUTS51["lime"] = {
    id: "lime", name: "كلس", cat: "جرافيك",
    tokens: { accent: "#c8f000", bg: "#0b0b0c", text: "#ffffff" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<span class="lm-ic" aria-hidden="true">${H.svg(l.brand || "site")}</span>
          <span class="lm-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>
          <span class="lm-trail" aria-hidden="true"></span>`;
        var c = `class="lm-row reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var initials = e(String(data.monogram || data.name || "L").trim().slice(0, 2));
      var hero = data.photo
        ? `<img class="lm-pic" src="${e(data.photo)}" alt="${e(data.name)}" width="430" height="440" decoding="async" />`
        : "";
      // With no photograph the hero is a tonal panel in its own right - the lime glow and edge do the
      // work, and the letter sits in a normal avatar disc above the name instead of standing in for a
      // picture. A page without an image must look deliberate, not like a missing file.
      var disc = data.photo ? "" : `<span class="lm-av lm-av--mono" aria-hidden="true">${initials}</span>`;
      return `<div class="stage l50 l50--lime">
  <div class="lm-app">
    <div class="lm-hero${data.photo ? "" : " lm-hero--plain"}">
      ${hero}
      <span class="lm-scrim" aria-hidden="true"></span>
      <div class="lm-meta">
        ${disc}
        <span class="lm-hand" dir="ltr">${e(data.handle || "")}</span>
        <h1 class="lm-name">${e(data.name)}</h1>
      </div>
    </div>
    ${data.tagline ? `<p class="lm-bio">${e(data.tagline)}</p>` : ""}
    <nav class="lm-links" aria-label="الروابط">${rows}</nav>
    <a class="lm-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="lm-soc" aria-label="المنصات">${socRow(H.socials, H, "lm-sb")}</nav>` : ""}
    ${data.followers ? `<p class="lm-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 10 · nebula (سديم)
  // Mesh gradient ground with hairline ellipse buttons, a sparkle at one end of each, and a serif
  // name. The buttons are outlines, not filled pills, which is what keeps this apart from the
  // filled-pill designs in the same gallery.
  LAYOUTS51["nebula"] = {
    id: "nebula", name: "سديم", cat: "جرافيك",
    tokens: { accent: "#8b5cff", bg: "#5b6cff", text: "#ffffff" },
    uses: [],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var spark = '<svg class="nb-spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.9 6.6 4.5 10.2 11.1 11.1C16.5 12 12.9 15.6 12 22.2 11.1 15.6 7.5 12 .9 11.1 7.5 10.2 11.1 6.6 12 0z" fill="currentColor"/></svg>';
      var rows = links.map(function (l, i) {
        var inner = `<span class="nb-t"><b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}</span>${spark}`;
        var c = `class="nb-row nb-row--${i % 2 ? "r" : "l"} reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="nb-av" src="${e(data.photo)}" alt="${e(data.name)}" width="108" height="108" decoding="async" />`
        : `<span class="nb-av nb-av--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      return `<div class="stage l50 l50--nebula">
  <div class="nb-app">
    <header class="nb-head">
      <span class="nb-ring"><svg class="nb-burst" viewBox="0 0 200 200" aria-hidden="true"><path d="M100.0,4.0L114.8,25.5 L136.7,11.3 L142.2,36.8 L167.9,32.1 L163.2,57.8 L188.7,63.3 L174.5,85.2 L196.0,100.0 L174.5,114.8 L188.7,136.7 L163.2,142.2 L167.9,167.9 L142.2,163.2 L136.7,188.7 L114.8,174.5 L100.0,196.0 L85.2,174.5 L63.3,188.7 L57.8,163.2 L32.1,167.9 L36.8,142.2 L11.3,136.7 L25.5,114.8 L4.0,100.0 L25.5,85.2 L11.3,63.3 L36.8,57.8 L32.1,32.1 L57.8,36.8 L63.3,11.3 L85.2,25.5Z" fill="rgba(255,255,255,.62)"/></svg>${av}</span>
      <h1 class="nb-name">${e(data.name)}</h1>
      <p class="nb-hand"><span dir="ltr">${e(data.handle || "")}</span>${data.verified ? '<svg class="nb-bdg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="rgba(255,255,255,.9)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="var(--accent,#8b5cff)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</p>
      ${data.tagline ? `<p class="nb-bio">${e(data.tagline)}</p>` : ""}
    </header>
    <nav class="nb-links" aria-label="الروابط">${rows}</nav>
    <a class="nb-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${(H.socials || []).length ? `<nav class="nb-soc" aria-label="المنصات">${socRow(H.socials, H, "nb-sb")}</nav>` : ""}
    ${data.followers ? `<p class="nb-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- 11 · sand (رمل)
  // Tighter, darker animal print than نمر, a cream card inset over it with the portrait straddling
  // the card's top edge, a three-cell stats row, and pills that alternate filled and outline. The
  // print is finer and the card carries stats, which is what separates it from نمر's hairline rows.
  LAYOUTS51["sand"] = {
    id: "sand", name: "رمل", cat: "دافئ",
    tokens: { accent: "#6b4326", bg: "#dfbf95", text: "#2b1d13" },
    uses: ["stats"],
    stage: function (data, d, H) {
      var e = H.esc, links = data.links || [];
      var rows = links.map(function (l, i) {
        var inner = `<b>${e(l.label)}</b>${l.sub ? `<small>${e(l.sub)}</small>` : ""}`;
        var c = `class="sd-row sd-row--${i % 2 ? "o" : "f"} reveal" style="--i:${i}" data-brand="${e(l.brand || "site")}"`;
        return l.url ? `<a ${c} href="${e(l.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<button type="button" ${c} data-placeholder>${inner}</button>`;
      }).join("");
      var av = data.photo
        ? `<img class="sd-port" src="${e(data.photo)}" alt="${e(data.name)}" width="92" height="92" decoding="async" />`
        : `<span class="sd-port sd-port--mono">${e(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
      var stats = (data.stats || []).slice(0, 3).map(function (s) {
        return `<div class="sd-stat"><b>${e(s.value)}</b><span>${e(s.label)}</span></div>`;
      }).join("");
      return `<div class="stage l50 l50--sand">
  <div class="sd-print" aria-hidden="true"></div>
  <div class="sd-card">
    ${av}
    <header class="sd-head">
      <h1 class="sd-name">${e(data.name)}</h1>
      ${data.handle ? `<p class="sd-hand"><span dir="ltr">${e(data.handle)}</span></p>` : ""}
      ${data.tagline ? `<p class="sd-bio">${e(data.tagline)}</p>` : ""}
      ${(H.socials || []).length ? `<nav class="sd-soc" aria-label="المنصات">${socRow(H.socials, H, "sd-sb")}</nav>` : ""}
    </header>
    ${stats ? `<div class="sd-stats">${stats}</div>` : ""}
    <nav class="sd-links" aria-label="الروابط">${rows}</nav>
    <a class="sd-cta" href="${e(H.base)}/#up" data-cta="1"><span data-i18n="cta">اصنع قالبك الخاص</span></a>
    ${data.followers ? `<p class="sd-fol">${e(data.followers)}</p>` : ""}
  </div>
</div>`;
    }
  };

  // ---------------------------------------------------------------- the gallery records
  // Each design is also a catalogue record. The page agent can paste these into TEMPLATES
  // instead and delete this block; the values are identical either way.
  function reg(card) {
    if (typeof TEMPLATES !== "undefined" && !TEMPLATES.some(function (t) { return t.id === card.id; })) TEMPLATES.push(card);
    if (typeof BY_ID !== "undefined" && BY_ID && !BY_ID.has(card.id)) BY_ID.set(card.id, card);
  }
  reg({ id: "calm", name: "هدوء", swatch: ["#e6d3d3", "#5b2b4a"],
    defaults: { accent: "#5b2b4a", bg: "#e6d3d3", text: "#3a1f33", font: "tajawal", buttons: "rounded", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "lilac", name: "ليلك", swatch: ["#efe7fb", "#d9558c"],
    defaults: { accent: "#bf3a74", bg: "#efe7fb", text: "#2a2140", font: "tajawal", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "index", name: "دليل", swatch: ["#fbf8f2", "#9a7b3f"],
    defaults: { accent: "#9a7b3f", bg: "#fbf8f2", text: "#1f1b16", font: "amiri", buttons: "square", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "grad", name: "تدرّج", swatch: ["#f6d9e6", "#7c5cff"],
    defaults: { accent: "#7c5cff", bg: "#f6d9e6", text: "#2c2340", font: "tajawal", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "nimr", name: "نمر", swatch: ["#f7efe1", "#8a4b2a"],
    defaults: { accent: "#8a4b2a", bg: "#f7efe1", text: "#2b1d13", font: "amiri", buttons: "rounded", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "petal", name: "بتلة", swatch: ["#f6e3e9", "#b5587a"],
    defaults: { accent: "#b5587a", bg: "#f6e3e9", text: "#3d2530", font: "tajawal", buttons: "rounded", layout: "grid", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "silk", name: "حرير", swatch: ["#fdf1f0", "#c98a92"],
    defaults: { accent: "#c98a92", bg: "#fdf1f0", text: "#3a2b2e", font: "amiri", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "slate", name: "حجر", swatch: ["#e9ebef", "#2f6bff"],
    defaults: { accent: "#2f6bff", bg: "#e9ebef", text: "#171a1f", font: "tajawal", buttons: "rounded", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "lime", name: "كلس", swatch: ["#0b0b0c", "#c8f000"],
    defaults: { accent: "#c8f000", bg: "#0b0b0c", text: "#ffffff", font: "tajawal", buttons: "rounded", layout: "list", effect: "none", bgType: "color", appearance: "dark", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "nebula", name: "سديم", swatch: ["#5b6cff", "#ff5fb0"],
    defaults: { accent: "#8b5cff", bg: "#5b6cff", text: "#ffffff", font: "amiri", buttons: "pill", layout: "list", effect: "none", bgType: "gradient", appearance: "dark", showSocial: true, showFollowers: true, motion: "on" } });
  reg({ id: "sand", name: "رمل", swatch: ["#dfbf95", "#6b4326"],
    defaults: { accent: "#6b4326", bg: "#dfbf95", text: "#2b1d13", font: "amiri", buttons: "pill", layout: "list", effect: "none", bgType: "color", appearance: "light", showSocial: true, showFollowers: true, motion: "on" } });
})();


var CHECK = "m10.7 14.5-2.3-2.3-1.3 1.3 3.6 3.6 6.1-6.1-1.3-1.3-4.8 4.8Z";
var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var svg = (brand) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[brand] || ICONS.site}"/></svg>`;

// Mixed text. An Arabic sentence can carry a URL, an email or a handle, and a page written in
// one direction shows text written in the other. Left to the paragraph alone, bidi resolution
// moves the neutral characters that sit around those runs - a dash, a currency sign, the dot
// in a handle - and a run can break in the middle. Every foreign run is wrapped in <bdi>, which
// isolates it: the run keeps its own character order, the Arabic around it keeps its own, and
// neither drags the other's punctuation. Escaped first, then wrapped, so the markup is ours.
var BIDI_RUN = /(https?:\/\/[^\s<>"'()\u0600-\u06FF]+|www\.[^\s<>"'()\u0600-\u06FF]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|(?:[A-Za-z0-9-]{2,}\.)+[A-Za-z]{2,}(?:\/[^\s<>"'()\u0600-\u06FF]*)?|@[A-Za-z0-9_]{2,})/g;
var bidi = (s) => {
  var out = esc(s);
  if (!out) return "";
  return out.replace(BIDI_RUN, (run) => `<bdi>${run}</bdi>`);
};


// ---------- mascot characters ----------
// One rig, several characters: every character is a plain SVG using the same three
// hooks (.mascot__head, .mascot__hand-l, .mascot__hand-r), so the movement is written
// once and the art swaps. Adding a character means adding an entry here and nothing else.


const CAT_SVG = `<svg class="mascot__body" viewBox="0 0 64 64" aria-hidden="true">
  <defs>
    <linearGradient id="mgK" x1="0.1" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#ded4c4"/></linearGradient>
    <linearGradient id="mgT" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#e3d9ca"/><stop offset="1" stop-color="#f8f4ec"/></linearGradient>
  </defs>
  <g class="mascot__tail"><path d="M44 41c7.5 3 12-0.5 13-6.5 1-5-1.5-9-4.5-10.5" fill="none" stroke="url(#mgT)" stroke-width="6" stroke-linecap="round"/></g>
  <path d="M40 41c5.5 0 8 4.5 8 9.5 0 3.5-2.6 6-6.4 6H38V41Z" fill="url(#mgK)"/>
  <ellipse cx="31" cy="39.5" rx="16" ry="12" fill="url(#mgK)"/>
  <path d="M18.6 12.4 22.4 2.6 29.4 11.4Z" fill="url(#mgK)"/>
  <path d="M43.4 12.4 39.6 2.6 32.6 11.4Z" fill="url(#mgK)"/>
  <path d="M21.2 11.6 23.2 6.4 26.6 11.2Z" fill="#f2b3c4"/>
  <path d="M40.8 11.6 38.8 6.4 35.4 11.2Z" fill="#f2b3c4"/>
  <g class="mascot__head">
    <circle cx="31" cy="22" r="13.6" fill="url(#mgK)"/>
    <ellipse cx="25.4" cy="21.4" rx="4.5" ry="4.8" fill="#2b303c"/>
    <ellipse cx="36.6" cy="21.4" rx="4.5" ry="4.8" fill="#2b303c"/>
    <circle cx="26.9" cy="19.4" r="1.7" fill="#ffffff"/>
    <circle cx="38.1" cy="19.4" r="1.7" fill="#ffffff"/>
    <circle cx="24.2" cy="23.2" r="0.95" fill="#ffffff" opacity="0.9"/>
    <circle cx="35.4" cy="23.2" r="0.95" fill="#ffffff" opacity="0.9"/>
    <ellipse cx="19.4" cy="27.6" rx="3" ry="1.7" fill="#f2a6bb" opacity="0.6"/>
    <ellipse cx="42.6" cy="27.6" rx="3" ry="1.7" fill="#f2a6bb" opacity="0.6"/>
    <path d="M29.4 26.6h3.2L31 28.7Z" fill="#e8829d"/>
    <path d="M31 28.7c0 1.5-1.6 2.3-2.9 1.5M31 28.7c0 1.5 1.6 2.3 2.9 1.5" fill="none" stroke="#8b7a68" stroke-width="1" stroke-linecap="round"/>
    <path d="M17.4 24.2h-5M17.8 27.2 12.9 28.6M44.6 24.2h5M44.2 27.2 49.1 28.6" stroke="#bdb1a0" stroke-width="1" stroke-linecap="round"/>
  </g>
  <g class="mascot__hand-l"><rect x="20.6" y="45" width="7" height="12" rx="3.4" fill="url(#mgK)"/><ellipse cx="24.1" cy="56.6" rx="5.1" ry="2.7" fill="url(#mgK)"/></g>
  <g class="mascot__hand-r"><rect x="29.4" y="45.4" width="7" height="11.6" rx="3.4" fill="url(#mgK)"/><ellipse cx="32.9" cy="56.6" rx="5.1" ry="2.7" fill="url(#mgK)"/></g>
</svg>`;


const MOCHI_SVG = `<svg class="mascot__body" viewBox="0 0 64 64" aria-hidden="true">
  <defs><linearGradient id="mgM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3f8"/><stop offset="1" stop-color="#f6cfe0"/></linearGradient></defs>
  
  
  <g class="mascot__head">
    <path d="M20 18C18 9 21 5 26 6c4 .8 5 4 5 8" fill="#f6cfe0"/>
    <path d="M44 18c2-9-1-13-6-12-4 .8-5 4-5 8" fill="#f6cfe0"/>
    <ellipse cx="32" cy="36" rx="20" ry="18.5" fill="url(#mgM)"/>
    <ellipse cx="25" cy="34" rx="2.9" ry="3.4" fill="#3a2430"/>
    <ellipse cx="39" cy="34" rx="2.9" ry="3.4" fill="#3a2430"/>
    <ellipse cx="20.5" cy="41" rx="2.6" ry="1.6" fill="#f78bb4" opacity="0.55"/>
    <ellipse cx="43.5" cy="41" rx="2.6" ry="1.6" fill="#f78bb4" opacity="0.55"/>
    <path d="M30 40c1.4 1.2 2.6 1.2 4 0" fill="none" stroke="#3a2430" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
  </g>
<g class="mascot__hand-l"><ellipse cx="5.5" cy="41" rx="4.8" ry="4.2" fill="url(#mgM)"/></g><g class="mascot__hand-r"><ellipse cx="58.5" cy="41" rx="4.8" ry="4.2" fill="url(#mgM)"/></g>
  </svg>`;

const CRANE_SVG = `<svg class="mascot__body" viewBox="0 0 64 64" aria-hidden="true">
  <defs><linearGradient id="mgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe4ec"/></linearGradient></defs>
  
  
  <g class="mascot__head">
    <path d="M32 12 54 40 32 54 10 40Z" fill="url(#mgC)" stroke="#b9c2cf" stroke-width="1.2"/>
    <path d="M32 12 40 40 32 54 24 40Z" fill="#f3f5f9" opacity="0.9"/>
    <path d="M32 12 30 4 36 8Z" fill="#e8556d"/>
    <path d="M31 6c0-4 6-5 8-2" fill="none" stroke="#c9d0da" stroke-width="1.2" stroke-linecap="round"/>
  </g>
<g class="mascot__hand-l"><path d="M6 30 20 38 8 44Z" fill="#e8ecf3" stroke="#b9c2cf" stroke-width="1"/></g><g class="mascot__hand-r"><path d="M58 30 44 38 56 44Z" fill="#e8ecf3" stroke="#b9c2cf" stroke-width="1"/></g>
  </svg>`;


const NOQTA_SVG = `<svg class="mascot__body" viewBox="0 0 64 64" aria-hidden="true">
  <defs><radialGradient id="mgN" cx="35%" cy="28%" r="75%"><stop offset="0" stop-color="#5b6b86"/><stop offset="1" stop-color="#0d131d"/></radialGradient></defs>
  
  
  <g class="mascot__head">
    <path d="M32 12c9.4 0 17 7.6 17 17s-7.6 17-17 17-17-7.6-17-17 7.6-17 17-17Z" fill="url(#mgN)"/>
    <path d="M45 42c3.6 2.6 5 6.4 4 10.6-3.6-.4-7.4-2.6-9.6-6.2" fill="url(#mgN)" opacity="0.85"/>
    <ellipse cx="25.5" cy="27" rx="2.6" ry="3" fill="#f4f7ff"/>
    <ellipse cx="38.5" cy="27" rx="2.6" ry="3" fill="#f4f7ff"/>
    <circle cx="26.2" cy="28" r="1.2" fill="#0b1017"/>
    <circle cx="39.2" cy="28" r="1.2" fill="#0b1017"/>
    <path d="M29.4 35.4c1.7 1.3 3.5 1.3 5.2 0" fill="none" stroke="#f4f7ff" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
  </g>
<g class="mascot__hand-l"><circle cx="9" cy="40" r="4.4" fill="url(#mgN)"/></g><g class="mascot__hand-r"><circle cx="55" cy="40" r="4.4" fill="url(#mgN)"/></g>
  </svg>`;

const LASSO_SVG = `<svg class="mascot__body" viewBox="0 0 64 64" aria-hidden="true">
  
  
  <g class="mascot__head">
    <ellipse cx="32" cy="26" rx="19" ry="16.5" fill="none" stroke="#f59e0b" stroke-width="5"/>
    <ellipse cx="32" cy="26" rx="19" ry="16.5" fill="none" stroke="#b45309" stroke-width="1.6" stroke-dasharray="2.4 3.6" opacity="0.75"/>
    <circle cx="26" cy="25" r="2.8" fill="#2a1a06"/>
    <circle cx="38" cy="25" r="2.8" fill="#2a1a06"/>
    <path d="M28.6 31.6c2 1.8 4.8 1.8 6.8 0" fill="none" stroke="#2a1a06" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M32 43c0 6-3 8-6.5 8.6" fill="none" stroke="#f59e0b" stroke-width="3.4" stroke-linecap="round"/>
  </g>
<g class="mascot__hand-l"><path d="M10 34c-3.4 3-3.4 8 0 11 3 2.6 7 2 9-1" fill="none" stroke="#d97706" stroke-width="3.4" stroke-linecap="round"/></g><g class="mascot__hand-r"><path d="M54 34c3.4 3 3.4 8 0 11-3 2.6-7 2-9-1" fill="none" stroke="#d97706" stroke-width="3.4" stroke-linecap="round"/></g>
  </svg>`;

const MASCOT_SVG = { cat: CAT_SVG, mochi: MOCHI_SVG, crane: CRANE_SVG, noqta: NOQTA_SVG, lasso: LASSO_SVG };

// The cat is what every template ships by itself. The other four are opt-in
// choices in the editor; nothing else is a default.
const MASCOT_BY_TEMPLATE = {};


// ---------- mascot markup ----------
// Every character is a set of generated frames plus CSS motion. The first frame is the
// only one that loads with the page; the rest are lazy so a page pays for one character.
const MASCOT_FRAMES = {
  cat: [
    { f: "cat-idle", role: "idle", w: 241, h: 252 },
    { f: "cat-blink", role: "blink", w: 241, h: 252 },
    { f: "cat-sit", role: "sit", w: 241, h: 252 },
    { f: "cat-sleep", role: "sleep", w: 241, h: 252 },
    { f: "cat-wake", role: "wake", w: 241, h: 252 },
    { f: "cat-walk-0", role: "walk0", w: 241, h: 252 },
    { f: "cat-walk-1", role: "walk1", w: 241, h: 252 },
    { f: "cat-walk-2", role: "walk2", w: 241, h: 252 },
    { f: "cat-walk-3", role: "walk3", w: 241, h: 252 },
    { f: "cat-walk-4", role: "walk4", w: 241, h: 252 },
    { f: "cat-walk-5", role: "walk5", w: 241, h: 252 },
  ],
  ninja: [
    { f: "ninja-idle", role: "idle", w: 241, h: 252 },
    { f: "ninja-blink", role: "blink", w: 241, h: 252 },
    { f: "ninja-sit", role: "sit", w: 241, h: 252 },
    { f: "ninja-sleep", role: "sleep", w: 241, h: 252 },
    { f: "ninja-wake", role: "wake", w: 241, h: 252 },
    { f: "ninja-walk-0", role: "walk0", w: 241, h: 252 },
    { f: "ninja-walk-1", role: "walk1", w: 241, h: 252 },
    { f: "ninja-walk-2", role: "walk2", w: 241, h: 252 },
    { f: "ninja-walk-3", role: "walk3", w: 241, h: 252 },
    { f: "ninja-walk-4", role: "walk4", w: 241, h: 252 },
    { f: "ninja-walk-5", role: "walk5", w: 241, h: 252 },
  ],
};
const MASCOT_SVG_CHARS = ["mochi", "crane", "noqta", "lasso"];

function mascotMarkup(char) {
  const key = MASCOT_FRAMES[char] ? char : (MASCOT_SVG_CHARS.includes(char) ? char : "cat");
  if (MASCOT_SVG_CHARS.includes(key)) {
    return `<div class="mascot" data-char="${key}" data-kind="svg" aria-hidden="true"><div class="mascot__bob">${MASCOT_SVG[key]}</div></div>`;
  }
  const frames = MASCOT_FRAMES[key].map((fr, i) =>
    `<img class="mascot__f mascot__f--${fr.role}" src="/links832/mascots/${fr.f}.webp" width="${fr.w}" height="${fr.h}" alt="" decoding="async" fetchpriority="low">`
  ).join("");
  return `<div class="mascot" data-char="${key}" data-kind="sprite" aria-hidden="true"><div class="mascot__bob"><div class="mascot__frames">${frames}</div></div></div>`;
}


// ---------- layout collections ----------
// Every layout collection in one table: the stage branch and the stylesheet both come from
// this lookup, so a third collection is one more line here and nothing else.
const LAYOUT_SETS = [
  { map: LAYOUTS34, sheet: "/links832/layouts34.css" },
  { map: LAYOUTS50, sheet: "/links832/layouts50.css" },
  { map: LAYOUTS51, sheet: "/links832/layouts51.css" },
];
function findLayout(id) {
  for (let i = 0; i < LAYOUT_SETS.length; i++) {
    const set = LAYOUT_SETS[i];
    if (set.map && set.map[id]) return { layout: set.map[id], sheet: set.sheet };
  }
  return null;
}

// ---------- layout helpers ----------
// The 34 layouts in layouts34.js get their markup primitives from here, so a layout never
// has to know how an avatar, a badge or the CTA is drawn.
function l34Helpers(data, d, base) {
  const mono = esc(String(data.monogram || data.name || "L").trim().slice(0, 2));
  return {
    esc: esc,
    svg: svg,
    base: base,
    socials: data.icons || [],
    av: (cls) => `<span class="l34avbox ${cls || ""}" role="img" aria-label="${esc(data.name)}"><span class="l34av l34av--mono l34av--base">${mono}</span>${data.photo ? `<span class="l34av l34av--photo" style="background-image:url(&quot;${esc(data.photo)}&quot;)"></span>` : ""}</span>`,
    badge: (cls) => `<svg class="l34bdg ${cls || ""}" viewBox="0 0 24 24" role="img" aria-label="\u0645\u0648\u062b\u0651\u0642"><circle cx="12" cy="12" r="10" fill="var(--badge,#e41d2b)"/><path d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    cover: d.banner ? `<div class="l34cover" aria-hidden="true" style="background-image:url(&quot;${esc(d.banner)}&quot;)"></div>` : "",
    cta: `<a class="l34cta" href="${esc(base)}/#up" data-cta="1"><span data-i18n="cta">\u0627\u0635\u0646\u0639 \u0642\u0627\u0644\u0628\u0643 \u0627\u0644\u062e\u0627\u0635</span></a>`
  };
}

function renderPage(data) {
  const icons = (data.icons || []).map((s, i) => {
    const inner = `${svg(s.brand)}<span class="sr">${esc(s.label)}</span>`;
    const common = `class="social reveal" style="--i:${4 + i * 0.35}" data-brand="${esc(s.brand)}" aria-label="${esc(s.label)}"`;
    return s.url ? `<a ${common} href="${esc(s.url)}" target="_blank" rel="noopener">${inner}</a>` : `<button type="button" ${common} data-placeholder>${inner}</button>`;
  }).join("\n        ");
  const rows = (data.links || []).map((l, i) => {
    const icon = l.imgUrl
      ? `<span class="link__icon link__icon--img"><img src="${esc(l.imgUrl)}" alt="" width="40" height="40" loading="lazy" decoding="async" /></span>`
      : `<span class="link__icon">${svg(l.brand)}</span>`;
    const inner = `<span class="link__led" aria-hidden="true"></span>${icon}
        <span class="link__text"><span class="link__label">${bidi(l.label)}</span>${l.sub ? `<span class="link__sub">${bidi(l.sub)}</span>` : ""}</span>`;
    const common = `class="link reveal" style="--i:${6 + i * 0.4}" data-brand="${esc(l.brand)}"`;
    return l.url ? `<a ${common} href="${esc(l.url)}" target="_blank" rel="noopener">${inner}</a>` : `<button type="button" ${common} data-placeholder>${inner}</button>`;
  }).join("\n\n      ");
  const photoAbs = data.photo ? (String(data.photo).startsWith("http") ? data.photo : `${data.origin || ""}/${String(data.photo).replace(/^\//, "")}`) : null;
  const avatar = data.photo ? `<img class="avatar__photo" src="${esc(data.photo)}" alt="${esc(data.name)}" width="92" height="92" decoding="async" fetchpriority="high" />` : `<span class="avatar__mono">${esc(String(data.monogram || data.name || "L").trim().slice(0, 2))}</span>`;
  const base = String(data.origin || "https://hicazi832.pages.dev").replace(/\/$/, "");
  const pageUrl = data.slug ? `${base}/${data.slug}` : `${base}/`;
  // one design per page: the chosen template, with the owner's own choices laid over it
  const A = designAttrs(data.design);
  const d = A.design;
  const vars = A.attrs.style;
  const htmlAttrs = Object.keys(A.attrs)
    .filter((k) => k !== "style")
    .map((k) => `${k}="${esc(String(A.attrs[k]))}"`)
    .join(" ");
  const bgLayer = d.bgType === "video"
    ? `<video class="bg__video" id="bgVideo" data-src="${esc(d.bgUrl || "/links832/media/bg.mp4")}"${d.bgUrl ? "" : ' poster="/links832/media/bg-poster.jpg"'} muted loop playsinline preload="none" aria-hidden="true"></video>`
    : d.bgType === "image" && d.bgUrl
      ? `<div class="bg__image" style="background-image:url('${esc(d.bgUrl)}')"></div>`
      : "";
  // a layout from any collection owns the page shape; everything else keeps the shared stage
  const LF = findLayout(d.theme);
  const stageHtml = LF
    ? LF.layout.stage(data, d, l34Helpers(data, d, base))
    : `<div class="stage">

    ${d.banner ? `<div class="cover" aria-hidden="true" style="background-image:url(&quot;${esc(d.banner)}&quot;)"></div>` : ""}
    <header class="profile">
      <div class="avatar reveal" style="--i:0">
        <span class="avatar__ring"></span>
        <span class="avatar__disc">${avatar}</span>
        <span class="avatar__spec"></span>
      </div>

      <h1 class="profile__name">${bidi(data.name)}</h1>

      <p class="profile__id">
        <span class="profile__handle">${bidi(data.handle)}</span>
        <svg class="badge" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" role="img" aria-label="\u0645\u0648\u062B\u0651\u0642"><path class="badge__seal" d="M21.03 9.58 Q23.10 12.00 21.03 14.42 Q21.61 17.55 18.61 18.61 Q17.55 21.61 14.42 21.03 Q12.00 23.10 9.58 21.03 Q6.45 21.61 5.39 18.61 Q2.39 17.55 2.97 14.42 Q0.90 12.00 2.97 9.58 Q2.39 6.45 5.39 5.39 Q6.45 2.39 9.58 2.97 Q12.00 0.90 14.42 2.97 Q17.55 2.39 18.61 5.39 Q21.61 6.45 21.03 9.58 Z" fill="var(--badge,#e41d2b)"/><circle class="badge__disc" cx="12" cy="12" r="10.5" fill="var(--badge,#e41d2b)"/><path class="badge__check" d="m6.9 12.35 3.45 3.45 6.85-7.05" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </p>

      <p class="profile__tagline">${bidi(data.tagline)}</p>

      <nav class="socials" aria-label="\u0627\u0644\u0645\u0646\u0635\u0627\u062A">
        ${icons}
      </nav>

      ${data.followers ? `<p class="profile__followers reveal" style="--i:4">${bidi(data.followers)}</p>` : ""}
    </header>

    ${d.mascot ? mascotMarkup(d.mascotChar || "cat") : ""}
    <nav class="links" aria-label="\u0627\u0644\u0631\u0648\u0627\u0628\u0637">
      ${rows}
    </nav>

    <a class="link cta" href="${base}/#up" data-cta="1" aria-label="اصنع قالبك الخاص">
      <span class="link__led" aria-hidden="true"></span>
      <span class="link__icon link__icon--img"><img src="/links832/media/mark-ribbon.png" alt="" width="34" height="28" loading="lazy" decoding="async" /></span>
      <span class="link__text"><span class="link__label" data-i18n="cta">اصنع قالبك الخاص</span></span>
    </a>
  </div>`;

  return `<!doctype html>
<html ${htmlAttrs} style="${esc(vars)}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${esc(data.name)} — Links832</title>
<meta name="description" content="${esc(data.tagline)}" />
<meta name="theme-color" content="#05070c" />
<meta property="og:type" content="profile" />
<meta property="og:site_name" content="Links832" />
<meta property="og:title" content="${esc(data.name)} — Links832" />
<meta property="og:description" content="${esc(data.tagline)}" />
<meta property="og:url" content="${esc(pageUrl)}" />
<meta property="og:image" content="${esc(data.origin || "https://hicazi832.pages.dev")}/media/og.jpg" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(data.name)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(data.name)} — Links832" />
<meta name="twitter:description" content="${esc(data.tagline)}" />
<meta name="twitter:image" content="${esc(data.origin || "https://hicazi832.pages.dev")}/media/og.jpg" />
<link rel="icon" href="/links832/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/links832/media/icon-32.png" />
<link rel="icon" type="image/png" sizes="192x192" href="/links832/media/icon-192.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/links832/media/icon-180.png" />
<link rel="preconnect" href="${esc(data.photoHost || "https://dost-links.hshshhjdjdj47.workers.dev")}" crossorigin />
${data.photo ? `<link rel="preload" as="image" href="${esc(photoAbs)}" fetchpriority="high" />` : ""}
<link rel="preload" href="/links832/fonts/name-900.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/links832/fonts/sans-400.woff2" as="font" type="font/woff2" crossorigin />
<style>
  /* the text must not wait for the stylesheet on a slow phone */
  body{margin:0;background:#05070c;color:#f5f8fc;font-family:"SansAr","Noto Sans Arabic",system-ui,-apple-system,sans-serif}
  .page{position:relative;z-index:1;min-height:100dvh;display:flex;align-items:center;justify-content:center}
  .stage{width:100%;max-width:452px;padding:12px 20px 54px}
  .profile{display:flex;flex-direction:column;align-items:center;text-align:center}
  .avatar{position:relative;width:78px;height:78px}
  .profile__name{margin:12px 0 0;font-size:clamp(26px,7.4vw,34px);font-weight:900;letter-spacing:-0.02em;color:#fff}
  .profile__id{display:flex;align-items:center;gap:6px;margin:6px 0 0;font-size:13.5px;color:rgba(226,236,248,0.62)}
  .profile__tagline{margin:9px 0 0;font-size:13.5px;line-height:1.65;color:rgba(226,236,248,0.7)}
</style>
<link rel="stylesheet" href="/links832/style.css?v=${esc(data.assetVersion || "1")}" />
<link rel="stylesheet" href="/links832/templates.css?v=${esc(data.assetVersion || "1")}" />
<link rel="stylesheet" href="/links832/fonts-deco.css?v=${esc(data.assetVersion || "1")}" />
<link rel="stylesheet" href="/links832/mascot.css?v=${esc(data.assetVersion || "1")}" />
${LF ? `<link rel="stylesheet" href="${LF.sheet}?v=${esc(data.assetVersion || "1")}" />` : ""}
</head>
<body>
<!-- background layer: the clip at media/bg.mp4, first frame at media/bg-poster.jpg -->
<div class="bg" aria-hidden="true">
  <div class="bg__base"></div>
  ${bgLayer}
  <div class="bg__scrim"></div>
  <div class="bg__grain"></div>
</div>

${stageHtml}
</main>

${d.bgType === "video" ? `<button class="sound" id="soundBtn" type="button" data-state="muted" aria-pressed="false" aria-label="\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A">
  <svg class="sound__icon sound__off" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9.2h3.4L12 5.4v13.2L7.4 14.8H4V9.2Z" fill="currentColor"/>
    <path d="M15.6 9.4l4.4 5.2M20 9.4l-4.4 5.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </svg>
  <svg class="sound__icon sound__on" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9.2h3.4L12 5.4v13.2L7.4 14.8H4V9.2Z" fill="currentColor"/>
    <path d="M15.3 9.1a4.3 4.3 0 0 1 0 5.8M18.1 6.6a8 8 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </svg>
</button>` : ""}

<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="/links832/app.js?v=${esc(data.assetVersion || "1")}" defer><\/script>
<script src="https://dost-links-stats.hshshhjdjdj47.workers.dev/t.js" defer></script>
<script src="/links832/mascot.js?v=${esc(data.assetVersion || "1")}" defer></script>
</body>
</html>
`;
}


(function () {
  var el = document.body;
  var BOOT = el.getAttribute("data-boot") || "";
  var BOOT_SLUG = el.getAttribute("data-slug") || "";
  var API = "https://dost-links.hshshhjdjdj47.workers.dev/api/page";
  function bodyOf(src) {
    var a = src.indexOf("<body");
    var b = src.indexOf(">", a);
    var c = src.lastIndexOf("</body>");
    return src.slice(b + 1, c);
  }
  // a page can live at its own path: /hicazi832, /sara, ... The first segment is the slug,
  // and the analytics tag reads it back from window.DL_SLUG.
  var SLUG = (function () {
    var __baseStripped=1, __b=["links832"], parts=(location.pathname||"/").split("/").filter(Boolean);if(__b.length&&parts.slice(0,__b.length).join("/")===__b.join("/"))parts=parts.slice(__b.length);
    var reserved = { admin: 1, stats: 1, me: 1, manage: 1, landing: 1 };
    if (!parts.length || reserved[parts[0]]) return "";
    return decodeURIComponent(parts[0]);
  })();
  window.DL_SLUG = SLUG || BOOT_SLUG;
  var Q = (location.search || "").replace(/^\?/, "");
  var url = API + (SLUG ? "?slug=" + encodeURIComponent(SLUG) : "") + (Q ? (SLUG ? "&" : "?") + Q : "");
  // Live design: the owner's tab sends the whole design object; the page applies it without a
  // reload, so every control changes the page as he moves it.
  function ensureLayoutSheet(theme) {
    try {
      var L = (typeof findLayout === "function") ? findLayout(theme) : null;
      if (!L || !L.sheet) return;
      var href = L.sheet;
      if (document.querySelector('link[data-l832-sheet="' + href + '"]')) return;
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      l.setAttribute("data-l832-sheet", href);
      document.head.appendChild(l);
    } catch (e) {}
  }
  function applyDesign(design) {
    ensureLayoutSheet((design && design.theme) || document.documentElement.getAttribute("data-theme"));
    var A = designAttrs(design);
    var root = document.documentElement;
    Object.keys(A.attrs).forEach(function (k) {
      root.setAttribute(k, A.attrs[k]);
    });
    var holder = document.querySelector(".bg");
    var d = A.design;
    if (holder) {
      var v = holder.querySelector(".bg__video");
      var im = holder.querySelector(".bg__image");
      if (d.bgType === "video") {
        if (im) im.remove();
        if (!v) {
          v = document.createElement("video");
          v.className = "bg__video";
          v.id = "bgVideo";
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.setAttribute("preload", "none");
          v.setAttribute("aria-hidden", "true");
          holder.insertBefore(v, holder.firstChild);
        }
        var src = d.bgUrl || "/links832/media/bg.mp4";
        if (v.getAttribute("data-src") !== src) {
          v.setAttribute("data-src", src);
          v.removeAttribute("data-loaded");
          v.classList.remove("is-on");
        }
      } else if (d.bgType === "image" && d.bgUrl) {
        if (v) { v.pause(); v.remove(); }
        if (!im) {
          im = document.createElement("div");
          im.className = "bg__image";
          holder.insertBefore(im, holder.firstChild);
        }
        im.style.backgroundImage = "url('" + d.bgUrl + "')";
      } else {
        if (v) { v.pause(); v.remove(); }
        if (im) im.remove();
      }
    }
    // cover image behind the avatar: created or removed with the payload, so a template
    // that carries one and a template that does not stay honest without a reload
    // the profile sits inside .stage, not directly under <main>
    var host = document.querySelector(".stage") || document.querySelector("main");
    var cover = document.querySelector(".cover");
    if (d.banner) {
      if (!cover && host) {
        cover = document.createElement("div");
        cover.className = "cover";
        cover.setAttribute("aria-hidden", "true");
        // inside <main>, directly before the profile header - the same place the renderer puts it
        var prof = host.querySelector(".profile");
        if (prof) host.insertBefore(cover, prof); else host.insertBefore(cover, host.firstChild);
      }
      if (cover) cover.style.backgroundImage = "url('" + d.banner + "')";
    } else if (cover) {
      cover.remove();
    }
    try { window.dispatchEvent(new CustomEvent("l832:design", { detail: d })); } catch (e) {}
  }
  window.DL_APPLY_DESIGN = applyDesign;
  // One bridge for the whole design payload: whatever the page was rendered with, merged with
  // whatever the owner (or a preview link) sends. Every field flows through designAttrs, so a
  // new control needs no new patch here.
  function currentDesign() {
    var r = document.documentElement, cs = getComputedStyle(r);
    return {
      theme: r.getAttribute("data-theme") || "",
      accent: cs.getPropertyValue("--accent").trim(),
      bg: cs.getPropertyValue("--bg").trim(),
      text: cs.getPropertyValue("--text").trim(),
      fontSize: parseFloat(cs.getPropertyValue("--fs")) || 15.5,
      font: r.getAttribute("data-font") || "",
      radius: r.getAttribute("data-radius") || "",
      layout: r.getAttribute("data-layout") || "",
      effect: r.getAttribute("data-effect") || "",
      appearance: r.getAttribute("data-appearance") || "",
      bgType: r.getAttribute("data-bgtype") || "color",
      glowRings: parseInt(cs.getPropertyValue("--glow-rings"), 10) || 0,
      glowSize: parseInt(cs.getPropertyValue("--glow-size"), 10) || 0,
      glowTarget: r.getAttribute("data-glow-target") || "profile",
      badge: cs.getPropertyValue("--badge").trim() || "#e41d2b",
      badgeShape: r.getAttribute("data-badge-shape") || "seal",
      banner: (document.querySelector(".cover") && (getComputedStyle(document.querySelector(".cover")).backgroundImage.match(/url("?([^")]+)"?)/) || [])[1]) || "",
      glowSpeed: "medium"
    };
  }
  window.DL_DESIGN_NOW = currentDesign;
  function applyPatch(patch) {
    if (!patch || typeof patch !== "object") return;
    var merged = {}, k, base = currentDesign();
    for (k in base) merged[k] = base[k];
    for (k in patch) if (patch[k] !== undefined && patch[k] !== null && patch[k] !== "") merged[k] = patch[k];
    window.__dlPatch = merged;
    applyDesign(merged);
  }
  window.DL_APPLY_PATCH = applyPatch;
  var DP = /(^|&)d=([^&]*)/.exec(Q);
  if (DP) { try { applyPatch(JSON.parse(decodeURIComponent(DP[2]))); } catch (e) {} }
  window.addEventListener("message", function (e) {
    var d = e && e.data;
    if (!d || d.type !== "l832:design" || !d.design) return;
    applyDesign(d.design);
  });

  fetch(url, { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      if (!d || !d.name) return;
      // a design override (?d=) must repaint even when the page data itself has not moved
      var OVERRIDE = /(^|&)d=/.test(Q);
      if (!OVERRIDE && d.updatedAt === BOOT && (d.slug || BOOT_SLUG) === BOOT_SLUG) return;
      var html = renderPage(d);
      // the design lives on <html> (data-theme, data-radius, CSS vars), so copy those across too,
      // or a design change would only repaint the body
      var tag = /<html([^>]*)>/i.exec(html);
      if (tag) {
        var probe = document.createElement("div");
        probe.innerHTML = "<div" + tag[1] + "></div>";
        var attrs = probe.firstChild.attributes;
        for (var ai = 0; ai < attrs.length; ai++) {
          document.documentElement.setAttribute(attrs[ai].name, attrs[ai].value);
        }
      }
      document.body.innerHTML = bodyOf(html);
      // the re-render is the server's view; the owner's live payload must survive it
      if (window.__dlPatch) { try { applyDesign(window.__dlPatch); } catch (e) {} }
      var s = document.createElement("script");
      s.src = "/links832/app.js?v=" + encodeURIComponent(d.assetVersion || "1");
      document.body.appendChild(s);
      // the re-render wiped the tracking tag before it could run; load it again
      if (!window.__dlt) {
        var t = document.createElement("script");
        t.src = "https://dost-links-stats.hshshhjdjdj47.workers.dev/t.js";
        t.defer = true;
        document.body.appendChild(t);
      }
    })
    .catch(function () {
      if (window.__dlNotFound) return;
      window.__dlNotFound = 1;
      var en = (document.documentElement.lang || "ar").indexOf("en") === 0;
      var base = location.pathname.replace(/\/[^\/]*\/?$/, "");
      document.body.innerHTML = '<div style="min-height:100dvh;display:grid;place-items:center;text-align:center;padding:32px;color:#f5f7fa;background:#05070c;font-family:inherit">'
        + '<div><div style="font-size:46px;font-weight:800;letter-spacing:-.02em">404</div>'
        + '<p style="margin:10px 0 18px;color:rgba(245,247,250,.7);font-size:15px">'
        + (en ? 'No page at this address.' : 'ما في صفحة بهذا العنوان.')
        + '</p><a href="' + base + '/" style="color:#e11d2e;font-weight:700;text-decoration:none">'
        + (en ? 'Go to Links832' : 'روح على Links832') + '</a></div></div>';
    });
})();
