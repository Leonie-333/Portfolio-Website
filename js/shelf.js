/* The rail: six magazines hang on wire hangers. Take one off to read it,
   and put it back with the arrow at the top, the back cover or Esc. */
const SHELF = (() => {
  const body = document.body;
  const list = document.getElementById("hangers");
  const room = document.getElementById("railRoom");
  const magName = document.getElementById("magName");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let openKey = null;

  // a wire hanger: the hook, the shoulders and the bar the magazine is folded over
  const HANGER = `<svg class="hanger" viewBox="0 0 260 130" aria-hidden="true">
    <path class="cast" d="M118 12 C118 -2 146 -2 145 13 C144 24 131 26 130 36 L130 40 L16 114 C6 120 10 126 20 126 L240 126 C250 126 254 120 244 114 L130 40"/>
    <path class="wire" d="M118 12 C118 -2 146 -2 145 13 C144 24 131 26 130 36 L130 40 L16 114 C6 120 10 126 20 126 L240 126 C250 126 254 120 244 114 L130 40"/>
    <path class="dark" d="M118 12 C118 -2 146 -2 145 13 C144 24 131 26 130 36 L130 40 L16 114 C6 120 10 126 20 126 L240 126 C250 126 254 120 244 114 L130 40"/>
    <path class="shine" d="M118 12 C118 -2 146 -2 145 13 C144 24 131 26 130 36 L130 40 L16 114 C6 120 10 126 20 126 L240 126 C250 126 254 120 244 114 L130 40"/></svg>`;

  list.innerHTML = MAGS.map((m, i) => `<li class="hang c-${m.key}" style="--i:${i}">
      <button class="mag" data-mag="${m.key}" aria-label="Open the magazine: ${m.name}">
        ${HANGER}
        <span class="thumb"><span class="thumb-in" inert>${m.cover}</span></span>
      </button>
      <span class="cap"><b>No. ${m.no}</b>${m.name}</span>
    </li>`).join("");

  // the covers are pages scaled down to fit their hangers
  function fit() {
    const phone = innerWidth < 760;
    const w = phone ? Math.min(innerWidth * 0.62, 260)
      : Math.max(120, Math.min(240, (innerWidth * 0.9 - 40) / 5.75, (innerHeight - 270) / 2.05));
    document.documentElement.style.setProperty("--tw", w + "px");
    document.documentElement.style.setProperty("--ts", (w / 600).toFixed(4));
  }
  fit();
  addEventListener("resize", fit);

  function open(key, instant) {
    const i = MAGS.findIndex((m) => m.key === key);
    if (i < 0) return;
    const m = MAGS[i];
    openKey = key;
    if (location.hash !== "#" + key) history.pushState(null, "", "#" + key);
    magName.textContent = `${m.name}, No. ${m.no}`;
    document.title = `${m.name}: lolo, Leonie Manola Liechti`;
    const go = () => {
      body.classList.remove("on-rail", "leaving");
      list.querySelectorAll(".taken").forEach((h) => h.classList.remove("taken"));
      BOOK.load(m.pages);
      document.getElementById("toRail").focus({ preventScroll: true });
    };
    if (instant || calm.matches || !body.classList.contains("on-rail")) return go();
    // the magazine comes off its hanger, then opens
    list.children[i].classList.add("taken");
    body.classList.add("leaving");
    setTimeout(go, 520);
  }

  function close(fromHistory) {
    if (body.classList.contains("on-rail")) return;
    BOOK.hush();
    body.classList.add("on-rail");
    document.title = "lolo: six magazines by Leonie Manola Liechti";
    if (!fromHistory && location.hash) history.pushState(null, "", location.pathname + location.search);
    const back = openKey && list.querySelector(`[data-mag="${openKey}"]`);
    if (back) {
      const h = back.parentNode;
      h.classList.remove("swing"); void h.offsetWidth; h.classList.add("swing");   // it swings as it goes back
      back.focus({ preventScroll: true });
      back.scrollIntoView({ block: "nearest", inline: "center", behavior: calm.matches ? "auto" : "smooth" });
    }
    openKey = null;
  }

  // a magazine name anywhere (the rail, the contents, a back cover) opens that magazine
  document.addEventListener("click", (e) => {
    const m = e.target.closest("[data-mag]");
    if (m) { e.preventDefault(); return open(m.dataset.mag); }
    if (e.target.closest("[data-rail]")) close();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-mag]:not(button)")) { e.preventDefault(); open(e.target.dataset.mag); }
  });

  // the hangers swing a little when the mouse brushes past
  list.addEventListener("pointerover", (e) => {
    const h = e.target.closest(".hang");
    if (!h || h.contains(e.relatedTarget)) return;
    h.classList.remove("swing"); void h.offsetWidth; h.classList.add("swing");
  });

  const route = () => {
    const key = location.hash.slice(1);
    MAGS.some((m) => m.key === key) ? open(key, true) : close(true);
  };
  addEventListener("popstate", route);
  body.classList.add("on-rail");
  if (location.hash) route();
  return { open, close };
})();
