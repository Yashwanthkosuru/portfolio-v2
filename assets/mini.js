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
  const home = document.querySelector(".hero");
  const root = document.documentElement;
  const dock = friend.parentElement;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const viewport = window.visualViewport;
  let x,
    frame,
    lastTime,
    settled,
    keyboardFocus = false;

  function follow() {
    if (!home) {
      root.classList.add("far");
      return;
    }
    if (!frame) frame = requestAnimationFrame(place);
  }
  // Only check control clearance at rest, never on each animation frame.
  function clearance(left, width) {
    const bottom = innerHeight - parseFloat(getComputedStyle(dock).bottom);
    const height = friend.offsetHeight;
    let edge = bottom;
    const controls = Array.from(
      document.querySelectorAll(
        "main :is(a,button,input,summary,select,textarea),footer :is(a,button,input,summary,textarea)",
      ),
      (el) => el.getBoundingClientRect(),
    ).filter(
      (r) =>
        r.width &&
        r.height &&
        r.height < 150 &&
        r.left < left + width &&
        r.right > left &&
        r.top < bottom &&
        r.bottom > bottom - 210,
    );
    for (const r of controls.sort((a, b) => b.top - a.top)) {
      if (
        r.bottom > edge - height &&
        r.top - 6 > Math.max(height, bottom - 165)
      )
        edge = r.top - 6;
    }
    dock.style.translate = "0 " + (edge - bottom) + "px";
  }
  function place(now) {
    frame = 0;
    const style = getComputedStyle(dock);
    const left = (viewport?.offsetLeft || 0) + parseFloat(style.left);
    const right =
      (viewport?.offsetLeft || 0) +
      (viewport?.width || root.clientWidth) -
      parseFloat(style.right);
    const width = dock.getBoundingClientRect().width;
    const end = Math.max(left, right - width);
    const progress = Math.min(
      1,
      Math.max(0, scrollY / Math.max(1, root.scrollHeight - root.clientHeight)),
    );
    const target = left + (end - left) * progress;
    const frozen = modal.open || keyboardFocus;
    const before = x;
    if (x == null || !width) x = target;
    else if (frozen) x = Math.min(end, Math.max(left, x));
    else if (motion.matches || Math.abs(target - x) < 0.035) x = target;
    else {
      const elapsed = now - (lastTime ?? now - 16);
      x = Math.min(
        end,
        Math.max(left, x + (target - x) * (1 - Math.exp(-elapsed / 43))),
      );
      if (Math.abs(target - x) < 0.035) x = target;
      else follow();
    }
    lastTime = frame ? now : undefined;
    const walk =
      !!frame && !frozen && !motion.matches && before != null && x !== before;
    dock.classList.toggle("walking", walk);
    dock.classList.toggle("reverse", walk && x < before);
    dock.style.transform = "translateX(" + (x - parseFloat(style.left)) + "px)";
    // The project toolbar uses the original hero threshold independently.
    if (!modal.open) {
      const edge = home.getBoundingClientRect().bottom;
      if (edge < 0) root.classList.add("far");
      else if (edge > 80) root.classList.remove("far");
    }
    dock.classList.toggle("tail", x > (left + end) / 2);
    if (!modal.open) {
      const inset = Math.max(
        0,
        innerHeight -
          (viewport?.height || innerHeight) -
          (viewport?.offsetTop || 0),
      );
      dock.style.bottom = inset
        ? "calc(" + inset + "px + max(12px,env(safe-area-inset-bottom)))"
        : "";
    }
    clearTimeout(settled);
    if (!frozen) {
      if (frame || progress === 0 || progress === 1) dock.style.translate = "";
      else
        settled = setTimeout(() => {
          if (!modal.open && !keyboardFocus) clearance(x, width);
        }, 110);
    }
    if (modal.open) {
      const bottom = Math.max(
        0,
        innerHeight -
          (viewport?.height ?? innerHeight) -
          (viewport?.offsetTop || 0),
      );
      const available = viewport?.height || innerHeight;
      const gap =
        modal.matches(":modal") || available < 460
          ? 0
          : Math.min(
              available - 320,
              Math.max(
                98,
                innerHeight - friend.getBoundingClientRect().top + 8,
              ),
            );
      const w = Math.min(416, right - left);
      modal.style.width = w + "px";
      modal.style.left =
        Math.max(left, Math.min(right - w, x + (width - w) / 2)) + "px";
      modal.style.bottom = bottom + gap + "px";
      modal.style.maxHeight =
        "calc(" +
        Math.max(0, available - gap - 10) +
        "px - env(safe-area-inset-top) - env(safe-area-inset-bottom))";
      modal.classList.toggle("short", available < 420);
    }
  }
  if (home) {
    dock.classList.add("traveller");
    modal.classList.add("anchored");
    const observer = new ResizeObserver(follow);
    observer.observe(document.body);
    observer.observe(dock);
    document.addEventListener("focusin", follow);
    friend.addEventListener("focus", () => {
      keyboardFocus = friend.matches(":focus-visible");
      follow();
    });
    friend.addEventListener("blur", () => {
      keyboardFocus = false;
      follow();
    });
    friend.addEventListener("keydown", () => {
      keyboardFocus = true;
      follow();
    });
    for (const event of ["resize", "scroll"]) {
      addEventListener(event, follow, { passive: true });
      viewport?.addEventListener(event, follow, { passive: true });
    }
    addEventListener("pageshow", follow);
    motion.addEventListener("change", follow);
  }
  follow();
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
    follow();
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
    if (!online || first.id === "contact" || first.id === "collaboration")
      return local;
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
