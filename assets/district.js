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
  }
  function glide(from, id) {
    const target = point(id, true);
    Object.assign(guide.style, target);
    if (!animate() || !from) return;
    const x = (parseFloat(target.left) * map.clientWidth) / 100;
    const y = (parseFloat(target.top) * map.clientHeight) / 100;
    const distance = Math.hypot(
      x - parseFloat(from.left),
      y - parseFloat(from.top),
    );
    if (distance < 1) return;
    journey = guide.animate([from, { left: x + "px", top: y + "px" }], {
      duration: Math.min(
        940,
        (1000 * distance) / Math.max(410, map.clientWidth * 0.84),
      ),
      easing: "cubic-bezier(.22,.08,.26,1)",
    });
  }
  function travel(el, a, b) {
    const target = point(b);
    Object.assign(el.style, target);
    if (animate() && a !== b)
      journey = el.animate([point(a), target], {
        duration: 820,
        easing: "ease-in-out",
      });
  }
  function visit(n) {
    const current = getComputedStyle(guide);
    const from =
      guide.hidden || !guide.style.left
        ? null
        : { left: current.left, top: current.top };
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
    glide(from, to);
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
      travel(packet, from, to);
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
