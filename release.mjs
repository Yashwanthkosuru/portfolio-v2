// Stage the approved static files without uploading source, tests or history.
import {
  readFileSync,
  writeFileSync,
  copyFileSync,
  mkdirSync,
  existsSync,
  unlinkSync,
} from "node:fs";
const raw =
  process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
    ? ""
    : process.env.SITE_ORIGIN?.trim();
const origin = raw ? new URL(raw).origin : "";
if (
  raw &&
  (!/^https:\/\/[a-z0-9.-]+\.[a-z]+\/?$/i.test(raw) ||
    /yashwanth-a-kosuru\.com$/i.test(origin))
)
  throw Error("Use an approved HTTPS origin without path or credentials");
const pages = [
  "index",
  "listing",
  "orders",
  "migration",
  "federation",
  "ybuy",
  "404",
];
const files =
  "mark.svg share.jpg Yashwanth_AK_Resume.pdf Learning.webp Rising.webp Tower.webp glory.webp insta.webp trophy.webp guide.svg room-0.webp room-1.webp room-2.webp room-3.webp site.css night.css polish.css refine.css theme.js studio.js manrope-LICENSE mono-LICENSE space-LICENSE manrope.woff2 mono.woff2 space.woff2".split(
    " ",
  );
mkdirSync("public", { recursive: true });
for (const f of files) copyFileSync(`dist/${f}`, `public/${f}`);
const urls = [];
for (const page of pages) {
  const file = `${page}.html`;
  let html = readFileSync(`dist/${file}`, "utf8");
  if (page === "404")
    html = html.replaceAll(/(href|src)="(?!#|https:|mailto:)/g, '$1="/');
  else if (origin) {
    const url = `${origin}/${page === "index" ? "" : file}`;
    urls.push(url);
    html = html.replace(
      '<meta name="robots" content="noindex, nofollow">',
      `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/share.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Yashwanth A Kosuru, backend and full stack engineer, at a pixel-art desk after dark"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${origin}/share.jpg">`,
    );
  }
  writeFileSync(`public/${file}`, html);
}
if (origin)
  writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
  );
else if (existsSync("public/sitemap.xml")) unlinkSync("public/sitemap.xml");
writeFileSync(
  "public/robots.txt",
  origin
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
