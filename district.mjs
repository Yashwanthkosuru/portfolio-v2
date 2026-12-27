import { house } from "./sprites.mjs";
import { paths } from "./graphics.mjs";
const lab = `<svg viewBox="0 0 40 40" class="pixel" aria-hidden="true" shape-rendering="crispEdges"><path fill="#201635" d="M2 37V21H7V13H12V8H19V2H21V8H28V13H33V21H38V37Z"/><path fill="#63558c" d="M5 35V22H35V35ZM10 20V14H30V20ZM14 14V10H26V14Z"/><path fill="#bea6ff" d="M19 1H22V4H19ZM14 10H26V12H14ZM11 13H15V20H11ZM17 13H21V20H17ZM23 13H27V20H23ZM5 24H35V25H5Z"/><path fill="#392654" d="M4 21H36V23H4ZM15 27H25V36H15Z"/><path fill="#ffe9c5" d="M7 27H12V32H7ZM28 27H33V32H28ZM18 29H22V35H18Z"/><path fill="#b48edc" d="M1 36H39V38H1Z"/></svg>`;
/** @type {Array<[string,string,number,string]>} */
export const nodes = [
  ["api", "Backend / API", 1, "federation"],
  ["ui", "Interface", 0, "migration"],
  ["db", "Storage", 2, "listing"],
  ["jobs", "Async", 3, "orders"],
  ["ai", "AI Lab", 4, "ybuy"],
];
/** @type {Record<string,number[]>} */
export const layout = {
  api: [50, 50],
  ui: [50, 14],
  db: [84, 50],
  jobs: [50, 85],
  ai: [16, 50],
};
export const edges = [
  ["api", "ui"],
  ["api", "db"],
  ["api", "jobs"],
  ["api", "ai"],
];
export const scenarios = [
  [
    "GraphQL listing",
    [
      ["ui", "Send the selected filters and fields."],
      ["api", "Validate the operation and resolve its fields."],
      ["db", "Read only the required columns with selective joins."],
      ["api", "Shape the results into the requested GraphQL response."],
      ["ui", "Render the matching rows."],
    ],
  ],
  [
    "Background job",
    [
      ["ui", "Submit work that can finish later."],
      ["api", "Validate the request and assign a job ID."],
      ["jobs", "Enqueue the work for independent processing."],
      ["api", "Receive confirmation that the queue accepted it."],
      ["ui", "Show acceptance while the job is still pending."],
      [
        "jobs",
        "A worker consumes the message independently, with bounded retries and dead-letter handling.",
        true,
      ],
    ],
  ],
  [
    "AI recommendation",
    [
      ["ui", "Choose a category and describe preferences."],
      ["api", "Translate answers into product requirements."],
      ["db", "Look for reusable, current product specifications."],
      ["api", "In this example the records are incomplete."],
      ["ai", "Request structured candidate details from the model."],
      [
        "api",
        "Validate the output and score preference matches in application code.",
      ],
      ["ui", "Explain the ranking and let the visitor refine it."],
    ],
  ],
];
const skills = paths.map((p) => p.slice(2));
skills[3][0] = "Asynchronous processing · Kafka and SQS";
skills.push([
  "Building AI-powered applications",
  "YBuy uses structured model outputs to fill product data gaps. My code scores matches and explains each ranking. Mini Yash pairs retrieval over public facts with optional grounded generation.",
]);
export const district = `<section id="systems"><div class="wrap"><small class="eyebrow">Engineering district</small><h2>Explore the stack<span>.</span></h2>
<div class="borough"><div class="track js" role="group" aria-label="Explore the stack">
<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" class="roads"><circle cx="50" cy="50" r="35"/>${edges.map(([a, b]) => `<path d="M${layout[a]}L${layout[b]}"/>`).join("")}</svg>
${nodes.map(([id, label, i]) => `<button data-node="${id}" aria-pressed="${id === "api"}" style="left:${layout[id][0]}%;top:${layout[id][1]}%">${i === 4 ? lab : house(i)}<b>${label}</b></button>`).join("")}
<i class="guide" aria-hidden="true"></i><i class="packet" hidden></i></div>
<div class="brief"><div class="layers" aria-live="polite">${nodes.map(([id, label, i, url]) => `<div class="layer"><small>${label}</small><h3>${skills[i][0]}</h3><p>${skills[i][1]}</p>${id === "ai" ? "<h4>Engineering with AI</h4><p>I use ChatGPT, Claude and GitHub Copilot to explore designs, refactor code, debug and prepare tests. I keep sensitive details out and verify changes myself.</p>" : ""}<a href="${url}.html">Read the case study ↗</a></div>`).join("")}</div>
<div class="traces js"><h3>Trace a request</h3><p>Illustrative flows. Choose a route or select a building to explore.</p>${scenarios.map(([name]) => `<button type="button" aria-pressed="false">${name}</button>`).join("")}<ol hidden></ol></div></div></div>
<div class="applied"><p><strong>Building AI-powered applications</strong> In YBuy, structured model output fills product data gaps. Application code scores and explains each recommendation. Mini Yash retrieves public facts and can support grounded generation when configured.</p><p><strong>Engineering with AI</strong> I use ChatGPT, Claude and GitHub Copilot to explore architectures, analyse bugs, refactor code and draft tests. I keep sensitive details out, review the output and verify changes myself.</p></div><div class="toolbox"><p><strong>Applications and data</strong> Java, Spring Boot, Node.js, TypeScript, GraphQL, React, Angular, PostgreSQL, Oracle and Redis.</p><p><strong>Cloud and messaging</strong> AWS and GCP, serverless compute with Lambda, event streaming with Kafka and queues with SQS.</p><p><strong>Delivery and reliability</strong> Jenkins and GitHub Actions for CI/CD, Docker and Kubernetes for containers, JUnit and Jest for testing, OpenTelemetry for tracing.</p></div></div></section>`;
