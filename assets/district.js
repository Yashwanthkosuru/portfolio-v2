(() => {
  const zone = document.querySelector(".borough"),
    map = zone.querySelector(".track"),
    guide = map.querySelector(".guide"),
    packet = map.querySelector(".packet"),
    list = zone.querySelector("ol"),
    layers = zone.querySelector(".layers");
  const nodes = [...map.querySelectorAll("button")],
    tours = [...zone.querySelectorAll(".traces button")];
  const { layout, scenarios, edges } = JSON.parse(map.dataset.plan);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const state = { location: "api", trace: -1, step: 0, visible: true };
  const animate = () =>
    !still.matches &&
    !document.documentElement.classList.contains("paused") &&
    state.visible &&
    !document.hidden;
  let journey, clock;
  const point = (id, walk = false) => ({
    left: layout[id][0] - (walk ? 10 : 0) + "%",
    top: layout[id][1] + (walk ? 4 : 0) + "%",
  });
  function halt() {
    clearTimeout(clock);
    journey?.cancel();
    guide.classList.remove("walking");
  }
  function travel(el, a, b, walk) {
    const route = [a];
    if (a !== "api" && b !== "api") route.push("api");
    route.push(b);
    const frames = route.map((id) => point(id, walk));
    Object.assign(el.style, frames.at(-1));
    if (!animate() || a === b) return;
    if (walk) guide.classList.add("walking");
    journey = el.animate(frames, {
      duration: walk ? 600 : 820,
      easing: walk ? "steps(14)" : "ease-in-out",
    });
    journey.onfinish = () => guide.classList.remove("walking");
  }
  function visit(n) {
    halt();
    state.trace = -1;
    list.hidden = packet.hidden = true;
    layers.hidden = guide.hidden = false;
    tours.forEach((b) => b.setAttribute("aria-pressed", "false"));
    nodes.forEach((b, i) => {
      b.classList.remove("lit");
      b.setAttribute("aria-pressed", String(i === n));
      layers.children[i].hidden = i !== n;
    });
    const to = nodes[n].dataset.node;
    travel(guide, state.location, to, true);
    state.location = to;
  }
  function play() {
    if (state.trace < 0) return;
    const steps = scenarios[state.trace][1];
    const instant = !animate();
    if (instant) state.step = steps.length - 1;
    const [to, , independent] = steps[state.step];
    const from = steps[Math.max(0, state.step - 1)][0];
    packet.hidden = instant || !!independent;
    if (!packet.hidden && edges.some((e) => e.includes(from) && e.includes(to)))
      travel(packet, from, to, false);
    else Object.assign(packet.style, point(to));
    nodes.forEach((b) =>
      b.classList.toggle(
        "lit",
        steps.slice(0, state.step + 1).some(([id]) => id === b.dataset.node),
      ),
    );
    Array.from(list.children).forEach((item, i) =>
      item.classList.toggle("now", !instant && i === state.step),
    );
    if (state.step < steps.length - 1)
      clock = setTimeout(() => {
        state.step++;
        play();
      }, 1530);
  }
  nodes.forEach((b, i) => (b.onclick = () => visit(i)));
  tours.forEach(
    (b, i) =>
      (b.onclick = () => {
        halt();
        state.trace = i;
        state.step = 0;
        nodes.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
        tours.forEach((btn) =>
          btn.setAttribute("aria-pressed", String(btn === b)),
        );
        list.replaceChildren(
          ...scenarios[i][1].map(([id, text]) => {
            const li = document.createElement("li");
            li.textContent = text;
            return li;
          }),
        );
        guide.hidden = layers.hidden = true;
        list.hidden = false;
        play();
      }),
  );
  visit(0);
  function settle() {
    if (!animate()) {
      halt();
      play();
    }
  }
  new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    map.classList.toggle("away", !state.visible);
    settle();
  }).observe(map);
  new MutationObserver(settle).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  still.addEventListener("change", settle);
  document.addEventListener("visibilitychange", settle);
})();
