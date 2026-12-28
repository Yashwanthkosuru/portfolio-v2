(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // One clock per illustration. Only visible, unpaused scenes advance.
  function play(el, length, render) {
    const hold = el.querySelector(".hold24"),
      replay = el.querySelector(".replay24");
    let time = 0,
      frame = 0,
      last = null,
      visible = false,
      paused = false,
      done = false;
    function tick(now) {
      if (last !== null) time = Math.min(length, time + now - last);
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
        "01 / 03",
        "Where will you use it?",
        ["Travel", "Home", "Office"],
        "Laptops",
      ],
      [
        5450,
        "answer",
        "01 / 03",
        "Where will you use it?",
        ["Travel", "Home", "Office"],
        "Laptops · Travel",
        0,
      ],
      [
        7100,
        "question",
        "02 / 03",
        "How much memory?",
        ["8 GB", "16 GB or more", "No preference"],
        "Laptops · Travel",
      ],
      [
        8750,
        "answer",
        "02 / 03",
        "How much memory?",
        ["8 GB", "16 GB or more", "No preference"],
        "Travel · 16 GB minimum",
        1,
      ],
      [
        10400,
        "question",
        "03 / 03",
        "What matters most?",
        ["Power", "Display", "Low weight"],
        "Travel · 16 GB minimum",
      ],
      [
        12000,
        "answer",
        "03 / 03",
        "What matters most?",
        ["Power", "Display", "Low weight"],
        "Travel · 16 GB minimum · Low weight",
        2,
      ],
      [
        13700,
        "send",
        "Discovery request",
        "Finding your matches…",
        ["Travel", "16 GB+", "Lightweight"],
        "Checking stored specifications",
      ],
      [
        15700,
        "score",
        "Matching specifications",
        "Ranking laptops…",
        ["Travel", "16 GB+", "Lightweight"],
        "Applying the portability preference",
      ],
      [
        17800,
        "results",
        "Your shortlist",
        "Finch Air ranks first",
        [],
        "Both laptops meet the memory requirement.",
      ],
      [
        20900,
        "compare",
        "Side by side",
        "Same memory, different weight",
        [],
        "Arbor Pro weighs 700 g more.",
      ],
      [
        24100,
        "winner",
        "Why Finch Air?",
        "A lighter travel companion",
        [],
        "Both have 16 GB. Finch wins because you prioritised low weight.",
      ],
    ];
    let step = -1;
    play(tour, 27900, (t) => {
      const i = records.findLastIndex((row) => t >= row[0]);
      $(".meter24 i").style.transform = "scaleX(" + t / 27900 + ")";
      if (i === step) return;
      step = i;
      const [, view, key, title, choices, summary, pick] = records[i];
      tour.dataset.view = view;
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
  const flow = document.querySelector(".pipeline");
  if (flow) {
    const nodes = [...flow.querySelectorAll(".station")];
    let current = -1;
    play(flow, nodes.length * 3200, (t) => {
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
    });
  }
})();
