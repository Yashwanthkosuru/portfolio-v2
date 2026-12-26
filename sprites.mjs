// Original 2D artwork. Coordinates refer to logical pixels.
const ink = "#11122c",
  shade = "#222449",
  brick = "#664261",
  slate = "#434079",
  honey = "#ffc476",
  lit = "#fff1ac",
  blue = "#93abea",
  edge = "#a86b73";
/** @param {number} w @param {number} h @param {string} art */
const sprite = (w, h, art) =>
  `<svg viewBox="0 0 ${w} ${h}" class="pixel" shape-rendering="crispEdges" aria-hidden="true">${art}</svg>`;
/** @param {number} x @param {number} y @param {number} w @param {number} h @param {string} c */
const box = (x, y, w, h, c) =>
  `<path fill="${c}" d="M${x} ${y}h${w}v${h}H${x}Z"/>`;
/** @param {number} n @param {(i:number)=>string} f */
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
/** @param {number} id */
export function house(id) {
  const roof = [16, 12, 17, 13][id],
    wall = [brick, slate, "#754651", "#36507a"][id];
  let art =
    box(4, roof, 32, 37 - roof, ink) +
    box(6, roof, 28, 36 - roof, wall) +
    box(30, roof, 4, 36 - roof, shade);
  art += box(9, roof - 10, 4, 10, shade) + box(8, roof - 10, 6, 2, edge);
  art += repeat(
    roof - 4,
    (i) =>
      box(17 - i, 4 + i, 6 + i * 2, 1, i % 3 === 0 ? "#575687" : shade) +
      box(17 - i, 4 + i, 2, 1, blue),
  );
  art += box(2, roof - 1, 36, 2, ink) + box(3, roof - 1, 33, 1, edge);
  if (id === 1)
    art +=
      box(15, 4, 10, 9, ink) +
      box(16, 5, 8, 7, honey) +
      box(19, 6, 1, 3, ink) +
      box(20, 8, 2, 1, ink);
  if (id === 3)
    art +=
      box(19, 0, 1, 8, blue) + box(18, 0, 3, 2, lit) + box(17, 4, 5, 1, honey);
  art += repeat(
    3,
    (i) =>
      box(8 + i * 8, roof + 3, 6, 7, ink) +
      box(9 + i * 8, roof + 4, 4, 5, i === id ? blue : honey) +
      box(10 + i * 8, roof + 4, 1, 5, brick) +
      box(9 + i * 8, roof + 5, 4, 1, lit),
  );
  art +=
    box(6, 26, 27, 9, ink) +
    box(9, 27, 12, 7, honey) +
    box(10, 28, 10, 3, lit) +
    box(14, 27, 1, 7, shade) +
    box(23, 27, 6, 9, brick) +
    box(24, 28, 4, 4, honey);
  art +=
    repeat(7, (i) => box(5 + i * 4, 24, 4, 3, i % 2 === 0 ? edge : wall)) +
    box(2, 36, 36, 2, ink) +
    box(5, 35, 27, 1, edge);
  return sprite(40, 39, art);
}
export const skyline = sprite(
  480,
  65,
  repeat(36, (i) => {
    const h = 8 + ((i * 23) % 25),
      x = i * 14,
      y = 60 - h;
    return (
      box(x, y, 14, h + 6, shade) +
      box(x + 3, y - 6, 2, 6, shade) +
      repeat(6, (j) => box(x + j, y - j, 14 - 2 * j, 1, shade)) +
      repeat(
        3,
        (j) =>
          box(x + 2 + 4 * j, y + 3, 2, 3, (i + j) % 4 ? honey : slate) +
          box(x + 2 + 4 * j, y + 10, 2, 3, (i + j) % 3 ? slate : edge),
      )
    );
  }) +
    repeat(22, (i) => {
      const x = i * 23 - 6,
        y = 39 + ((i * 7) % 17);
      return (
        box(x, y, 24, 66 - y, ink) +
        repeat(9, (j) => box(x + j, y - j, 23 - j * 2, 1, ink)) +
        box(x + 16, y - 10, 3, 9, ink) +
        repeat(
          3,
          (j) =>
            box(x + 4 + j * 6, y + 2, 3, 4, (i + j) % 3 ? brick : honey) +
            box(x + 4 + j * 6, y + 10, 3, 4, (i + j) % 4 ? slate : lit),
        )
      );
    }),
);
export const prizes = [
  sprite(
    26,
    26,
    box(4, 5, 18, 8, honey) +
      box(6, 6, 14, 5, ink) +
      box(7, 3, 12, 11, edge) +
      box(8, 4, 9, 10, honey) +
      box(9, 5, 2, 6, lit) +
      box(9, 13, 8, 3, honey) +
      box(11, 15, 4, 6, honey) +
      box(7, 20, 12, 2, edge) +
      box(5, 22, 16, 2, honey) +
      box(6, 2, 14, 2, lit),
  ),
  sprite(
    26,
    26,
    box(7, 2, 5, 9, slate) +
      box(14, 2, 5, 9, blue) +
      box(6, 10, 14, 11, honey) +
      box(8, 8, 10, 15, honey) +
      box(8, 11, 10, 9, edge) +
      box(11, 12, 4, 7, lit) +
      box(9, 14, 8, 3, lit),
  ),
  sprite(
    26,
    26,
    box(6, 4, 15, 19, brick) +
      box(4, 3, 15, 18, lit) +
      box(6, 5, 11, 3, honey) +
      box(6, 10, 10, 1, edge) +
      box(6, 13, 7, 1, edge) +
      box(14, 15, 7, 8, "#e27661") +
      box(16, 16, 3, 4, honey),
  ),
];
export const mail = sprite(
  36,
  30,
  box(2, 6, 32, 22, ink) +
    box(4, 7, 28, 19, honey) +
    repeat(
      9,
      (j) =>
        box(4 + j, 7 + j, 28 - j * 2, 1, lit) +
        box(4 + j, 8 + j, 2, 1, edge) +
        box(30 - j, 8 + j, 2, 1, edge),
    ) +
    box(15, 14, 6, 6, "#c96363") +
    box(16, 15, 3, 2, "#ff9071"),
);
export const cup = sprite(
  26,
  28,
  box(20, 11, 5, 8, honey) +
    box(20, 13, 3, 4, ink) +
    box(3, 9, 18, 12, edge) +
    box(4, 10, 15, 11, honey) +
    box(7, 21, 10, 2, edge) +
    box(2, 23, 21, 2, lit) +
    box(3, 8, 18, 2, lit) +
    box(6, 9, 12, 1, brick) +
    box(8, 2, 2, 4, blue) +
    box(13, 0, 2, 5, blue),
);

const band = `<path fill="#14132e" d="M6 31V17H8V13H10V10H13V7H17V5H22V3H34V5H39V7H43V10H46V13H48V17H50V31H44V19H42V16H40V14H37V12H33V11H23V12H19V14H16V16H14V19H12V31Z"/>
<path fill="currentColor" d="M8 24V17H10V13H12V10H15V8H19V6H23V5H33V6H37V8H41V10H44V13H46V17H48V24H46V18H44V15H42V13H39V11H36V10H32V9H24V10H20V11H17V13H14V15H12V18H10V24Z"/>
<path fill="#fff1cd" d="M11 14h1v-4h3v-2h4v-2h4v-1h10v1H23v1h-4v2h-4v2h-2v3z"/>`;
const ear =
  box(7, 21, 5, 12, ink) +
  box(8, 22, 2, 8, blue) +
  box(10, 24, 2, 5, slate) +
  box(7, 28, 11, 17, ink) +
  box(4, 30, 17, 13, ink) +
  box(3, 33, 18, 7, ink) +
  box(13, 26, 6, 20, ink) +
  box(15, 28, 4, 15, slate) +
  box(16, 30, 3, 12, shade) +
  box(13, 30, 2, 11, brick) +
  box(7, 30, 5, 13, "currentColor") +
  box(5, 32, 7, 9, "currentColor") +
  box(6, 32, 2, 6, lit) +
  box(8, 30, 3, 2, lit) +
  box(10, 40, 2, 3, edge) +
  box(8, 36, 3, 3, ink) +
  box(9, 37, 1, 1, honey);
export const headphones = sprite(
  56,
  51,
  band +
    ear +
    `<g transform="translate(56) scale(-1 1)">${ear}</g>` +
    repeat(5, (j) =>
      box(23 + 2 * j, 27 - [1, 3, 6, 3, 1][j], 1, 2 * [1, 3, 6, 3, 1][j], ink),
    ),
).replace('class="pixel"', 'class="phones pixel"');
