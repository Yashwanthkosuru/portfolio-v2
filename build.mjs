import { house, skyline, prizes, mail, headphones } from "./sprites.mjs";
import { cpSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { stories } from "./stories.mjs";
cpSync("assets", "dist", { recursive: true });
import { strip } from "./world.mjs";
writeFileSync("dist/guide.svg", strip);
const email = "kosuruyashwanth@gmail.com";
const contact = `<a href="mailto:${email}">${email}</a>`;
const jobs =
  "<h3>Full Stack Developer (Consultant)</h3><small>iGA Bahrain · Client engagement<br>May 2025 – Present</small><p>I own two services in a government modernisation programme and contribute across six others. My work ranges from Oracle migrations and GraphQL resolvers to Angular and React screens. I also mentor one junior developer.</p><h3>Digital Specialist Engineer</h3><small>Infosys<br>Sep 2021 – Apr 2025</small><p>I built telecom services in Java and Spring Boot and worked on federated GraphQL for e-commerce. I led a three-person development team, reviewed changes and presented our work to clients each sprint.</p>";
const extra =
  "<h3>Recognition &amp; training</h3><p>Rookie of the Year at Infosys. Recognised for cutting deployment time by 20% through Jenkins pipeline improvements.</p><p>Infosys Certified Java Developer and Spring Boot Developer · Salesforce Certified AI Associate</p><p>B.Tech in Electronics and Communication Engineering, Raghu Engineering College, 2021</p>";
import { icon, paths } from "./graphics.mjs";
const socials = `<a href="https://www.linkedin.com/in/yashwanth-a-kosuru/">LinkedIn</a><a href="https://github.com/Yashwanthkosuru">GitHub</a>`;
const nav = `<header id="top" class="wrap"><a class="logo" href="index.html" aria-label="Yashwanth A Kosuru home"><img src="mark.svg" width="42" height="40" alt="">Yashwanth A Kosuru</a><nav aria-label="Main"><a href="index.html#work">Work</a><a href="index.html#systems">Stack</a><a href="index.html#about">Journey</a><a href="index.html#late">About</a><a href="#contact">Contact</a></nav><button class="theme js" aria-label="Switch to Daybreak">☀</button><a class="cv" href="Yashwanth_AK_Resume.pdf" download>CV ${icon("down")}</a></header>`;
const letter = `<div class="wrap correspondence"><details class="letter js"><summary>Write a message · Preview</summary>
<form class="note" method="post">
<p id="availability">Preview only · Sending is disabled. Reach me directly at ${contact}.</p>
<label>Name<input autocomplete="name" name="from_name" required maxlength="90" pattern=".*[^ ].*"></label>
<label>Email<input type="email" name="from_email" required autocomplete="email" maxlength="254"></label>
<label>Organisation (optional)<input name="company" autocomplete="organization" maxlength="120"></label>
<label>Subject<input name="subject" required maxlength="140" pattern=".*[^ ].*"></label>
<label class="wide">Message<textarea name="message" rows="4" maxlength="3000" required></textarea></label>
<input name="website" hidden tabindex="-1" autocomplete="off" aria-label="Leave blank">
<button type="submit" disabled class="button" aria-describedby="availability">Send message</button><p class="notice" role="status"></p></form></details>
<div class="bye"><i class="guide" aria-hidden="true"></i><span>Thanks for stopping by. See you around!</span></div></div>`;
const footer = `<footer id="contact"><div class="horizon">${skyline}</div><div class="wrap"><div><small>Open to relocation in Europe</small><h2>${mail} Let’s talk<span>.</span></h2><p>I’m looking for senior backend and full stack roles. Send me a little about your team and the problem you’re solving.</p></div><div class="reach"><div>${icon("mail")} ${contact} <button class="copy js" aria-label="Copy email address">${icon("copy")}</button></div><output></output><nav aria-label="Social profiles">${socials}<a href="Yashwanth_AK_Resume.pdf" download>Download CV ↓</a></nav></div></div>${letter}<div class="wrap end">Yashwanth A Kosuru · Manama, Bahrain<a href="#top">Back to top ↑</a></div></footer>`;
/** @param {string} file @param {string} title @param {string} desc @param {string} body */
function page(file, title, desc, body) {
  writeFileSync(
    `dist/${file}.html`,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} — Yashwanth A Kosuru</title><meta name="description" content="${desc}"><meta property="og:title" content="${title} — Yashwanth A Kosuru"><meta property="og:description" content="${desc}"><meta property="og:type" content="${file === "index" ? "website" : "article"}"><meta name="theme-color" content="#090a20"><link rel="icon" href="mark.svg"><script src="theme.js"></script><link rel="stylesheet" href="site.css"><link rel="stylesheet" href="night.css"><link rel="stylesheet" href="polish.css"><link rel="stylesheet" href="refine.css"><script defer src="studio.js"></script></head><body><a class="skip" href="#main">Skip to content</a>${nav}<main id="main">${body}</main>${footer}</body></html>`,
  );
}
const route = `<section class="passage" id="about"><div class="wrap"><small class="eyebrow">03 / Experience</small><h2>How I got here<span>.</span></h2>
<div class="crossing"><div class="canal"><div class="water"><img src="room-1.webp" width="764" height="508" loading="lazy" alt="The developer pauses on a bridge in the fictional town."><div class="milestone" aria-hidden="true"><span>⌁</span><b>01 / Electronics lab</b></div><div class="lamps"></div><i class="ripples"></i></div><div class="pass js" aria-live="polite"></div><div class="waypoints js" role="group" aria-label="Career milestones"><button aria-pressed="true">2021</button><button aria-pressed="false">Infosys</button><button aria-pressed="false">iGA</button></div></div>
<div class="stops" aria-live="polite"><div><small>2021 · Raghu Engineering College</small><h3>From circuits to software</h3><p>I graduated in electronics and communication engineering. My first professional software role took me into telecom and e-commerce.</p></div>
<div><small>Sep 2021 – Apr 2025 · Infosys</small><h3>Digital Specialist Engineer</h3><p>I led a three-person development team, worked with the architect on design reviews and presented our work to clients each sprint. I designed a GraphQL authorisation service and investigated production failures.</p></div>
<div><small>May 2025 – Present · iGA Bahrain</small><h3>Full Stack Developer (Consultant)</h3><p>On this client engagement I own two services end to end, from database migration and API design to web interfaces and production troubleshooting. I also mentor one junior developer.</p></div><a href="#shelf">View awards and certifications ↓</a></div></div></div></section>`;
const hobbies = `<section id="late"><div class="wrap downtime"><div><small class="eyebrow">05 / After hours</small><h2>When the laptop closes<span>.</span></h2><p>I like a good game, an anime series or a movie. Sometimes I put on music and slow down for the evening.</p><p>My favourite part of this little room is the picture on the wall. It leads to two things I love together, beaches and sunsets.</p>
<p class="languages">Telugu · Native<br>English · Professional proficiency<br>Hindi · Proficient</p><button class="postcard js">Step into the sunset ${icon("arrow")}</button></div>
<div class="nook"><div class="den"><img width="764" height="508" loading="lazy" src="room-2.webp" alt="Cosy room with a record player, game controller and sunset painting"><img class="shore" width="764" height="508" loading="lazy" src="room-3.webp" alt="The same character watching the sun set on a quiet beach"><button class="painting js" aria-label="Open the beach painting">${icon("plus")}</button>
<div class="toys js">${["Change the TV channel", "Spin the record", "Pick up the controller"].map((name, i) => `<button aria-label="${name}" aria-pressed="false"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${["M2 5H22V18H2Z M8 21H16 M12 18V21", "M9 17V6L20 3V15 M9 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M20 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0", "M5 6H19L22 18H18L15 15H9L6 18H2Z M6 11H11 M8.5 8.5V13.5 M15 12H17 M17 9H19"][i]}"/></svg></button>`).join("")}<i class="tv"></i><i class="record"></i></div></div>
<div class="tune js" role="status">Try the TV, record, game or painting</div></div></div></section>`;
const air = `<div aria-hidden="true" class="air">${Array.from({ length: 24 }, (_, i) => `<i style="left:${14 + ((i * 31) % 68)}%;top:${(i * 7) % 19}%;animation-delay:-${i * 0.17}s"></i>`).join("")}</div><span class="lamp"></span>`;

const hero = `<section class="hero"><div class="wrap intro"><div class="hello"><i class="guide" aria-hidden="true"></i><span>Hey! Welcome to my corner of the internet.</span></div><small><i></i> Backend &amp; full stack engineer</small><h1>Yashwanth<br><span>A Kosuru</span><em>.</em></h1><p>For 5+ years I’ve built APIs and the screens they power. I design backend services, from Java and Node.js architecture to production support.</p>
<div class="actions"><a class="button" href="#work">Explore work ${icon("down")}</a><a href="#contact">Get in touch ${icon("arrow")}</a></div>
<div class="place">${icon("pin")} Manama, Bahrain <b>/</b> Open to European relocation</div><button class="weather js">Pause ambience</button></div><div class="scene">
<img src="room-0.webp" width="764" height="508" fetchpriority="high" alt="Pixel illustration of a late-night desk above a fictional European town">${air}<i class="steam"></i>
<a class="spot monitor" href="#compare" aria-label="Try YBuy · product discovery">${icon("plus")}</a>
</div></section>`;
const lab = `<div class="lab" id="compare" tabindex="-1" role="region" aria-label="Illustrative product discovery" data-choice="0"><div class="labtop"><strong>Y<span>Buy</span></strong><small>Illustrative demo</small></div><label class="category js">Shopping for<select aria-label="Product category"><option>Headphones</option><option>Cameras</option></select></label><div class="product">${headphones}<svg aria-hidden="true" class="camera" viewBox="0 0 32 26" shape-rendering="crispEdges"><path fill="#150f32" d="M1 6H9V3H21V6H31V24H1Z"/><path fill="#ec8748" d="M3 8H29V21H3Z"/><path fill="#ffda88" d="M4 9H9V11H4ZM23 10H28V12H23Z"/><circle cx="16" cy="15" r="8" fill="#372758"/><circle cx="16" cy="15" r="5" fill="#867be0"/><path d="M14 12h3v2h-3Z" fill="white"/></svg><div><small>Top pick</small><h3 data-model>Range</h3><b data-price>€120</b><p data-spec>48 h battery · 280 g</p></div></div>
<div class="chooser"><b>What matters most?</b><div class="switch js" role="group" aria-label="Choose a headphone priority"><button aria-pressed="true">Battery</button><button aria-pressed="false">Weight</button><button aria-pressed="false">Price</button></div>
<label class="bonus js"><input type="checkbox"> <span>Bonus for staying under €130</span></label><p data-why aria-live="polite">Range lasts 18 hours longer than Air, but weighs 100 g more.</p><div class="ranking js" role="group" aria-live="polite" aria-label="Ranked by priority"></div></div>
</div>`;
const chart = `<div class="chart" id="timing" tabindex="-1"><small>Listing API · Response time</small><strong>~75% <span>less time</span></strong><div class="bars"><div>Before <b>40+ s</b></div><div>After <b>~10 s</b></div></div><small>Seconds / 40 s baseline</small><details><summary>What changed in SQL? ${icon("plus")}</summary><p>Switching to an inner join can drop a row with no match. I only changed joins when a match was required, then reduced the columns fetched and indexed the lookups.</p></details></div>`;
const flows = [
  [
    "migration",
    "Java services",
    "Rewrite",
    "GraphQL on AWS",
    "I owned two of eight services and helped migrate the other six. We shipped in phases, starting with the largest.",
  ],
  [
    "federation",
    "Request",
    "Token check",
    "Subgraphs",
    "I designed and built the production co-processor for central token validation. The challenge was keeping a shared check current without slowing every request.",
  ],
  [
    "orders",
    "Failed order",
    "Kafka",
    "Retry",
    "I implemented retries for failed telecom orders. Circuit breakers protected callers, while Kafka handled recovery separately.",
  ],
];
/** @param {number} i */
function flow(i) {
  return `<div class="flow"><small>${i === 0 ? "Before → migration → after" : "Conceptual flow"}</small><div class="chain">${flows[
    i
  ]
    .slice(1, 4)
    .map(
      (x, j) =>
        `<div>${icon(
          /** @type {const} */ ([
            ["brackets", "arrow", "cloud"],
            ["screen", "shield", "graph"],
            ["order", "queue", "retry"],
          ])[i][j],
        )}<b>${x}</b></div>`,
    )
    .join("")}</div><p>${flows[i][4]}</p></div>`;
}
const work = `<section class="work light" id="work"><div class="wrap"><small class="eyebrow">01 / At the workbench</small><h2>Selected work<span>.</span></h2>
<div class="feature">${lab}<div class="copyblock"><small>Personal project · YBuy</small><h3>YBuy · From preferences to a shortlist</h3><p>I built YBuy end to end for any product category. It asks different questions for each one, checks PostgreSQL first and uses AI to fill gaps. My code scores the fit and explains the ranking.</p><p>Choose a category, then change a priority to rerank three fictional products. This demo runs locally.</p><a href="ybuy.html">Explore YBuy ${icon("arrow")}</a></div></div>
<div class="feature reverse">${chart}<div class="copyblock"><small>GraphQL · Listing API</small><h3>Finding 30 seconds in a slow query.</h3><p>In test, the listing worked. At production scale it timed out. I narrowed the data returned, changed joins where safe and added indexes without breaking reporting.</p><a href="listing.html">Follow the optimisation ${icon("arrow")}</a></div></div>
<div class="eng"><div><small>Production systems</small><h3>Behind the screens.</h3><p>Three problems I’ve worked on, from migrating government workflows to recovering failed orders.</p><div class="shortcuts"><a href="migration.html">Migration ↗</a><a href="federation.html">GraphQL ↗</a><a href="orders.html">Orders ↗</a></div></div><div class="projects">${flows.map(([id], i) => `<details ${i === 0 ? "open" : ""}><summary>${["Serverless migration", "Federated GraphQL", "Event-driven orders"][i]}${icon("plus")}</summary>${flow(i)}<a href="${id}.html">Explore the case ${icon("arrow")}</a></details>`).join("")}</div></div></div></section>`;
const stack = `<section id="systems"><div class="wrap"><small class="eyebrow">02 / The service district</small><h2>Follow a request<span>.</span></h2><p>Java, Spring Boot, Node.js, GraphQL, PostgreSQL and AWS. Choose a building to see how I’ve used each layer across different systems.</p>
<div class="track js"><i class="guide" aria-hidden="true"></i>${paths.map((p, i) => `<button aria-pressed="${!i}" data-step="${i}">${house(i)}<b>${p[1]}</b></button>`).join("")}</div>
<div class="layers" aria-live="polite">${paths.map((p, i) => `<div class="layer"><div><small>0${i + 1} / ${p[1]}</small><h3>${p[2]}</h3></div><p>${p[3]}</p></div>`).join("")}</div><div class="toolbox"><p><strong>Across the stack</strong> Java, Spring Boot, Node.js, TypeScript, GraphQL, React and Angular. I use PostgreSQL and Redis for data, AWS Lambda and GCP for cloud workloads, and Kafka and SQS for messaging.</p><p><strong>Shipping and operating</strong> Jenkins, GitHub Actions, Docker and Kubernetes for delivery. JUnit, Jest and OpenTelemetry for tests and tracing.</p><p><strong>AI in my workflow</strong> I use ChatGPT, Claude and GitHub Copilot to trace unfamiliar code, compare approaches, draft tests and debug SQL. I keep sensitive material out of prompts, review the changes and verify them with tests.</p></div></div></section>`;
const about = `<section id="shelf"><div class="wrap"><div class="awards"><div><small class="eyebrow">04 / Recognition</small><h2>On my shelf<span>.</span></h2><p>Rookie of the Year at Infosys, recognition for reducing Jenkins deployment time by 20%, and a few of the appreciation badges I’ve received.</p><div class="badges">${["Learning", "Rising", "Tower"].map((x, i) => `<img loading="lazy" src="${x}.webp" width="86" height="86" alt="${["Learning Champ", "Rising Star", "Tower of the Team"][i]}">`).join("")}</div><h3>Certifications</h3><p>Infosys Certified Java Developer<br>Infosys Certified Spring Boot Developer<br>Salesforce Certified AI Associate</p></div>
<div class="gallery"><div class="switch js" role="group" aria-label="Recognition gallery">${["Rookie", "Delivery", "Team"].map((x, i) => `<button aria-pressed="${!i}">${prizes[i]}<span>${x}</span></button>`).join("")}</div><div aria-live="polite">${["trophy", "glory", "insta"].map((x, i) => `<figure><img loading="lazy" src="${x}.webp" alt="${["Gold star trophy on my Rookie of the Year certificate", "Glory Awards certificate of appreciation, excerpt", "Insta Awards certificate of appreciation, excerpt"][i]}"><figcaption>${["Rookie of the Year · Infosys", "Glory Awards · Delivery excellence", "Insta Awards · Team contribution"][i]}</figcaption></figure>`).join("")}</div></div></div></div></section>`;
page(
  "index",
  "Backend &amp; full stack engineer",
  "Backend and full stack work from Manama, Bahrain. Explore YBuy, cloud modernisation and GraphQL systems.",
  hero + work + stack + route + about + hobbies,
);
stories.forEach(([id, tag, name, tools, intro, ...parts], i) => {
  const previous = stories[(i + stories.length - 1) % stories.length];
  const ownership = [
    "I reworked the SQL behind a listing API and contributed to schema changes. The observed milestone was about 10 seconds, down from over 40.",
    "I owned two services through design, testing and release support. I contributed to six others in a team migration.",
    "I designed and shipped the co-processor and owned two subgraphs. The wider federation migration was a team effort.",
    "I implemented synchronous fallbacks and asynchronous retries. The two paths protect different parts of the order lifecycle.",
    "I built the questionnaire, retrieval pipeline, scoring and interface. The source repository is private. The demo uses fictional data.",
  ][i];
  const next = stories[(i + 1) % stories.length];
  page(
    id,
    name,
    intro,
    `<article><div class="wrap case"><div><a href="index.html#work">← All work</a><div class="filemark">${house([2, 3, 1, 3, 0][i])} <b>Field notes / 0${i + 1}</b></div><small>${tag}</small><h1>${name}</h1><p>${intro}</p><small>${tools}</small></div><div>${i === 4 ? lab : i === 0 ? chart : flow(i - 1)}${i === 3 ? '<div class="lanes"><p>Request → Circuit breaker → Response or fallback</p><p>Failed order → Kafka → Retry</p></div>' : ""}</div></div>
<div class="light"><div class="reading"><div class="ownership"><small>My contribution</small><p>${ownership}</p></div>${parts
      .map((part, n) => {
        const [title, p] = part.split("|");
        return `<section><small>${["01 / Design decision", "02 / Implementation", "03 / Outcome and lessons"][n]}</small><h2>${title}</h2><p>${p}</p></section>`;
      })
      .join(
        "",
      )}<nav class="turn" aria-label="Projects"><a href="${previous[0]}.html" aria-label="Previous project · ${previous[2]}">← Previous</a><a href="index.html#work">All work</a><a href="${next[0]}.html" class="next" aria-label="Next project · ${next[2]}">Next →</a></nav></div></div></article>`,
  );
});
page(
  "404",
  "Page missing",
  "Return to the portfolio.",
  '<div class="wrap"><h1>Page missing</h1><a class="button" href="index.html">Return home</a></div>',
);

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const pdf = await browser.newPage();
await pdf.setContent(
  `<style>body{font:11pt/1.36 Arial;color:#172232;margin:42px}h1,h2,a{color:#163eb9}h1,h2,h3,p{margin:9px 0}h2{font-size:14pt;border-bottom:1px solid}small{font-size:10pt}h3{font-size:12pt}</style><h1>Atchuth Yashwanth Kosuru</h1><b>Software Engineer · Backend & Full Stack · 5+ years</b><p>Manama, Bahrain · Open to European relocation<br>${contact} · ${socials.replace("</a><a", "</a> · <a")}</p><h2>Experience</h2>${jobs}<h2>Selected contributions</h2><p><b>iGA</b> · Cut listing API response time from 40+ seconds to about 10 through query changes, indexes and schema improvements. Migrated Java services to Node.js on AWS Lambda, using PostgreSQL, GraphQL and SQS.</p><p><b>Infosys</b> · Independently designed and implemented a production GraphQL authorisation co-processor. Owned two subgraphs. Implemented Kafka retries for telecom orders and deployed microservices to EKS.</p><p><b>YBuy · Personal</b> · Built a React and Node.js product discovery tool using PostgreSQL and OpenAI, with application-owned ranking and explanations.</p><h2>Tools and education</h2><p>Java, TypeScript, JavaScript, SQL, Python (scripting), AWS, GCP, Docker, Kubernetes, GitHub Actions, Jest, JUnit, OpenTelemetry</p>${extra}`,
);
await pdf.pdf({ path: "dist/Yashwanth_AK_Resume.pdf", format: "A4", tagged: true });
import { pathToFileURL } from "node:url";
const card = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: "reduce",
});
await card.goto(pathToFileURL("dist/index.html").href);
await card.addStyleTag({
  content:
    "header,.hello,.actions,.place,.weather,.spot,.intro p,main>section:not(:first-child),footer{display:none!important}.hero,.intro{height:630px!important;min-height:0!important;padding:0!important}.intro{display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.scene{width:940px!important;right:-170px!important}.intro h1{font-size:83px!important}",
});
await card.evaluate(() => document.fonts.ready);
await card.screenshot({ path: "dist/share.jpg", quality: 91 });
writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /\n");
await browser.close();
