/* =========================================================
   LOLO MAGAZINE: everything you'd want to edit lives here.
   ========================================================= */

const ART_SITE = "https://leonie-manola-art.com";
const INSTAGRAM = "leonie.manola";

/* ---- Your projects -------------------------------------
   One magazine page each: a picture of the first slide, a
   short summary, and a link that opens the whole PDF.
   PDFs live in papers/, slide pictures in assets/img/projects/. */
const PROJECTS = [
  {
    title: "Street Art Gràcia",
    subject: "Social science and design thinking, May 2026",
    summary: "How can street art bring a neighbourhood and its design school closer together? I interviewed people in Gràcia, young and old, and turned what I heard into a poster project inspired by the Letters to Juliet in Verona: small motivational posters that make you stop for a minute.",
    file: "papers/street-art-gracia.pdf",
    cover: "assets/img/projects/street-art-gracia.jpg",
  },
  {
    title: "Innovation and Marketing",
    subject: "Nude Project and Ganni, January 2026",
    summary: "Two fashion brands, two ways to innovate. Nude Project's Berlin store feels like a private apartment with a piano and an arcade. Ganni uses Cycora, a polyester made from old clothes. I compare both, then build a marketing plan for Ganni's fabric.",
    file: "papers/innovation-marketing.pdf",
    cover: "assets/img/projects/innovation-marketing.jpg",
  },
  {
    title: "Technology Evolution",
    subject: "On, Swiss running shoes",
    summary: "Where does On go next? I follow the running shoe from simple protection to smart insoles, collect signals from inside and outside the industry, and map the opportunities for On: recycled fabrics, a lower carbon footprint, wearable robotics and running clubs.",
    file: "papers/technology-evolution-on.pdf",
    cover: "assets/img/projects/technology-evolution-on.jpg",
  },
  {
    title: "Digital Marketing",
    subject: "Adidas, January 2026",
    summary: "A close look at how Adidas talks to people online: audience, personas, search and the You Got This campaign. My conclusion is fewer polished ads and more real content, made with small communities and young creators.",
    file: "papers/digital-marketing-adidas.pdf",
    cover: "assets/img/projects/digital-marketing-adidas.jpg",
  },
];

/* ---- Your videos ---------------------------------------
   Put upright videos (mp4) in assets/video/ and write the path
   here, e.g. file: "assets/video/surf.mp4". Three fit the page. */
const VIDEOS = [
  { title: "Video one", file: "" },
  { title: "Video two", file: "" },
  { title: "Video three", file: "" },
];

/* The sentence on page 5. */
const SENTENCE = "I need to soak up ideas and new things. You don't get that by staying in a bubble all day";

/* ========================================================= */

const link = (href, text, cls = "") =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const num = (n, section = "") =>
  `<div class="num ${n % 2 ? "l" : "r"}"><b>${n}</b><span>${section}</span></div>`;
const full = (src, alt, cls = "") =>
  `<img class="full in-me ${cls}" src="${src}" alt="${alt}. Go inside" role="button" tabindex="0" draggable="false" /><span class="type tag">go inside +</span>`;

/* Going inside the pictures: each one opens into the next, and the last into the first.
   x and y: the spot the camera flies to, from 0 (left, top) to 1 (right, bottom). */
const DIVES = [
  { src: "assets/img/lolo-eye.jpg", name: "Look closer.", x: 0.509, y: 0.497 },
  { src: "assets/img/lolo-wall.jpg", name: "Lolo at the wall.", x: 0.608, y: 0.43 },
  { src: "assets/img/cans.jpg", name: "The cans.", x: 0.2, y: 0.555 },
  { src: "assets/img/art/le-tigreee.jpg", name: "Le Tigreee.", x: 0.356, y: 0.247, art: true },
  { src: "assets/img/art/shaka.jpg", name: "Shaka.", x: 0.46, y: 0.634, art: true },
  { src: "assets/img/art/free-spirit.jpg", name: "Free Spirit.", x: 0.475, y: 0.36, art: true },
];

const project = (n) => {
  const p = PROJECTS[n - 12];
  return `<div class="pg project ${n % 2 ? "low" : ""}">
    <a class="slide-pic" href="${p.file}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${p.cover}" alt="" draggable="false" /></a>
    <h3>${p.title}</h3>
    <div class="type sub">${p.subject}</div>
    <div class="cols"><p>${p.summary}</p></div>
    ${link(p.file, "Open the presentation ↗", "go")}
    ${num(n, "projects")}
  </div>`;
};

const APPS = {
  ps: `<svg viewBox="0 0 120 120" role="img" aria-label="Photoshop"><rect width="120" height="120" rx="27" fill="#001e36"/><text x="60" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="56" fill="#31a8ff">Ps</text></svg>`,
  ai: `<svg viewBox="0 0 120 120" role="img" aria-label="Illustrator"><rect width="120" height="120" rx="27" fill="#330000"/><text x="60" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="56" fill="#ff9a00">Ai</text></svg>`,
  figma: `<svg viewBox="0 0 120 120" role="img" aria-label="Figma"><rect width="120" height="120" rx="27" fill="#1e1e1e"/><g transform="translate(33 19.5) scale(1.35)"><path fill="#f24e1e" d="M10 0h10v20H10A10 10 0 0 1 10 0z"/><path fill="#ff7262" d="M20 0h10a10 10 0 0 1 0 20H20z"/><path fill="#a259ff" d="M10 20h10v20H10a10 10 0 0 1 0-20z"/><circle fill="#1abcfe" cx="30" cy="30" r="10"/><path fill="#0acf83" d="M10 40h10v10a10 10 0 1 1-10-10z"/></g></svg>`,
  capcut: `<svg viewBox="0 0 120 120" role="img" aria-label="CapCut"><rect width="120" height="120" rx="27" fill="#000"/><g fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M96 38 L36 70 V78 Q36 84 42 84 H72 Q78 84 78 78 V75"/><path d="M96 82 L36 50 V42 Q36 36 42 36 H72 Q78 36 78 42 V45"/></g></svg>`,
};
const app = (key, name, note) => `<li>${APPS[key]}<b>${name}</b><span class="type">${note}</span></li>`;

const video = (v) => `<figure>${v.file
  ? `<video src="${v.file}" controls playsinline preload="metadata"></video>`
  : `<div class="frame"></div>`}<figcaption class="type">${v.file ? v.title : v.title + ", coming soon"}</figcaption></figure>`;

/* Your own signature, traced from the video of you signing a canvas (same lines as on your art website). */
const SIGNATURE = `<svg class="sign" viewBox="0 -10 578 357" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Signed: LOLO">
  <path d="M8 338 C8.3 336.3 7.3 333.2 10 328 C12.7 322.8 19.3 315.2 24 307 C28.7 298.8 18.8 312.8 38 279 C57.2 245.2 119.2 138.2 139 104 C158.8 69.8 150.5 83.8 157 74 C163.5 64.2 173 53.5 178 45 C183 36.5 179 26.7 187 23 C195 19.3 215.2 23.3 226 23 C236.8 22.7 247.7 19.8 252 21 C256.3 22.2 254.3 23.5 252 30 C249.7 36.5 240.8 52.3 238 60 C235.2 67.7 237.3 70.7 235 76 C232.7 81.3 226.3 87 224 92 C221.7 97 227.8 89.8 221 106 C214.2 122.2 189.7 173.3 183 189 C176.3 204.7 179.7 198.2 181 200 C182.3 201.8 182.8 202.5 191 200 C199.2 197.5 210.2 193.3 230 185 C249.8 176.7 295.5 155.8 310 150 C324.5 144.2 315.5 149.7 317 150 C318.5 150.3 319 145 319 152 C319 159 316.8 182.3 317 192 C317.2 201.7 317.5 203 320 210 C322.5 217 327.8 227.8 332 234 C336.2 240.2 342.3 244.8 345 247 C347.7 249.2 347.5 247 348 247"/>
  <path d="M9 339 C11.3 338.3 11.5 341 23 335 C34.5 329 60 312.7 78 303 C96 293.3 112.2 285.2 131 277 C149.8 268.8 175.7 258.8 191 254 C206.3 249.2 212.5 249 223 248 C233.5 247 245.2 247 254 248 C262.8 249 270.3 252 276 254 C281.7 256 286 259 288 260"/>
  <path d="M236 77 C237.8 76.5 243.7 75.7 247 74 C250.3 72.3 248 71.5 256 67 C264 62.5 285.5 51.2 295 47 C304.5 42.8 306.5 42.8 313 42 C319.5 41.2 328.8 41.7 334 42 C339.2 42.3 340.7 42 344 44 C347.3 46 351.7 51 354 54 C356.3 57 356.7 57.7 358 62 C359.3 66.3 361.3 73 362 80 C362.7 87 362.5 96.7 362 104 C361.5 111.3 360.8 116.2 359 124 C357.2 131.8 354 142.2 351 151 C348 159.8 343.7 170.7 341 177 C338.3 183.3 337.2 185.7 335 189 C332.8 192.3 329.2 195.7 328 197"/>
  <path d="M265 110 C268.5 106.5 281.7 92.7 286 89 C290.3 85.3 289.5 87.8 291 88 C292.5 88.2 294 87 295 90 C296 93 298.3 100.2 297 106 C295.7 111.8 289.7 120.8 287 125 C284.3 129.2 283.5 130 281 131 C278.5 132 274.2 132 272 131 C269.8 130 268.7 126 268 125"/>
  <path d="M349 218 C356 214.5 375.5 203.5 391 197 C406.5 190.5 435.2 184.7 442 179 C448.8 173.3 434.5 167.8 432 163 C429.5 158.2 427.8 154.3 427 150 C426.2 145.7 426.5 140.2 427 137 C427.5 133.8 429.2 134.7 430 131 C430.8 127.3 430.3 121.3 432 115 C433.7 108.7 441 96.5 440 93 C439 89.5 432.3 92.3 426 94 C419.7 95.7 409.2 99.7 402 103 C394.8 106.3 387.2 112.2 383 114 C378.8 115.8 377.8 115.7 377 114 C376.2 112.3 374.5 112.8 378 104 C381.5 95.2 394.7 69.8 398 61 C401.3 52.2 395.8 55.5 398 51 C400.2 46.5 408.7 38 411 34 C413.3 30 411.8 28.2 412 27"/>
  <path d="M336 36 C339 22 342 8 347 3 C352 0 356 16 362 21 C374 25 398 21 421 11"/>
  <path d="M412 27 C415 21 418 15 421 11 C436 14 452 17 466 19 C478 21 487 22 492 26"/>
  <path d="M425 75 C427 72.7 434.8 64.7 437 61 C439.2 57.3 437 55.7 438 53 C439 50.3 441.2 47.2 443 45 C444.8 42.8 447 41 449 40 C451 39 454.2 37.5 455 39 C455.8 40.5 455.5 46 454 49 C452.5 52 448.5 55.2 446 57 C443.5 58.8 440.2 59.5 439 60"/>
  <path d="M431 131 C432 130.7 434.3 131 437 129 C439.7 127 439.3 128.3 447 119 C454.7 109.7 475.2 84.5 483 73 C490.8 61.5 492.5 57.8 494 50 C495.5 42.2 492.3 30 492 26"/>
  <path d="M444 179 L483 181"/>
  <path d="M469 156 L490 147"/>
  <path d="M491 140 C490.8 136.5 489.5 123.5 490 119 C490.5 114.5 493.3 116 494 113 C494.7 110 492 105.5 494 101 C496 96.5 502.8 88.8 506 86 C509.2 83.2 512.2 81.7 513 84 C513.8 86.3 512.8 95.7 511 100 C509.2 104.3 504.7 108 502 110 C499.3 112 496.2 111.7 495 112"/>
  <path d="M492 141 C493.3 140.7 489.5 144.8 500 139 C510.5 133.2 543.5 113.5 555 106 C566.5 98.5 566.5 96.8 569 94 C571.5 91.2 570.8 90.3 570 89 C569.2 87.7 567.7 86.3 564 86 C560.3 85.7 556.7 84.5 548 87 C539.3 89.5 518 98.7 512 101"/></svg>`;

/* ---- The pages, in order. 0 is the cover. ----
   Odd numbers are left-hand pages, even numbers right-hand pages.
   Keep the total number of pages even.                          */
const PAGES = [
  /* 0: cover */
  `<div class="pg cover">
    <h2>portfolio</h2>
    <img class="cat" src="assets/img/cover-leopard.jpg" alt="Black stencil of a roaring leopard" draggable="false" />
    <div class="type strapline"><span>Leonie Manola Liechti</span><span>No. 1, winter 2026</span></div>
    <ul>
      <li><b>graffiti</b>walls, canvases, letters</li>
      <li><b>four projects</b>from street art to running shoes</li>
      <li><b>video</b>cut in CapCut</li>
    </ul>
    ${SIGNATURE}
  </div>`,

  /* 1 */
  `<div class="pg">${full("assets/img/lolo-eye.jpg", "Close-up of an eye", "bw")}
    <p class="over">‘I need to<br/>soak up<br/>ideas and<br/>new things.<br/>You don’t<br/>get that by<br/>staying in<br/>a bubble<br/>all day’</p>
    <div class="by">A$AP Rocky</div>
  </div>`,

  /* 2: contents */
  `<div class="pg contents">
    <h2>inside</h2>
    <ol>
      <li data-goto="4"><b>4</b><span>graffiti, surf and horses</span></li>
      <li data-goto="5"><b>5</b><span>out of the bubble</span></li>
      <li data-goto="7"><b>7</b><span>six questions</span></li>
      <li data-goto="10"><b>10</b><span>the art</span></li>
      <li data-goto="11"><b>11</b><span>projects</span></li>
      <li data-goto="16"><b>16</b><span>tools</span></li>
      <li data-goto="17"><b>17</b><span>video</span></li>
      <li data-goto="20"><b>20</b><span>write to me</span></li>
    </ol>
    <div class="strip-pics">
      <img src="assets/img/lolo-wall.jpg" alt="" draggable="false" /><img src="assets/img/cans.jpg" alt="" draggable="false" /><img src="assets/img/art/shaka.jpg" alt="" draggable="false" />
    </div>
    ${num(2, "portfolio")}
  </div>`,

  /* 3 */
  `<div class="pg">${full("assets/img/lolo-wall.jpg", "Lolo from behind at a grey wall, filming a spray-painted poster, spray cans on the ground")}</div>`,

  /* 4: about */
  `<div class="pg about">
    <h2><span>graffiti</span><span>surf &amp;</span><span>horses</span></h2>
    <p class="intro">Leonie Manola Liechti paints her world in loud colours. Lolo for short.</p>
    <div class="cols"><p>She is a graffiti artist from Zürich and a student at IED Barcelona. Her surfaces are walls, canvases and letters, and her tools are spray cans, stencils, brushes and whatever the day brings.</p><p>When she isn't painting, she's surfing or out riding horses. The ocean is where she resets. Riding keeps her grounded, patient and close to nature.</p></div>
    ${num(4, "about")}
  </div>`,

  /* 5: the sentence */
  `<div class="pg said">
    <p>‘${SENTENCE}’</p>
    <div class="by">A$AP Rocky</div>
    ${num(5)}
  </div>`,

  /* 6 */
  `<div class="pg">${full("assets/img/art/le-tigreee.jpg", "Painting of a tiger on hot pink with the words Well hello")}</div>`,

  /* 7: six questions */
  `<div class="pg ask">
    <h2>six<br/>questions</h2>
    <div class="cols">
      <p><b>Who is Lolo?</b> Leonie Manola Liechti. I'm a graffiti artist from Zürich and a student at IED Barcelona.</p>
      <p><b>What do you paint?</b> My world, in loud colours. Walls, canvases and letters.</p>
      <p><b>What with?</b> Spray cans, stencils, brushes and whatever the day brings.</p>
      <p><b>And when you're not painting?</b> I'm surfing or out riding horses.</p>
      <p><b>Why the ocean?</b> It's where I reset.</p>
      <p><b>Why horses?</b> Riding keeps me grounded, patient and close to nature.</p>
    </div>
    ${num(7, "about")}
  </div>`,

  /* 8 */
  `<div class="pg">${full("assets/img/art/shaka.jpg", "Painting of a surfer above a dark wave")}</div>`,

  /* 9 */
  `<div class="pg plate-page">
    <img class="in-me" src="assets/img/art/free-spirit.jpg" alt="Pink painting of a surfer with the words Free Spirit. Go inside" role="button" tabindex="0" draggable="false" /><span class="type tag">go inside +</span>
    <div class="type">Free Spirit. Before it: Shaka, page 8, and Le Tigreee, page 6.</div>
    ${num(9, "art")}
  </div>`,

  /* 10: the art */
  `<div class="pg black art-page">
    <h2>art</h2>
    <p class="intro">Spray paint, stencils, collage and a little glitter. Every canvas is an original, signed and painted by hand.</p>
    ${link(ART_SITE, "See all the paintings ↗", "go")}
    <div class="type addr">leonie-manola-art.com</div>
    ${num(10, "art")}
  </div>`,

  /* 11: projects */
  `<div class="pg pink school">
    <h2>school<br/>work</h2>
    <p class="intro">Four projects from IED Barcelona. A short summary of each, and the whole presentation one click away.</p>
    <ol>
      <li data-goto="12"><b>12</b><span>Street Art Gràcia</span></li>
      <li data-goto="13"><b>13</b><span>Innovation and Marketing</span></li>
      <li data-goto="14"><b>14</b><span>Technology Evolution</span></li>
      <li data-goto="15"><b>15</b><span>Digital Marketing</span></li>
    </ol>
    ${num(11, "projects")}
  </div>`,

  /* 12 to 15: one project per page */
  project(12),
  project(13),
  project(14),
  project(15),

  /* 16: tools */
  `<div class="pg tools">
    <h2>tools</h2>
    <ul>
      ${app("figma", "Figma", "the favourite")}
      ${app("ps", "Photoshop", "Adobe")}
      ${app("ai", "Illustrator", "Adobe")}
      ${app("capcut", "CapCut", "for video")}
    </ul>
    ${num(16, "skills")}
  </div>`,

  /* 17: video */
  `<div class="pg black vid">
    <h2>video</h2>
    <p class="intro">I love it. I cut mine in CapCut.</p>
    ${num(17, "video")}
  </div>`,

  /* 18: the videos */
  `<div class="pg black reel">
    <div class="videos">${VIDEOS.slice(0, 3).map(video).join("")}</div>
    ${num(18, "video")}
  </div>`,

  /* 19 */
  `<div class="pg">${full("assets/img/cans.jpg", "Spray cans on a purple bag on a paint-covered floor")}</div>`,

  /* 20: contact */
  `<div class="pg hello">
    <h2>write<br/>to me</h2>
    <p class="intro">For a wall, a canvas or just a hello.</p>
    <div class="lines">
      ${link(ART_SITE + "/contact", "<span class='type'>Write</span>Contact form ↗")}
      ${link("https://instagram.com/" + INSTAGRAM, "<span class='type'>Instagram</span>@" + INSTAGRAM + " ↗")}
      ${link(ART_SITE, "<span class='type'>Art</span>leonie-manola-art.com ↗")}
    </div>
    ${num(20, "contact")}
  </div>`,

  /* 21: back cover */
  `<div class="pg pink back-page">
    <h2>lolo</h2>
    <div class="type">© 2026 Leonie Manola Liechti<br/>Zürich, Barcelona</div>
  </div>`,
];

/* Every sentence gets its own span, so it can light up while you read it. */
PAGES.forEach((html, n) => {
  const t = document.createElement("template");
  t.innerHTML = html;
  t.content.querySelectorAll(".cols p, .intro, .said p").forEach((p) => {
    [...p.childNodes].filter((c) => c.nodeType === 3 && c.data.trim()).forEach((c) => {
      const parts = c.data.match(/[^.!?]+(?:[.!?]+['’]?|$)\s*/g) || [c.data];
      c.replaceWith(...parts.flatMap((x) => {
        const s = document.createElement("span");
        s.className = "s";
        s.textContent = x.trim();
        return [/^\s/.test(x) ? " " : "", s, /\s$/.test(x) ? " " : ""];
      }));
    });
  });
  PAGES[n] = t.innerHTML;
});

/* The cards under the magazine: page to open, title, small line. */
const CARDS = [
  [4, "about me", "graffiti, surf and horses"],
  [10, "the art", "the door to my paintings"],
  [12, "street art gràcia", "project, design thinking"],
  [13, "innovation", "project, nude project and ganni"],
  [14, "on", "project, technology evolution"],
  [15, "adidas", "project, digital marketing"],
  [16, "tools", "figma, photoshop, illustrator"],
  [20, "say hi", "walls, canvases or just hello"],
];
