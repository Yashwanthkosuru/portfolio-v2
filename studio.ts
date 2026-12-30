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
choose(".gallery button", (i) =>
  document.querySelectorAll<HTMLElement>(".gallery figure").forEach((f, n) => {
    f.hidden = i !== n;
  }),
);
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
function showStop(index: number) {
  document.querySelectorAll(".waypoints button").forEach((b, i) => {
    b.setAttribute("aria-pressed", String(index === i));
  });
  const canal = required(document.querySelector<HTMLElement>(".canal"));
  canal.dataset.stop = String(index);
  required(canal.querySelector(".career-art")).setAttribute(
    "aria-label",
    [
      "An electronics student testing a circuit",
      "A developer reviewing architecture with two colleagues",
      "An engineer monitoring interconnected cloud services",
    ][index],
  );
  required(canal.querySelector(".pass")).textContent = [
    "2021 · Engineering graduation",
    "2021–2025 · Infosys",
    "2025–Present · iGA Bahrain",
  ][index];
  document.querySelectorAll(".stops>div").forEach((entry, i) => {
    entry.classList.toggle("chosen", index === i);
  });
}
choose(".waypoints button", showStop);
document
  .querySelector(".canal")
  ?.addEventListener("journey", (e) =>
    showStop((e as CustomEvent<number>).detail),
  );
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
for (const img of document.querySelectorAll("img")) {
  const absent = () => {
    img.classList.add("unavailable");
  };
  img.addEventListener("error", absent);
  if (img.complete && !img.naturalWidth) absent();
}

const popup = document.querySelector<HTMLDialogElement>(".taste");
if (popup) {
  const toys = document.querySelectorAll<HTMLButtonElement>(".toys button");
  const den = required(document.querySelector<HTMLElement>(".den"));
  const prefs = (
    window as unknown as Window & { portfolioInterests: Record<string, string> }
  ).portfolioInterests;
  toys.forEach((button, i) => {
    button.onclick = () => {
      const action = ["watching", "listening", "playing"][i];
      required(popup.querySelector("small")).textContent =
        "Currently " + action + (i === 1 ? " to" : "");
      required(popup.querySelector("strong")).textContent = prefs[action];
      const links = required(popup.querySelector("div"));
      links.replaceChildren();
      if (i === 1)
        for (const [label, url] of [
          ["Spotify", prefs.playlist],
          ["Apple Music", prefs.apple],
        ]) {
          if (!url?.startsWith("https://")) continue;
          const a = document.createElement("a");
          a.href = url;
          a.textContent = label;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          links.append(a);
        }
      den.dataset.mode = ["film", "vinyl", "game"][i];
      button.setAttribute("aria-pressed", "true");
      popup.showModal();
      popup.onclose = () => {
        den.dataset.mode = "";
        button.setAttribute("aria-pressed", "false");
        button.focus({ preventScroll: true });
      };
    };
  });
  required(popup.querySelector("button")).onclick = () => popup.close();
  popup.onclick = (e) => {
    if (e.target === popup) popup.close();
  };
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
window.addEventListener("themechange", labelTheme);
theme.onclick = () => {
  window.dispatchEvent(new Event("manualtheme"));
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
document
  .querySelector<HTMLAnchorElement>(".collab a")
  ?.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    letter.open = true;
    const subject = note.querySelector<HTMLInputElement>('[name="subject"]');
    if (subject && !subject.disabled && !subject.value.trim())
      subject.value = "Project enquiry";
    const target =
      note.querySelector<HTMLElement>('input[name="from_email"]:enabled') ??
      required(note.querySelector("a"));
    target.focus({ preventScroll: true });
    letter.scrollIntoView({ block: "start" });
  });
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
const draftOnly =
  !enabled && !!document.querySelector('meta[name="contact-draft"]');
if (enabled || draftOnly) {
  required(note.querySelector("fieldset")).disabled = false;
  sendButton.disabled = false;
  required(note.querySelector("#availability")).textContent = draftOnly
    ? "Prepare a draft in your email app. Review it and press Send there. This page won’t send your message."
    : "EmailJS processes your contact details, subject and message to contact me. Please omit sensitive information.";
}
if (draftOnly) sendButton.textContent = "Open email draft";
if (!enabled && !draftOnly)
  for (const field of note.querySelectorAll<
    HTMLInputElement | HTMLTextAreaElement
  >("input,textarea"))
    field.disabled = true;
let pending = false;
let lastAttempt = 0;
note.onsubmit = async (event) => {
  event.preventDefault();
  if ((!enabled && !draftOnly) || pending) return;
  const fields = Object.fromEntries(new FormData(note));
  if (fields.website) return;
  if (!String(fields.message).trim()) {
    statusLine.textContent = "Please enter a message.";
    return;
  }
  if (draftOnly) {
    const recipient = required(
      document.querySelector<HTMLAnchorElement>('.reach a[href^="mailto:"]'),
    );
    const body = [
      fields.message,
      "",
      fields.from_name,
      fields.company,
      fields.from_email,
    ].join("\n");
    statusLine.textContent =
      "Check your email app before sending. If the draft is missing or incomplete, use the email address above.";
    location.href =
      recipient.href +
      "?subject=" +
      encodeURIComponent(String(fields.subject).trim() || "Portfolio enquiry") +
      "&body=" +
      encodeURIComponent(body);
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
            from_name: String(fields.from_name).trim() || "Portfolio visitor",
            from_email: fields.from_email,
            email: fields.from_email,
            to_name: "Yashwanth",
            message: [
              String(fields.subject).trim() || "Portfolio enquiry",
              fields.company,
              fields.message,
            ]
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
    statusLine.textContent =
      "EmailJS accepted your message for delivery. Thank you!";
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
