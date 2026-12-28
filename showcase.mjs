// Product illustration and the case-only technical narrative.
const headset =
  '<path fill="#24203f" d="M5 16V8H8V5H12V3H22V5H26V8H29V17H32V28H23V15H26V10H23V8H11V10H8V15H11V28H2V17Z"/><path fill="#b9a1fc" d="M7 14V9H10V6H24V9H27V14H25V10H22V8H12V10H9V14ZM3 18H8V26H3ZM26 18H31V26H26Z"/><path fill="#ffc98c" d="M5 18H7V24H5ZM27 18H29V24H27Z"/>';
const camera =
  '<path fill="#251d41" d="M1 9H10V5H23V9H33V28H1Z"/><path fill="#ffa177" d="M3 11H31V25H3Z"/><path fill="#392b53" d="M3 14H31V22H3ZM12 10H22V13H25V22H22V25H12V22H9V13H12Z"/><path fill="#9c8bdf" d="M13 12H21V14H23V21H21V23H13V21H11V14H13Z"/><path fill="#2a2455" d="M14 15H20V21H14Z"/><path fill="#ffebbb" d="M13 14H16V17H13ZM25 11H29V13H25Z"/>';
/** @param {boolean} cool */
function laptop(cool) {
  const stars = Array.from(
    { length: 28 },
    (_, i) =>
      '<rect x="' +
      (16 + ((i * 19) % 66)) +
      '" y="' +
      (11 + ((i * 7) % 17)) +
      '" width="1" height="1"/>',
  ).join("");
  const keys = Array.from(
    { length: 36 },
    (_, i) =>
      '<rect x="' +
      (16 + (i % 12) * 6 - Math.floor(i / 12)) +
      '" y="' +
      (56 + Math.floor(i / 12) * 3) +
      '" width="5" height="2"/>',
  ).join("");
  return `<svg viewBox="0 0 100 72" shape-rendering="crispEdges" class="${cool ? "arbor" : "finch"}" aria-hidden="true">
 <path fill="#141126" d="M9 3H91V6H94V51L100 64V70H0V64L6 51V6H9Z"/>
 <path fill="${cool ? "#83c7c1" : "#f49a74"}" d="M10 4H90V6H92V51H8V6H10Z"/>
 <path fill="#292240" d="M9 7H91V52H9Z"/>
 <path fill="${cool ? "#2a4268" : "#4a327f"}" d="M12 9H88V48H12Z"/>
 <path fill="${cool ? "#51a9b2" : "#ad5d9f"}" d="M12 25H88V47H12Z"/>
 <path fill="${cool ? "#a7e5ce" : "#ff9c76"}" d="M12 31H88V44H12Z"/>
 <g fill="#ffefbe">${stars}<path d="M59 15H68V17H71V20H73V29H71V32H68V34H59V32H56V29H54V20H56V17H59Z"/></g>
 <path fill="#69497c" d="M12 30H20V26H23V23H27V20H31V24H34V27H39V32H44V35H48V32H53V29H57V33H61V36H69V32H75V27H78V24H84V22H88V48H12Z"/>
 <path fill="#372962" d="M12 35H17V32H20V29H24V32H28V36H33V40H40V42H55V39H65V35H74V31H79V28H84V31H88V48H12Z"/>
 <path fill="#1e1c42" d="M12 39H15V27H17V31H19V35H21V42H28V38H31V42H36V45H63V42H72V39H76V36H80V27H82V32H84V37H88V48H12Z"/>
 <path fill="#ffca87" d="M43 42H58V43H43ZM48 44H55V45H48ZM37 46H51V47H37Z"/>
 <path fill="#9686b9" d="M8 54H92L97 65H3Z"/><g fill="#342953">${keys}</g>
 <path fill="#cdb3ce" d="M2 65H98V67H2Z"/><path fill="#574475" d="M39 65H61V67H39Z"/><path fill="#fff4ba" d="M49 5H51V6H49Z"/>
 </svg>`;
}
/** @param {string} name */
const controls = (name) =>
  `<div class="playkeys js" role="group" aria-label="${name} playback"><button class="hold24">Pause</button><button class="replay24">↺ Replay</button></div>`;
export const rideKeys = controls("Career journey");
export const lab = `<section class="discovery" id="compare" tabindex="-1" aria-label="Illustrated YBuy example">
<div class="play24" aria-hidden="true">
<div class="bay"><div class="horizon24"></div>
<svg class="phones24" viewBox="0 0 34 34" shape-rendering="crispEdges">${headset}</svg>
${laptop(false)}${laptop(true)}
<svg class="camera24" viewBox="0 0 34 34" shape-rendering="crispEdges">${camera}</svg>
<div class="pick24">✓</div>
</div>
<div class="console24"><div class="meter24"><i></i></div><div class="key24"></div><div class="ask24"></div><div class="choices24"></div>
<div class="spec24"><div><b>Finch Air</b><span>1.2 kg · 13″</span></div><div><b>Arbor Pro</b><span>1.9 kg · 16″</span></div></div>
<div class="summary24"></div></div>
</div>
<div class="static24">For a travel laptop under €1,200, choose at least 16 GB of memory and prioritise low weight. YBuy checks the specs and ranks the matches. Finch Air and Arbor Pro both meet the memory requirement. At 1.2 kg instead of 1.9 kg, Finch wins for travel. Switch priority to screen size and the 16″ Arbor Pro moves ahead without new research.</div>
<div class="bar24"><span>Illustration · Fictional laptops</span>${controls("YBuy")}</div></section>`;
const symbols = [
  "M3 5h18v17H3ZM7 2h10v5H7ZM6 11h3v3H6ZM12 11h6v2h-6ZM6 16h3v3H6ZM12 16h6v2h-6Z",
  "M1 4h8v4H1ZM1 16h8v4H1ZM10 6h3v5h3V7l7 5-7 5v-4h-3v5h-3Z",
  "M3 3h18v5H3ZM3 10h18v5H3ZM3 17h18v5H3Z",
  "M10 2h4v6h3v3h5v3h-5v3h-3v5h-4v-5H7v-3H2v-3h5V8h3ZM19 1h3v4h-3Z",
  "M1 3h22v3H1ZM4 7h16v3H4ZM7 11h10v3H7ZM10 15h4v7h-4Z",
  "M2 4h16v4H2ZM2 10h10v4H2ZM2 16h20v4H2Z",
  "M1 11h6v11H1ZM9 4h6v18H9ZM17 15h6v7h-6Z",
  "M1 3h22v15H9l-5 5v-5H1ZM6 9v3h3v3h4v-3h3V9h3V6h-4v3h-3v3H9V9Z",
];
/** @param {string} name @param {string} title @param {string} note @param {[string,string,string,number][]} steps */
function workflow(name, title, note, steps) {
  return `<section class="pipeline wrap" aria-label="${name}"><div class="story24"><small>${name}</small><h2>${title}<span>.</span></h2><p>${note}</p><div class="state24" aria-hidden="true"></div>${controls(name)}</div>
<ol>${steps.map(([tag, heading, copy, k], i) => `<li class="station"><div class="node24"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${symbols[k]}"/></svg></div><div><small>0${i + 1} / ${tag}</small><h3>${heading}</h3><p>${copy}</p></div></li>`).join("")}</ol></section>`;
}
export const pipeline =
  workflow(
    "Category intelligence",
    "From words to questions",
    "A familiar category takes the solid shortcut. Follow the dashed detour to see what changes for a new one.",
    [
      [
        "Query",
        "“A laptop for my commute”",
        "A shopper describes a need in everyday language. YBuy looks for the product category behind those words.",
        1,
      ],
      [
        "Lookup",
        "Find a category",
        "A match can use a saved configuration. A genuinely new kind of product needs its own attributes.",
        2,
      ],
      [
        "Decision",
        "Is a questionnaire ready?",
        "For laptops, reuse the published questions and skip straight to the shopper. Only an uncovered category needs the detour.",
        0,
      ],
      [
        "New category only",
        "Design and check questions",
        "AI proposes useful attributes and questions. YBuy checks their structure and answer options before publishing a reusable configuration.",
        3,
      ],
      [
        "Shared result",
        "Ask relevant questions",
        "The same interface can now ask about laptop memory or camera lenses. A later shopper can use the same published configuration.",
        4,
      ],
    ],
  ) +
  workflow(
    "Recommendation pipeline",
    "From answers to a shortlist",
    "The solid route reuses verified records. The dashed route fills a specific evidence gap before both paths return to the same ranking code.",
    [
      [
        "Intent",
        "Separate needs from wants",
        "Travel, a €1,200 ceiling and a 16 GB memory minimum narrow the search. Portability carries more weight than screen size.",
        0,
      ],
      [
        "Catalogue",
        "Check coverage",
        "Look for products that fit this request. A long list with missing weights still leaves the portability question unanswered.",
        2,
      ],
      [
        "Decision",
        "Can we answer from evidence?",
        "If verified specifications cover the request, go straight to eligibility. This route needs no model call.",
        1,
      ],
      [
        "Gaps only",
        "Research the missing facts",
        "Target AI-assisted research at gaps. Check the evidence, normalise units and save supported product data for reuse.",
        3,
      ],
      [
        "Eligibility",
        "Apply the constraints",
        "Check product eligibility and the shopper’s requirements before comparing fit. Both illustrated laptops meet the memory and budget limits.",
        4,
      ],
      [
        "TypeScript",
        "Score consistently",
        "Deterministic code compares specifications with weighted preferences. The research model does not choose the winner.",
        5,
      ],
      [
        "Explanation",
        "Show the trade-off",
        "Finch Air leads on portability. Arbor Pro offers more screen space but weighs 700 grams more.",
        6,
      ],
      [
        "Refinement",
        "Change one priority",
        "Give screen size more weight. Arbor Pro moves ahead using the same evidence and scoring code, without another model call.",
        7,
      ],
    ],
  );
