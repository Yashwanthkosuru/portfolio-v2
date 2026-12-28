(() => {
  const modal = document.querySelector("#mini"),
    log = modal.querySelector(".conversation"),
    intro = log.firstElementChild,
    form = modal.querySelector("form"),
    input = form.querySelector("input");
  let pending,
    previous = "";
  const friend = document.querySelector(".friend");
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.open) {
      e.preventDefault();
      modal.close();
    }
  });
  function say(text, style = "") {
    const p = document.createElement("p");
    p.textContent = text;
    p.className = style;
    log.append(p);
    log.scrollTop = log.scrollHeight;
    return p;
  }
  let minimized = false;
  const clearChat = () => {
    pending?.abort();
    pending = null;
    previous = "";
    log.replaceChildren(intro);
    form.reset();
    form.querySelector("button").disabled = false;
    modal.dataset.pose = "nod";
  };
  function minimize() {
    minimized = true;
    modal.close();
  }
  const hero = document.querySelector(".hero");
  let right = !hero;
  function follow() {
    if (modal.open) return;
    if (hero) {
      const edge = hero.getBoundingClientRect().bottom;
      if (edge < 0) right = true;
      else if (edge > 80) right = false;
    }
    document.documentElement.classList.toggle("far", right);
  }
  follow();
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", follow);
  friend.onclick = () => {
    if (modal.open) {
      minimize();
      return;
    }
    minimized = false;
    friend.setAttribute("aria-expanded", "true");
    if (matchMedia("(min-width:900px)").matches) modal.show();
    else modal.showModal();
    modal.dataset.pose = "nod";
    input.focus({ preventScroll: true });
  };
  modal.querySelector(".minus").onclick = minimize;
  modal.querySelector(".dismiss").onclick = () => modal.close();
  modal.querySelector(".reset-chat").onclick = () => {
    clearChat();
    input.focus();
  };
  modal.onclose = () => {
    if (modal.open) return;
    follow();
    if (!minimized) clearChat();
    friend.setAttribute("aria-expanded", "false");
    friend.classList.toggle("resume", minimized);
    friend.focus({ preventScroll: true });
  };
  const bubble = friend.parentElement.querySelector("span");
  function compact() {
    bubble.hidden = true;
  }
  try {
    if (sessionStorage.getItem("mini-waved")) compact();
    else {
      sessionStorage.setItem("mini-waved", "1");
      setTimeout(compact, 3600);
    }
  } catch {
    setTimeout(compact, 3600);
  }
  friend.addEventListener("click", compact);
  form.onsubmit = (e) => {
    e.preventDefault();
    ask(input.value.trim());
  };
  function option(label, query) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => ask(query);
    modal.querySelector(".ideas").append(b);
  }
  option("GraphQL", "How has he used GraphQL?");
  option("YBuy", "How does YBuy work?");
  option("Relocation", "Is he open to relocation?");
  const online =
    location.protocol === "https:" &&
    document.querySelector('meta[name="mini-enabled"]');
  if (online)
    modal.querySelector(".head small").textContent =
      "Portfolio guide · AI mode";
  if (online)
    modal.querySelector(".privacy").textContent =
      "AI mode sends your question and up to one prior question to this site and OpenAI. Avoid sensitive details. Closing clears local chat.";
  async function answer(q, signal) {
    const context =
      /\b(it|that|those|there|this|its|they|them|his contribution|his role|how so|tell me more)\b/i.test(
        q,
      )
        ? previous
        : "";
    const matches = findTopics(q, publicTopics, context);
    if (!matches.length)
      return {
        text: "I don’t have a verified answer for that. Try a project or ask Yashwanth directly.",
        source: { label: "Contact", url: "#contact" },
      };
    const first = matches[0];
    const local = { text: first.text, source: first };
    if (!context && first.id !== "contact") previous = q;
    if (!online || first.id === "contact") return local;
    try {
      const response = await fetch("/api/mini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, previous: context }),
        signal: AbortSignal.any([signal, AbortSignal.timeout(8500)]),
      });
      if (!response.ok) return { ...local, retry: response.status >= 500 };
      const result = await response.json();
      if (
        result.mode === "generated" &&
        typeof result.text === "string" &&
        result.text
      )
        return {
          text: result.text,
          ai: true,
          source: publicTopics.find((t) => t.id === result.source) || first,
        };
      return local;
    } catch {
      return { ...local, retry: true };
    }
  }
  async function ask(question) {
    if (!question || pending) return;
    while (log.children.length > 17) {
      intro.nextElementSibling.remove();
      intro.nextElementSibling.remove();
    }
    input.value = "";
    say(question, "ask");
    const reply = say("Looking through the portfolio…");
    const request = (pending = new AbortController());
    form.querySelector("button").disabled = true;
    modal.dataset.pose = "think";
    try {
      const result = await answer(question, request.signal);
      if (pending !== request) return;
      reply.textContent = result.text;
      if (result.source) {
        const a = document.createElement("a");
        a.href =
          result.source.url.startsWith("#") &&
          !document.querySelector(result.source.url)
            ? "index.html" + result.source.url
            : result.source.url;
        a.textContent = result.source.label + " ↗";
        if (
          document
            .querySelector(".logo")
            .getAttribute("href")
            .startsWith("/") &&
          !a.getAttribute("href").startsWith("#")
        )
          a.href = new URL(
            a.getAttribute("href"),
            document.querySelector(".logo").href,
          ).href;
        a.onclick = () => modal.close();
        reply.append(a);
      }
      const small = document.createElement("small");
      small.textContent = result.ai
        ? "AI · based on published work"
        : "Portfolio FAQ";
      reply.append(document.createElement("br"), small);
      if (result.retry) {
        const retry = document.createElement("button");
        retry.textContent = "Retry AI";
        retry.onclick = () => ask(question);
        reply.append(" ", retry);
      }
      modal.dataset.pose = "talk";
      log.scrollTop = log.scrollHeight;
    } finally {
      if (pending === request) {
        pending = null;
        form.querySelector("button").disabled = false;
        if (modal.open) input.focus();
      }
    }
  }
})();
