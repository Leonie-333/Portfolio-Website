/* LOLO flipbook: pages that bend like paper. Drag a page or its corner to turn it,
   click anything to look closer, arrow keys work too. No libraries. */
const BOOK = (() => {
  const PW = 600, PH = 800;   // one page, in design pixels
  const STRIPS = 14;          // the turning page is cut into strips that curve together
  const $ = (id) => document.getElementById(id);
  const book = $("book"), scaler = $("bookScale"), stage = $("stage"), folioEl = $("folio");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  let single = false, leaves = [], current = 0, target = 0, scale = 1;
  let turning = null;         // { el, segs, i, p } while a page is in the air
  let running = false, zoom = null, corners = [];

  const isSingle = () => innerWidth < 760 || innerWidth / innerHeight < 0.95;
  const pageToCurrent = (p) => (single ? p : Math.ceil(p / 2));
  const sides = (i) => single ? [PAGES[i], `<div class="pg"></div>`] : [PAGES[2 * i], PAGES[2 * i + 1]];
  const width = () => (single ? PW : PW * 2);
  // On phones the last page stays in view; on wide screens the book can close.
  const last = () => (single ? leaves.length - 1 : leaves.length);

  function pagesAt(c) {
    if (single) return [c];
    if (c === 0) return [0];
    if (c === leaves.length) return [PAGES.length - 1];
    return [2 * c - 1, 2 * c];
  }
  // the face of a leaf that shows page p
  const faceOf = (p) => single ? leaves[p] && leaves[p].children[0]
    : p % 2 ? leaves[(p - 1) / 2] && leaves[(p - 1) / 2].children[1] : leaves[p / 2] && leaves[p / 2].children[0];

  function build(keepPage = 0) {
    single = isSingle();
    book.classList.toggle("single", single);
    book.innerHTML = `<div class="edges left"></div><div class="edges right"></div>`;
    const n = single ? PAGES.length : PAGES.length / 2;
    leaves = Array.from({ length: n }, (_, i) => {
      const [f, b] = sides(i);
      const leaf = document.createElement("div");
      leaf.className = "leaf";
      leaf.innerHTML = `<div class="face front">${f}</div><div class="face back">${b}</div>`;
      book.appendChild(leaf);
      return leaf;
    });
    // the corners of the open pages: pull one to turn, or focus it and press Enter
    corners = [["prev", "Previous page", -1], ["next", "Next page", 1]].map(([cls, name, d]) => {
      const c = document.createElement("button");
      c.className = "corner " + cls;
      c.setAttribute("aria-label", name);
      c.onclick = (e) => { if (e.detail === 0) turn(d); };   // the mouse turns it through the drag code
      book.appendChild(c);
      return c;
    });
    book.classList.add("still");   // no gliding when the book first appears
    setTimeout(() => book.classList.remove("still"), 80);
    turning = null;
    zoom = null;
    stage.classList.remove("zoomed");
    current = target = Math.min(pageToCurrent(keepPage), last());
    layout();
    settle();
  }

  /* Put every leaf flat on its side and update the labels. */
  function settle() {
    const L = leaves.length;
    leaves.forEach((l, i) => {
      l.classList.toggle("turned", i < current);
      l.style.zIndex = i < current ? i + 1 : L * 2 - i;
      l.style.visibility = "";
      // keep links on hidden pages out of the tab order
      const [f, b] = l.children;
      f.inert = i !== current;
      b.inert = single || i !== current - 1;
    });
    // the text on the open pages moves in once; pages out of view are reset for next time
    const open = new Set(pagesAt(current).map(faceOf));
    book.querySelectorAll(".face.live").forEach((f) => open.has(f) || f.classList.remove("live"));
    open.forEach((f) => f && f.classList.add("live"));
    frame();
  }

  function frame() {
    const L = leaves.length;
    const shift = single ? 0 : current === 0 ? -PW / 2 : current === L ? PW / 2 : 0;
    book.style.transform = `translateX(${shift}px)`;
    book.classList.toggle("at-start", current === 0);
    book.classList.toggle("at-end", current === L);
    book.style.setProperty("--left-stack", Math.min(current, 8));
    book.style.setProperty("--right-stack", Math.min(L - current, 8));
    const p = pagesAt(current);
    folioEl.textContent = p[0] === 0 ? "Cover" : p[0] === PAGES.length - 1 ? "Back cover" : p.length === 2 ? `Pages ${p[0]} and ${p[1]}` : `Page ${p[0]}`;
    corners[0].hidden = current === 0;
    corners[1].hidden = current === last();
  }

  /* ---------- A bending page ---------- */
  function lift(i, dir) {
    const [f, b] = sides(i);
    const w = PW / STRIPS;
    const el = document.createElement("div");
    el.className = "bender";
    el.inert = true;
    el.style.zIndex = leaves.length * 3;
    // the side that is arriving moves its text in, in step with the real page under it
    const lf = dir < 0 ? " live" : "", lb = dir > 0 ? " live" : "";
    const segs = [];
    let parent = el;
    for (let s = 0; s < STRIPS; s++) {
      const seg = document.createElement("div");
      seg.className = "seg";
      seg.style.width = w + "px";
      seg.style.left = (s ? w : 0) + "px";
      seg.innerHTML =
        `<div class="sf f"><div class="win${lf}" style="left:${-s * w}px">${f}</div><i></i></div>` +
        `<div class="sf b"><div class="win${lb}" style="left:${-(PW - (s + 1) * w)}px">${b}</div><i></i></div>`;
      parent.appendChild(seg);
      segs.push({ seg, fs: seg.children[0].lastChild, bs: seg.children[1].lastChild });
      parent = seg;
    }
    book.appendChild(el);
    const stiff = !single && (i === 0 || i === leaves.length - 1);
    turning = { el, segs, i, p: 0, bend: stiff ? 16 : 86 };
  }

  function bend(p) {
    const t = turning;
    t.p = p;
    const lean = t.bend * Math.sin(Math.PI * p);
    const start = 180 * p - lean / 2;        // the spine side lags behind
    const step = lean / (STRIPS - 1);        // the free edge leads
    t.segs.forEach((s, k) => {
      s.seg.style.transform = `rotateY(${-(k ? step : start)}deg)`;
      const a = ((start + step * k) * Math.PI) / 180;
      s.fs.style.opacity = (0.34 * (1 - Math.cos(a)) ** 1.1).toFixed(3);
      s.bs.style.opacity = (0.24 * Math.max(0, 1 + Math.cos(a))).toFixed(3);
    });
  }

  function animate(to, ms) {
    const from = turning.p, t0 = performance.now(), dur = Math.max(90, ms * Math.abs(to - from));
    return new Promise((res) => {
      const tick = (now) => {
        const k = Math.min(1, Math.max(0, (now - t0) / dur));
        const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        bend(from + (to - from) * e);
        k < 1 ? requestAnimationFrame(tick) : res();
      };
      requestAnimationFrame(tick);
    });
  }

  function startTurn(dir) {
    const i = dir > 0 ? current : current - 1;
    hush();
    lift(i, dir);
    bend(dir > 0 ? 0 : 1);
    leaves[i].style.visibility = "hidden";
    pagesAt(current + dir).map(faceOf).forEach((f) => f && f.classList.add("live"));
  }
  // a playing video stops when its page turns
  const hush = () => book.querySelectorAll("video").forEach((v) => v.pause());
  function drop() { const el = turning && turning.el; turning = null; settle(); if (el) el.remove(); }

  async function run() {
    if (running || drag) return;
    running = true;
    while (current !== target) {
      const dir = target > current ? 1 : -1;
      const left = Math.abs(target - current);
      if (calm.matches || document.hidden) { current = target; settle(); break; }
      if (left > 6) { current = target - dir * 5; settle(); continue; }   // long jump: only flip the last few
      startTurn(dir);
      current += dir;
      frame();
      await animate(dir > 0 ? 1 : 0, left > 1 ? Math.max(110, Math.min(380, 1900 / left)) : 1000);
      drop();
    }
    running = false;
    if (isSingle() !== single) build(pagesAt(current)[0]);   // window changed while a page was turning
  }
  const goLeaf = (n) => { if (zoom) closer(false); target = Math.max(0, Math.min(last(), n)); run(); };
  const turn = (d) => goLeaf(target + d);
  const goTo = (p) => goLeaf(pageToCurrent(p));

  /* ---------- Look closer: the camera moves in, and follows the mouse ---------- */
  // the part of the book that has paper on it, in book-scale pixels
  const region = () => single ? [0, PW] : current === 0 || current === leaves.length ? [PW / 2, PW * 1.5] : [0, 2 * PW];
  const near = () => Math.min(2.4, Math.max(scale * 1.9, 1.1));
  function place() {
    const w = width(), vw = stage.clientWidth, vh = stage.clientHeight;
    let S = scale, tx = 0, ty = 0;
    if (zoom) {
      S = near();
      const [x0, x1] = region(), mix = (a, b, k) => a + (b - a) * k;
      tx = (x1 - x0) * S <= vw ? -((x0 + x1) / 2 - w / 2) * S : mix(-vw / 2 - (x0 - w / 2) * S, vw / 2 - (x1 - w / 2) * S, zoom.fx);
      ty = PH * S <= vh ? 0 : mix(-vh / 2 + (PH / 2) * S, vh / 2 - (PH / 2) * S, zoom.fy);
    }
    scaler.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(${S})`;
  }
  function closer(on, x, y) {
    zoom = on ? { fx: clamp(x / innerWidth), fy: clamp(y / innerHeight) } : null;
    stage.classList.toggle("zoomed", !!zoom);
    place();
  }
  let follow = 0;
  addEventListener("pointermove", (e) => {
    if (!zoom || e.pointerType !== "mouse" || drag) return;
    zoom.fx = clamp(e.clientX / innerWidth); zoom.fy = clamp(e.clientY / innerHeight);
    cancelAnimationFrame(follow);
    follow = requestAnimationFrame(place);
  });

  /* ---------- Drag, tap or click a page ---------- */
  let drag = null;
  book.addEventListener("pointerdown", (e) => {
    if (running || drag || e.button > 0 || e.target.closest("a, button:not(.corner), video, [data-goto], [data-pop], [data-mag], [data-rail]")) return;
    const r = scaler.getBoundingClientRect(), S = r.width / width();
    const shift = single ? 0 : current === 0 ? -PW / 2 : current === leaves.length ? PW / 2 : 0;
    const x = (e.clientX - r.left) / S - shift;               // on the book, without its slide
    const dir = single ? (x > PW * 0.35 ? 1 : -1) : x > PW ? 1 : -1;
    drag = { dir, x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, on: e.target, bx: x, zoomed: !!zoom, from: zoom && { ...zoom } };
  });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (drag.zoomed) {                                         // close up: a finger moves the camera
      if (Math.hypot(dx, dy) > 6) drag.moved = true;
      if (drag.moved && e.pointerType !== "mouse") {
        zoom.fx = clamp(drag.from.fx - (dx / innerWidth) * 1.4);
        zoom.fy = clamp(drag.from.fy - (dy / innerHeight) * 1.4);
        place();
      }
      return;
    }
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      drag.dir = single ? (dx < 0 ? 1 : -1) : drag.dir;   // phones: swipe either way
      if ((drag.dir > 0 && current >= last()) || (drag.dir < 0 && current <= 0)) { drag = null; return; }
      drag.moved = true;
      startTurn(drag.dir);
      book.classList.add("dragging");
    }
    const k = Math.max(0, Math.min(1, (-dx * drag.dir) / (PW * scale * (single ? 1 : 1.6))));
    bend(drag.dir > 0 ? k : 1 - k);
  });
  let lastTap = { t: 0, x: 0, y: 0 };
  async function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    book.classList.remove("dragging");
    if (d.zoomed) {
      if (!d.moved && e.type === "pointerup") {
        const pic = d.on.closest(".in-me");
        if (pic) DIVE.open(pic); else closer(false);
      }
      return;
    }
    if (!d.moved) {
      if (e.type !== "pointerup") return;
      const pic = d.on.closest(".in-me"), words = d.on.closest(".s");
      const edge = d.on.closest(".corner") || !d.on.closest(".face") ||
        (single ? d.bx > PW - 56 || d.bx < 40 : d.bx < 56 || d.bx > 2 * PW - 56);
      if (edge) turn(d.dir);                                          // the outer edge turns the page
      else if (pic) DIVE.open(pic);                                   // go inside the picture
      else if (words && e.pointerType === "touch" && !words.classList.contains("on")) {
        book.querySelectorAll(".s.on").forEach((s) => s.classList.remove("on"));
        words.classList.add("on");                                    // phones: a tap marks the sentence
      } else if (e.timeStamp - lastTap.t < 420 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
        lastTap.t = 0;
        closer(true, e.clientX, e.clientY);                           // a double click looks closer
      } else lastTap = { t: e.timeStamp, x: e.clientX, y: e.clientY };
      return;
    }
    running = true;
    const done = d.dir > 0 ? turning.p : 1 - turning.p;
    const go = done > 0.2 && e.type === "pointerup";
    if (go) { current += d.dir; target = current; frame(); }
    await animate(d.dir > 0 === go ? 1 : 0, 800);
    drop();
    running = false;
    run();
  }
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);

  /* ---------- Keys and links inside the magazine ---------- */
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !isOpen() || document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") turn(1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") turn(-1);
    if (e.key === "Home") goLeaf(0);
    if (e.key === "End") goLeaf(last());
    if (e.key === "Escape") zoom ? closer(false) : SHELF.close();
  });
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (!g) return;
    e.preventDefault();
    goTo(+g.dataset.goto);
  });

  /* ---------- Fit to the room ---------- */
  function layout() {
    const w = width();
    // room around the piece, as on a gallery wall; the label sits in the margin
    const availW = stage.clientWidth - (single ? 24 : Math.max(160, stage.clientWidth * 0.3));
    const availH = stage.clientHeight - (single ? 150 : Math.max(150, stage.clientHeight * 0.2));
    scale = Math.min(availW / w, availH / PH, 1.25);
    book.style.width = scaler.style.width = w + "px";
    book.style.height = scaler.style.height = PH + "px";
    place();
  }
  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => !isOpen() ? 0 : (isSingle() !== single && !running && !drag ? build(pagesAt(current)[0]) : layout()), 120);
  });

  const isOpen = () => PAGES.length > 0 && !document.body.classList.contains("on-rail");
  // open another magazine: its pages replace the ones in the book
  function load(pages) {
    hush();
    running = false; drag = null;
    PAGES.splice(0, PAGES.length, ...pages);
    build(0);
  }
  if (document.fonts) document.fonts.ready.then(() => isOpen() && layout());
  // camera moves glide only once the magazine is in place
  requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add("ready")));
  return { goLeaf, goTo, load, hush };
})();
