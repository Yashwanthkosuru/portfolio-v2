(() => {
  const tour = document.querySelector(".discovery"),
    flow = document.querySelector(".pipeline");
  if (!tour || !flow) return;
  const $ = (s) => document.querySelector(s),
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  const questions = [
    ["Where will you use your laptop?", "Travel", "Home", "Office"],
    ["How much memory do you need?", "8 GB", "16 GB or more", "No preference"],
    ["What matters most to you?", "Performance", "Display", "Lightweight"],
  ];
  // Each event changes the same form, results list or comparison drawer.
  // [time, application state, question index or processing path]
  const events = [
    [0, "home"],
    [2200, "select"],
    [3400, "ask", 0],
    [5100, "answer", 0],
    [6400, "next", 0],
    [6900, "ask", 1],
    [8500, "answer", 1],
    [9800, "next", 1],
    [10300, "ask", 2],
    [11900, "answer", 2],
    [13400, "next", 2],
    [14000, "send", 0],
    [15500, "send", 1],
    [17000, "send", 2],
    [18700, "send", 3],
    [20300, "send", 4],
    [22000, "send", 5],
    [23700, "send", 6],
    [25400, "send", 7],
    [27000, "results"],
    [29100, "pick"],
    [30500, "both"],
    [32000, "compare"],
    [35100, "detail"],
  ];
  const messages = [
    "Send the answers to the backend as a discovery request.",
    "Look up matching laptop records in PostgreSQL first.",
    "One record lacks a weight. Only missing or stale information takes this branch.",
    "Validate the retrieved detail and store it for future searches.",
    "Filter out laptops below the 16 GB requirement.",
    "Score specifications in application code. Add a bonus for low weight.",
    "Order the remaining matches by fit for this traveller.",
    "Return the ranked models and reasons to the interface.",
  ];
  const nodes = [...flow.querySelectorAll(".station")],
    wires = [...flow.querySelectorAll(".wire")],
    dot = $(".packet24"),
    pause = $(".hold24"),
    caption = $(".log24");
  const fallback = caption.textContent;
  let t = 0,
    last = 0,
    index = -1,
    frame = 0,
    manual = false,
    onscreen = false;
  const active = () =>
    onscreen &&
    !manual &&
    !motion.matches &&
    !document.hidden &&
    !document.documentElement.classList.contains("paused");
  function paint(n) {
    index = n;
    const [, state, k] = events[n],
      asking = n >= 2 && n <= 10,
      done = n >= 19;
    tour.dataset.step = n;
    tour.dataset.view = state;
    tour.dataset.area =
      n < 2 ? "home" : asking ? "form" : done ? "results" : "busy";
    $(".crumb").textContent =
      n < 2 ? "Home" : asking ? "Laptops" : done ? "Matches" : "Search";
    if (asking) {
      const question = questions[k];
      $(".qindex").textContent = "Question " + (k + 1) + " of 3";
      $(".ask24").textContent = question[0];
      $(".progress24 i").style.width =
        (100 * (k + (state === "ask" ? 0 : 1))) / 3 + "%";
      $(".tokens24").textContent =
        questions
          .slice(0, k)
          .map((q, i) => q[i + 1])
          .join("   ·   ") || "Your preferences";
      if (state === "ask" || !$(".choices24").children.length) {
        $(".choices24").replaceChildren(
          ...question.slice(1).map((label) => {
            let el = document.createElement("span");
            el.textContent = label;
            return el;
          }),
        );
      }
      if (state !== "ask")
        $(".choices24").children[k].classList.add("selected");
      $(".actions24 b").textContent =
        k === 2 ? "Show recommendations →" : "Continue →";
    }
    if (state === "send")
      $(".wait24 span").textContent =
        k < 2
          ? "Checking laptop specifications…"
          : k < 5
            ? "Reviewing product details…"
            : "Matching your preferences…";
    const wire = state === "send" ? k : -1;
    const node = wire >= 0 ? [1, 2, 3, 2, 4, 5, 6, 0][wire] : 0;
    nodes.forEach((el, i) => el.classList.toggle("live", i === node));
    nodes[0].querySelector("text").textContent =
      done || wire === 7 ? "Results" : "Answers";
    wires.forEach((el, i) => el.classList.toggle("live", i === wire));
    dot.style.visibility = wire < 0 ? "hidden" : "visible";
    caption.textContent = motion.matches
      ? fallback
      : wire >= 0
        ? messages[k]
        : done
          ? "Finch Air ranks first. Both have 16 GB, but Finch is lighter."
          : asking
            ? "Collecting preferences · " +
              (k + (state === "ask" ? 0 : 1)) +
              " of 3 answers recorded."
            : "Choose a category to load its questionnaire from stored data.";
    pause.disabled = n === events.length - 1;
    pause.textContent = pause.disabled
      ? "Finished"
      : manual
        ? "Resume"
        : "Pause";
  }
  function tick(now) {
    if (last) t += Math.min(120, now - last);
    last = now;
    if (index + 1 < events.length && events[index + 1][0] <= t)
      paint(index + 1);
    const [start, state, k] = events[index];
    if (state === "send") {
      const path = wires[k],
        pos = path.getPointAtLength(
          path.getTotalLength() *
            Math.min(1, (t - start) / (events[index + 1][0] - start)),
        );
      dot.setAttribute("cx", pos.x);
      dot.setAttribute("cy", pos.y);
    }
    if (index < events.length - 1) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    tour.classList.toggle("still", !active());
    flow.classList.toggle("still", !active());
    if (active() && index < events.length - 1)
      frame = requestAnimationFrame(tick);
  }
  function restart() {
    manual = false;
    t = 0;
    tour.classList.toggle("running", !motion.matches);
    paint(0);
    sync();
  }
  pause.onclick = () => {
    manual = !manual;
    pause.textContent = manual ? "Resume" : "Pause";
    sync();
  };
  $(".replay24").onclick = restart;
  motion.addEventListener("change", restart);
  document.addEventListener("visibilitychange", sync);
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  const visible = new Set();
  let started = false;
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      if (visible.has(tour)) started = true;
      onscreen = started && visible.size > 0;
      sync();
    },
    { threshold: 0.12 },
  );
  watcher.observe(tour);
  watcher.observe(flow);
  restart();
})();
