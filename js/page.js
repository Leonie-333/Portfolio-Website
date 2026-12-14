/* The page around the magazine: sliding name, pencil box, cards. */

/* ---------- "manola" slides with the pages; drag it to flip ---------- */
(() => {
  const strip = document.getElementById("strip"), word = document.getElementById("slide");
  let now = 0, max = 1, drag = null;
  const room = () => strip.clientWidth - word.offsetWidth;
  const place = (k) => (word.style.transform = `translateX(${k * room()}px)`);
  BOOK.onChange((c, m) => {
    now = c; max = m;
    word.setAttribute("aria-valuemax", m);
    word.setAttribute("aria-valuenow", c);
    if (!drag) place(c / m);
  });
  word.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, from: (now / max) * room() };
    word.setPointerCapture(e.pointerId);
    word.classList.add("held");
  });
  word.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const k = Math.max(0, Math.min(1, (drag.from + e.clientX - drag.x) / room()));
    place(k);
    BOOK.goLeaf(Math.round(k * max));
  });
  const up = () => { if (!drag) return; drag = null; word.classList.remove("held"); place(now / max); };
  word.addEventListener("pointerup", up);
  word.addEventListener("pointercancel", up);
  const again = () => place(now / max);
  addEventListener("resize", again);
  if (document.fonts) document.fonts.ready.then(again);
})();

/* ---------- pencil scribble you can rub out ---------- */
(() => {
  const note = document.getElementById("note"), c = document.getElementById("pencil"), p = note.querySelector("p");
  const g = c.getContext("2d");
  let width = 0;
  function scribble() {
    const r = note.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    width = r.width;
    c.width = r.width * d; c.height = r.height * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.lineJoin = g.lineCap = "round";
    const range = document.createRange();
    range.selectNodeContents(p);
    const lines = {};
    for (const b of range.getClientRects()) {
      const k = Math.round(b.top), l = (lines[k] ||= { x0: 1e9, x1: 0, y: b.top - r.top, h: b.height });
      l.x0 = Math.min(l.x0, b.left - r.left); l.x1 = Math.max(l.x1, b.right - r.left);
    }
    for (const l of Object.values(lines)) for (let pass = 0; pass < 3; pass++) {
      g.beginPath();
      g.strokeStyle = `rgba(38,34,40,${0.5 + pass * 0.1})`;
      g.lineWidth = 1 + Math.random() * 0.5;
      let x = l.x0 - 6, up = false;
      g.moveTo(x, l.y + l.h * 0.8);
      while (x < l.x1 + 6) {
        x += 1.5 + Math.random() * 5;
        up = !up;
        g.lineTo(x + (up ? 5 : -3), l.y + (up ? 0.1 : 0.84) * l.h + (Math.random() - 0.5) * l.h * 0.3);
      }
      g.stroke();
    }
  }
  let prev = null;
  function rub(e) {
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    g.globalCompositeOperation = "destination-out";
    g.lineWidth = 54;
    g.beginPath();
    g.moveTo(prev ? prev.x : x, prev ? prev.y : y);
    g.lineTo(x + 0.1, y);
    g.stroke();
    prev = { x, y };
  }
  c.addEventListener("pointermove", rub);
  c.addEventListener("pointerdown", (e) => { prev = null; rub(e); });
  c.addEventListener("pointerleave", () => (prev = null));
  document.getElementById("scribble").onclick = scribble;
  addEventListener("resize", () => { if (note.clientWidth !== Math.round(width)) scribble(); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(scribble);
})();

/* ---------- cards: small live copies of the real pages ---------- */
(() => {
  const wrap = document.getElementById("cards");
  for (const [n, title, sub] of CARDS) {
    const b = document.createElement("button");
    b.className = "card";
    b.dataset.goto = n;
    b.innerHTML = `<span class="mini"><span class="mini-in"></span></span>
      <span class="card-t"><b>${title}</b><em>${String(n).padStart(2, "0")}</em></span><small>${sub}</small>`;
    const m = b.querySelector(".mini-in");
    m.innerHTML = PAGES[n];
    m.inert = true;
    m.querySelectorAll(".tag").forEach((x) => x.remove());
    m.querySelectorAll("[data-goto]").forEach((x) => x.removeAttribute("data-goto"));
    wrap.appendChild(b);
  }
  const fit = () => wrap.querySelectorAll(".mini").forEach((m) => (m.firstChild.style.transform = `scale(${m.clientWidth / 600})`));
  fit();
  addEventListener("resize", fit);
})();
