// Four poses on a 24 × 30 grid. The glasses catch light as he waves.
const ink = {
  k: "#100f26",
  h: "#27213c",
  l: "#4b3861",
  p: "#664ba2",
  v: "#ae87e1",
  d: "#3b3064",
  b: "#ac5941",
  s: "#f6955d",
  a: "#ffd18b",
  w: "#fff5d0",
};
const face = [
  ".........kkk..kk",
  "......kkkhhhkkhhkk",
  "....kkllhhhhhhhhhhk",
  "...klhhhhhhkkhhhhhhkk",
  "..klhhhhhkkhhhhhkkkkhk",
  "..khhhkkkkhhhkkkhhhkhk",
  ".khhhkdddkhkkssbkkhhkk",
  ".khhkdpvpdksaaaaasskk",
  ".kkhkdvpvdkbsssssbbsk",
  "..khkdpppdkkkkkkbkkkkk",
  "..kkkdpppdkwllwkkwllwk",
  "...kkkdddkklhhwksklhwk",
  "....khkkkbskkkkasskkk",
  "....kkhkkbbssasssssk",
  ".....kkdpkkbbsskkak",
  "....kpvvpppkkbbssk",
  "...kpvppdppppkkkkk",
  "...kdpppddddpppvvk",
  "....kddkppppdppddk",
  "....kpppkdppsdpsdk",
  "....kpppkddpppppdk",
  "....kdddkddkkkkpdk",
  "....kssbkdddddppdk",
  ".....kkkdddddddddk",
  "......kkkkkkkkkkkk",
  "......khhhhhhkhhhk",
  "......khhhkkkhhhhk",
  ".....kkdddk.kddddkk",
  ".....kvpppkkkpppppak",
  ".....kaaaaakkkkkkkak",
];
const pixels = [0, 1, 2, 3]
  .map((frame) => {
    const rows = face.slice();
    if (frame === 2) rows[10] = "..kkkdpppdkhhhhkkhhhhk";
    const hand = [".ksak", ".ksbk", ".kvpk", "kppdk", "kddk", "kkk"];
    return rows
      .map((row, y) => {
        if (y >= 13 && y < 19)
          row = row.slice(0, 19).padEnd(19, ".") + hand[y - 13];
        return [...row]
          .map((c, x) =>
            c === "."
              ? ""
              : `<path fill="${ink[/** @type {keyof typeof ink} */ (c)]}" d="M${24 * frame + x - (x >= 19 && y >= 13 && y < 17 && frame % 2 ? 1 : 0)} ${y + (frame === 3 && y < 24 ? 1 : 0)}h1v1h-1z"/>`,
          )
          .join("");
      })
      .join("");
  })
  .join("");
const groups = new Map();
for (const [, fill, path] of pixels.matchAll(
  /<path fill="([^"]+)" d="([^"]+)"/g,
)) {
  groups.set(fill, (groups.get(fill) ?? "") + path);
}
export const strip =
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="30" viewBox="0 0 96 30" shape-rendering="crispEdges">' +
  [...groups]
    .map(([fill, path]) => `<path fill="${fill}" d="${path}"/>`)
    .join("") +
  "</svg>";
