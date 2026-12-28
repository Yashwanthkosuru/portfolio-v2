(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // One clock per illustration. Only visible, unpaused scenes advance.
  function play(el, length, render, pace = (_, next) => next) {
    const hold = el.querySelector(".hold24"),
      replay = el.querySelector(".replay24");
    let time = 0,
      frame = 0,
      last = null,
      visible = false,
      paused = false,
      done = false;
    function tick(now) {
      if (last !== null) time = Math.min(length, pace(time, time + now - last));
      last = now;
      render(time);
      if (time === length) {
        done = true;
        sync();
      } else frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = null;
      const run =
        visible &&
        !paused &&
        !done &&
        !document.hidden &&
        !reduced.matches &&
        !document.documentElement.classList.contains("paused");
      el.classList.toggle("still", !run);
      el.classList.toggle("running", !reduced.matches);
      hold.disabled = done;
      hold.textContent = done
        ? time === length
          ? "Finished"
          : "Manual"
        : paused
          ? "Resume"
          : "Pause";
      if (run) frame = requestAnimationFrame(tick);
    }
    hold.onclick = () => {
      paused = !paused;
      sync();
    };
    replay.onclick = () => {
      time = 0;
      paused = done = false;
      render(0);
      sync();
    };
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.16;
        sync();
      },
      { threshold: [0, 0.16] },
    ).observe(el);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    render(0);
    sync();
    return () => {
      done = true;
      sync();
    };
  }
  const canal = document.querySelector(".canal");
  if (canal) {
    const rail = canal.querySelector(".waypoints");
    const clamp = (x) => Math.max(0, Math.min(1, x)),
      ease = (x) => (1 - Math.cos(Math.PI * clamp(x))) / 2;
    function position(bus, flight) {
      rail.style.setProperty("--bus", 14 + 33 * bus + "%");
      rail.style.setProperty("--plane", 51 + 99 * flight + "%");
      rail.style.setProperty("--lift", -140 * Math.sin(flight * Math.PI) + "%");
      rail.style.setProperty("--pitch", flight * 32 - 16 + "deg");
    }
    let selected = -1;
    const cancel = play(canal, 13400, (t) => {
      position(ease((t - 3600) / 2600), ease((t - 10400) / 3000));
      const n = t < 6200 ? 0 : t < 13400 ? 1 : 2;
      if (n !== selected) {
        selected = n;
        canal.dispatchEvent(new CustomEvent("journey", { detail: n }));
      }
    });
    rail.querySelectorAll("button").forEach((b, i) =>
      b.addEventListener("click", () => {
        cancel();
        selected = i;
        position(i === 0 ? 0 : 1, i === 2 ? 1 : 0);
      }),
    );
  }
  const tour = document.querySelector(".discovery");
  if (tour) {
    const $ = (s) => tour.querySelector(s);
    const records = [
      [
        0,
        "browse",
        "Product discovery",
        "What are you looking for?",
        ["Audio", "Laptops", "Cameras"],
        "Explore a category",
      ],
      [
        2300,
        "choose",
        "Category selected",
        "Laptops",
        ["Audio", "Laptops", "Cameras"],
        "Finding relevant questions…",
        1,
      ],
      [
        3900,
        "question",
        "01 / 04",
        "Where will you use it?",
        ["Travel", "Home", "Office"],
        "Laptops",
      ],
      [
        5450,
        "answer",
        "01 / 04",
        "Where will you use it?",
        ["Travel", "Home", "Office"],
        "Laptops · Travel",
        0,
      ],
      [
        7100,
        "question",
        "02 / 04",
        "Required laptop RAM?",
        ["8 GB", "16 GB or more", "No preference"],
        "Laptops · Travel",
      ],
      [
        8750,
        "answer",
        "02 / 04",
        "Required laptop RAM?",
        ["8 GB", "16 GB or more", "No preference"],
        "Travel · 16 GB minimum",
        1,
      ],
      [
        10100,
        "question",
        "03 / 04",
        "Maximum budget?",
        ["€800", "€1,200", "Flexible"],
        "Travel · 16 GB minimum",
      ],
      [
        11300,
        "answer",
        "03 / 04",
        "Maximum budget?",
        ["€800", "€1,200", "Flexible"],
        "Travel · 16 GB · Up to €1,200",
        1,
      ],
      [
        12800,
        "question",
        "04 / 04",
        "Top priority?",
        ["Power", "Display", "Low weight"],
        "Travel · 16 GB minimum",
      ],
      [
        14100,
        "answer",
        "04 / 04",
        "Top priority?",
        ["Power", "Display", "Low weight"],
        "16 GB required · Portability first",
        2,
      ],
      [
        15600,
        "send",
        "Discovery request",
        "Finding your matches…",
        ["Travel", "16 GB+", "Lightweight"],
        "Checking stored specifications",
      ],
      [
        17500,
        "score",
        "Matching specifications",
        "Ranking laptops…",
        ["Travel", "16 GB+", "Lightweight"],
        "Applying the portability preference",
      ],
      [
        19300,
        "results",
        "Your shortlist",
        "Finch Air ranks first",
        [],
        "Both meet your budget and RAM minimum.",
      ],
      [
        21500,
        "compare",
        "Side by side",
        "Same memory, different weight",
        [],
        "Arbor Pro weighs 700 g more.",
      ],
      [
        23900,
        "winner",
        "Why Finch Air?",
        "A lighter travel companion",
        [],
        "Finch is lighter. You put portability first.",
      ],
      [
        26800,
        "compare",
        "Change priority",
        "Screen size over weight",
        [],
        "Reusing the same specifications…",
      ],
      [
        28900,
        "winner",
        "Reranked · No new AI call",
        "Arbor Pro takes first place",
        [],
        "The 16″ display now outweighs the extra 700 g.",
      ],
    ];
    let step = -1;
    play(tour, 32700, (t) => {
      const i = records.findLastIndex((row) => t >= row[0]);
      $(".meter24 i").style.transform = "scaleX(" + t / 32700 + ")";
      if (i === step) return;
      step = i;
      const [, view, key, title, choices, summary, pick] = records[i];
      tour.dataset.view = view;
      tour.classList.toggle("larger", i === records.length - 1);
      tour.dataset.step = i;
      $(".key24").textContent = key;
      $(".ask24").textContent = title;
      $(".summary24").textContent = summary;
      if (!["answer", "choose", "score"].includes(view)) {
        $(".choices24").replaceChildren(
          ...choices.map((text) => {
            const span = document.createElement("span");
            span.textContent = text;
            return span;
          }),
        );
      }
      Array.from($(".choices24").children).forEach((span, j) =>
        span.classList.toggle("selected", j === pick),
      );
    });
  }
  for (const flow of document.querySelectorAll(".pipeline")) {
    const nodes = [...flow.querySelectorAll(".station")];
    let current = -1;
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.42) visible.add(entry.target);
          else visible.delete(entry.target);
        }
      },
      { rootMargin: "-105px 0px -24px 0px", threshold: [0, 0.42] },
    );
    nodes.forEach((n) => observer.observe(n));
    flow.querySelector(".replay24").addEventListener("click", () =>
      nodes[0].scrollIntoView({
        block: "center",
        behavior: "instant",
      }),
    );
    play(
      flow,
      nodes.length * 3200,
      (t) => {
        const i = Math.min(nodes.length - 1, Math.floor(t / 3200));
        if (current !== i) {
          current = i;
          flow.querySelector(".state24").textContent =
            nodes[i].querySelector("small").textContent;
          nodes.forEach((node, j) => {
            node.classList.toggle("live", i === j);
            node.classList.toggle("sent", j < i);
            node.style.removeProperty("--step");
          });
        }
        nodes[i].style.setProperty(
          "--step",
          Math.min(100, Math.max(0, (t - i * 3200 - 1000) / 22)) + "%",
        );
      },
      (time, next) => {
        // A long scroll can skip several stations. Resume at the first readable one.
        if (!visible.size) return time;
        if (!visible.has(nodes[current]))
          return nodes.findIndex((n) => visible.has(n)) * 3200;
        const target = Math.floor(next / 3200);
        if (target < nodes.length && !visible.has(nodes[target])) return time;
        return next;
      },
    );
  }
})();
