/* LOLO flipbook: pages that bend like paper. Drag, tap, keys, slider. No libraries. */
const BOOK = (() => {
  const PW = 600, PH = 800;   // one page, in design pixels
  const STRIPS = 14;          // the turning page is cut into strips that curve together
  const $ = (id) => document.getElementById(id);
  const book = $("book"), scaler = $("bookScale"), stage = $("stage");
  const folioEl = $("folio"), prevBtn = $("prev"), nextBtn = $("next");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  let single = false, leaves = [], current = 0, target = 0, scale = 1;
  let turning = null;         // { el, segs, i, p } while a page is in the air
  let running = false;
  const listeners = [];

  const isSingle = () => innerWidth < 760 || innerWidth / innerHeight < 0.95;
  const pageToCurrent = (p) => (single ? p : Math.ceil(p / 2));
  const sides = (i) => single ? [PAGES[i], `<div class="pg"></div>`] : [PAGES[2 * i], PAGES[2 * i + 1]];

  function pages() {
    if (single) return [current];
    if (current === 0) return [0];
    if (current === leaves.length) return [PAGES.length - 1];
    return [2 * current - 1, 2 * current];
  }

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
    book.classList.add("still");   // no gliding when the book first appears
    setTimeout(() => book.classList.remove("still"), 80);
    turning = null;
    current = target = Math.min(pageToCurrent(keepPage), last());
    layout();
    settle();
  }
  // On phones the last page stays in view; on wide screens the book can close.
  const last = () => (single ? leaves.length - 1 : leaves.length);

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
    const p = pages();
    folioEl.textContent = p[0] === 0 ? "cover" : p[0] === PAGES.length - 1 ? "back cover" : p.length === 2 ? `pages ${p[0]} and ${p[1]}` : `page ${p[0]}`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === last();
    const nav = [...document.querySelectorAll(".top nav [data-goto]")];
    const here = nav.filter((a) => pageToCurrent(+a.dataset.goto) <= current).pop();
    nav.forEach((a) => a.classList.toggle("on", a === here));
    listeners.forEach((f) => f(current, last()));
  }

  /* ---------- A bending page ---------- */
  function lift(i) {
    const [f, b] = sides(i);
    const w = PW / STRIPS;
    const el = document.createElement("div");
    el.className = "bender";
    el.inert = true;
    el.style.zIndex = leaves.length * 3;
    const segs = [];
    let parent = el;
    for (let s = 0; s < STRIPS; s++) {
      const seg = document.createElement("div");
      seg.className = "seg";
      seg.style.width = w + "px";
      seg.style.left = (s ? w : 0) + "px";
      seg.innerHTML =
        `<div class="sf f"><div class="win" style="left:${-s * w}px">${f}</div><i></i></div>` +
        `<div class="sf b"><div class="win" style="left:${-(PW - (s + 1) * w)}px">${b}</div><i></i></div>`;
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
    lift(i);
    bend(dir > 0 ? 0 : 1);
    leaves[i].style.visibility = "hidden";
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
    if (isSingle() !== single) build(pages()[0]);   // window changed while a page was turning
  }
  const goLeaf = (n) => { target = Math.max(0, Math.min(last(), n)); run(); };
  const turn = (d) => goLeaf(target + d);
  const goTo = (p) => goLeaf(pageToCurrent(p));

  /* ---------- Drag or tap a page ---------- */
  let drag = null;
  book.addEventListener("pointerdown", (e) => {
    if (running || drag || e.button > 0 || e.target.closest("a, button, video, [data-goto]")) return;
    const x = (e.clientX - book.getBoundingClientRect().left) / scale;
    const dir = single ? (x > PW * 0.35 ? 1 : -1) : x > PW ? 1 : -1;
    drag = { dir, x: e.clientX, id: e.pointerId, moved: false, on: e.target };
  });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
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
  async function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    book.classList.remove("dragging");
    if (!d.moved) {
      if (e.type !== "pointerup") return;
      const pic = d.on.closest(".in-me"), words = d.on.closest(".s");
      if (pic) DIVE.open(pic);                                        // go inside the picture
      else if (words && e.pointerType === "touch") {                  // phones: tap a sentence to mark it
        const was = words.classList.contains("on");
        book.querySelectorAll(".s.on").forEach((s) => s.classList.remove("on"));
        words.classList.toggle("on", !was);
      } else turn(d.dir);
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

  /* ---------- Buttons, keys, links ---------- */
  prevBtn.onclick = () => turn(-1);
  nextBtn.onclick = () => turn(1);
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (!g) return;
    e.preventDefault();
    if (!book.contains(g)) {
      const r = stage.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight + 40) scrollTo({ top: g.closest(".top") ? 0 : r.top + scrollY - 16, behavior: calm.matches ? "auto" : "smooth" });
    }
    goTo(+g.dataset.goto);
  });

  /* ---------- Fit to screen ---------- */
  function layout() {
    const w = single ? PW : PW * 2;
    const availW = stage.clientWidth - (single ? 16 : 40);
    const top = stage.getBoundingClientRect().top + scrollY;
    const availH = Math.max(single ? 420 : 440, innerHeight - top - 74);
    scale = Math.min(availW / w, availH / PH, 1.3);
    book.style.width = scaler.style.width = w + "px";
    book.style.height = scaler.style.height = PH + "px";
    scaler.style.transform = `translate(-50%, -50%) scale(${scale})`;
    stage.style.height = PH * scale + 24 + "px";
  }
  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => (isSingle() !== single && !running && !drag ? build(pages()[0]) : layout()), 120);
  });

  build(0);
  if (document.fonts) document.fonts.ready.then(layout);
  return { goLeaf, onChange(f) { listeners.push(f); f(current, last()); } };
})();
