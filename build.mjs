import { house, skyline, prizes, mail } from "./sprites.mjs";
import { cpSync, writeFileSync, readFileSync } from "node:fs";

import knowledge from "./lib/portfolio.cjs";
writeFileSync(
  "dist/topics.js",
  `const publicTopics=${JSON.stringify(knowledge.topics)};const findTopics=${knowledge.retrieve.toString()};`,
);
import { stories } from "./stories.mjs";
cpSync("assets", "dist", { recursive: true });
import { strip } from "./world.mjs";
writeFileSync("dist/guide.svg", strip);
const interests = JSON.parse(readFileSync("interests.json", "utf8"));
if (
  interests.playlist &&
  (!interests.playlist.startsWith("https://") ||
    new URL(interests.playlist).username ||
    new URL(interests.playlist).password)
)
  throw Error("Provide a public HTTPS playlist URL");
writeFileSync(
  "dist/interests.js",
  `window.portfolioInterests=${JSON.stringify(interests)}`,
);
const email = "kosuruyashwanth@gmail.com";
const contact = `<a href="mailto:${email}">${email}</a>`;
import { icon } from "./graphics.mjs";
const socials = `<a href="https://www.linkedin.com/in/yashwanth-a-kosuru/">LinkedIn</a><a href="https://github.com/Yashwanthkosuru">GitHub</a>`;
const nav = `<header id="masthead" class="wrap"><a class="logo" href="index.html" aria-label="Yashwanth A Kosuru home"><img src="mark.svg" width="42" height="40" alt="">Yashwanth A Kosuru</a><nav aria-label="Main"><a href="index.html#work">Work</a><a href="index.html#systems">Stack</a><a href="index.html#about">Journey</a><a href="index.html#late">About</a><a href="#contact">Contact</a></nav><button class="theme js" aria-label="Switch to Daybreak">☀</button><a class="cv" href="Yashwanth_AK_Resume.pdf" download>CV ${icon("down")}</a></header>`;
const letter = `<div class="wrap correspondence"><details class="letter js"><summary>Email me</summary>
<form class="note" method="post">
<p id="availability">Send your message directly to ${contact}.</p>
<fieldset disabled><label>Name (optional)<input autocomplete="name" name="from_name" maxlength="90"></label>
<label>Email<input type="email" name="from_email" required autocomplete="email" maxlength="254"></label>
<label>Organisation (optional)<input name="company" autocomplete="organization" maxlength="120"></label>
<label>Subject (optional)<input name="subject" maxlength="140"></label>
<label class="wide">Message<textarea name="message" rows="4" maxlength="3000" required></textarea></label>
<input name="website" hidden tabindex="-1" autocomplete="off" aria-label="Leave blank">
<button type="submit" disabled class="button" aria-describedby="availability">Send message</button></fieldset><p class="notice" role="status"></p></form></details>
<div class="bye"><i class="guide" aria-hidden="true"></i><span>Thanks for stopping by. See you around!</span></div></div>`;
const footer = `<footer id="contact"><div class="horizon">${skyline}</div><div class="wrap"><div><small>Open to relocation in Europe</small><h2>${mail} Let’s talk<span>.</span></h2><p>I’m looking for senior backend and full stack roles. Send me a little about your team and the problem you’re solving.</p></div><div class="reach"><div>${icon("mail")} ${contact} <button class="copy js" aria-label="Copy email address">${icon("copy")}</button></div><output></output><nav aria-label="Social profiles">${socials}<a href="Yashwanth_AK_Resume.pdf" download>Download CV ↓</a></nav></div></div>${letter}<div class="wrap end">Yashwanth A Kosuru · Manama, Bahrain<a href="#top">Back to top ↑</a></div></footer>`;
/** @param {string} file @param {string} title @param {string} desc @param {string} body */
function page(file, title, desc, body) {
  writeFileSync(
    `dist/${file}.html`,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${file === "index" ? "Yashwanth A Kosuru | Backend &amp; Full Stack Engineer" : title + " | Yashwanth A Kosuru"}</title><meta name="description" content="${desc}"><meta property="og:title" content="${file === "index" ? "Yashwanth A Kosuru | Backend &amp; Full Stack Engineer" : title + " | Yashwanth A Kosuru"}"><meta property="og:description" content="${desc}"><meta property="og:type" content="${file === "index" ? "website" : "article"}"><meta name="theme-color" content="#090a20"><link rel="icon" href="mark.svg"><script src="theme.js"></script><link rel="stylesheet" href="site.css"><link rel="stylesheet" href="night.css"><link rel="stylesheet" href="polish.css"><link rel="stylesheet" href="refine.css"><link rel="stylesheet" href="world.css"><link rel="stylesheet" href="refinement.css"><link rel="stylesheet" href="final.css"><script defer src="tour.js"></script><script defer src="interests.js"></script><script defer src="studio.js"></script></head><body id="top"><a class="skip" href="#main">Skip to content</a>${nav}<main id="main">${body}</main>${footer}<div class="hello companion"><button type="button" class="friend js" aria-label="Ask Mini Yash" aria-haspopup="dialog" aria-controls="mini" aria-expanded="false"><i class="guide" aria-hidden="true"></i><b>Ask Mini Yash</b></button><span aria-hidden="true">Hey, I’m Mini Yash! Curious about my work? Ask me anything.</span></div><dialog id="mini" aria-labelledby="mini-title"><div class="head"><i class="guide" aria-hidden="true"></i><div><h2 id="mini-title">Mini Yash</h2><small>Portfolio guide · local FAQ</small></div><button class="minus" type="button" aria-label="Minimize conversation">−</button><button class="dismiss" aria-label="Close conversation and clear chat" type="button">×</button></div><div class="conversation" role="log" aria-label="Conversation"><p>I’m a guide to Yashwanth’s work. Ask about a project, his experience or where he’d like to work.</p></div><div class="ideas"></div><button type="button" class="reset-chat">Reset chat</button><form><label for="question">Your question</label><div><input id="question" maxlength="240" required autocomplete="off" placeholder="What did he build?"><button>Ask ↗</button></div></form><small class="privacy">Questions stay in this tab. Closing clears this chat.</small></dialog><script defer src="topics.js"></script>${file === "index" ? '<script defer src="district.js"></script><script defer src="window.js"></script>' : ""}<script defer src="mini.js"></script></body></html>`,
  );
}
const route = `<section class="passage" id="about"><div class="wrap"><small class="eyebrow">Experience</small><h2>How I got here<span>.</span></h2>
<div class="crossing"><div class="canal"><div class="career-art" role="img" aria-label="Electronics student testing a circuit in a fictional laboratory">${[0, 1, 2].map((i) => `<i aria-hidden="true" class="chapter chapter-${i}"></i>`).join("")}</div><div class="pass" aria-live="polite">Engineering graduation</div><div class="waypoints js" role="group" aria-label="Career milestones"><button aria-pressed="true"><i aria-hidden="true"></i>Graduation</button><button aria-pressed="false"><i aria-hidden="true"></i>Infosys</button><button aria-pressed="false"><i aria-hidden="true"></i>iGA</button></div><p class="fiction">Illustrated settings are fictional.</p></div>
<div class="stops" aria-live="polite"><div><small>2021 · Raghu Engineering College</small><h3>From circuits to software</h3><p>I graduated in electronics and communication engineering. My first professional software role took me into telecom and e-commerce.</p></div>
<div><small>Sep 2021 – Apr 2025 · Infosys</small><h3>Digital Specialist Engineer</h3><p>I led a three-person development team, worked with the architect on design reviews and presented our work to clients each sprint. I independently designed and implemented a federated GraphQL authorisation co-processor and investigated production failures.</p></div>
<div><small>May 2025 – Present · iGA Bahrain</small><h3>Full Stack Developer (Consultant)</h3><p>On this client engagement I own two services end to end, from database migration and API design to web interfaces and production troubleshooting. I contribute to six more services and mentor one junior developer.</p></div><a href="#shelf">View awards and certifications ↓</a></div></div></div></section>`;
const hobbies = `<section id="late"><div class="wrap downtime"><div><small class="eyebrow">After Hours</small><h2>When the laptop closes<span>.</span></h2><p>Some evenings I’m up for another round of a game. On others, it’s headphones on, a movie or a few episodes of anime.</p><p>My favourite way to slow down? A beach just as the sun dips below the horizon.</p>
<p class="languages"><strong>You can talk to me in...</strong><span>Telugu</span><span>Native</span><span>English</span><span>Professional proficiency</span><span>Hindi</span><span>Proficient</span></p></div>
<div class="nook"><div class="den"><img width="764" height="508" loading="lazy" src="room-2.webp" alt="Cosy room with a record player, game controller and Justin Bieber fan poster">
<div class="toys js">${["See what I’m watching", "Spin the record", "Pick up the controller"].map((name, i) => `<button aria-label="${name}" aria-pressed="false"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${["M2 5H22V18H2Z M8 21H16 M12 18V21", "M9 17V6L20 3V15 M9 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M20 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0", "M5 6H19L22 18H18L15 15H9L6 18H2Z M6 11H11 M8.5 8.5V13.5 M15 12H17 M17 9H19"][i]}"/></svg></button>`).join("")}<i class="tv"></i><i class="record"></i></div></div>
<dialog class="taste" aria-labelledby="current"><button aria-label="Dismiss">×</button><small id="current"></small><strong></strong><div></div></dialog></div></div></section>`;
const air = `<canvas width="640" height="320" class="panorama" aria-hidden="true"></canvas><canvas width="640" height="240" class="snow" aria-hidden="true"></canvas><button class="mug js" type="button" aria-label="Warm the coffee"></button>`;
const hero = `<section class="hero"><div class="wrap intro"><small><i></i> Backend &amp; full stack engineer</small><h1>Yashwanth<br><span>A Kosuru</span><em>.</em></h1><p>For 5+ years I’ve built APIs and the screens they power. I design backend services, from Java and Node.js architecture to production support.</p>
<div class="actions"><a class="button" href="#work">Explore work ${icon("down")}</a><a href="#contact">Get in touch ${icon("arrow")}</a></div>
<div class="place">${icon("pin")} Manama, Bahrain <b>/</b> Open to European relocation</div><button class="weather js">Pause ambience</button></div><div class="scene">
<img src="room-0.webp" width="1254" height="627" fetchpriority="high" alt="Yashwanth at his desk overlooking a fictional European town">${air}
<a class="spot monitor" href="#compare" aria-label="Try YBuy · product discovery">${icon("plus")}</a>
</div></section>`;
const lab = `<section class="discovery" id="compare" aria-label="Illustrative YBuy journey" tabindex="-1">
<div class="play24">
<div class="browser24">
<div class="chrome24"><i></i><span>YBuy　/　<span class="crumb">Home</span></span><b>⋯</b></div>
<div class="viewport24" aria-hidden="true">
<div class="store24"><img src="ybuy-landing.jpg" alt="" width="1280" height="720"><i></i></div>
<div class="app24"><div class="appbar"><b>YBuy</b> <em>Beta</em><span>Laptops　 /　 India</span></div>
<div class="collect"><div class="progress24"><i></i></div><div class="tokens24"></div>
<div class="question24"><div class="qindex"></div><div class="ask24"></div><div class="choices24"></div></div>
<div class="actions24">← Back <b>Continue →</b></div></div>
<div class="wait24"><i></i><b>Finding your matches</b><span></span><div></div><div></div></div>
<div class="matches"><div class="resulttitle">Your recommendations</div><div class="chips24">Travel　 ·　 16 GB or more　 ·　 Lightweight</div>
<div class="row24"><i></i><div><b>Finch Air</b><br>16 GB　·　1.2 kg</div><em>Top match</em></div>
<div class="row24"><i></i><div><b>Arbor Pro</b><br>16 GB　·　1.9 kg</div><em>Details</em></div>
<div class="compare24">Compare selected (2) →</div>
<div class="detail24"><b>Compare laptops</b><div class="spec24"><span>Model</span><b>Finch Air</b><b>Arbor Pro</b><span>Memory</span><span>16 GB</span><span>16 GB</span><span>Weight</span><b>1.2 kg</b><span>1.9 kg</span></div>
<div class="reason24"><b>Why Finch Air?</b><br>Both meet your memory requirement. Finch is 700 g lighter, a better fit for travel.</div></div>
</div></div></div></div>
<div class="buttons24"><span>Local replica · Fictional laptop data</span><button class="hold24">Pause</button><button class="replay24">↺ Replay</button></div>
</div>
<div class="static24"><b>Finding a laptop for travel</b><p>Choose laptops → answer travel, memory and weight questions → compare results.</p><p>Finch Air and Arbor Pro both meet the 16 GB minimum. At 1.2 kg instead of 1.9 kg, Finch wins for travel.</p></div>
</section>`;
const pipeline = `<section class="pipeline" aria-label="YBuy request flow">
<div class="flowhead">Inside the request <span>Illustrative flow</span></div>
<svg viewBox="0 0 404 190" role="img" aria-label="Answers travel to the API and database. Only incomplete or stale data takes the enrichment branch. Valid records are scored, ranked and returned to the interface.">
<defs><marker id="arrow24" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#baa3da"/></marker></defs>
${["M49 39H150", "M150 39H252", "M252 39H354", "M354 39V74H252V39", "M252 39V122", "M252 122H150", "M150 122H49", "M49 122V39"].map((d, i) => `<path class="wire w${i}" d="${d}"/>`).join("")}
<path d="M103 34l6 5-6 5M205 34l6 5-6 5M247 88l5 6 5-6M208 117l-6 5 6 5M105 117l-6 5 6 5M44 86l5-6 5 6" fill="none" stroke="#c7bbf3" stroke-width="2"/>
${["Answers", "API", "Database", "AI assist", "Validate", "Score", "Rank"].map((name, i) => `<g class="station" transform="translate(${[49, 150, 252, 354, 252, 150, 49][i]} ${i < 4 ? 39 : 122})"><rect x="-40" y="-17" width="80" height="34" rx="6"/><text y="5">${name}</text></g>`).join("")}
<text x="353" y="15" class="hint24">Optional</text><text x="350" y="95" class="hint24">Save &amp; reuse</text><text x="151" y="86" class="hint24">Return to UI</text>
<path class="wire" d="M49 140V166H252V140" opacity=".25"/><text x="151" y="184" class="hint24">Deterministic matching</text>
<circle class="packet24" r="5" fill="#ffbf70" cx="49" cy="39"/>
</svg><div class="log24">Read stored data first. Enrich missing or stale records only as needed. Validate, score and rank before returning reasons.</div>
</section>`;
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
const work = `<section class="work light" id="work"><div class="wrap"><small class="eyebrow">Projects</small><h2>What I’ve Built<span>.</span></h2>
<div class="feature">${lab}<div class="copyblock"><small>Featured project · YBuy</small><h3>YBuy · From preferences to a shortlist</h3><p>I built YBuy end to end for any product category. It asks different questions for each one, checks PostgreSQL first and uses AI to fill gaps. My code scores the fit and explains the ranking.</p><a href="ybuy.html">Explore YBuy ${icon("arrow")}</a></div>${pipeline}</div>
<h3 class="engineering">Engineering case studies</h3><div class="feature reverse">${chart}<div class="copyblock"><small>GraphQL · Listing API</small><h3>Finding 30 seconds in a slow query.</h3><p>In test, the listing worked. At production scale it timed out. I narrowed the data returned, changed joins where safe and added indexes without breaking reporting.</p><a href="listing.html">Follow the optimisation ${icon("arrow")}</a></div></div>
<div class="eng"><div><small>Production systems</small><h3>Behind the screens.</h3><p>Three problems I’ve worked on, from migrating government workflows to recovering failed orders.</p><div class="shortcuts"><a href="migration.html">Migration ↗</a><a href="federation.html">GraphQL ↗</a><a href="orders.html">Orders ↗</a></div></div><div class="projects">${flows.map(([id], i) => `<details ${i === 0 ? "open" : ""}><summary>${["Serverless migration", "Federated GraphQL", "Event-driven orders"][i]}${icon("plus")}</summary>${flow(i)}<a href="${id}.html">Explore the case ${icon("arrow")}</a></details>`).join("")}</div></div></div></section>`;
import { district, layout, edges, scenarios } from "./district.mjs";
const stack = district.replace(
  'class="track js"',
  `class="track js" data-plan='${JSON.stringify({ layout, edges, scenarios }).replaceAll("'", "&#39;")}'`,
);
const about = `<section id="shelf"><div class="wrap"><div class="awards"><div><small class="eyebrow">Recognition</small><h2>On my shelf<span>.</span></h2><p>Rookie of the Year at Infosys, recognition for reducing Jenkins deployment time by 20%, and a few of the appreciation badges I’ve received.</p><div class="badges">${["Learning", "Rising", "Tower"].map((x, i) => `<img loading="lazy" src="${x}.webp" width="86" height="86" alt="${["Learning Champ", "Rising Star", "Tower of the Team"][i]}">`).join("")}</div><h3>Certifications</h3><p>Infosys Certified Java Developer<br>Infosys Certified Spring Boot Developer<br>Salesforce Certified AI Associate</p></div>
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
    `<article><div class="wrap case"><div><a href="index.html#work">← All work</a><div class="filemark">${house([2, 3, 1, 3, 0][i])} <b>Field notes / 0${i + 1}</b></div><small>${tag}</small><h1>${name}</h1><p>${intro}</p><small>${tools}</small></div><div>${i === 4 ? lab + pipeline : i === 0 ? chart : flow(i - 1)}${i === 3 ? '<div class="lanes"><p>Request → Circuit breaker → Response or fallback</p><p>Failed order → Kafka → Retry</p></div>' : ""}</div></div>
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

writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /\n");
