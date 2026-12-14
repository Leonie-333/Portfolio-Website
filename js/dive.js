/* Go inside the pictures: click one and the camera flies into it, where the next one is waiting.
   Scroll, click, swipe or use the arrow keys. The order and the places are in DIVES, in content.js. */
const DIVE = (() => {
  const Z = 7;                                   // how far one step zooms in
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const mod = (n) => ((n % DIVES.length) + DIVES.length) % DIVES.length;
  const smooth = (t) => t * t * (3 - 2 * t);

  const box = document.createElement("dialog");
  box.className = "dive";
  box.setAttribute("aria-label", "Inside the pictures");
  box.innerHTML = `<div class="world">${DIVES.map((d) => `<img alt="${d.name}" draggable="false" />`).join("")}</div>
    <button class="spot" aria-label="Go inside"><i></i></button>
    <div class="dive-bar"><p class="type" aria-live="polite"></p>
      <button class="out">− out</button><button class="in">+ deeper</button></div>
    <button class="shut">close ×</button>`;
  document.body.append(box);
  const world = box.querySelector(".world"), imgs = [...world.children];
  const spot = box.querySelector(".spot"), cap = box.querySelector(".dive-bar p");

  let z = 0, from = null, opened = 0, frame = 0, idle = 0, shown = -1, busy = false;

  // a picture's size on screen when it is fully in view
  const size = (k) => {
    const a = imgs[k].naturalWidth / imgs[k].naturalHeight || 0.75;
    const w = Math.min(innerWidth, innerHeight * a);
    return [w, w / a];
  };

  function draw() {
    const i = Math.floor(z + 1e-6), t = Math.max(0, z - i), a = mod(i), b = mod(i + 1);
    const [w, h] = size(a), d = DIVES[a];
    const fx = (d.x - 0.5) * w, fy = (d.y - 0.5) * h, s = Z ** t;
    const px = fx * (1 - smooth(t)), py = fy * (1 - smooth(t));   // the spot drifts to the middle
    imgs.forEach((m, k) => (m.style.visibility = k === a || (k === b && t > 0) ? "visible" : "hidden"));
    Object.assign(imgs[a].style, { width: w + "px", height: h + "px", zIndex: 1, opacity: 1, clipPath: "none",
      transform: `translate(-50%, -50%) translate(${px - fx * s}px, ${py - fy * s}px) scale(${s})` });
    const [nw, nh] = size(b), r = Math.hypot(nw, nh) / 2;
    Object.assign(imgs[b].style, { width: nw + "px", height: nh + "px", zIndex: 2, opacity: Math.min(1, t * 4),
      clipPath: `circle(${r * (0.42 + 0.6 * smooth(t))}px at 50% 50%)`,
      transform: `translate(-50%, -50%) translate(${px}px, ${py}px) scale(${s / Z})` });
    spot.style.transform = `translate(-50%, -50%) translate(${fx}px, ${fy}px)`;
    spot.classList.toggle("show", t < 0.02 && !busy);
    const now = mod(Math.round(z));
    if (now !== shown) {
      shown = now;
      cap.innerHTML = DIVES[now].name + (DIVES[now].art ? ` ${link(ART_SITE, "gallery ↗")}` : "");
    }
  }

  function tween(ms, step) {
    cancelAnimationFrame(frame);
    return new Promise((res) => {
      if (calm.matches || document.hidden) { step(1); return res(); }
      const t0 = performance.now();
      const tick = (now) => {
        const k = Math.min(1, Math.max(0, (now - t0) / ms));
        step(smooth(k));
        if (k < 1) frame = requestAnimationFrame(tick); else res();
      };
      frame = requestAnimationFrame(tick);
    });
  }

  let goal = 0;
  function fly(to) {
    clearTimeout(idle);
    const a = z;
    goal = to;
    return tween(Math.max(250, 1500 * Math.abs(to - a)), (k) => { z = k === 1 ? to : a + (to - a) * k; draw(); });
  }
  const step = (n) => { if (!busy) fly(Math.round(goal) + n); };

  // o = 0: lying on the page, o = 1: fills the screen
  function unfold(o) {
    const [w, h] = size(opened), r = from, k = Math.max(r.width / w, r.height / h), q = 1 - o;
    const cx = (r.left + r.width / 2 - innerWidth / 2) * q, cy = (r.top + r.height / 2 - innerHeight / 2) * q;
    world.style.transform = `translate(${cx}px, ${cy}px) scale(${k * q + o})`;
    box.style.clipPath = o === 1 ? "" : `inset(${r.top * q}px ${(innerWidth - r.right) * q}px ${(innerHeight - r.bottom) * q}px ${r.left * q}px)`;
  }

  async function open(img) {
    if (box.open || busy) return;
    const k = DIVES.findIndex((d) => img.getAttribute("src") === d.src);
    if (k < 0) return;
    busy = true;
    DIVES.forEach((d, i) => imgs[i].src || (imgs[i].src = d.src));
    await Promise.all([k, mod(k + 1)].map((i) => imgs[i].decode().catch(() => {})));
    from = img.getBoundingClientRect();
    opened = k; z = goal = k; shown = -1;
    imgs.forEach((m, i) => m.classList.toggle("bw", i === k && img.classList.contains("bw")));
    unfold(0); draw();
    box.classList.remove("ready", "gone");
    box.showModal();
    document.documentElement.style.overflow = "hidden";
    await tween(750, unfold);
    imgs.forEach((m) => m.classList.remove("bw"));     // the eye gets its colour
    busy = false;
    box.classList.add("ready");
    draw();
  }

  async function close() {
    if (!box.open || busy) return;
    busy = true;
    clearTimeout(idle);
    box.classList.remove("ready");
    spot.classList.remove("show");
    if (mod(Math.round(z)) === opened && Math.abs(z - Math.round(z)) < 0.02) await tween(550, (k) => unfold(1 - k));
    else { box.classList.add("gone"); await new Promise((r) => setTimeout(r, calm.matches ? 0 : 300)); }
    box.close();
    document.documentElement.style.overflow = "";
    busy = false;
  }

  /* ---------- scroll, swipe, click, keys ---------- */
  const nudge = (d) => {
    if (busy) return;
    cancelAnimationFrame(frame);
    z += d; goal = z; draw();
    clearTimeout(idle);
    idle = setTimeout(() => fly(Math.round(z)), 160);   // come to rest on a whole picture
  };
  box.addEventListener("wheel", (e) => {
    e.preventDefault();
    const px = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    nudge(Math.max(-0.12, Math.min(0.12, px / 700)));
  }, { passive: false });
  let held = null;
  world.addEventListener("pointerdown", (e) => { if (!held) { held = { id: e.pointerId, y: e.clientY, sum: 0 }; world.setPointerCapture(e.pointerId); } });
  world.addEventListener("pointermove", (e) => {
    if (!held || e.pointerId !== held.id) return;
    const d = held.y - e.clientY;
    held.sum += Math.abs(d); held.y = e.clientY;
    if (held.sum > 6) nudge(d / 320);
  });
  world.addEventListener("pointerup", (e) => { if (held && e.pointerId === held.id) { if (held.sum <= 6) step(1); held = null; } });
  world.addEventListener("pointercancel", () => (held = null));
  spot.onclick = box.querySelector(".in").onclick = () => step(1);
  box.querySelector(".out").onclick = () => step(-1);
  box.querySelector(".shut").onclick = close;
  box.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  box.addEventListener("keydown", (e) => {
    e.stopPropagation();                                // the magazine must not flip behind it
    if (e.key === "ArrowUp" || e.key === "ArrowRight") step(1);
    if (e.key === "ArrowDown" || e.key === "ArrowLeft") step(-1);
  });
  addEventListener("resize", () => box.open && !busy && draw());

  // keyboard: pictures in the magazine can be opened with Enter
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("img.in-me")) { e.preventDefault(); open(e.target); }
  });
  return { open };
})();
