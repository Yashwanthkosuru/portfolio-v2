function required<T>(element: T | null): T {
  if (element === null) throw new Error("Missing portfolio element");
  return element;
}
document.documentElement.classList.add("ready");
function choose(selector: string, select: (index: number) => void) {
  const buttons = document.querySelectorAll<HTMLButtonElement>(selector);
  if (!buttons.length) return;
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === button));
      });
      select(index);
    };
  });
  select(0);
}
const picks = [
  [
    "Range",
    "€120",
    "48 h battery · 280 g",
    "Range lasts 18 hours longer than Air, but weighs 100 g more.",
  ],
  [
    "Air",
    "€140",
    "30 h battery · 180 g",
    "Air is the lightest pair. It saves 100 g over Range for €20 more.",
  ],
  [
    "Core",
    "€80",
    "22 h battery · 240 g",
    "Core saves €40 over Range, with 26 fewer hours of playback.",
  ],
];
const cameras = [
  [
    "Trail",
    "€520",
    "4× zoom · 260 g",
    "Trail weighs 160 g less than Vista for an extra €20.",
  ],
  [
    "Vista",
    "€500",
    "12× zoom · 420 g",
    "Vista has three times Trail’s zoom, at the cost of extra weight.",
  ],
  [
    "Snap",
    "€340",
    "3× zoom · 310 g",
    "Snap saves €160 over Vista if you can give up the longer zoom.",
  ],
];
const category = document.querySelector<HTMLSelectElement>(".category select");
if (category) {
  const lab = required(document.querySelector<HTMLElement>(".lab"));
  const redraw = () => {
    const camera = category.selectedIndex === 1;
    lab.classList.toggle("cameras", camera);
    const data = camera ? cameras : picks;
    const labels = camera
      ? ["Weight", "Zoom", "Price"]
      : ["Battery", "Weight", "Price"];
    lab.querySelectorAll("button").forEach((b, n) => {
      b.textContent = labels[n];
    });
    const bonus = required(lab.querySelector<HTMLInputElement>(".bonus input"));
    const limit = camera ? 510 : 130;
    bonus.checked = false;
    required(lab.querySelector(".bonus span")).textContent =
      `Bonus for staying under €${limit}`;
    let active = 0;
    function rank(i: number) {
      active = i;
      lab.dataset.choice = String(i);
      const order = (
        camera
          ? [
              [0, 2, 1],
              [1, 0, 2],
              [2, 1, 0],
            ]
          : [
              [0, 1, 2],
              [1, 2, 0],
              [2, 0, 1],
            ]
      )[i];
      // Illustrative ordinal points. A budget match adds two points.
      const rows = order
        .map((n, k) => {
          const extra = bonus.checked && Number(data[n][1].slice(1)) < limit;
          return { n, extra, points: 3 - k + (extra ? 2 : 0) };
        })
        .sort((a, b) => b.points - a.points);
      const best = rows[0].n;
      required(lab.querySelector(".ranking")).textContent = rows
        .map(
          ({ n, points }, k) =>
            `${k + 1} ${data[n][0]}${bonus.checked ? ` (${points})` : ""}`,
        )
        .join(" › ");
      ["model", "price", "spec", "why"].forEach((key, n) => {
        required(lab.querySelector(`[data-${key}]`)).textContent =
          data[best][n] +
          (n === 3 && bonus.checked
            ? " Priority gives 3, 2 or 1 point. Staying under budget adds 2. Ties favour priority."
            : "");
      });
    }
    bonus.onchange = () => rank(active);
    choose(".lab button", rank);
  };
  category.onchange = redraw;
  redraw();
}
choose(".gallery button", (i) =>
  document.querySelectorAll<HTMLElement>(".gallery figure").forEach((f, n) => {
    f.hidden = i !== n;
  }),
);
choose(".track button", (i) => {
  document.documentElement.style.setProperty("--stop", String(i));
  document.querySelectorAll<HTMLElement>(".layer").forEach((f, n) => {
    f.hidden = i !== n;
  });
});
const copy = required(document.querySelector<HTMLButtonElement>(".copy"));
copy.onclick = async () => {
  const link = required(document.querySelector<HTMLAnchorElement>(".reach a"));
  const output = required(document.querySelector("output"));
  try {
    await navigator.clipboard.writeText(link.textContent || "");
    output.textContent = "Email copied";
    farewell(4);
  } catch {
    window.getSelection()?.selectAllChildren(link);
    output.textContent = "Email selected. Use Copy to save it.";
  }
};
choose(".waypoints button", (index) => {
  const canal = required(document.querySelector<HTMLElement>(".canal"));
  canal.dataset.stop = String(index);
  required(canal.querySelector(".milestone b")).textContent = [
    "01 / Electronics lab",
    "02 / Team studio",
    "03 / Cloud workshop",
  ][index];
  required(canal.querySelector(".milestone span")).textContent = [
    "⌁",
    "{}",
    "☁",
  ][index];
  required(document.querySelector(".pass")).textContent = [
    "01   ·   B.Tech   /   Electronics and communication",
    "02   ·   Led a team of three   /   Infosys",
    "03   ·   Owned two of eight services   /   iGA",
  ][index];
  document.querySelectorAll(".stops>div").forEach((entry, i) => {
    entry.classList.toggle("chosen", index === i);
  });
});
const weather = document.querySelector<HTMLButtonElement>(".weather");
if (weather && document.documentElement.classList.contains("paused"))
  weather.textContent = "Resume ambience";
if (weather)
  weather.onclick = () => {
    const paused = document.documentElement.classList.toggle("paused");

    try {
      sessionStorage.setItem("quiet", paused ? "yes" : "no");
    } catch {}
    weather.textContent = paused ? "Resume ambience" : "Pause ambience";
  };
const picture = document.querySelector<HTMLButtonElement>(".painting");
const postcard = document.querySelector<HTMLButtonElement>(".postcard");
if (picture && postcard) {
  const room = required(document.querySelector(".den img"));
  const shore = required(document.querySelector(".shore"));
  shore.setAttribute("aria-hidden", "true");
  const show = () => {
    const outside = required(document.querySelector(".den")).classList.toggle(
      "outside",
    );
    room.setAttribute("aria-hidden", String(outside));
    shore.setAttribute("aria-hidden", String(!outside));
    required(postcard.firstChild).textContent = outside
      ? "Back to the apartment "
      : "Step into the sunset ";
    picture.setAttribute(
      "aria-label",
      outside ? "Return from the beach" : "Open the beach painting",
    );
  };
  picture.onclick = show;
  postcard.onclick = show;
}
for (const img of document.querySelectorAll("img")) {
  const absent = () => {
    img.classList.add("unavailable");
  };
  img.addEventListener("error", absent);
  if (img.complete && !img.naturalWidth) absent();
}

const toys = document.querySelectorAll<HTMLButtonElement>(".toys button");
const caption = document.querySelector(".tune");
if (caption && picture && postcard) {
  const original = caption.textContent;
  const den = required(document.querySelector<HTMLElement>(".den"));
  let channel = 0;
  const play = (mode: string, text: string | null, active = -1) => {
    if (mode !== "anime" && mode !== "film") channel = 0;
    den.dataset.mode = mode;
    const interests = (
      window as Window & {
        portfolioInterests?: {
          watching: string;
          playing: string;
          playlist: string;
        };
      }
    ).portfolioInterests;
    caption.textContent = text;
    if (interests) {
      if (mode === "vinyl" && interests.playlist) {
        const link = document.createElement("a");
        link.href = interests.playlist;
        link.textContent = "Open my playlist ↗";
        link.rel = "noopener noreferrer";
        link.target = "_blank";
        caption.replaceChildren(link);
      }
      if (mode === "game" && interests.playing)
        caption.textContent = "Currently playing · " + interests.playing;
      if ((mode === "film" || mode === "anime") && interests.watching)
        caption.textContent = "Currently watching · " + interests.watching;
    }
    toys.forEach((b, i) => {
      b.setAttribute("aria-pressed", String(i === active));
    });
  };
  toys.forEach((b, i) => {
    b.onclick = () => {
      if (i === 0) {
        channel = (channel + 1) % 3;
        if (channel === 1)
          play(
            "anime",
            "Anime night · A little comet crosses the mountain sky.",
            0,
          );
        else if (channel === 2)
          play("film", "Movie night · Lights down for the feature.", 0);
        else play("", original);
      } else if (b.getAttribute("aria-pressed") === "true") play("", original);
      else if (i === 1)
        play("vinyl", "Music break · Watch the levels dance. Sound off.", 1);
      else play("game", "Game night · Look who made it onto the screen.", 2);
    };
  });
  for (const trigger of [picture, postcard])
    trigger.addEventListener("click", () =>
      play(
        "",
        den.classList.contains("outside")
          ? "The last light on the water · Back through the painting"
          : original,
      ),
    );
}

const root = document.documentElement;
const theme = required(document.querySelector<HTMLButtonElement>(".theme"));
function labelTheme() {
  const day = root.classList.contains("day");
  theme.textContent = day ? "☾" : "☀";
  theme.title = day ? "Switch to After Hours" : "Switch to Daybreak";
  theme.setAttribute("aria-label", theme.title);
  required(document.querySelector('meta[name="theme-color"]')).setAttribute(
    "content",
    day ? "#fff8ea" : "#0d1026",
  );
}
labelTheme();
const changeLight = () => {
  const day = root.classList.toggle("day");
  try {
    localStorage.setItem("portfolio-theme", day ? "day" : "night");
  } catch {}
  labelTheme();
};
theme.onclick = () => {
  if (
    document.startViewTransition &&
    !root.classList.contains("paused") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    document.startViewTransition(changeLight);
  else changeLight();
};
const messages = [
  "Thanks for stopping by. See you around!",
  "Hope you enjoyed exploring my work!",
  "Thanks for checking out my résumé!",
  "Have something in mind? I’d love to hear from you.",
  "Looking forward to hearing from you!",
  "Thanks for reaching out! Talk to you soon.",
];
let priority = 0;
function farewell(n: number) {
  try {
    priority = Math.max(
      priority,
      Number(sessionStorage.getItem("farewell") || 0),
    );
  } catch {}
  priority = Math.max(priority, n);
  required(document.querySelector(".bye span")).textContent =
    messages[priority];
  try {
    sessionStorage.setItem("farewell", String(priority));
  } catch {}
}
function arrival() {
  const greeting = document.querySelector(".hello span");
  if (greeting)
    try {
      if (sessionStorage.getItem("visited"))
        greeting.textContent = "Hey, welcome back!";
      sessionStorage.setItem("visited", "yes");
    } catch {}
  farewell(document.querySelector("article") ? 1 : 0);
}
window.addEventListener("pageshow", arrival);
document
  .querySelectorAll("a[download]")
  .forEach((a) => void a.addEventListener("click", () => farewell(2)));
const sight = new IntersectionObserver((entries) => {
  for (const e of entries)
    if (e.isIntersecting) {
      e.target.classList.add("wave");
      sight.unobserve(e.target);
    }
});
document.querySelectorAll(".hello,.bye").forEach((e) => void sight.observe(e));
const letter = required(document.querySelector<HTMLDetailsElement>(".letter"));
letter.ontoggle = () => {
  if (letter.open) farewell(3);
};
const note = required(document.querySelector<HTMLFormElement>(".note"));
const sendButton = required(note.querySelector("button"));
const statusLine = required(note.querySelector(".notice"));
// Production-only configuration. Preview builds retain the direct email link.
const configNode = document.querySelector<HTMLMetaElement>(
  'meta[name="contact-settings"]',
);
const emailConfig = {
  service_id: configNode?.dataset.service,
  template_id: configNode?.dataset.template,
  user_id: configNode?.dataset.key,
};
const enabled = Boolean(
  configNode &&
  configNode.content === location.origin &&
  Object.values(emailConfig).every(Boolean),
);
if (enabled) {
  required(letter.querySelector("summary")).textContent = "Write a message";
  required(note.querySelector("fieldset")).disabled = false;
  sendButton.disabled = false;
  required(note.querySelector("#availability")).textContent =
    "EmailJS processes your contact details, subject and message to contact me. Please omit sensitive information.";
}
if (!enabled)
  for (const field of note.querySelectorAll<
    HTMLInputElement | HTMLTextAreaElement
  >("input,textarea"))
    field.disabled = true;
let pending = false;
let lastAttempt = 0;
note.onsubmit = async (event) => {
  event.preventDefault();
  if (!enabled || pending) return;
  const fields = Object.fromEntries(new FormData(note));
  if (fields.website) return;
  if (!String(fields.message).trim()) {
    statusLine.textContent = "Please enter a message.";
    return;
  }
  if (Date.now() - lastAttempt < 2000) {
    statusLine.textContent = "Please wait a moment before trying again.";
    return;
  }
  pending = true;
  lastAttempt = Date.now();
  sendButton.disabled = true;
  statusLine.textContent = "Sending…";
  try {
    const response = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...emailConfig,
          template_params: {
            from_name: fields.from_name,
            from_email: fields.from_email,
            email: fields.from_email,
            to_name: "Yashwanth",
            message: [fields.subject, fields.company, fields.message]
              .filter(Boolean)
              .join("\n\n"),
          },
        }),
        signal: AbortSignal.timeout(12000),
      },
    );
    if (response.status !== 200 || (await response.text()).trim() !== "OK")
      throw Error("Unconfirmed");
    note.reset();
    statusLine.textContent = "Message sent. Thank you!";
    farewell(5);
  } catch {
    statusLine.textContent =
      "Delivery couldn’t be confirmed. Try the email link above.";
  } finally {
    pending = false;
    sendButton.disabled = false;
  }
};

// Reheating only affects the mug. Snow and steam share the existing pause state.
const coffee = document.querySelector<HTMLButtonElement>(".mug");
if (coffee) {
  let cool = 0;
  coffee.onclick = () => {
    coffee.classList.add("hot");
    clearTimeout(cool);
    cool = window.setTimeout(() => coffee.classList.remove("hot"), 3200);
  };
  const scene = coffee.closest(".scene");
  if (scene)
    new IntersectionObserver(([entry]) =>
      scene.classList.toggle("away", !entry.isIntersecting),
    ).observe(scene);
}
