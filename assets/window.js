(() => {
  const scene = document.querySelector(".scene"),
    sky = scene.querySelector(".panorama"),
    ctx = sky.getContext("2d"),
    air = scene.querySelector(".snow"),
    c = air.getContext("2d"),
    root = document.documentElement;
  const left = [
    [9, 0],
    [237, 0],
    [231, 45],
    [232, 124],
    [240, 174],
    [230, 246],
    [38, 251],
    [38, 229],
    [8, 223],
    [21, 120],
    [38, 54],
  ];
  function mask(g, points) {
    g.beginPath();
    for (const p of points) g.lineTo(...p);
    g.closePath();
    g.clip();
  }
  function build() {
    const day = root.classList.contains("day");
    ctx.save();
    mask(ctx, left);
    let seed = 29;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function box(x, y, w, h, col) {
      ctx.fillStyle = col;
      ctx.fillRect(Math.floor(x), Math.floor(y), w, h);
    }
    for (let i = 0; i < 65; i++)
      box(
        0,
        i * 2,
        250,
        2,
        day
          ? "hsl(215 74% " + (71 + i * 0.42) + "%)"
          : "hsl(232 53% " + (13 + i * 0.45) + "%)",
      );
    for (let k = 0; k < 92; k++)
      box(
        random() * 235,
        random() * 98,
        day ? 6 : 1,
        1,
        day ? "#fff1e65e" : "#aabdfa",
      );
    for (let l = 0; l < 4; l++) {
      for (let x = -5; x < 250;) {
        const w = 14 + Math.floor(random() * 21),
          y = 76 + l * 39 + Math.floor(random() * 32),
          h = 8 + Math.floor(random() * 12);
        const wall = (
          day
            ? ["#a79bb2", "#c7a597", "#b36f5c", "#76566a"]
            : ["#343870", "#262853", "#231d42", "#171832"]
        )[l];
        const roof = day ? "#524465" : "#11112b";
        box(x, y, w, 180, wall);
        box(x + w - 6, y, 6, 180, "#1f164655");
        box(x + 4, y - h - 6, 4, h, roof);
        for (let j = 0; j < h; j++) {
          const off = Math.floor((h - j) * 0.32);
          box(
            x + off,
            y - h + j,
            w - off * 2,
            1,
            j < 2 ? "#e8dfff" : j % 4 ? roof : "#494271",
          );
          box(x + off, y - h + j, 2, 1, "#aaa9de");
        }
        for (let a = 3; a < w - 4; a += 7)
          for (let b = 5; b < 54; b += 11) {
            box(x + a - 1, y + b - 1, 5, 8, roof);
            box(
              x + a,
              y + b,
              3,
              5,
              random() > 0.55 && !day ? "#ffba68" : day ? "#95b4e7" : "#535681",
            );
            box(x + a, y + b + 2, 3, 1, wall);
          }
        x += w;
      }
    }
    for (const x of [24, 81, 155, 225]) {
      box(x - 1, 0, 9, 255, "#120d24");
      box(x, 0, 5, 255, day ? "#724334" : "#28172e");
      box(x, 0, 1, 250, "#b27155");
    }
    for (const y of [53, 147, 239])
      for (let x = 0; x < 245; x++) {
        const top = y - Math.round(0.066 * x);
        box(x, top, 1, 7, "#140e24");
        box(x, top + 1, 1, 3, day ? "#825243" : "#3b223a");
        box(x, top, 1, 1, "#d39771");
      }
    ctx.restore();
  }
  build();
  let day = root.classList.contains("day");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // Each span follows the upper rail of a pane in the 640 by 320 composition.
  const spans = [];
  for (const y of [53, 147])
    for (const [a, b] of [
      [38, 79],
      [90, 153],
      [164, 223],
    ])
      spans.push([a, b, y, -0.066, y === 53 ? 80 : 84]);
  for (const [a, b, d] of [
    [312, 323, 40],
    [330, 358, 30],
    [375, 445, 69],
    [454, 510, 62],
    [519, 569, 29],
  ])
    spans.push([a, b, 12, 0.072, d]);
  function pixel(x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function pane(t, n, [a, b, y, m, d]) {
    let rail = (x) => Math.round(y + x * m);
    const cycle = 31 + (n % 6) * 1.85,
      elapsed = t + n * 0.71,
      round = Math.floor(elapsed / cycle),
      age = elapsed % cycle,
      peak =
        a +
        (0.32 + 0.35 * (0.5 + 0.5 * Math.sin(round * 67 + n * 9))) * (b - a);
    for (let row = 0; row < 2; row++) {
      c.save();
      const top = (x) => (row ? rail(x) + 7 : 0),
        bottom = (x) => (row ? rail(x) + d : rail(x) - 1);
      mask(c, [
        [a, top(a)],
        [b, top(b)],
        [b, bottom(b)],
        [a, bottom(a)],
      ]);
      if (n < 6) mask(c, left);
      for (let k = 0; k < (b - a) * 0.23; k++) {
        const f = k * 77.3 + n * 31 + row * 91;
        let x = a + (f % (b - a)) + Math.sin(t * 1.4 + f) * 3;
        let h = bottom(x) - top(x);
        let py = top(x) + ((t * (7 + (f % 9)) + f * 9) % h);
        const size = k % 4 ? 1 : 2;
        if (day) pixel(x, py + 1, size, 1, "#54749e");
        pixel(x, py, size, size, "#fffaff");
      }
      if (!row) {
        for (let x = a; x < b; x++) {
          const hill =
            Math.max(0, Math.sin(x * 0.23 + n) + 0.4) +
            Math.max(0, Math.cos(x * 0.52 + round));
          const mass = Math.max(
            0,
            Math.floor(
              1.25 * Math.sin(x * 0.38) + 0.6 + ((hill * age) / cycle) * 2.4,
            ),
          );
          if (mass) {
            pixel(x, rail(x) - mass - 1, 1, mass, "#a3b8e2");
            pixel(x, rail(x) - mass - 1, 1, 1, "#fff");
          }
        }
      } else if (age > cycle - 1.7) {
        let u = (age - cycle + 1.7) / 1.7;
        for (let j = 0; j < 6; j++)
          pixel(
            peak + j - 3 + u * j,
            top(peak) + u * u * d + (j % 3),
            2,
            2,
            "#f8f9ff",
          );
      }
      c.restore();
    }
  }
  let time = 0,
    last = 0,
    timer;
  const backdrop = document.createElement("canvas");
  backdrop.width = 180;
  backdrop.height = 225;
  backdrop.className = "mobile-view";
  backdrop.setAttribute("aria-hidden", "true");
  scene.parentElement.prepend(backdrop);
  const mobile = backdrop.getContext("2d");
  function frame() {
    const now = performance.now();
    time += Math.min(100, now - last) * 0.001;
    last = now;
    c.clearRect(0, 0, 640, 240);
    spans.forEach((span, n) => pane(time, n, span));
    const hot = scene.querySelector(".hot");
    for (let i = 0; i < (hot ? 14 : 5); i++) {
      let u = (time * 0.29 + i * 0.213) % 1;
      let x = 378 + Math.sin(u * 9 + i * 0.21) * (hot ? 8 : 4),
        y = 213 - u * (hot ? 49 : 28);
      c.globalAlpha = 0.48 * Math.sin(u * Math.PI);
      pixel(x, y, 4, 3, "#ffedcf");
      pixel(x + 1, y - 1, 2, 5, "#fffbea");
      pixel(x - 1, y + 1, 6, 1, "#fff");
    }
    c.globalAlpha = 1;
    if (innerWidth < 1000) {
      mobile.drawImage(sky, 40, 0, 180, 225, 0, 0, 180, 225);
      mobile.drawImage(air, 40, 0, 180, 225, 0, 0, 180, 225);
    }
  }
  function sync() {
    if (day !== root.classList.contains("day")) {
      day = !day;
      build();
      frame();
    }
    clearInterval(timer);
    if (
      still.matches ||
      root.classList.contains("paused") ||
      scene.classList.contains("away") ||
      document.hidden
    )
      return;
    last = performance.now();
    timer = setInterval(frame, 65);
  }
  const watch = new MutationObserver(sync);
  for (const el of [scene, root])
    watch.observe(el, { attributes: true, attributeFilter: ["class"] });
  still.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  frame();
  sync();
  const nav = document.querySelector("#masthead");
  function shade() {
    nav.classList.toggle("raised", scrollY > 45);
  }
  addEventListener("scroll", shade, { passive: true });
  shade();
  const alt = new Image();
  alt.src = day ? "room-0.webp" : "morning-0.webp";
})();
