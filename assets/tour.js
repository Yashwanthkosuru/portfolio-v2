(() => {
  const tour = document.querySelector(".discovery");
  if (!tour) return;
  const $ = (s) => tour.querySelector(s),
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  const stages = [
    [
      "Discover",
      "What are you looking for?",
      "Search across categories",
      "Start with a product, not a list of filters.",
    ],
    [
      "Laptops",
      "Find a laptop",
      "Laptops  ✓",
      "Load relevant questions from stored category data.",
    ],
    [
      "Questions",
      "Where will you use it?",
      "On the move   /   At a desk",
      "The questionnaire adapts to the chosen category.",
    ],
    [
      "Answers",
      "On the move",
      "✓  Lightweight     ✓  16 GB or more",
      "Capture the memory requirement and a preference for low weight.",
    ],
    [
      "Request",
      "Finding a match…",
      "Laptops · 16 GB+ · travel",
      "Build a discovery request from those answers.",
    ],
    [
      "Database",
      "Checking saved specs…",
      "Read product records",
      "Query PostgreSQL first. Reuse complete, current data.",
    ],
    [
      "AI if needed",
      "Checking missing details…",
      "One incomplete record",
      "Only missing, insufficient or stale data needs enrichment. Save retrieved information for reuse.",
    ],
    [
      "Validate",
      "Checking requirements…",
      "16 GB minimum",
      "Validate specifications and filter unsuitable candidates.",
    ],
    [
      "Score",
      "Matching specifications…",
      "Memory ✓   Travel ✓",
      "Application code scores the specs and adds a bonus for preference matches.",
    ],
    [
      "Rank",
      "Ordering matches…",
      "Lightweight first",
      "Sort by fit. Both meet the memory requirement.",
    ],
    [
      "Results",
      "Your matches",
      "1   Finch Air      /      2   Arbor Pro",
      "Return recommendations and reasons to the interface.",
    ],
    [
      "Compare",
      "Finch Air vs Arbor Pro",
      "16 GB · 1.2 kg     /     16 GB · 1.9 kg",
      "Compare the two fictional laptops side by side.",
    ],
    [
      "Why Finch?",
      "Finch Air wins for travel",
      "16 GB   ·   1.2 kg",
      "Both meet your memory requirement. Finch ranks first because it weighs less.",
    ],
  ];
  let i = 0,
    visible = false,
    paused = false,
    timer;
  const flow = $(".route24"),
    pause = $(".hold24");
  flow.innerHTML =
    stages.map(([s]) => "<span>" + s + "</span>").join("") + "<i></i>";
  function schedule() {
    clearTimeout(timer);
    const stop =
      !visible ||
      paused ||
      document.hidden ||
      document.documentElement.matches(".paused") ||
      document.body.matches(".paused");
    tour.classList.toggle("still", stop);
    if (stop || motion.matches || i === stages.length - 1) return;
    timer = setTimeout(
      () => {
        i++;
        paint();
      },
      i === 11 ? 3400 : 2100,
    );
  }
  function place() {
    const el = flow.children[i];
    flow.lastChild.style.transform =
      "translate(" +
      (el.offsetLeft + 5) +
      "px," +
      (el.offsetTop + el.offsetHeight / 2 - 4) +
      "px)";
  }
  function paint() {
    tour.classList.toggle("running", !motion.matches);
    const [a, b, c, d] = stages[i];
    $(".stage24").textContent = i + 1 + " / " + stages.length + "   ·   " + a;
    $(".screen24 strong").textContent = b;
    const answers = $(".screen24 small");
    answers.replaceChildren(
      ...c.split(/ +\/ +| +✓  /).map((part, index) => {
        const option = document.createElement("span");
        option.textContent = (i === 3 && index ? "✓ " : "") + part;
        return option;
      }),
    );
    $(".why24").textContent = d;
    tour.dataset.step = i;
    flow
      .querySelectorAll("span")
      .forEach((el, j) => el.classList.toggle("lit", j === i));
    pause.textContent = paused ? "Resume" : "Pause";
    pause.disabled = i === stages.length - 1;
    place();
    schedule();
  }
  pause.onclick = () => {
    paused = !paused;
    paint();
  };
  $(".replay24").onclick = () => {
    paused = false;
    i = 0;
    paint();
  };
  motion.onchange = () => {
    i = 0;
    paint();
  };
  new ResizeObserver(place).observe(flow);
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      schedule();
    },
    { threshold: 0.15 },
  ).observe(tour);
  document.addEventListener("visibilitychange", schedule);
  for (const el of [document.body, document.documentElement])
    new MutationObserver(schedule).observe(el, {
      attributes: true,
      attributeFilter: ["class"],
    });
  paint();
})();
