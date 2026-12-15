/* The magazine is alive: things to click, read and play with.
   - boxes, quotes, slides, timelines and stripes pop up as big cards, in the colours of their project
   - the letters for Juliet, the polyester loop, the shoe timeline and the three stripes
   - every click leaves a ripple, and the cover follows the mouse */
(() => {
  const words = (box) => box.querySelector("template").innerHTML.split("|");
  const press = (box, btn) => box.querySelectorAll("[data-play]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- the pop-up card ---------- */
  const pop = document.createElement("dialog");
  pop.className = "pop";
  pop.setAttribute("aria-label", "Read more");
  pop.innerHTML = `<div class="pop-card"><button class="pop-x" aria-label="Close">Close ×</button><div class="pop-body"></div></div>`;
  document.body.append(pop);
  const card = pop.querySelector(".pop-card"), body = pop.querySelector(".pop-body");
  let opener = null;

  function show(from, html, kind = "") {
    const pg = from.closest(".pg");
    const theme = pg ? [...pg.classList].find((c) => c.startsWith("t-")) || "" : "";
    const label = pg ? (pg.querySelector(".num span") || {}).textContent || "" : "";
    card.className = `pop-card ${theme} ${kind}`;
    body.innerHTML = (label ? `<div class="lab">${esc(label.replace(/^Lolo \/ /, ""))}</div>` : "") + html;
    // the card grows out of what was clicked
    const r = from.getBoundingClientRect();
    card.style.setProperty("--ox", `${r.left + r.width / 2 - innerWidth / 2}px`);
    card.style.setProperty("--oy", `${r.top + r.height / 2 - innerHeight / 2}px`);
    opener = from;
    pop.classList.remove("closing");
    if (!pop.open) pop.showModal();
    card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
  }
  function hide() {
    if (!pop.open || pop.classList.contains("closing")) return;
    pop.classList.add("closing");
    setTimeout(() => { pop.close(); pop.classList.remove("closing"); opener && opener.focus({ preventScroll: true }); }, 260);
  }
  pop.addEventListener("click", (e) => { if (e.target === pop || e.target.closest(".pop-x")) hide(); });
  pop.addEventListener("cancel", (e) => { e.preventDefault(); hide(); });

  // what each kind of box shows when it opens
  function openBox(el) {
    const kind = el.dataset.pop;
    if (kind === "sec") {
      const h = el.dataset.title || el.querySelector("h4").textContent;
      const full = el.querySelectorAll("p.full");
      const ps = [...(full.length ? full : el.querySelectorAll("p"))].map((p) => `<p>${esc(p.textContent)}</p>`).join("");
      show(el, `<h3>${esc(h)}</h3>${ps}`);
    }
    if (kind === "quote") show(el, `<blockquote>${esc(el.textContent.replace(/^«/, "").trim())}</blockquote>`, "is-quote");
    if (kind === "slide") {
      const img = el.querySelector("img"), cap = el.querySelector("figcaption").textContent.replace(/^\d+/, "");
      show(el, `<img src="${img.src}" alt="${esc(img.alt)}" /><p class="cap">${esc(cap)}</p>`, "is-slide");
    }
    if (kind === "kpi") show(el, `<div class="kpi-big">${el.querySelector("b").innerHTML}</div><h3>${esc(el.querySelector("span").textContent)}</h3><p>${esc(el.dataset.more)}</p>`, "is-kpi");
    if (kind === "method") show(el, `<h3>${esc(el.firstChild.textContent.trim())}</h3><p>${esc(el.dataset.text)}</p>`);
  }

  document.addEventListener("click", (e) => {
    const box = e.target.closest("[data-pop]");
    if (box && box.closest("#book")) { openBox(box); return; }

    const btn = e.target.closest("[data-play]");
    if (!btn) return;
    const play = btn.closest(".play"), kind = btn.dataset.play;

    if (kind === "sound") {                        // the gallery video, with its music
      const v = btn.closest(".g-hero").querySelector("video");
      v.muted = !v.muted;
      if (!v.muted) v.play().catch(() => {});
      btn.setAttribute("aria-pressed", !v.muted);
      btn.querySelector("span").textContent = v.muted ? "Sound off" : "Now playing · sound on";
      return;
    }
    if (kind === "cat") {                          // filter the paintings, as on the art website
      btn.closest(".gal-r").dataset.cat = btn.dataset.cat;
      press(btn.parentNode, btn);
      return;
    }
    if (kind === "letter") {                       // Juliet writes back
      const list = words(play), i = (+play.dataset.i || 0) % list.length;
      play.dataset.i = i + 1;
      const letter = play.querySelector(".letter");
      letter.querySelector("p").textContent = list[i];
      letter.classList.remove("out"); void letter.offsetWidth; letter.classList.add("out");
      setTimeout(() => show(letter, `<div class="paper"><small>Dear passer-by,</small><p>${esc(list[i])}</p><span>Juliet</span></div>`, "is-letter"), 450);
    }
    if (kind === "loop") {                         // one way or full circle
      play.dataset.mode = btn.dataset.mode;
      press(play, btn);
      const say = play.querySelector(".say");
      say.textContent = say.dataset[btn.dataset.mode];
    }
    if (kind === "era" || kind === "stripe") {     // the shoe timeline, the three stripes
      play.dataset.i = btn.dataset.i;
      press(play, btn);
      const text = words(play)[+btn.dataset.i];
      play.querySelector(".say").textContent = text;
      const title = kind === "era" ? btn.textContent : `Idea ${+btn.dataset.i + 1}`;
      const steps = kind === "era" ? `<div class="pop-steps">${[...play.querySelectorAll("[data-play]")].map((b) => `<i class="${b === btn ? "on" : ""}">${b.textContent}</i>`).join("")}</div>` : "";
      show(btn, `${steps}<h3>${esc(title)}</h3><p>${esc(text)}</p>`, `is-${kind}`);
    }
  });

  // boxes open with the keyboard too
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-pop]")) { e.preventDefault(); openBox(e.target); }
  });

  /* ---------- videos play only while their page is open ---------- */
  setInterval(() => {
    document.querySelectorAll("#book video").forEach((v) => {
      const open = v.closest(".live") && !v.closest(".bender, .strip") && !document.body.classList.contains("on-rail");
      if (open && v.paused) { v.preload = "auto"; v.play().catch(() => {}); }
      if (!open && !v.paused) { v.pause(); v.muted = true; const b = v.parentNode.querySelector(".g-sound"); if (b) { b.setAttribute("aria-pressed", false); b.querySelector("span").textContent = "Sound off"; } }
    });
  }, 400);

  /* ---------- a ripple wherever the magazine is touched ---------- */
  addEventListener("pointerdown", (e) => {
    if (!e.target.closest || !e.target.closest("#book") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = document.createElement("i");
    r.className = "ripple";
    r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    document.body.append(r);
    setTimeout(() => r.remove(), 700);
  });

  /* ---------- the cover: the leopard and the pink shapes move a little with the mouse ---------- */
  let raf = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const c = e.target.closest && e.target.closest(".poster");
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      document.querySelectorAll(".poster").forEach((p) => {
        if (p !== c) { p.style.removeProperty("--mx"); p.style.removeProperty("--my"); return; }
        const r = p.getBoundingClientRect();
        p.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        p.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    });
  });
})();
