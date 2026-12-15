/* =========================================================
   LOLO MAGAZINE: everything you'd want to edit lives here.
   The issue is about the school work: four projects from
   IED Barcelona, four pages each. The art gets two pages.
   ========================================================= */

const ART_SITE = "https://leonie-manola-art.com";
const INSTAGRAM = "leonie.manola";

/* ---- The four projects ---------------------------------
   Each one is a feature of four pages:
   1. a big picture   2. title, intro and the brief
   3. the story, with a quote   4. key indicators, what I found out, and the PDF.
   Slide pictures live in assets/img/projects/<folder>/, PDFs in papers/. */
const PROJECTS = [
  {
    no: "01", theme: "gracia", label: "Street Art Gràcia",
    title: "Letters from Juliet",
    shots: [["assets/img/projects/gracia/mailbox.jpg", "Juliet's mailbox and the letters, made by IED artists"], ["assets/img/projects/gracia/art-show.jpg", "The posters at the student art show in Gràcia"]],
    insight: "Posters are street art that stays only for a while. They don't damage the walls, so older neighbours can enjoy them too.",
    kpis: [
      ["1–2", "people who knew IED", "Of everyone I interviewed in Gràcia, only one or two had ever heard of IED. That shocked me, and it made the brief clear: the idea has to make IED visible."],
      ["2", "groups, different needs", "Elderly residents and a large student population. What students enjoy often isn't what older neighbours want, least of all art in public."],
      ["100", "years of letters to Juliet", "For about a century, people from all over the world have written to Juliet in Verona, and the Juliet Club writes back. The idea behind the posters."],
      ["10", "collections get a show", "Students told me only the ten best fashion collections get shown at the usual events. They need new places to show their work."]],
    finds: [
      ["Street art is misunderstood", "Most people, young and old, did not know what street art is about or what it can give a neighbourhood."],
      ["Graffiti is the fear", "Older residents connect street art with the graffiti that damages their homes."],
      ["The sun brings everyone together", "Everyone loves sitting in the sun and walking to the plazas to meet friends. That is where the posters go."],
      ["Nobody knows IED", "So the question became: how might we introduce locals and students to street art, and to IED, in a way that lifts their day?"]],
    glance: [["Challenge", "Street art that young and old in Gràcia both read as art."], ["What I did", "Interviews with neighbours, then posters of small letters, like the letters to Juliet in Verona."], ["Outcome", "Posters as temporary street art, and art events with IED."]],
    facts: [["2", "generations, one wall"], ["1", "idea from Verona"], ["15", "pages of presentation"]],
    short: ["Few knew what street art can give a neighbourhood. Everyone loved the sun and the plazas.", "Letters for Juliet as posters: stop, breathe, and come to the students' art events."],
    dek: "How can street art bring a neighbourhood and its design school closer together? I asked the people of Gràcia, young and old.",
    meta: [["Course", "Social Science and Design Thinking"], ["Place", "Gràcia, Barcelona"], ["Date", "May 2026"]],
    brief: [
      "Gràcia is home to elderly residents and a large student population, and they rarely want the same things, least of all from art in public. Many older neighbours see street art as vandalism.",
      "The challenge was to create something both generations read as art: something that brings the neighbourhood together, and closer to IED.",
    ],
    story: [
      ["Research", "I interviewed locals and students. Most of them, young and old, did not really know what street art is about or what it can give a neighbourhood. Older residents thought of the graffiti that damages their homes. What everyone shared: sitting in the sun, and walking to the plazas to meet friends. And hardly anyone had heard of IED."],
      ["The idea", "In Verona, people from all over the world write letters to Juliet, and the Secretaries of Juliet write back. I turned that into posters: small motivational letters on the walls of Gràcia, a reason to stop for a minute, take a breath and be in the moment. The posters also invite the neighbourhood to art events organised by the students."],
    ],
    quote: "Street art gives a voice to the unheard and a way to give something back to Gràcia.",
    opener: { src: "assets/img/projects/gracia/opener.jpg", pos: "50% 50%", alt: "The Letters for Juliet poster on a stone wall in Gràcia" },
    file: "papers/street-art-gracia.pdf", pages: 15,
  },
  {
    no: "02", theme: "innov", label: "Innovation and Marketing",
    title: "Nude Project × Ganni",
    shots: [["assets/img/projects/innovation/cycora.jpg", "Ganni in cycora, a polyester made from old clothes"], ["assets/img/projects/innovation/landfill.jpg", "Where most clothes end up: landfill"]],
    insight: "Recycled doesn't mean it helps. Polyester from bottles still ends in landfill; only clothes made from clothes close the loop.",
    kpis: [
      ["€600", "to start Nude Project", "Two founders started Nude Project in Barcelona in 2019 with 600 euros, and grew it through social media."],
      ["$30M+", "Nude Project revenue", "From 600 euros to over 30 million dollars in revenue, without giving up the community feel."],
      ["98%", "of recycled polyester is bottles", "Most recycled polyester comes from plastic bottles. Once it is a shirt it can't be recycled again: a one-way cycle."],
      ["20%+", "of Ganni's polyester replaced", "With the cycora agreement of January 2025, Ganni replaces over a fifth of its virgin and bottle-recycled polyester with fibre made from old clothes."],
      ["1%", "cycora in Ganni today", "Cycora is still only about 1% of what Ganni uses. If more people buy it, Ganni can make more of it."],
      ["+30%", "awareness goal in 6 months", "My marketing plan: 30% more awareness of cycora and 5% more cycora sales in six months, and 600 new customers in the next quarter."]],
    finds: [
      ["A store like a home", "Nude Project's Berlin store has a piano, an arcade machine and a photobooth. Customers are guests. Its Dutch store, without them, is just a nice interior."],
      ["Bottles are a dead end", "Recycled polyester from bottles only goes one way. Cycora turns clothes into clothes, again and again."],
      ["A great idea nobody knows", "Ganni's customers mostly don't know cycora exists. That gap is what my marketing plan closes."],
      ["Loyalty grows production", "Exclusive offers for subscribers bring people back, and more demand lets Ganni grow cycora beyond 1%."]],
    glance: [["Challenge", "Compare two fashion brands that innovate in very different ways."], ["What I did", "Business models before and after, a verdict, and a marketing plan."], ["Outcome", "A six-month plan to make Ganni's cycora known."]],
    facts: [["€600", "to start, in 2019"], ["$30M+", "revenue by 2023"], ["+30%", "awareness goal for cycora"]],
    short: ["Nude Project's store wins: community first, selling second. But cycora is the one nobody knows.", "For Ganni: 30% more awareness and 5% more sales in six months, for two personas."],
    dek: "Two fashion brands, two ways to innovate: a store that feels like a home, and a polyester made from old clothes.",
    meta: [["Course", "Innovation and Marketing"], ["Brands", "Nude Project, Ganni"], ["Date", "January 2026"]],
    brief: [
      "Nude Project started in Barcelona in 2019 with 600 euros and passed 30 million in revenue in 2023. Its Berlin flagship is built like a private apartment, with a real piano, an arcade machine, a photobooth and art on the walls.",
      "Ganni, from Copenhagen, signed an agreement in 2025 for cycora, a polyester made entirely from discarded clothes. It replaces over a fifth of the brand's virgin and bottle-recycled polyester.",
    ],
    story: [
      ["My verdict", "The most impressive is Nude Project's store, because it puts community first and selling second. But Nude Project already markets itself through it, while Ganni's customers mostly don't know cycora exists."],
      ["The marketing plan", "So the plan is for Ganni: 30% more awareness of cycora and 5% more sales in six months. Two personas, Emma, a law student in Barcelona, and Giuliano, a football player of 20. The four Ps, strategies for awareness, acquisition, service and loyalty, and a timetable for the year."],
    ],
    quote: "Customers are not shoppers. They are guests.",
    opener: { src: "assets/img/projects/innovation/opener.jpg", pos: "50% 50%", alt: "A roaring leopard, from the cover of the presentation" },
    file: "papers/innovation-marketing.pdf", pages: 47,
  },
  {
    no: "03", theme: "on", label: "Technology Evolution",
    title: "On, the next run",
    shots: [["assets/img/projects/on/opportunities.jpg", "Opportunities for On: greener fabrics, a smaller footprint, powered shoes, running clubs"], ["assets/img/projects/on/runner.jpg", "The runner at the centre of every idea"]],
    insight: "The future of running is personal: shoes that are scanned, printed and tracked for each runner, and clubs where runners meet.",
    kpis: [
      ["4", "eras of the shoe", "Protection, then specialisation in the 20th century, then global brands and mass production from the eighties, and next: smart, personal shoes."],
      ["&lt;3 kg", "carbon footprint per shoe", "Brands now work with programmes to make shoes with the lowest possible footprint, under 3 kg of carbon. A chance for On."],
      ["5", "findings, 5 opportunities", "Five signals of change became five opportunities for On, mapped by time horizon."],
      ["10", "types of innovation", "I placed every finding on the ten types of innovation, to show where On can change: product, process, marketing or experience."]],
    finds: [
      ["Better fabrics", "Adidas turns ocean plastic into fabric for its shoes. On can make its fabrics more sustainable too."],
      ["A shoe under 3 kg", "Brands collaborate to make shoes with the lowest possible carbon footprint: a whole new product line for On."],
      ["Wearable robotics", "Powered shoes boost running and walking for everyday people. It would take On's products to a new level."],
      ["Running clubs", "Running clubs and social runs are where brands meet their people. A new way for On to market itself."]],
    glance: [["Challenge", "Where does the Swiss running shoe brand go next?"], ["What I did", "The shoe's history, signals of change, and a map by time horizon."], ["Outcome", "Five opportunities for On."]],
    facts: [["4", "eras of the shoe"], ["5", "opportunities for On"], ["&lt;3 kg", "footprint goal"]],
    short: ["3D-scanned fit, carbon as a performance number, smart insoles, AI that shapes what we buy.", "Greener fabrics, a smaller footprint, powered shoes, running clubs and printed midsoles."],
    dek: "Where does the Swiss running shoe go next? From simple protection to smart insoles, a map of what's coming for On.",
    meta: [["Course", "Technology Evolution"], ["Brand", "On, Zürich"], ["Method", "Signals and mapping"]],
    brief: [
      "On earned its place next to Nike and Adidas by being different. I started with its business model, then followed the shoe through history: from a barrier against the ground, to shoes made for each sport in the 20th century, to global brands and mass production from the eighties on.",
    ],
    story: [
      ["Signals", "Then I collected signals. Aetrex's FitAI matches foot to shoe with 3D scans and AI. Adidas and Allbirds made the carbon footprint a performance number. Smart insoles turn shoes into platforms that track gait and the risk of injury. And from other industries: cars that are always online, and AI chatbots that shape what people buy."],
      ["Opportunities", "Five findings became five opportunities for On: more sustainable fabrics, a shoe with a footprint under 3 kg, powered shoes as wearable robotics for everyday people, running clubs as a home for the brand, and midsoles printed for each runner's stride. I mapped them by time horizon and against the ten types of innovation."],
    ],
    quote: "Room for improvement is not a weakness. It is a chance to change how the industry thinks.",
    opener: { src: "assets/img/projects/on/opener.jpg", pos: "50% 50%", alt: "A runner at dusk, the cover of the On presentation" },
    file: "papers/technology-evolution-on.pdf", pages: 17,
  },
  {
    no: "04", theme: "adidas", label: "Digital Marketing",
    title: "Adidas, think smaller",
    shots: [["assets/img/projects/adidas/adidas-feed.jpg", "Adidas on Instagram: stars and campaigns"], ["assets/img/projects/adidas/nude-feed.jpg", "Nude Project: its founders, its people, its process"]],
    insight: "Adidas shows stars. Nude Project shows the people behind the brand, and that is what makes followers feel close.",
    kpis: [
      ["38.98M", "US visitors, Nov 2025", "Adidas had 38.98 million website visitors in the US in November 2025, and 28.61 million in December."],
      ["68.6%", "visits from mobile", "Most visits come from phones: 68.57% mobile against 30.43% desktop."],
      ["46.2%", "bounce rate", "Visitors stay about 6 minutes, but nearly half leave without doing anything else."],
      ["1.4%", "complete a purchase", "Of registered users, 94% don't engage. Only 6% add something to the cart, and of those only 1.4% buy."],
      ["+12%", "revenue growth", "Revenue grew from $21.47 billion in 2023 to $23.68 billion in 2024: the marketing pays off."],
      ["300M", "Creator Club members", "The loyalty programme had 300 million members by 2022, and returning users convert 35.3% better."]],
    finds: [
      ["Seen everywhere", "High traffic, mostly on phones, and a big social media presence: Adidas is very visible and culturally relevant."],
      ["But not close", "High bounce rates and few registrations and purchases: the engagement is on the surface."],
      ["Promotion over people", "The ads push products and lack personal touch and local trends."],
      ["Think smaller", "Personal, local and community-led marketing, like Nude Project's, would build a real emotional bond."]],
    glance: [["Challenge", "A huge brand online, but it feels far away."], ["What I did", "Audience, personas, search strategy and the You Got This campaign."], ["Outcome", "Three ideas to build a real community."]],
    facts: [["20M+", "visits from search"], ["+11%", "direct sales"], ["18–34", "target audience"]],
    short: ["Strong numbers, thin engagement: lots of promotion, little real connection.", "Learn from Nude Project: show the makers, go small, spend less on perfect ads."],
    dek: "One of the biggest followings in fashion and 38 million visitors. So why does Adidas feel so far away?",
    meta: [["Course", "Digital Marketing"], ["Brand", "Adidas"], ["Date", "January 2026"]],
    brief: [
      "Since 2021 Adidas has followed its strategy Own the Game: sell directly, personalise with app data, win search and campaign on social media. I looked at its audience and personas, its search strategy and the You Got This campaign of 2025, made for 18 to 34-year-olds who feel the pressure to perform.",
    ],
    story: [
      ["The analysis", "The numbers are strong: over 20 million visits from organic search, and direct sales up 11%. But the engagement is thin. High bounce rates and few registrations show a brand that leans on promotion instead of real connection. Adidas has fans, but no community that talks to it every day."],
      ["The recommendation", "Learn from Nude Project, whose story is told by its founders and shares the creative process with its community. Adidas could show its designers, creatives and the people who make the shoes, work with small communities and young creators, and spend less on perfect ads."],
    ],
    quote: "Adidas needs to start thinking smaller.",
    opener: { src: "assets/img/projects/adidas/opener.jpg", pos: "50% 50%", alt: "Two football players face to face, the cover of the Adidas presentation" },
    file: "papers/digital-marketing-adidas.pdf", pages: 15,
  },
];

/* ========================================================= */

const link = (href, text, cls = "") =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const num = (n, section = "") =>
  `<div class="num ${n % 2 ? "l" : "r"}"><b>${n}</b><span>Lolo${section ? " / " + section : ""}</span></div>`;
const full = (src, alt, cls = "") =>
  `<img class="full in-me ${cls}" src="${src}" alt="${alt}. Go inside" role="button" tabindex="0" draggable="false" /><span class="tag">Go inside +</span>`;

/* Going inside the pictures: each one opens into the next, and the last into the first.
   x and y: the spot the camera flies to, from 0 (left, top) to 1 (right, bottom). */
const DIVES = [
  { src: "assets/img/lolo-eye.jpg", name: "Look closer.", x: 0.509, y: 0.497 },
  { src: "assets/img/ships.jpg", name: "Out of the bubble.", x: 0.265, y: 0.645 },
  { src: "assets/img/horses.jpg", name: "The herd.", x: 0.43, y: 0.255 },
  { src: "assets/img/rider.jpg", name: "Out riding.", x: 0.735, y: 0.395 },
  { src: "assets/img/art/le-tigreee.jpg", name: "Le Tigreee.", x: 0.356, y: 0.247, art: true },
  { src: "assets/img/art/shaka.jpg", name: "Shaka.", x: 0.46, y: 0.634, art: true },
  { src: "assets/img/art/free-spirit.jpg", name: "Free Spirit.", x: 0.475, y: 0.36, art: true },
];

/* ---- Motifs from the presentations ---- */
const burst = (n, r1, r2, cls = "burst") => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1, a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${pts.join(" ")}"/></svg>`;
};
const STAR = `<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6 L62 38 L96 40 L69 60 L79 94 L50 74 L21 94 L31 60 L4 40 L38 38 Z"/></svg>`;
const BOLT = `<svg class="bolt" viewBox="0 0 60 100" aria-hidden="true"><path d="M38 2 L8 56 L28 56 L18 98 L54 36 L33 36 Z"/></svg>`;
const FLOWER = `<svg class="flower" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="27" r="25"/><circle cx="50" cy="73" r="25"/><circle cx="27" cy="50" r="25"/><circle cx="73" cy="50" r="25"/><text x="50" y="66" text-anchor="middle">*</text></svg>`;
const EYE = `<svg class="eye" viewBox="0 0 100 60" aria-hidden="true"><path d="M3 30 Q50 -14 97 30 Q50 74 3 30 Z"/><circle cx="50" cy="30" r="15"/><circle cx="55" cy="25" r="4"/></svg>`;
const QUOTE = `<span class="qm" aria-hidden="true">«</span>`;
const TICKER = (t) => `<div class="ticker" aria-hidden="true"><span>${(t + " ").repeat(8)}</span><span>${(t + " ").repeat(8)}</span></div>`;
const BARCODE = `<div class="barcode" aria-hidden="true"></div>`;
/* cut-out letters, as in the Adidas presentation */
let rn = 0;
const ransom = (t) => t.split(" ").map((w) => `<span class="w">${[...w].map((c) => `<i class="r${(rn++ * 7 + c.charCodeAt(0)) % 5}">${c}</i>`).join("")}</span>`).join(" ");

/* ---- Something to play with, one per project ---- */
const PLAY = {
  gracia: `<div class="play letters" data-i="0">
      <div class="box"><b>Letters<br/><small>for</small><br/>Juliet</b><span class="slot"></span></div>
      <button class="pull-letter" data-play="letter">Pull a letter ✉</button>
      <div class="letter" aria-live="polite"><small>Dear passer-by,</small><p>Press the button. Juliet has written you something.</p></div>
      <template>This is your moment.|Stop for a minute. Look up.|Sit in the sun with someone today.|Your wild and free.|Say hello to a neighbour.|This is your letter. This is for you.|Take a breath. Gràcia is beautiful.</template>
    </div>`,
  innov: `<div class="play loop" data-mode="bottle">
      <div class="lab">How polyester moves</div>
      <div class="switch" role="group" aria-label="Choose a polyester">
        <button data-play="loop" data-mode="bottle" aria-pressed="true">From bottles</button><button data-play="loop" data-mode="cycora" aria-pressed="false">Cycora</button>
      </div>
      <svg class="road" viewBox="0 0 520 150" aria-hidden="true">
        <g class="oneway"><path class="track" d="M30 75 H490"/><path class="flow" d="M30 75 H490"/>
          <circle cx="40" cy="75" r="26"/><circle cx="260" cy="75" r="26"/><circle class="end" cx="480" cy="75" r="26"/>
          <text x="40" y="128">bottle</text><text x="260" y="128">shirt</text><text x="480" y="128">landfill</text></g>
        <g class="circle"><ellipse class="track" cx="260" cy="75" rx="200" ry="52"/><ellipse class="flow" cx="260" cy="75" rx="200" ry="52"/>
          <circle cx="60" cy="75" r="22"/><circle cx="260" cy="23" r="22"/><circle cx="460" cy="75" r="22"/><circle cx="260" cy="127" r="22"/>
          <text x="60" y="117">old clothes</text><text x="260" y="62">cycora</text><text x="460" y="117">new shirt</text><text x="260" y="148">again</text></g>
      </svg>
      <p class="say" data-bottle="98% of recycled polyester comes from plastic bottles. Once it is a shirt, it can't be recycled again: a one-way cycle that ends in landfill." data-cycora="Cycora is made from old clothes and can become clothes again and again. A closed loop, and why I wrote the marketing plan for Ganni.">98% of recycled polyester comes from plastic bottles. Once it is a shirt, it can't be recycled again: a one-way cycle that ends in landfill.</p>
    </div>`,
  on: `<div class="play eras" data-i="0">
      <div class="lab">Shoe industry evolution</div>
      <div class="steps" role="group" aria-label="Choose an era">
        <button data-play="era" data-i="0" aria-pressed="true">Then</button><button data-play="era" data-i="1" aria-pressed="false">1900s</button><button data-play="era" data-i="2" aria-pressed="false">1980s</button><button data-play="era" data-i="3" aria-pressed="false">Next</button>
      </div>
      <div class="bar"><i></i></div>
      <p class="say" aria-live="polite">A barrier against the ground. Footwear began as protection.</p>
      <template>A barrier against the ground. Footwear began as protection.|Specialisation: shoes for running, basketball and tennis, made of synthetic materials.|Global brands, e-commerce and data. Then mass production.|Smart insoles, 3D-scanned fit, footprints under 3 kg and wearable robotics. Where On can lead.</template>
    </div>`,
  adidas: `<div class="play stripes" data-i="-1">
      <div class="lab">Three stripes, three ideas. Click one.</div>
      <div class="three">
        <button data-play="stripe" data-i="0" aria-pressed="false"><span>1</span></button><button data-play="stripe" data-i="1" aria-pressed="false"><span>2</span></button><button data-play="stripe" data-i="2" aria-pressed="false"><span>3</span></button>
      </div>
      <p class="say" aria-live="polite">Three ways for Adidas to think smaller.</p>
      <template>Show the makers: the designers, creatives and people who make the shoes.|Go small: niche communities that talk to the brand every day, not just fans.|Work with young creators, and spend less on perfect ads.</template>
    </div>`,
};

/* the decorations that sit on each of the four pages */
const DECO = {
  gracia: [`<div class="t-head"><span>Street</span><span>Art</span><span>Gràcia</span></div>`, STAR + BOLT, STAR, BOLT],
  innov: [`<div class="t-head"><span>Innovation /</span><span>Marketing</span></div>`, FLOWER + EYE, "", burst(24, 48, 30, "sun")],
  on: [TICKER("TECHNOLOGY EVOLUTION"), TICKER("TECHNOLOGY EVOLUTION") + burst(12, 48, 22), burst(12, 48, 22), burst(12, 48, 22) + burst(10, 48, 24, "burst two")],
  adidas: [`<div class="t-head">${ransom("Think smaller")}</div>`, BARCODE + `<div class="redline"></div>`, "", BARCODE],
};

/* the four pages of one project, starting on a left-hand page */
const feature = (k, n) => {
  const p = PROJECTS[k], t = p.theme, d = DECO[t];
  const title = t === "adidas" ? ransom(p.title) : p.title;
  return [
    `<div class="pg photo opener t-${t}">
      <img class="full" src="${p.opener.src}" style="object-position:${p.opener.pos}" alt="${p.opener.alt}" draggable="false" />
      ${d[0]}
      <div class="big-no">${p.no}</div>
      ${num(n, p.label)}
    </div>`,
    `<div class="pg flow feat t-${t}">
      ${d[1]}
      <div class="lab kick"><span>The work</span><span>${p.no} / 04</span></div>
      <div class="lab what">${p.label}</div>
      <h3>${title}</h3>
      <p class="dek">${p.dek}</p>
      <dl class="meta">${p.meta.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
      <div class="glance tap" data-pop="sec" data-title="The brief" role="button" tabindex="0" aria-label="Read the whole brief">
        <h4>At a glance</h4>
        <dl>${p.glance.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
        ${p.brief.map((x) => `<p class="full" hidden>${x}</p>`).join("")}
        <span class="more">Read the brief +</span>
      </div>
      <ul class="facts">${p.facts.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>
      ${num(n + 1, p.label)}
    </div>`,
    `<div class="pg flow story t-${t}">
      ${d[2]}
      <blockquote class="pull tap" data-pop="quote" role="button" tabindex="0">${t === "innov" ? QUOTE : ""}‘${p.quote}’</blockquote>
      <div class="cols keys">${p.story.map(([h, x], i) => `<div class="sec tap" data-pop="sec" role="button" tabindex="0" aria-label="Read: ${h}"><h4>${h}</h4><p class="short">${p.short[i]}</p><p class="full" hidden>${x}</p><span class="more">Read more +</span></div>`).join("")}</div>
      <div class="shots">${p.shots.map(([src, cap]) => `<figure class="tap" data-pop="slide" role="button" tabindex="0" aria-label="Open photo: ${cap}"><img src="${src}" alt="${cap}" draggable="false" /><figcaption>${cap}</figcaption></figure>`).join("")}</div>
      <p class="insight"><b>Insight</b>${p.insight}</p>
      ${PLAY[t]}
      ${num(n + 2, p.label)}
    </div>`,
    `<div class="pg flow keys-pg t-${t}">
      ${d[3]}
      <div class="lab">Key indicators</div>
      <div class="kpis n${p.kpis.length}">${p.kpis.map(([v, l, more]) => `<div class="kpi tap" data-pop="kpi" data-more="${more}" role="button" tabindex="0"><b>${v}</b><span>${l}</span></div>`).join("")}</div>
      <div class="lab">What I found out</div>
      <ol class="finds">${p.finds.map(([h, x]) => `<li class="tap" data-pop="sec" role="button" tabindex="0"><h4>${h}</h4><p>${x}</p></li>`).join("")}</ol>
      <div class="pdf">${link(p.file, "The whole paper ↗", "go")}<span class="lab">PDF, ${p.pages} pages</span></div>
      ${num(n + 3, p.label)}
    </div>`,
  ];
};

const APPS = {
  ps: `<svg viewBox="0 0 120 120" role="img" aria-label="Photoshop"><rect width="120" height="120" rx="27" fill="#001e36"/><text x="60" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="56" fill="#31a8ff">Ps</text></svg>`,
  ai: `<svg viewBox="0 0 120 120" role="img" aria-label="Illustrator"><rect width="120" height="120" rx="27" fill="#330000"/><text x="60" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="56" fill="#ff9a00">Ai</text></svg>`,
  figma: `<svg viewBox="0 0 120 120" role="img" aria-label="Figma"><rect width="120" height="120" rx="27" fill="#1e1e1e"/><g transform="translate(33 19.5) scale(1.35)"><path fill="#f24e1e" d="M10 0h10v20H10A10 10 0 0 1 10 0z"/><path fill="#ff7262" d="M20 0h10a10 10 0 0 1 0 20H20z"/><path fill="#a259ff" d="M10 20h10v20H10a10 10 0 0 1 0-20z"/><circle fill="#1abcfe" cx="30" cy="30" r="10"/><path fill="#0acf83" d="M10 40h10v10a10 10 0 1 1-10-10z"/></g></svg>`,
  capcut: `<svg viewBox="0 0 120 120" role="img" aria-label="CapCut"><rect width="120" height="120" rx="27" fill="#000"/><g fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M96 38 L36 70 V78 Q36 84 42 84 H72 Q78 84 78 78 V75"/><path d="M96 82 L36 50 V42 Q36 36 42 36 H72 Q78 36 78 42 V45"/></g></svg>`,
};
const app = (key, name, note) => `<li>${APPS[key]}<b>${name}</b><span class="type">${note}</span></li>`;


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


/* ---- Six magazines on a rail ----
   Every magazine has the same masthead in its own colour, like a stack of fashion issues:
   a cover, four pages inside and a back cover. Odd pages are left-hand pages.          */

/* the cover of one magazine: a photo, the masthead and the cover lines */
const COVER = (m) => `<div class="pg vcover c-${m.key}">
    <img class="full" src="${m.img}" style="object-position:${m.pos}" alt="${m.alt}" draggable="false" />
    <div class="v-shade" aria-hidden="true"></div>
    <h2 class="v-mast" aria-label="Lolo">LOLO</h2>
    <div class="v-date"><span>${m.kicker}</span><span>Winter 2026</span></div>
    <ul class="v-lines">${m.lines.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>
    <p class="v-big">${m.big}</p>
    <div class="v-foot">${BARCODE}<span>No. ${m.no}<br/>Leonie Manola Liechti</span></div>
  </div>`;

/* the back cover: where to go next */
const BACK = (m, next) => `<div class="pg vback c-${m.key}">
    <p class="lab">Lolo No. ${m.no} · ${m.name}</p>
    <div class="vb-next" data-mag="${next.key}" role="button" tabindex="0">
      <span class="lab">Next on the rail</span>
      <b>${next.name}</b>
      <span class="vb-go">Take it off the hanger →</span>
    </div>
    <button class="vb-rail" data-rail>← Back to the rail</button>
    <h2 class="v-mast" aria-hidden="true">LOLO</h2>
    <p class="lab vb-colo">© 2026 Leonie Manola Liechti · Zürich, Barcelona</p>
  </div>`;

/* ---------- the pages inside ---------- */
const P = {
  about: `<div class="pg flow hello">
    <div class="lab">About me</div>
    <h2>Hello, I'm Leonie.</h2>
    <p class="dek">Lolo for short. I grew up in Zürich, and I study Business Design at IED Barcelona.</p>
    <dl class="me">
      <div><dt>From</dt><dd>Zürich, Switzerland</dd></div>
      <div><dt>Studies</dt><dd>Business Design, IED Barcelona</dd></div>
      <div><dt>Good at</dt><dd>Research, strategy and marketing plans</dd></div>
      <div><dt>Off duty</dt><dd>Graffiti, surfing and riding</dd></div>
    </dl>
    <div class="cols">
      <p>Six magazines hang on this rail. Four are school projects from this year: a street art project for the neighbourhood of Gràcia, two brands that innovate in very different ways, the future of the running shoe brand On, and a close look at Adidas online.</p>
      <p>Looking back, all four come back to the same thing: people, and the communities they build. Each one gives you the story in short, the numbers that matter and what I found out.</p>
      <p>Outside school I paint. The art has a magazine of its own.</p>
    </div>
    ${STAR}
    ${num(1, "About me")}
  </div>`,

  rail: `<div class="pg flow contents">
    <div class="lab">On the rail</div>
    <h2>Six<br/>issues</h2>
    <ol>
      <li data-mag="me"><b>00</b><span>About me and skills<small>You are reading it</small></span></li>
      <li data-mag="gracia"><b>01</b><span>Letters from Juliet<small>Street Art Gràcia</small></span></li>
      <li data-mag="innov"><b>02</b><span>Nude Project × Ganni<small>Innovation and Marketing</small></span></li>
      <li data-mag="on"><b>03</b><span>On, the next run<small>Technology Evolution</small></span></li>
      <li data-mag="adidas"><b>04</b><span>Adidas, think smaller<small>Digital Marketing</small></span></li>
      <li data-mag="art"><b>05</b><span>The art<small>Gallery</small></span></li>
    </ol>
    ${num(2, "On the rail")}
  </div>`,

  skills: `<div class="pg flow skills">
    <div class="lab">Skills</div>
    <h2>Methods<br/>and tools</h2>
    <ul class="methods">
      <li class="tap" data-pop="method" data-text="Start with people: listen, define the problem, sketch, test on the street and improve. That is how Letters from Juliet came about." role="button" tabindex="0">Design thinking <span aria-hidden="true">+</span></li><li class="tap" data-pop="method" data-text="Talking to locals and students in Gràcia, young and old, to find out what they really think of street art." role="button" tabindex="0">Interviews and field research <span aria-hidden="true">+</span></li><li class="tap" data-pop="method" data-text="Nine boxes that show how a brand creates value. I drew them before and after the innovation for Nude Project and Ganni, and for On and Adidas." role="button" tabindex="0">Business Model Canvas <span aria-hidden="true">+</span></li><li class="tap" data-pop="method" data-text="Emma, the law student, and Giuliano, the football player, for Ganni; the fashionista and the performance athlete for Adidas." role="button" tabindex="0">Personas and segmentation <span aria-hidden="true">+</span></li><li class="tap" data-pop="method" data-text="Signals from inside and outside an industry, mapped by time horizon. Smart insoles, 3D scans and running clubs for On." role="button" tabindex="0">Trends and signals <span aria-hidden="true">+</span></li><li class="tap" data-pop="method" data-text="Objectives, product, price, place and promotion, strategies for awareness, acquisition, service and loyalty, and a timetable. Written for Ganni's cycora." role="button" tabindex="0">Marketing plans and the four Ps <span aria-hidden="true">+</span></li>
    </ul>
    <ul class="apps">
      ${app("figma", "Figma", "the favourite")}
      ${app("ps", "Photoshop", "Adobe")}
      ${app("ai", "Illustrator", "Adobe")}
      ${app("capcut", "CapCut", "for video")}
    </ul>
    ${num(3, "Skills")}
  </div>`,

  write: `<div class="pg flow write">
    <div class="lab">Contact</div>
    <h2>Write<br/>to me</h2>
    <p class="dek">For a project, an internship or just a hello.</p>
    <div class="lines">
      ${link(ART_SITE + "/contact", "<span class='lab'>Write</span>Contact form ↗")}
      ${link("https://instagram.com/" + INSTAGRAM, "<span class='lab'>Instagram</span>@" + INSTAGRAM + " ↗")}
      ${link(ART_SITE, "<span class='lab'>Art</span>leonie-manola-art.com ↗")}
    </div>
    ${num(4, "Contact")}
  </div>`,

  /* the graffiti leopard as a riso poster. Move the mouse over it. */
  poster: `<div class="pg cover poster">
    <svg class="pstar" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3 L61.5 37 L97 38 L68.5 59.5 L79 95 L50 74 L21 95 L31.5 59.5 L3 38 L38.5 37 Z"/></svg>
    <img class="cat" src="assets/img/leopard-cut.png" alt="Graffiti stencil of a roaring leopard" draggable="false" />
    <div class="grain" aria-hidden="true"></div>
    <i class="reg h" aria-hidden="true"></i><i class="reg v" aria-hidden="true"></i><i class="frame" aria-hidden="true"></i>
    <h2 class="word" aria-label="lolo"><span>l</span><span>o</span><span>l</span><span>o</span><span>.</span></h2>
    <ul class="lines-c">
      <li><b>The art</b></li><li>Walls</li><li>Canvas</li><li>Posters</li><li>Stencils</li><li>A little glitter</li>
    </ul>
    <p class="info">Gallery<br/>No. 5<br/>Leonie<br/>Manola<br/>Liechti<br/>Winter<br/>2026</p>
  </div>`,

  eye: `<div class="pg photo">${full("assets/img/lolo-eye.jpg", "Close-up of an eye", "bw")}
    <p class="over">‘I need to<br/>soak up<br/>ideas and<br/>new things.<br/>You don’t<br/>get that by<br/>staying in<br/>a bubble<br/>all day’</p>
    <div class="by">A$AP Rocky</div>
  </div>`,

  /* the art, in the style of leonie-manola-art.com, with the videos from it */
  galL: `<div class="pg gal gal-l">
    <div class="g-top"><b>● Leonie Manola Liechti</b><span>Graffiti artist<br/>Student at IED Barcelona<br/>Walls. Canvas. Posters.</span></div>
    <div class="g-hero">
      <video src="assets/video/wall.mp4" poster="assets/video/wall.jpg" muted loop playsinline preload="none" aria-label="Video: painting a wall in Barcelona"></video>
      <h2>Gallery</h2>
      <button class="g-sound" data-play="sound" aria-pressed="false"><i></i><span>Sound off</span></button>
    </div>
    <div class="g-strip" aria-hidden="true"><span>${"Gallery / ".repeat(12)}</span><span>${"Gallery / ".repeat(12)}</span></div>
    <p class="g-intro">On the weekends I paint: spray paint, stencils, collage and a little glitter. Every canvas is an original, signed and painted by hand, on walls, canvas and posters.</p>
    <figure class="g-clip">
      <video src="assets/video/atelier.mp4" poster="assets/video/atelier.jpg" muted loop playsinline preload="none" aria-label="Video: painting a wall with a friend"></video>
      <figcaption><b>/ Painting day</b><span>[ Video ]</span></figcaption>
    </figure>
    <div class="g-foot"><span>© 2026 Leonie Manola Liechti</span><span>3</span></div>
  </div>`,

  galR: `<div class="pg gal gal-r" data-cat="all">
    <div class="g-chips" role="group" aria-label="Filter the paintings">
      <button data-play="cat" data-cat="all" aria-pressed="true">All</button><button data-play="cat" data-cat="acrylic" aria-pressed="false">Acrylic</button><button data-play="cat" data-cat="stencil" aria-pressed="false">Stencil graffiti</button><button data-play="cat" data-cat="graffiti" aria-pressed="false">Graffiti</button>
    </div>
    <div class="g-works">
      <figure data-cat="acrylic" class="big"><img class="in-me" src="assets/img/art/le-tigreee.jpg" alt="Painting of a tiger on hot pink with the words Well hello. Go inside" role="button" tabindex="0" draggable="false" />
        <figcaption><b>/ Le tigreee</b><span>[ Acrylic ]</span><small>120 × 140 cm · 2025</small></figcaption></figure>
      <figure data-cat="stencil"><img class="in-me" src="assets/img/art/shaka.jpg" alt="Painting of a surfer above a white wave. Go inside" role="button" tabindex="0" draggable="false" />
        <figcaption><b>/ Shaka</b><span>[ Stencil graffiti ]</span></figcaption></figure>
      <figure data-cat="graffiti"><img class="in-me" src="assets/img/art/free-spirit.jpg" alt="Pink painting of a surfer with the words Free Spirit. Go inside" role="button" tabindex="0" draggable="false" />
        <figcaption><b>/ Free spirit</b><span>[ Graffiti ]</span><small class="sold">Sold</small></figcaption></figure>
    </div>
    <div class="g-cta">${link(ART_SITE + "/contact", "Interested in a painting? Contact me →", "g-btn")}${link(ART_SITE + "/portfolio", "All paintings ↗", "g-all")}</div>
    <div class="g-foot"><span>leonie-manola-art.com</span><span>4</span></div>
  </div>`,
};

/* ---------- the six magazines, in the order they hang ---------- */
const MAGS = [
  { key: "me", no: "00", name: "About me and skills", kicker: "The people issue",
    img: "assets/img/lolo-eye.jpg", pos: "50% 60%", alt: "Close-up of a grey-green eye",
    big: "Hello,<br/><i>I'm Leonie</i>",
    lines: [["Business Design", "A student from Zürich at IED Barcelona"], ["Methods", "From street interviews to marketing plans"], ["Write to me", "For a project or an internship"]],
    inside: () => [P.about, P.rail, P.skills, P.write] },
  { key: "gracia", no: "01", name: "Letters from Juliet", kicker: "Street Art Gràcia",
    img: PROJECTS[0].opener.src, pos: "50% 62%", alt: PROJECTS[0].opener.alt,
    big: "Letters<br/><i>from Juliet</i>",
    lines: [["Gràcia", "Street art that young and old both read as art"], ["1–2", "people knew IED. That changed the brief"], ["Posters", "Temporary, kind to the walls"]],
    inside: () => feature(0, 1) },
  { key: "innov", no: "02", name: "Nude Project × Ganni", kicker: "Innovation and Marketing",
    img: PROJECTS[1].opener.src, pos: "50% 50%", alt: PROJECTS[1].opener.alt,
    big: "Nude Project<br/><i>× Ganni</i>",
    lines: [["€600", "to start Nude Project in 2019"], ["98%", "of recycled polyester is bottles"], ["Cycora", "Ganni's fabric from old clothes"]],
    inside: () => feature(1, 1) },
  { key: "on", no: "03", name: "On, the next run", kicker: "Technology Evolution",
    img: "assets/img/projects/on/runner.jpg", pos: "64% 50%", alt: "A runner in On shoes, crouched at the start",
    big: "On,<br/><i>the next run</i>",
    lines: [["4 eras", "of the running shoe"], ["&lt;3 kg", "carbon per shoe, the goal"], ["Personal", "The future of running"]],
    inside: () => feature(2, 1) },
  { key: "adidas", no: "04", name: "Adidas, think smaller", kicker: "Digital Marketing",
    img: PROJECTS[3].opener.src, pos: "50% 70%", alt: PROJECTS[3].opener.alt,
    big: "Adidas,<br/><i>think smaller</i>",
    lines: [["38.98M", "US visitors in November 2025"], ["1.4%", "of those who add to cart buy"], ["Real people", "What Nude Project does better"]],
    inside: () => feature(3, 1) },
  { key: "art", no: "05", name: "The art", kicker: "The art issue",
    img: "assets/img/art/le-tigreee.jpg", pos: "50% 100%", alt: "Le tigreee, a painting of a tiger on hot pink",
    big: "The<br/><i>gallery</i>",
    lines: [["Le tigreee", "Acrylic, 120 × 140 cm"], ["Walls", "Painting days in Barcelona, on video"]],
    inside: () => [P.poster, P.eye, P.galL, P.galR] },
];

/* Every sentence gets its own span, so it can light up while you read it. */
const sentences = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html;
  t.content.querySelectorAll(".cols p, .dek").forEach((p) => {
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
  return t.innerHTML;
};
MAGS.forEach((m, i) => {
  m.cover = COVER(m);
  m.pages = [m.cover, ...m.inside(), BACK(m, MAGS[(i + 1) % MAGS.length])].map(sentences);
});

/* the pages of the magazine that is open; the flipbook reads this */
const PAGES = [];
