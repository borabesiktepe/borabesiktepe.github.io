// Runs after `vite build`.
//
// GitHub Pages only serves files that exist. Without these copies, /about and
// /artworks fall through to 404.html and answer with HTTP 404, which keeps
// them out of Google. Each route gets its own HTML file with its own title,
// description and canonical URL; 404.html keeps the SPA fallback working.
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://borabesiktepe.com";
const base = readFileSync("dist/index.html", "utf8");

const artworks = JSON.parse(
  readFileSync("src/components/artworks-page/artworks.json", "utf8"),
);
const manifest = JSON.parse(readFileSync("src/utils/art-manifest.json", "utf8"));

const LINKS = `
        <a href="/">Bora Beşiktepe</a>
        <a href="/artworks">Artworks</a>
        <a href="/about">About</a>
        <a href="https://www.instagram.com/borabesiktepe/">Instagram</a>
        <a href="https://www.artstation.com/borabesiktepe">ArtStation</a>`;

// The plain text crawlers read before React runs. Without this every page
// would carry the home page's text and look like a copy of it.
const fallback = (h1, text) => `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">
      <h1>${h1}</h1>
      <p>${text}</p>
      <nav>${LINKS}
      </nav>
    </main>`;

// Google's ProfilePage markup: tells it /about is the page about this person.
const profilePage = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "${SITE}/about#profile",
    "url": "${SITE}/about",
    "name": "About Bora Beşiktepe",
    "isPartOf": { "@id": "${SITE}/#website" },
    "mainEntity": { "@id": "${SITE}/#person" }
  }
  </script>`;

const ROUTES = [
  {
    path: "artworks",
    title: "Artworks by Bora Beşiktepe",
    description: "Digital portraits and illustrations by Bora Beşiktepe, a self-taught illustrator from İstanbul.",
    body: fallback(
      "Artworks by Bora Beşiktepe",
      `${artworks.length} digital portraits and illustrations by Bora Beşiktepe, drawn between ${artworks.at(-1).year} and ${artworks[0].year}.`,
    ),
  },
  {
    path: "about",
    title: "About Bora Beşiktepe | Illustrator from İstanbul",
    description: "About Bora Beşiktepe: self-taught digital illustrator and engineer from İstanbul, Türkiye, drawing digital portraits.",
    body: fallback(
      "About Bora Beşiktepe",
      "Bora Beşiktepe is a self-taught digital illustrator and engineer from İstanbul, Türkiye, drawing digital portraits.",
    ),
    head: profilePage,
  },
];

const swap = (html, { path, title, description, body, head = "" }) =>
  html
    .replace(/<main style=[\s\S]*?<\/main>/, body ?? "$&")
    .replace("</head>", `${head}\n</head>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE}/${path}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE}/${path}`);

// about.html rather than about/index.html: GitHub Pages serves /about
// straight from about.html, while a folder makes it redirect to /about/
// and the canonical URL would point at a redirect.
for (const route of ROUTES) {
  writeFileSync(`dist/${route.path}.html`, swap(base, route));
}

// Unlisted test page: served with 200 but kept out of search and the sitemap.
writeFileSync(
  "dist/lab.html",
  swap(base, { path: "lab", title: "Lab | Bora Beşiktepe", description: "Test page." })
    .replace(/\s*<link rel="canonical" href="[^"]*">/, "\n  <meta name=\"robots\" content=\"noindex, nofollow\">"),
);

// The 404 page must not claim to be the home page.
writeFileSync(
  "dist/404.html",
  base.replace(/\s*<link rel="canonical" href="[^"]*">/, "\n  <meta name=\"robots\" content=\"noindex\">"),
);

// Sitemap with every artwork listed as an image of the artworks page, so
// they can show up in Google Images under the name.
const today = new Date().toISOString().slice(0, 10);
const images = artworks
  .map(
    (a) => `
    <image:image><image:loc>${SITE}${encodeURI(manifest[a.imageUrl]?.full ?? a.imageUrl)}</image:loc></image:image>`,
  )
  .join("");
const url = (path, extra = "") => `
  <url>
    <loc>${SITE}/${path}</loc>
    <lastmod>${today}</lastmod>${extra}
  </url>`;

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${url("")}${url("artworks", images)}${url("about")}
</urlset>
`,
);
