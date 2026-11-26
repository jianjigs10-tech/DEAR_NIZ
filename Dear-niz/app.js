const EMOJIS = ["💌", "💕", "💗", "💖", "💘", "❤️", "🫶", "😘", "🥰", "😊", "✨", "🌸", "🌷", "🌹", "🌺", "🦋", "🌙", "⭐", "🧸", "🍓", "🍰", "🎀", "💐", "🍯", "☁️", "🤍", "💞", "💓", "💫", "🍀", "☕", "📷", "💍", "🕯️", "🍒", "💛"];

const FONT_LIST = [
  ["caveat", "Caveat", '"Caveat", cursive'],
  ["fraunces", "Fraunces", '"Fraunces", Georgia, serif'],
  ["cormorant", "Cormorant", '"Cormorant Garamond", Georgia, serif'],
  ["vibes", "Great Vibes", '"Great Vibes", cursive'],
  ["pacifico", "Pacifico", '"Pacifico", cursive'],
  ["nunito", "Nunito", '"Nunito", sans-serif']
];

const HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
const CANVAS_RATIO = 3 / 3.55;

const TEMPLATES = [
  {
    id: "blush",
    name: "Blush Note",
    blurb: "A soft pink page for a simple, handwritten I love you.",
    swatch: "#f3b7c3",
    to: "My love",
    from: "Me",
    theme: {
      paper: "#fff8f6",
      ink: "#4a2c32",
      muted: "#8d6670",
      accent: "#d46a7e",
      page: "linear-gradient(165deg, #ffe4ea 0%, #fff6ea 48%, #fde7f1 100%)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "You, and a quiet afternoon" },
      { type: "text", text: "I keep meaning to say this out loud, so I wrote it down instead. Being near you makes the ordinary parts of my day feel chosen." },
      { type: "emoji", items: ["💌", "🌸", "✨"] },
      { type: "text", text: "If this letter does one thing, I hope it makes you feel held." },
      { type: "ps", text: "I would pick you again tomorrow." }
    ]
  },
  {
    id: "moon",
    name: "Moonlit",
    blurb: "Navy paper and gold words for a quieter kind of close.",
    swatch: "#2a3658",
    to: "You",
    from: "Me",
    theme: {
      paper: "#1a2136",
      ink: "#f6ecdf",
      muted: "#d2c4b4",
      accent: "#e7c27a",
      page: "radial-gradient(1200px 700px at 15% -10%, #314066, #141824 58%)",
      dark: true
    },
    blocks: [
      { type: "heading", text: "For when the house is quiet" },
      { type: "text", text: "The moon is doing that soft thing again, and I thought of you. Not the loud kind of missing. The kind that feels like a light left on." },
      { type: "emoji", items: ["🌙", "✨", "🤍"] },
      { type: "text", text: "Come home to this when the day was too much. I am glad you exist in the same world as me." }
    ]
  },
  {
    id: "garden",
    name: "Pressed Flowers",
    blurb: "Garden greens, a few blooms, and a note you can keep.",
    swatch: "#8fb59a",
    to: "Sunshine",
    from: "Me",
    theme: {
      paper: "#f7fbf4",
      ink: "#243028",
      muted: "#6d7f72",
      accent: "#d16b86",
      page: "linear-gradient(165deg, #e7f3e6, #fff6f2 52%, #f8e4ea)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "Something blooming" },
      { type: "text", text: "If I could press today like a flower, it would be the part where you laughed and the whole room changed temperature." },
      { type: "emoji", items: ["🌷", "🍃", "🌼"] },
      { type: "text", text: "Stay as sweet as you are. The world is better with your particular kind of gentle." }
    ]
  },
  {
    id: "pocket",
    name: "Pocket Photos",
    blurb: "Polaroid frames for pictures of the two of you.",
    swatch: "#e4c9a4",
    to: "Us",
    from: "Me",
    theme: {
      paper: "#f6ecdf",
      ink: "#3f2e24",
      muted: "#8a6d58",
      accent: "#b85c4a",
      page: "linear-gradient(180deg, #f6efe4, #f3e2cf)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "Little proofs of us" },
      { type: "photo", src: "", caption: "your favorite picture" },
      { type: "text", text: "This frame is waiting for your face, or your hands, or the table where we stayed too long." },
      { type: "emoji", items: ["📷", "💕"] }
    ]
  },
  {
    id: "morning",
    name: "Good Morning",
    blurb: "A butter-yellow note to start their day kindly.",
    swatch: "#f3d37a",
    to: "My favorite",
    from: "Me",
    theme: {
      paper: "#fffaf0",
      ink: "#4a3418",
      muted: "#8d7048",
      accent: "#e0903a",
      page: "linear-gradient(180deg, #fff4cf, #fff8ee 42%, #ffe8d8)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "Good morning" },
      { type: "text", text: "Before the day asks you for anything, here is a small note that is only yours. Eat something warm. Be easy with yourself." },
      { type: "emoji", items: ["☀️", "🍯", "💛"] },
      { type: "ps", text: "I hope something tiny and good finds you before noon." }
    ]
  },
  {
    id: "reasons",
    name: "Little Reasons",
    blurb: "A counted list of tiny true things.",
    swatch: "#f0a8b8",
    to: "You",
    from: "Me",
    theme: {
      paper: "#fff8f7",
      ink: "#43262c",
      muted: "#8d6670",
      accent: "#d4536f",
      page: "linear-gradient(180deg, #fff1f4, #fff8f3)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "A few reasons, unfinished on purpose" },
      { type: "reason", text: "The way you say my name like it is a place." },
      { type: "reason", text: "How you notice the small kind things." },
      { type: "reason", text: "You make ordinary Tuesdays feel like a secret." },
      { type: "emoji", items: ["🫶", "🍓"] }
    ]
  },
  {
    id: "berry",
    name: "Strawberry Milk",
    blurb: "Extra cute, extra pink, completely sincere.",
    swatch: "#ff8fab",
    to: "Sweet pea",
    from: "Me",
    theme: {
      paper: "#fff5f7",
      ink: "#4d2433",
      muted: "#a0677c",
      accent: "#e85d86",
      page: "linear-gradient(165deg, #ffd6e0, #fff5f7 42%, #ffe9c8)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "Extra sweet, because it is you" },
      { type: "text", text: "This one is pink on purpose. Consider it a strawberry-milk kind of love letter: a little silly, completely sincere." },
      { type: "emoji", items: ["🍓", "🎀", "💕"] },
      { type: "text", text: "I like you in the loud way and the quiet way. Both at once. That is the whole note." }
    ]
  },
  {
    id: "vow",
    name: "Soft Vow",
    blurb: "Cream paper and a promise, said gently.",
    swatch: "#eadfd8",
    to: "My dear",
    from: "Me",
    theme: {
      paper: "#fbf7f3",
      ink: "#3b2428",
      muted: "#8a6a70",
      accent: "#8f3d4e",
      page: "linear-gradient(180deg, #fbf6f1, #f3e6ea)",
      dark: false
    },
    blocks: [
      { type: "heading", text: "A small promise" },
      { type: "text", text: "I cannot wrap the future in ribbon, but I can promise this: I will keep choosing the gentle version of us." },
      { type: "hearts" },
      { type: "text", text: "When the world is noisy, I want to be someone soft you can set your shoulders down beside." },
      { type: "ps", text: "Always, in the ordinary hours." }
    ]
  }
];

const SAMPLE = {
  v: 1,
  template: "blush",
  to: "you",
  from: "me",
  date: "a soft day",
  blocks: [
    { type: "heading", text: "This is a sample, left on the table" },
    { type: "text", text: "Open me the way someone opens a letter they did not know was coming.\nThere is room inside for photos, notes, and a ridiculous amount of hearts." },
    { type: "emoji", items: ["💌", "🌸", "✨"] },
    { type: "hearts" },
    { type: "ps", text: "Yours can say anything. This one is just the envelope, practicing." }
  ]
};

const state = {
  draft: null,
  undo: [],
  selected: null,
  paletteOpen: false
};

let renderToken = 0;
let sealCache = { key: "", url: "" };
let photoTargetId = null;
let dropPoint = null;
let gesture = null;
let lastTap = { id: "", t: 0 };

function el(tag, props, kids) {
  const node = document.createElement(tag);
  Object.entries(props || {}).forEach(([key, value]) => {
    if (value == null || value === false) return;
    if (key === "class") node.className = value;
    else if (key === "style" && typeof value === "object") {
      Object.entries(value).forEach(([prop, val]) => {
        if (prop.startsWith("--")) node.style.setProperty(prop, val);
        else node.style[prop] = val;
      });
    } else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else node.setAttribute(key, value === true ? "" : value);
  });
  const list = Array.isArray(kids) ? kids.flat() : kids == null ? [] : [kids];
  list.forEach((kid) => {
    if (kid == null || kid === false) return;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  });
  return node;
}

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

function toast(text) {
  const node = el("div", { class: "toast", role: "status" }, text);
  document.body.append(node);
  setTimeout(() => node.remove(), 2800);
}

function templateOf(id) {
  return TEMPLATES.find((item) => item.id === id) || TEMPLATES[0];
}

function themeOf(id) {
  return templateOf(id).theme;
}

function todayLabel() {
  return new Date().toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
}

function fontStack(key) {
  const found = FONT_LIST.find((item) => item[0] === key);
  return found ? found[2] : FONT_LIST[0][2];
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function textHeight(text, fontSize) {
  const lines = String(text || "").split("\n").reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / 26)), 0);
  const block = lines * fontSize * 1.38;
  return Math.min(62, Math.max(12, Math.round(block * 10) / 10));
}

function layoutFromBlocks(blocks, templateId) {
  const items = [];
  let y = 3;
  let z = 1;
  let reason = 0;
  const add = (item, height) => {
    item.y = Math.round(y * 10) / 10;
    item.h = height;
    item.z = z;
    item.id = uid();
    z += 1;
    items.push(item);
    y += height + 1.5;
  };
  (blocks || []).forEach((block) => {
    if (block.type === "heading") {
      add({ type: "text", text: block.text || "", x: 6, w: 88, font: "fraunces", fontSize: 6.4, color: "", align: "center", bold: false, italic: false }, textHeight(block.text, 6.4));
    } else if (block.type === "text") {
      add({ type: "text", text: block.text || "", x: 8, w: 84, font: "caveat", fontSize: 5.5, color: "", align: "left", bold: false, italic: false }, textHeight(block.text, 5.5));
    } else if (block.type === "reason") {
      reason += 1;
      const text = reason + ".  " + (block.text || "");
      add({ type: "text", text, x: 8, w: 84, font: "caveat", fontSize: 5.2, color: "", align: "left", bold: false, italic: false }, textHeight(text, 5.2));
    } else if (block.type === "ps") {
      add({ type: "text", text: "P.S.  " + (block.text || ""), x: 8, w: 84, font: "caveat", fontSize: 5, color: "", align: "left", bold: false, italic: true }, textHeight(block.text, 5));
    } else if (block.type === "hearts") {
      const marks = ["♥", "♥", "♥"];
      const width = 11;
      const height = Math.round(width * CANVAS_RATIO * 10) / 10;
      let x = (100 - marks.length * width) / 2;
      marks.forEach((emoji) => {
        items.push({ id: uid(), type: "emoji", emoji, x, y: Math.round(y * 10) / 10, w: width, h: height, z });
        z += 1;
        x += width;
      });
      y += height + 2;
    } else if (block.type === "emoji") {
      const marks = (block.items || []).slice(0, 8);
      const width = 13;
      const height = Math.round(width * CANVAS_RATIO * 10) / 10;
      let x = Math.max(4, (100 - marks.length * (width + 1)) / 2);
      marks.forEach((emoji) => {
        items.push({ id: uid(), type: "emoji", emoji, x, y: Math.round(y * 10) / 10, w: width, h: height, z });
        z += 1;
        x += width + 1;
      });
      y += height + 2;
    } else if (block.type === "photo") {
      add({
        type: "photo",
        src: block.src || "",
        caption: block.caption || "",
        x: 16,
        w: 68,
        frame: templateId === "pocket" ? "polaroid" : "soft"
      }, 30);
    }
  });
  if (y > 98) {
    const scale = 94 / y;
    items.forEach((item) => {
      item.y = Math.round(item.y * scale * 10) / 10;
      item.h = Math.max(6, Math.round(item.h * scale * 10) / 10);
      if (item.type === "text") item.fontSize = Math.max(3.4, Math.round(item.fontSize * scale * 10) / 10);
    });
  }
  return items;
}

function ensureItems(letter) {
  if (!letter || typeof letter !== "object") return letter;
  if (Array.isArray(letter.items) && letter.items.length) return letter;
  if (Array.isArray(letter.blocks)) letter.items = layoutFromBlocks(letter.blocks, letter.template);
  else if (!Array.isArray(letter.items)) letter.items = [];
  return letter;
}

function cleanItem(item, index) {
  const type = item && (item.type === "photo" || item.type === "emoji") ? item.type : "text";
  const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  const next = {
    id: uid(),
    type,
    x: clamp(num(item && item.x, 10), -15, 100),
    y: clamp(num(item && item.y, 10), -15, 100),
    w: clamp(num(item && item.w, 40), 4, 110),
    h: clamp(num(item && item.h, 12), 4, 110),
    z: clamp(num(item && item.z, index + 1), 0, 999)
  };
  if (type === "text") {
    next.text = String(item && item.text || "").slice(0, 800);
    next.font = FONT_LIST.some((font) => font[0] === item.font) ? item.font : "caveat";
    next.fontSize = clamp(num(item && item.fontSize, 4.6), 1.8, 16);
    next.color = /^#[0-9a-fA-F]{6}$/.test(item && item.color || "") ? item.color : "";
    next.align = ["left", "center", "right"].includes(item && item.align) ? item.align : "left";
    next.bold = !!(item && item.bold);
    next.italic = !!(item && item.italic);
  } else if (type === "emoji") {
    next.emoji = String(item && item.emoji || "💕").slice(0, 8);
  } else {
    next.src = safeSrc(item && item.src) ? item.src : "";
    next.caption = String(item && item.caption || "").slice(0, 80);
    next.frame = item && item.frame === "polaroid" ? "polaroid" : "soft";
  }
  return next;
}

function cleanLetter(letter) {
  ensureItems(letter);
  letter.template = templateOf(letter.template).id;
  letter.to = String(letter.to || "").slice(0, 80);
  letter.from = String(letter.from || "").slice(0, 80);
  letter.date = String(letter.date || "").slice(0, 60);
  letter.items = letter.items.slice(0, 40).map(cleanItem);
  return letter;
}

function makeDraft(id) {
  const template = templateOf(id);
  return {
    template: template.id,
    to: template.to,
    from: template.from,
    date: todayLabel(),
    touched: false,
    items: layoutFromBlocks(template.blocks, template.id)
  };
}

function saveDraft() {
  try {
    sessionStorage.setItem("dearniz-draft", JSON.stringify(state.draft));
  } catch {
    toast("This letter is very full, so a refresh may not keep it.");
  }
}

function loadDraft() {
  try {
    const data = JSON.parse(sessionStorage.getItem("dearniz-draft") || "null");
    if (!data || (!Array.isArray(data.items) && !Array.isArray(data.blocks))) return null;
    return cleanLetter(data);
  } catch {
    return null;
  }
}

function pushUndo() {
  if (!state.draft) return;
  state.undo.push(JSON.stringify(state.draft));
  if (state.undo.length > 25) state.undo.shift();
}

function undoDraft() {
  if (!state.undo.length) return;
  state.draft = JSON.parse(state.undo.pop());
  saveDraft();
  render();
}

function markTouched() {
  state.draft.touched = true;
  saveDraft();
}

function fillText(node, text) {
  node.replaceChildren();
  String(text || "").split("\n").forEach((line, index) => {
    if (index) node.append(document.createElement("br"));
    node.append(document.createTextNode(line));
  });
}

function readText(node) {
  return node.innerText.replace(/\r\n/g, "\n").replace(/\n$/, "");
}

function bindEditable(node, placeholder, onChange) {
  node.setAttribute("contenteditable", "true");
  node.setAttribute("role", "textbox");
  node.setAttribute("spellcheck", "true");
  if (placeholder) node.setAttribute("data-placeholder", placeholder);
  node.addEventListener("paste", (event) => {
    event.preventDefault();
    const text = event.clipboardData ? event.clipboardData.getData("text/plain") : "";
    document.execCommand("insertText", false, text);
  });
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.execCommand("insertLineBreak");
    }
  });
  node.addEventListener("input", () => {
    const text = readText(node);
    if (!text) node.replaceChildren();
    onChange(text);
  });
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function parseRoute() {
  const raw = location.hash || "#/";
  if (raw.startsWith("#/v/")) return { name: "view", payload: raw.slice(4) };
  if (raw === "#/make") return { name: "make" };
  if (raw === "#/edit") return { name: "edit" };
  if (raw === "#/share") return { name: "share" };
  return { name: "home" };
}

function setView(node) {
  document.getElementById("app").replaceChildren(node);
  window.scrollTo(0, 0);
}

function stageFor(theme, ...kids) {
  return el("div", {
    class: "stage" + (theme && theme.dark ? " night" : ""),
    style: theme ? { background: theme.page } : { background: "linear-gradient(165deg, #ffe4ea 0%, #fff6ea 48%, #fde7f1 100%)" }
  }, kids);
}

function brandLink() {
  return el("a", { class: "brand", href: "#/" }, "Dear-niz");
}

function startTemplate(id) {
  if (state.draft && !confirm("Start this paper fresh? The letter you are writing will be replaced.")) return;
  state.draft = makeDraft(id);
  state.undo = [];
  state.selected = null;
  state.paletteOpen = false;
  sealCache = { key: "", url: "" };
  saveDraft();
  go("#/edit");
}

function loadSavedLinks() {
  try {
    return JSON.parse(localStorage.getItem("dearniz-links") || "[]").filter((item) => item && item.url);
  } catch {
    return [];
  }
}

function rememberLink(letter, url) {
  if (!url || url.length > 120000) return;
  try {
    const list = JSON.parse(localStorage.getItem("dearniz-links") || "[]");
    const item = { to: letter.to || "you", template: letter.template, at: Date.now(), url };
    localStorage.setItem("dearniz-links", JSON.stringify([item, ...list].slice(0, 5)));
  } catch {
    /* The letter still lives in the copied link. */
  }
}

function hearts(count) {
  return Array.from({ length: count }, (_, index) => {
    const heart = el("span", { class: "float-heart", "aria-hidden": "true" }, "♥");
    heart.style.left = (6 + index * (88 / count)) + "%";
    heart.style.animationDelay = (index * 0.7) + "s";
    heart.style.fontSize = (12 + (index % 4) * 6) + "px";
    return heart;
  });
}

function renderHome() {
  document.title = "Dear-niz — a letter they can open";
  const saved = loadSavedLinks();
  const draft = state.draft || loadDraft();
  const main = el("main", { class: "wrap" }, [
    el("section", { class: "hero" }, [
      el("div", { class: "hero-copy" }, [
        el("p", { class: "eyebrow" }, "A little surprise"),
        el("h1", {}, "Write them a letter they can open"),
        el("p", { class: "lede" }, "Pick a paper, tuck in photos, notes, and too many hearts, then copy one link. When they open it, the envelope still has their name on it."),
        el("div", { class: "cta-row" }, [
          el("button", { class: "btn", type: "button", onclick: () => go("#/make") }, "Make a letter"),
          el("a", { class: "btn-secondary", href: "#/v/sample" }, "Open a sample")
        ]),
        draft ? el("div", { class: "continue-row" }, [
          el("button", { class: "btn-ghost btn-small", type: "button", onclick: () => { state.draft = draft; go("#/edit"); } }, "Continue your letter")
        ]) : null
      ]),
      el("div", { class: "hero-art" }, [
        envelopeGraphic("you", false),
        el("a", { class: "sample-link", href: "#/v/sample" }, "Peek inside a sample envelope")
      ])
    ]),
    el("h2", { class: "section-title" }, "Papers you can start from"),
    el("p", { class: "section-lead" }, "Each one is already a letter. Swap the words, add a photo, and it becomes theirs."),
    el("div", { class: "grid" }, TEMPLATES.slice(0, 3).map(templateCard)),
    el("p", {}, el("button", { class: "btn-secondary", type: "button", onclick: () => go("#/make") }, "See all the papers")),
    el("h2", { class: "section-title" }, "What a letter can hold"),
    el("div", { class: "slips" }, [
      slip("Handwritten notes", "Drag the words where you want, then change the font and the size."),
      slip("Photos", "Place a picture anywhere and pull the corners to resize it."),
      slip("Emoji and hearts", "Sprinkle stickers. Drag them, and make them as big as you like."),
      slip("One link", "Copy it. Their page opens on a closed envelope with their name.")
    ]),
    el("h2", { class: "section-title" }, "Three quiet steps"),
    el("div", { class: "steps" }, [
      step("01", "Choose a paper", "Eight premade letters, from blush notes to moonlit ones."),
      step("02", "Make it yours", "Drag notes and photos anywhere. Resize them, and pick a font."),
      step("03", "Copy the link", "That link is the viewing page. They tap the seal to open it.")
    ]),
    saved.length ? el("h2", { class: "section-title" }, "Letters on this device") : null,
    saved.length ? el("div", { class: "made-list" }, saved.map((item) => {
      const name = templateOf(item.template).name;
      return el("a", { href: item.url }, "For " + (item.to || "you") + " · " + name);
    })) : null,
    el("p", { class: "site-foot" }, "Dear-niz · for the words you want to keep")
  ]);
  const stage = stageFor(null, el("div", { class: "bloom", "aria-hidden": "true" }, hearts(8)), el("header", { class: "topbar" }, [
    brandLink(),
    el("button", { class: "btn btn-small", type: "button", onclick: () => go("#/make") }, "Make a letter")
  ]), el("div", { class: "stage-inner" }, main));
  setView(stage);
}

function slip(title, copy) {
  return el("article", { class: "slip" }, [el("strong", {}, title), el("p", {}, copy)]);
}

function step(num, title, copy) {
  return el("article", { class: "step" }, [
    el("p", { class: "step-num" }, num),
    el("h3", {}, title),
    el("p", {}, copy)
  ]);
}

function templateCard(template) {
  return el("button", { class: "card", type: "button", onclick: () => startTemplate(template.id) }, [
    el("div", { class: "mini" }, letterNode(previewLetter(template), { preview: true })),
    el("div", { class: "card-meta" }, [
      el("h3", {}, template.name),
      el("p", {}, template.blurb)
    ])
  ]);
}

function previewLetter(template) {
  return {
    template: template.id,
    to: template.to,
    from: template.from,
    date: "a soft day",
    blocks: template.blocks
  };
}

function renderMake() {
  document.title = "Choose a paper — Dear-niz";
  const stage = stageFor(null, [
    el("header", { class: "topbar" }, [
      brandLink(),
      el("button", { class: "btn-ghost btn-small", type: "button", onclick: () => go("#/") }, "Home")
    ]),
    el("main", { class: "wrap" }, [
      el("p", { class: "eyebrow" }, "The papers"),
      el("h1", {}, "Pick a letter to start"),
      el("p", { class: "lede" }, "These are premade, like a stack of cards. Choose one, then move every word and picture until it feels like yours."),
      el("div", { class: "grid" }, TEMPLATES.map(templateCard))
    ])
  ]);
  setView(stage);
}

function renderEdit() {
  document.title = "Write the letter — Dear-niz";
  if (!state.draft) state.draft = loadDraft();
  if (!state.draft) {
    go("#/make");
    return;
  }
  ensureItems(state.draft);
  const draft = state.draft;
  const theme = themeOf(draft.template);
  const template = templateOf(draft.template);
  const file = el("input", { id: "photo-input", type: "file", accept: "image/*", class: "sr" });
  file.addEventListener("change", () => {
    const chosen = file.files && file.files[0];
    file.value = "";
    if (chosen) addPhotoFile(chosen);
  });

  const fontSelect = el("select", { id: "font-select", "aria-label": "Font" }, FONT_LIST.map(([id, name]) => el("option", { value: id }, name)));
  fontSelect.addEventListener("change", () => {
    const item = selectedItem();
    if (!item || item.type !== "text") return;
    pushUndo();
    item.font = fontSelect.value;
    applyType(pieceEl(item.id), item);
    const words = document.getElementById("piece-words");
    if (words) words.style.fontFamily = fontStack(item.font);
    markTouched();
  });

  const fontSize = rangeControl("font-size", "2", "14", "0.1");
  const boxW = rangeControl("box-w", "8", "100", "1");
  const boxH = rangeControl("box-h", "5", "80", "1");
  [fontSize, boxW, boxH].forEach((input) => {
    input.addEventListener("pointerdown", () => {
      if (input.dataset.armed) return;
      pushUndo();
      input.dataset.armed = "1";
    });
    input.addEventListener("pointerup", () => { input.dataset.armed = ""; });
    input.addEventListener("pointercancel", () => { input.dataset.armed = ""; });
  });
  fontSize.addEventListener("input", () => {
    const item = selectedItem();
    if (!item || item.type === "photo") return;
    if (item.type === "emoji") {
      setEmojiSize(item, Number(fontSize.value));
      boxW.value = String(Math.round(item.w));
      boxH.value = String(Math.round(item.h));
    } else {
      item.fontSize = Number(fontSize.value);
      applyType(pieceEl(item.id), item);
    }
    const label = document.getElementById("size-readout");
    if (label) label.textContent = sizeReadout(item);
    markTouched();
  });
  boxW.addEventListener("input", () => resizeFromSliders());
  boxH.addEventListener("input", () => resizeFromSliders());

  const color = el("input", { id: "text-color", type: "color", "aria-label": "Text color", value: theme.ink });
  color.addEventListener("input", () => {
    const item = selectedItem();
    if (!item || item.type !== "text") return;
    if (!color.dataset.armed) {
      pushUndo();
      color.dataset.armed = "1";
    }
    item.color = color.value;
    applyType(pieceEl(item.id), item);
    markTouched();
  });
  color.addEventListener("change", () => { color.dataset.armed = ""; });

  const words = el("textarea", { id: "piece-words", rows: "4", "aria-label": "Words on the page", placeholder: "Write something sweet" });
  words.addEventListener("focus", () => { if (!words.dataset.armed) { pushUndo(); words.dataset.armed = "1"; } });
  words.addEventListener("blur", () => { words.dataset.armed = ""; });
  words.addEventListener("input", () => {
    const item = selectedItem();
    if (!item || item.type !== "text") return;
    item.text = words.value;
    const text = pieceEl(item.id) && pieceEl(item.id).querySelector(".text");
    if (text && document.activeElement !== text) fillText(text, item.text);
    markTouched();
  });

  const caption = el("input", { id: "piece-caption", "aria-label": "Caption", placeholder: "A tiny caption", autocomplete: "off" });
  caption.addEventListener("input", () => {
    const item = selectedItem();
    if (!item || item.type !== "photo") return;
    item.caption = caption.value.slice(0, 80);
    const node = pieceEl(item.id) && pieceEl(item.id).querySelector(".caption");
    if (node) node.textContent = item.caption;
    markTouched();
  });

  const tools = el("aside", { class: "tools" }, [
    el("p", { class: "tool-label" }, "Add to the page"),
    toolButton("Add text", addText),
    toolButton("Add a photo", () => choosePhoto(null)),
    toolButton("Add emoji", () => { state.paletteOpen = !state.paletteOpen; render(); }),
    toolButton("Undo", undoDraft),
    el("p", { class: "hint-copy" }, "Drag to move. Pull a corner to resize. Double-tap a note to type on the page, or use Words below."),
    el("p", { class: "tool-label" }, "Paper"),
    el("div", { class: "swatch-row" }, TEMPLATES.map((item) => {
      const swatch = el("button", {
        type: "button",
        class: "swatch" + (item.id === draft.template ? " is-on" : ""),
        "aria-label": item.name,
        "aria-pressed": item.id === draft.template ? "true" : "false",
        onclick: () => changePaper(item.id)
      });
      swatch.style.background = item.swatch;
      return swatch;
    })),
    state.paletteOpen ? el("div", { class: "palette" }, EMOJIS.map((emoji) => el("button", {
      type: "button",
      onclick: () => addEmoji(emoji)
    }, emoji))) : null,
    el("div", { id: "inspector", class: "inspector" }, [
      el("p", { id: "inspector-hint", class: "hint-copy" }, "Select something on the page to change its font, size, or color."),
      el("label", { id: "font-wrap", class: "prop" }, ["Font", fontSelect]),
      el("label", { id: "size-wrap", class: "prop" }, [el("span", { id: "size-label" }, "Font size"), fontSize, el("span", { id: "size-readout", class: "readout" }, "")]),
      el("label", { id: "color-wrap", class: "prop" }, ["Color", color]),
      el("div", { id: "align-wrap", class: "align-row" }, [
        alignButton("left", "Left"),
        alignButton("center", "Center"),
        alignButton("right", "Right")
      ]),
      el("label", { id: "width-wrap", class: "prop" }, ["Width", boxW]),
      el("label", { id: "height-wrap", class: "prop" }, ["Height", boxH]),
      el("label", { id: "words-wrap", class: "prop" }, ["Words", words]),
      el("label", { id: "caption-wrap", class: "prop" }, ["Caption", caption]),
      el("div", { id: "action-wrap", class: "align-row" }, [
        toolButton("Replace photo", () => {
          const item = selectedItem();
          if (item && item.type === "photo") choosePhoto(item.id);
        }),
        toolButton("Bring front", bringFront),
        toolButton("Remove", () => { const item = selectedItem(); if (item) removeItem(item); })
      ])
    ]),
    file
  ]);

  const canvas = el("div", { class: "canvas-wrap" }, letterNode(draft, { editing: true }));
  canvas.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".piece")) return;
    state.selected = null;
    canvas.querySelectorAll(".piece").forEach((node) => node.classList.remove("is-selected", "is-writing"));
    syncInspector();
  });
  canvas.addEventListener("dragover", (event) => event.preventDefault());
  canvas.addEventListener("drop", (event) => {
    event.preventDefault();
    const dropped = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    const sheet = canvas.querySelector(".sheet");
    if (!dropped || !sheet) return;
    const rect = sheet.getBoundingClientRect();
    dropPoint = {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100
    };
    addPhotoFile(dropped);
  });

  const stage = stageFor(theme, [
    el("header", { class: "topbar" }, [
      brandLink(),
      el("strong", { class: "paper-name" }, template.name),
      el("div", { class: "top-actions" }, [
        el("button", { class: "btn-ghost btn-small", type: "button", onclick: () => go("#/make") }, "All papers"),
        el("button", { class: "btn btn-small", type: "button", onclick: () => go("#/share") }, "Finish & share")
      ])
    ]),
    el("div", { class: "editor-shell" }, [tools, canvas])
  ]);
  setView(stage);
  syncInspector();
}

function rangeControl(id, min, max, step) {
  return el("input", { id, type: "range", min, max, step });
}

function alignButton(align, label) {
  return el("button", {
    type: "button",
    class: "tool-btn align-btn",
    "data-align": align,
    onclick: () => setAlign(align)
  }, label);
}

function selectedItem() {
  if (!state.draft || !state.selected) return null;
  return state.draft.items.find((item) => item.id === state.selected) || null;
}

function pieceEl(id) {
  return document.querySelector('.piece[data-id="' + id + '"]');
}

function nextZ() {
  return state.draft.items.reduce((max, item) => Math.max(max, item.z || 0), 0) + 1;
}

function sizeReadout(item) {
  const sheet = document.querySelector(".sheet");
  if (!sheet || !item) return "";
  if (item.type === "emoji") return "Drag a corner, or use this slider.";
  const styles = getComputedStyle(sheet);
  const pad = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
  const px = Math.round((sheet.clientWidth - pad) * item.fontSize / 100);
  return px + "px on this page";
}

function syncInspector() {
  const item = selectedItem();
  const hint = document.getElementById("inspector-hint");
  const show = (id, on) => {
    const node = document.getElementById(id);
    if (node) node.hidden = !on;
  };
  if (hint) hint.hidden = !!item;
  show("font-wrap", item && item.type === "text");
  show("size-wrap", item && item.type !== "photo");
  show("color-wrap", item && item.type === "text");
  show("align-wrap", item && item.type === "text");
  show("width-wrap", !!item);
  show("height-wrap", item && item.type !== "emoji");
  show("words-wrap", item && item.type === "text");
  show("caption-wrap", item && item.type === "photo");
  show("action-wrap", !!item);
  const replace = document.querySelector("#action-wrap .tool-btn");
  if (replace) replace.hidden = !item || item.type !== "photo";
  if (!item) return;
  const fontSelect = document.getElementById("font-select");
  const fontSize = document.getElementById("font-size");
  const color = document.getElementById("text-color");
  const boxW = document.getElementById("box-w");
  const boxH = document.getElementById("box-h");
  const words = document.getElementById("piece-words");
  const caption = document.getElementById("piece-caption");
  const sizeLabel = document.getElementById("size-label");
  const readout = document.getElementById("size-readout");
  if (item.type === "text") {
    if (fontSelect) fontSelect.value = item.font || "caveat";
    if (fontSize && document.activeElement !== fontSize) fontSize.value = String(item.fontSize || 4.6);
    if (color && document.activeElement !== color) color.value = item.color || themeOf(state.draft.template).ink;
    if (words && document.activeElement !== words) {
      words.value = item.text || "";
      words.style.fontFamily = fontStack(item.font);
    }
    if (sizeLabel) sizeLabel.textContent = "Font size";
  } else if (item.type === "emoji") {
    if (fontSize && document.activeElement !== fontSize) fontSize.value = String(Math.max(2, Math.min(14, item.w / 4)));
    if (sizeLabel) sizeLabel.textContent = "Sticker size";
  }
  if (boxW && document.activeElement !== boxW) boxW.value = String(Math.round(item.w));
  if (boxH && document.activeElement !== boxH) boxH.value = String(Math.round(item.h));
  if (caption && item.type === "photo" && document.activeElement !== caption) caption.value = item.caption || "";
  if (readout) readout.textContent = sizeReadout(item);
  document.querySelectorAll(".align-btn").forEach((button) => {
    button.classList.toggle("is-on", item.type === "text" && button.dataset.align === item.align);
  });
}

function resizeFromSliders() {
  const item = selectedItem();
  if (!item) return;
  const boxW = document.getElementById("box-w");
  const boxH = document.getElementById("box-h");
  item.w = Number(boxW.value);
  if (item.type === "emoji") setEmojiSize(item, item.w / 4);
  else item.h = Number(boxH.value);
  applyBox(pieceEl(item.id), item);
  if (boxH && item.type === "emoji") boxH.value = String(Math.round(item.h));
  markTouched();
}

function setEmojiSize(item, sliderValue) {
  item.w = clamp(sliderValue * 4, 8, 50);
  item.h = Math.round(item.w * CANVAS_RATIO * 10) / 10;
  applyBox(pieceEl(item.id), item);
}

function setAlign(align) {
  const item = selectedItem();
  if (!item || item.type !== "text") return;
  pushUndo();
  item.align = align;
  applyType(pieceEl(item.id), item);
  syncInspector();
  markTouched();
}

function bringFront() {
  const item = selectedItem();
  if (!item) return;
  pushUndo();
  item.z = nextZ();
  applyBox(pieceEl(item.id), item);
  markTouched();
}

function toolButton(label, onclick) {
  return el("button", { class: "tool-btn", type: "button", onclick }, label);
}

function changePaper(id) {
  if (id === state.draft.template) return;
  pushUndo();
  state.draft.template = id;
  markTouched();
  render();
}

function freshSpot() {
  const count = state.draft && state.draft.items ? state.draft.items.length : 0;
  return {
    x: 10 + (count % 4) * 5,
    y: 16 + (count % 5) * 7
  };
}

function addItem(item) {
  if (!state.draft) return;
  if (state.draft.items.length >= 40) {
    toast("This page is full. Remove something before adding more.");
    return;
  }
  pushUndo();
  item.id = uid();
  item.z = nextZ();
  state.draft.items.push(item);
  state.selected = item.id;
  state.paletteOpen = false;
  markTouched();
  render();
}

function addText() {
  const spot = dropPoint || freshSpot();
  dropPoint = null;
  addItem({
    type: "text",
    text: "Write something sweet",
    x: spot.x,
    y: spot.y,
    w: 72,
    h: textHeight("Write something sweet", 5.2),
    font: "caveat",
    fontSize: 5.2,
    color: "",
    align: "left",
    bold: false,
    italic: false
  });
}

function addEmoji(emoji) {
  const spot = dropPoint || freshSpot();
  dropPoint = null;
  const width = 16;
  addItem({
    type: "emoji",
    emoji: emoji || "💕",
    x: spot.x,
    y: spot.y,
    w: width,
    h: Math.round(width * CANVAS_RATIO * 10) / 10
  });
}

function choosePhoto(id) {
  photoTargetId = id || null;
  const input = document.getElementById("photo-input");
  if (input) input.click();
}

async function addPhotoFile(file) {
  if (!file || !String(file.type || "").startsWith("image/")) {
    toast("Choose a photo.");
    return;
  }
  const point = dropPoint;
  const targetId = point ? null : photoTargetId;
  dropPoint = null;
  photoTargetId = null;
  try {
    const src = await compressImage(file, 960, 0.72);
    if (!safeSrc(src) || !state.draft) {
      toast("That photo could not be added.");
      return;
    }
    const existing = targetId && state.draft.items.find((item) => item.id === targetId && item.type === "photo");
    if (existing) {
      pushUndo();
      existing.src = src;
      state.selected = existing.id;
      markTouched();
      render();
      return;
    }
    const spot = point || freshSpot();
    addItem({
      type: "photo",
      src,
      caption: "",
      x: clamp(spot.x, 4, 46),
      y: clamp(spot.y, 8, 58),
      w: 48,
      h: 32,
      frame: state.draft.template === "pocket" ? "polaroid" : "soft"
    });
  } catch {
    toast("That photo could not be added.");
  }
}

function removeItem(item) {
  if (!state.draft || !item) return;
  pushUndo();
  state.draft.items = state.draft.items.filter((entry) => entry.id !== item.id);
  if (state.selected === item.id) state.selected = null;
  markTouched();
  render();
}

function applyBox(node, item) {
  if (!node || !item) return;
  node.style.left = item.x + "%";
  node.style.top = item.y + "%";
  node.style.width = item.w + "%";
  node.style.height = item.h + "%";
  node.style.zIndex = String(item.z || 1);
  const glyph = node.querySelector(".emoji-glyph");
  if (glyph) glyph.style.setProperty("--w", String(item.w));
}

function applyType(node, item) {
  if (!node || !item || item.type !== "text") return;
  const text = node.querySelector(".text");
  if (!text) return;
  text.style.fontFamily = fontStack(item.font);
  text.style.setProperty("--fs", String(item.fontSize));
  text.style.textAlign = item.align || "left";
  text.style.fontWeight = item.bold ? "700" : "500";
  text.style.fontStyle = item.italic ? "italic" : "normal";
  text.style.color = item.color || "";
}

function selectPiece(item) {
  state.selected = item.id;
  document.querySelectorAll(".piece").forEach((node) => {
    node.classList.toggle("is-selected", node.dataset.id === item.id);
  });
  syncInspector();
}

function startMove(event, item) {
  if (event.button != null && event.button !== 0) return;
  if (event.target.closest(".handle, .caption, .photo-empty")) return;
  const node = event.currentTarget;
  if (node.classList.contains("is-writing")) return;
  selectPiece(item);
  gesture = {
    mode: "pending-move",
    id: item.id,
    pointerId: event.pointerId,
    sx: event.clientX,
    sy: event.clientY,
    ox: item.x,
    oy: item.y,
    canvas: node.parentElement
  };
  node.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function startResize(event, item, dir) {
  if (event.button != null && event.button !== 0) return;
  event.stopPropagation();
  event.preventDefault();
  selectPiece(item);
  pushUndo();
  const node = pieceEl(item.id);
  gesture = {
    mode: "resize",
    id: item.id,
    dir,
    pointerId: event.pointerId,
    sx: event.clientX,
    sy: event.clientY,
    ox: item.x,
    oy: item.y,
    ow: item.w,
    oh: item.h,
    canvas: node ? node.parentElement : null
  };
  event.currentTarget.setPointerCapture(event.pointerId);
}

function onGestureMove(event) {
  if (!gesture || event.pointerId !== gesture.pointerId || !gesture.canvas) return;
  if (gesture.mode !== "pending-move") event.preventDefault();
  const rect = gesture.canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dx = ((event.clientX - gesture.sx) / rect.width) * 100;
  const dy = ((event.clientY - gesture.sy) / rect.height) * 100;
  const item = state.draft && state.draft.items.find((entry) => entry.id === gesture.id);
  if (!item) return;
  if (gesture.mode === "pending-move") {
    if (Math.hypot(event.clientX - gesture.sx, event.clientY - gesture.sy) < 6) return;
    pushUndo();
    gesture.mode = "move";
  }
  if (gesture.mode === "move") {
    item.x = clamp(gesture.ox + dx, -8, 92);
    item.y = clamp(gesture.oy + dy, -8, 92);
  } else if (gesture.mode === "resize") {
    resizeItem(item, gesture, dx, dy);
  }
  applyBox(pieceEl(item.id), item);
  const boxW = document.getElementById("box-w");
  const boxH = document.getElementById("box-h");
  if (boxW && document.activeElement !== boxW) boxW.value = String(Math.round(item.w));
  if (boxH && document.activeElement !== boxH) boxH.value = String(Math.round(item.h));
}

function resizeItem(item, g, dx, dy) {
  const dir = g.dir;
  let x = g.ox;
  let y = g.oy;
  let w = g.ow;
  let h = g.oh;
  if (item.type === "emoji") {
    let width = g.ow;
    if (dir.includes("e")) width = g.ow + dx;
    else if (dir.includes("w")) width = g.ow - dx;
    else if (dir.includes("s")) width = (g.oh + dy) / CANVAS_RATIO;
    else if (dir.includes("n")) width = (g.oh - dy) / CANVAS_RATIO;
    width = clamp(width, 8, 50);
    w = width;
    h = Math.round(width * CANVAS_RATIO * 10) / 10;
    if (dir.includes("w")) x = g.ox + g.ow - w;
    if (dir.includes("n")) y = g.oy + g.oh - h;
  } else {
    if (dir.includes("e")) w = g.ow + dx;
    if (dir.includes("w")) w = g.ow - dx;
    if (dir.includes("s")) h = g.oh + dy;
    if (dir.includes("n")) h = g.oh - dy;
    w = clamp(w, item.type === "photo" ? 12 : 14, 100);
    h = clamp(h, item.type === "photo" ? 10 : 8, 92);
    if (dir.includes("w")) x = g.ox + g.ow - w;
    if (dir.includes("n")) y = g.oy + g.oh - h;
  }
  item.x = clamp(x, -8, 96);
  item.y = clamp(y, -8, 96);
  item.w = w;
  item.h = h;
}

function onGestureEnd(event) {
  if (!gesture || event.pointerId !== gesture.pointerId) return;
  const item = state.draft && state.draft.items.find((entry) => entry.id === gesture.id);
  const moved = gesture.mode !== "pending-move";
  gesture = null;
  if (moved) {
    markTouched();
    syncInspector();
    return;
  }
  if (!item) return;
  const now = Date.now();
  if (lastTap.id === item.id && now - lastTap.t < 420) {
    lastTap = { id: "", t: 0 };
    if (item.type === "text") beginWriting(item);
    if (item.type === "photo") choosePhoto(item.id);
    return;
  }
  lastTap = { id: item.id, t: now };
}

function beginWriting(item) {
  const node = pieceEl(item.id);
  const text = node && node.querySelector(".text");
  if (!node || !text) return;
  node.classList.add("is-writing");
  text.setAttribute("contenteditable", "true");
  text.focus();
  const range = document.createRange();
  range.selectNodeContents(text);
  range.collapse(false);
  const selection = window.getSelection();
  if (!selection) return;
  selection.removeAllRanges();
  selection.addRange(range);
}

function onEditorKey(event) {
  if (parseRoute().name !== "edit" || !state.draft) return;
  const typing = event.target.closest && event.target.closest("input, textarea, select, [contenteditable='true']");
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z" && !event.shiftKey && !typing) {
    event.preventDefault();
    undoDraft();
    return;
  }
  if ((event.key === "Delete" || event.key === "Backspace") && !typing) {
    const item = selectedItem();
    if (!item) return;
    event.preventDefault();
    removeItem(item);
  }
}

function letterNode(letter, options) {
  const editing = !!(options && options.editing);
  const preview = !!(options && options.preview);
  ensureItems(letter);
  const theme = themeOf(letter.template);
  const templateId = templateOf(letter.template).id;
  const root = el("article", {
    class: "letter sheet theme-" + templateId + (theme.dark ? " dark" : ""),
    style: {
      backgroundColor: theme.paper,
      color: theme.ink,
      "--paper": theme.paper,
      "--ink": theme.ink,
      "--muted": theme.muted,
      "--accent": theme.accent
    }
  });
  const canvas = el("div", { class: "canvas" });
  letter.items.forEach((item) => {
    const node = pieceNode(item, editing, preview);
    if (node) canvas.append(node);
  });
  if (editing && !letter.items.length) {
    canvas.append(el("p", { class: "empty-hint" }, "Add a note, a photo, or a little emoji."));
  }
  root.append(
    el("div", { class: "letter-mark", "aria-hidden": "true" }, "♥"),
    whoRow(letter, editing),
    canvas,
    dateRow(letter, editing)
  );
  return root;
}

function whoRow(letter, editing) {
  if (!editing) {
    return el("div", { class: "who" }, [
      el("p", { class: "field" }, [el("span", {}, "For"), el("strong", {}, letter.to || "you")]),
      el("p", { class: "field" }, [el("span", {}, "From"), el("strong", {}, letter.from || "me")])
    ]);
  }
  return el("div", { class: "who" }, [
    labeledField("For", "Who this letter is for", letter.to, (value) => { letter.to = value; markTouched(); }),
    labeledField("From", "Who the letter is from", letter.from, (value) => { letter.from = value; markTouched(); })
  ]);
}

function labeledField(label, aria, value, onInput) {
  const input = el("input", { "aria-label": aria, autocomplete: "off", value: value || "", enterkeyhint: "done" });
  input.addEventListener("input", () => onInput(input.value));
  return el("label", { class: "field" }, [el("span", {}, label), input]);
}

function dateRow(letter, editing) {
  if (!editing) return el("p", { class: "date-line" }, letter.date || "");
  const input = el("input", { "aria-label": "Date", value: letter.date || "", enterkeyhint: "done" });
  input.addEventListener("input", () => { letter.date = input.value; markTouched(); });
  return el("p", { class: "date-line" }, [el("label", {}, ["Date", input])]);
}

function pieceNode(item, editing, preview) {
  const selected = editing && state.selected === item.id;
  const node = el("div", {
    class: "piece piece-" + item.type + (item.frame === "polaroid" ? " polaroid" : "") + (selected ? " is-selected" : ""),
    "data-id": item.id
  });
  applyBox(node, item);
  if (item.type === "text") {
    const text = el("div", { class: "text", "data-placeholder": "Write something sweet" });
    fillText(text, item.text);
    node.append(text);
    applyType(node, item);
    if (editing) {
      watchPlainText(text, (value) => {
        item.text = value;
        const words = document.getElementById("piece-words");
        if (words && document.activeElement !== words) words.value = item.text;
        markTouched();
      });
      text.addEventListener("blur", () => {
        node.classList.remove("is-writing");
        text.removeAttribute("contenteditable");
      });
    }
  } else if (item.type === "emoji") {
    node.append(el("span", {
      class: "emoji-glyph",
      "aria-hidden": "true",
      style: { "--w": String(item.w) }
    }, item.emoji));
  } else {
    const srcOk = safeSrc(item.src);
    if (!srcOk && !editing && !preview) return null;
    if (srcOk) node.append(el("img", { src: item.src, alt: item.caption || "A photo in this letter", draggable: "false" }));
    else if (editing) {
      node.append(el("button", {
        class: "photo-empty",
        type: "button",
        onclick: (event) => {
          event.stopPropagation();
          choosePhoto(item.id);
        }
      }, "Add a photo"));
    } else node.append(el("div", { class: "photo-fake", "aria-hidden": "true" }, "📷"));
    if (editing || item.caption) {
      const caption = el("figcaption", { class: "caption", "data-placeholder": "A tiny caption" });
      if (editing) {
        fillText(caption, item.caption);
        caption.setAttribute("contenteditable", "true");
        watchPlainText(caption, (value) => {
          item.caption = value.slice(0, 80);
          const field = document.getElementById("piece-caption");
          if (field && document.activeElement !== field) field.value = item.caption;
          markTouched();
        });
        caption.addEventListener("pointerdown", (event) => event.stopPropagation());
      } else caption.textContent = item.caption;
      node.append(caption);
    }
  }
  if (!editing) return node;
  node.addEventListener("pointerdown", (event) => startMove(event, item));
  node.addEventListener("dblclick", (event) => {
    if (item.type !== "text") return;
    event.preventDefault();
    beginWriting(item);
  });
  HANDLES.forEach((dir) => {
    const handle = el("button", {
      type: "button",
      class: "handle handle-" + dir,
      "aria-label": "Resize",
      tabindex: "-1"
    });
    handle.addEventListener("pointerdown", (event) => startResize(event, item, dir));
    node.append(handle);
  });
  return node;
}

function watchPlainText(node, onChange) {
  node.setAttribute("role", "textbox");
  node.setAttribute("spellcheck", "true");
  node.addEventListener("paste", (event) => {
    event.preventDefault();
    const text = event.clipboardData ? event.clipboardData.getData("text/plain") : "";
    document.execCommand("insertText", false, text);
  });
  node.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      node.blur();
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      if (node.classList.contains("caption")) node.blur();
      else document.execCommand("insertLineBreak");
    }
  });
  node.addEventListener("input", () => {
    const text = readText(node);
    if (!text && node.classList.contains("text")) node.replaceChildren();
    onChange(text);
  });
}


function safeSrc(src) {
  return typeof src === "string" && /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=\s]+$/i.test(src);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("image"));
    image.src = src;
  });
}

async function compressImage(file, maxSize, quality) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  const image = bitmap || await loadImage(URL.createObjectURL(file));
  const width = bitmap ? bitmap.width : image.width;
  const height = bitmap ? bitmap.height : image.height;
  const scale = Math.min(1, maxSize / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  if (bitmap && bitmap.close) bitmap.close();
  if (!bitmap && image.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
  return canvas.toDataURL("image/jpeg", quality);
}

async function shrinkDataUrl(dataUrl, maxSize, quality) {
  const image = await loadImage(dataUrl);
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

function bytesToB64url(bytes) {
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64urlToBytes(value) {
  let text = value.replace(/-/g, "+").replace(/_/g, "/");
  while (text.length % 4) text += "=";
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

async function encodeLetter(letter) {
  const json = JSON.stringify(letter);
  if (typeof CompressionStream === "undefined") {
    return "r." + bytesToB64url(new TextEncoder().encode(json));
  }
  const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  return "z." + bytesToB64url(bytes);
}

async function decodeLetter(payload) {
  const bytes = b64urlToBytes(payload.slice(2));
  let json;
  if (payload.startsWith("z.")) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    json = await new Response(stream).text();
  } else {
    json = new TextDecoder().decode(bytes);
  }
  const letter = JSON.parse(json);
  if (!letter || typeof letter.template !== "string" || (!Array.isArray(letter.items) && !Array.isArray(letter.blocks))) {
    throw new Error("letter");
  }
  return cleanLetter(letter);
}

function round1(value) {
  return Math.round(Number(value) * 10) / 10;
}

function slim(letter) {
  ensureItems(letter);
  return {
    v: 2,
    template: templateOf(letter.template).id,
    to: letter.to || "",
    from: letter.from || "",
    date: letter.date || "",
    items: letter.items.map((item) => {
      const next = {
        type: item.type,
        x: round1(item.x),
        y: round1(item.y),
        w: round1(item.w),
        h: round1(item.h),
        z: item.z || 1
      };
      if (item.type === "text") {
        next.text = item.text || "";
        next.font = item.font;
        next.fontSize = round1(item.fontSize);
        next.align = item.align;
        if (item.color) next.color = item.color;
        if (item.bold) next.bold = true;
        if (item.italic) next.italic = true;
      } else if (item.type === "emoji") {
        next.emoji = item.emoji;
      } else {
        if (safeSrc(item.src)) next.src = item.src;
        if (item.caption) next.caption = item.caption;
        next.frame = item.frame === "polaroid" ? "polaroid" : "soft";
      }
      return next;
    }).filter((item) => {
      if (item.type === "photo") return !!item.src;
      if (item.type === "emoji") return !!item.emoji;
      return !!(item.text && String(item.text).trim());
    })
  };
}

async function seal(letter) {
  const key = JSON.stringify(letter);
  if (sealCache.key === key && sealCache.url) return sealCache.url;
  const copy = slim(letter);
  for (const item of copy.items) {
    if (item.type === "photo" && item.src) item.src = await shrinkDataUrl(item.src, 640, 0.55);
  }
  let payload = await encodeLetter(copy);
  if (payload.length > 180000) {
    for (const item of copy.items) {
      if (item.type === "photo" && item.src) item.src = await shrinkDataUrl(item.src, 420, 0.42);
    }
    payload = await encodeLetter(copy);
  }
  const url = location.href.split("#")[0] + "#/v/" + payload;
  sealCache = { key, url };
  return url;
}

async function renderShare(token) {
  document.title = "Share your letter — Dear-niz";
  const draft = state.draft || loadDraft();
  if (!draft) {
    go("#/make");
    return;
  }
  state.draft = draft;
  const theme = themeOf(draft.template);
  setView(stageFor(theme, el("div", { class: "loading" }, "Sealing your letter…")));
  try {
    const url = await seal(draft);
    if (token !== renderToken) return;
    rememberLink(draft, url);
    setView(shareView(draft, url, theme));
  } catch {
    if (token !== renderToken) return;
    setView(stageFor(theme, brokenCard("The letter could not be sealed. Go back and try removing a photo.")));
  }
}

function shareView(letter, url, theme) {
  const field = el("textarea", { class: "url-field", readonly: "true", "aria-label": "Link to the letter" }, url);
  field.addEventListener("focus", () => field.select());
  const copyBtn = el("button", {
    class: "btn",
    type: "button",
    onclick: async () => {
      const ok = await copyText(url);
      copyBtn.textContent = ok ? "Copied" : "Select the link and copy it";
      setTimeout(() => { copyBtn.textContent = "Copy link"; }, 1600);
    }
  }, "Copy link");
  const long = url.length > 8000;
  return stageFor(theme, [
    el("header", { class: "topbar" }, [brandLink()]),
    el("div", { class: "share-wrap" }, el("section", { class: "share-card" }, [
      el("p", { class: "eyebrow" }, "Ready to send"),
      el("h1", {}, "Your letter is sealed"),
      el("p", {}, "Copy this link. It is the viewing page: an envelope with " + (letter.to || "their name") + " on it."),
      field,
      el("div", { class: "share-actions" }, [
        copyBtn,
        el("button", { class: "btn-secondary", type: "button", onclick: () => { location.hash = "#/v/" + url.split("#/v/")[1]; } }, "Open the letter"),
        el("button", { class: "btn-ghost", type: "button", onclick: () => downloadLetter(letter) }, "Download a file"),
        el("button", { class: "btn-ghost", type: "button", onclick: () => go("#/edit") }, "Back to editing")
      ]),
      el("p", { class: "fine-print" }, long
        ? "This link is long because of the photos. If a chat cuts it off, download the letter file and send that instead. Anyone with the full link can open the envelope."
        : "Anyone with this link can open the envelope. Send it only to the person it is for.")
    ]))
  ]);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

function downloadLetter(letter) {
  const packed = slim(letter);
  packed.theme = themeOf(letter.template);
  const json = JSON.stringify(packed).replace(/</g, "\\u003c");
  const html = standaloneDocument(json, letter.to || "you");
  const blob = new Blob([html], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "dear-niz-" + slug(letter.to) + ".html";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1500);
}

function slug(name) {
  const value = String(name || "you").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return value || "you";
}

function standaloneDocument(json, to) {
  return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"><title>A letter for " + escapeHtml(to) + "</title><style>" + STANDALONE_CSS + "</style></head><body><div id=\"app\"></div><script type=\"application/json\" id=\"letter\">" + json + "</script><script>" + STANDALONE_JS + "</script></body></html>";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

const STANDALONE_CSS = "body{margin:0;font-family:Georgia,serif;background:#fff3ee;color:#3c2428}button{font:inherit}.seal{min-height:100vh;display:grid;place-items:center;padding:24px;text-align:center}.env{width:min(440px,92vw);aspect-ratio:5/3.3;border:0;border-radius:16px;position:relative;background:#f6c9d2;box-shadow:0 18px 40px rgba(80,30,40,.16);cursor:pointer;color:#4a2430}.flap{position:absolute;inset:0 0 42% 0;background:#e7b4c0;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .8s}.env.open .flap{transform:rotateX(180deg)}.wax{position:absolute;left:50%;top:44%;width:64px;height:64px;border-radius:50%;transform:translate(-50%,-50%);display:grid;place-items:center;background:#9d3048;color:#fff;z-index:2}.name{position:absolute;left:0;right:0;bottom:12%;font-size:1.8rem}.letter{width:min(680px,100%);margin:28px auto;padding:36px 22px;background:#fff8f6;border-radius:16px;box-shadow:0 16px 40px rgba(70,30,40,.12)}h2{font-weight:500;font-size:2rem}p{font-family:'Segoe Script','Segoe Print',cursive;font-size:1.35rem;line-height:1.35}figure{margin:12px auto;max-width:460px}img{width:100%;border-radius:12px}.row{font-size:2rem}.hint{font-family:Georgia,serif}";

const STANDALONE_JS = "var letter=JSON.parse(document.getElementById('letter').textContent);var app=document.getElementById('app');document.body.style.background=letter.theme.page||'#fff3ee';var scene=document.createElement('div');scene.className='seal';var btn=document.createElement('button');btn.className='env';btn.type='button';var flap=document.createElement('div');flap.className='flap';var wax=document.createElement('div');wax.className='wax';wax.textContent='♥';var name=document.createElement('div');name.className='name';name.textContent=letter.to||'you';btn.append(flap,wax,name);var hint=document.createElement('p');hint.className='hint';hint.textContent='Tap to open';btn.onclick=function(){btn.className='env open';setTimeout(show,800);};scene.append(btn,hint);app.append(scene);function show(){app.textContent='';var article=document.createElement('article');article.className='letter';article.style.background=letter.theme.paper;article.style.color=letter.theme.ink;var who=document.createElement('p');who.textContent='For '+(letter.to||'you')+'  ·  From '+(letter.from||'me');article.append(who);(letter.blocks||[]).forEach(function(block){var node;if(block.type==='heading'){node=document.createElement('h2');node.textContent=block.text||'';}else if(block.type==='emoji'){node=document.createElement('p');node.className='row';node.textContent=(block.items||[]).join(' ');}else if(block.type==='hearts'){node=document.createElement('p');node.textContent='♥  ♥  ♥';}else if(block.type==='photo'&&typeof block.src==='string'&&block.src.indexOf('data:image/')===0){node=document.createElement('figure');var img=document.createElement('img');img.src=block.src;img.alt=block.caption||'Photo';node.append(img);}else if(block.text){node=document.createElement('p');node.textContent=(block.type==='ps'?'P.S. ':'')+block.text;}if(node)article.append(node);});var date=document.createElement('p');date.textContent=letter.date||'';article.append(date);app.append(article);}";

function renderView(payload, token) {
  document.title = "A letter for you — Dear-niz";
  if (payload === "sample") {
    showSealed(SAMPLE, true, token);
    return;
  }
  const theme = themeOf("blush");
  setView(stageFor(theme, el("div", { class: "loading" }, "Finding the envelope…")));
  decodeLetter(payload).then((letter) => {
    if (token !== renderToken) return;
    showSealed(letter, false, token);
  }).catch(() => {
    if (token !== renderToken) return;
    setView(stageFor(theme, brokenCard("This letter could not be opened. The link may have been cut off before it was copied.")));
  });
}

function showSealed(letter, sample, token) {
  const theme = themeOf(letter.template);
  document.title = "A letter for " + (letter.to || "you");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const button = el("button", {
    class: "env env-btn" + (theme.dark ? " env-night" : ""),
    type: "button",
    "aria-label": "Open the letter for " + (letter.to || "you")
  }, [
    el("span", { class: "env-sheet", "aria-hidden": "true" }),
    el("span", { class: "env-flap", "aria-hidden": "true" }),
    el("span", { class: "wax", "aria-hidden": "true" }, "♥"),
    el("span", { class: "env-kicker" }, "For"),
    el("span", { class: "env-name" }, letter.to || "you")
  ]);
  let opened = false;
  button.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    button.classList.add("is-open");
    button.disabled = true;
    setTimeout(() => {
      if (token !== renderToken) return;
      showOpened(letter, theme);
    }, reduce ? 0 : 880);
  });
  const scene = el("div", { class: "seal-scene" }, [
    sample ? el("p", { class: "sample-flag" }, "A sample, so you can see the surprise") : null,
    button,
    el("p", { class: "env-hint" }, "Tap to open")
  ]);
  setView(stageFor(theme, scene));
}

function showOpened(letter, theme) {
  const stage = stageFor(theme, [
    el("div", { class: "bloom", "aria-hidden": "true" }, hearts(10)),
    el("div", { class: "opened-scene" }, [
      letterNode(letter, { editing: false }),
      el("div", { class: "opened-foot" }, [
        el("span", {}, "Dear-niz"),
        el("a", { class: "quiet-link", href: "#/" }, "Make a letter of your own")
      ])
    ])
  ]);
  setView(stage);
}

function brokenCard(message) {
  return el("div", { class: "broken" }, el("section", { class: "broken-card" }, [
    el("h1", {}, "The envelope did not arrive"),
    el("p", {}, message),
    el("button", { class: "btn", type: "button", onclick: () => go("#/") }, "Go home")
  ]));
}

function envelopeGraphic() {
  return el("div", { class: "env", "aria-hidden": "true" }, [
    el("span", { class: "env-sheet" }),
    el("span", { class: "env-flap" }),
    el("span", { class: "wax" }, "♥"),
    el("span", { class: "env-kicker" }, "For"),
    el("span", { class: "env-name" }, "you")
  ]);
}

function render() {
  const token = ++renderToken;
  const route = parseRoute();
  if (route.name === "make") return renderMake();
  if (route.name === "edit") return renderEdit();
  if (route.name === "share") return renderShare(token);
  if (route.name === "view") return renderView(route.payload, token);
  return renderHome();
}

state.draft = loadDraft();
window.addEventListener("hashchange", render);
window.addEventListener("pointermove", onGestureMove);
window.addEventListener("pointerup", onGestureEnd);
window.addEventListener("pointercancel", onGestureEnd);
window.addEventListener("keydown", onEditorKey);
render();
