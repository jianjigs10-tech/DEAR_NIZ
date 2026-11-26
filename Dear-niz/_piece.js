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
    w = clamp(w, 14, 100);
    h = clamp(h, 8, 90);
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

