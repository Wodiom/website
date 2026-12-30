#!/usr/bin/env node
// Writes the guides and comparison pages for every product in ./data/.
// Edit a data file, then run:  node assets/guides/build.mjs
// It also writes urls.json and videos.json, which viaduct/extensions/build.js
// adds to sitemap.xml.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..', '..');
const SITE = 'https://wodiom.com';
const ORG = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Wodiom', url: `${SITE}/` };
const CSS_V = 3;
const WATCH_CSS_V = 1;

// The extension guides' policy (viaduct/extensions/build.js), Umami and the Google tag included, without
// upgrade-insecure-requests so WebKit previews over http still load the page's assets.
const G = 'https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net';
const CSP = `default-src 'self'; script-src 'self' https://cloud.umami.is ${G}; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: ${G} https://ad.doubleclick.net https://pagead2.googlesyndication.com; media-src 'self' blob:; connect-src 'self' https://gateway.umami.is ${G} https://ad.doubleclick.net https://pagead2.googlesyndication.com; form-action 'self'; base-uri 'self'; object-src 'none'; frame-src https://www.googletagmanager.com https://td.doubleclick.net`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html) => String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const ld = (o) => `<script type="application/ld+json">\n${JSON.stringify(o, null, 1)}\n</script>`;

function longDate(iso) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function head(p, page, { title, description, url, jsonld, video }) {
  const t = p.theme;
  const og = video ? { type: 'video.other', src: video.thumb, w: video.w, h: video.h, alt: video.h1 } : { type: 'article', src: p.og, w: 1200, h: 630, alt: p.ogAlt };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="${t.canvas}">
<meta name="color-scheme" content="dark">
<link rel="icon" type="image/png" href="${p.icon}">
<link rel="apple-touch-icon" href="${p.icon}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${og.type}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Wodiom">
<meta property="og:locale" content="en_US">
<meta property="og:image" content="${SITE}${og.src}">
<meta property="og:image:width" content="${og.w}">
<meta property="og:image:height" content="${og.h}">
<meta property="og:image:alt" content="${esc(og.alt)}">${video ? `
<meta property="og:video" content="${SITE}${video.file}">
<meta property="og:video:type" content="video/mp4">
<meta property="og:video:width" content="${video.w}">
<meta property="og:video:height" content="${video.h}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}${og.src}">
<link rel="stylesheet" href="/assets/fonts.css?v=1">
<link rel="stylesheet" href="/assets/guides/guides.css?v=${CSS_V}">${video ? `
<link rel="stylesheet" href="/assets/guides/watch.css?v=${WATCH_CSS_V}">` : ''}
<style>:root{--canvas:${t.canvas};--surface:${t.surface};--elevated:${t.elevated};--card:${t.card};--ink:${t.ink};--body:${t.body};--mute:${t.mute};--accent:${t.accent};--on-accent:${t.onAccent}}</style>
${jsonld.map(ld).join('\n')}
<script defer src="/assets/analytics.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <nav class="nav-pill" aria-label="Primary">
    <a href="${p.dir}" class="brand" aria-label="${esc(p.name)} home"><img src="${p.mark.src}" width="${p.mark.w}" height="${p.mark.h}" alt=""><span>${esc(p.brand || p.name)}</span>${p.cli ? ' <b class="brand-cli">CLI</b>' : ''}</a>
    <div class="nav-links"><a href="${p.dir}">${p.cli ? 'Overview' : 'The app'}</a><a href="${p.guidesHref || `${p.dir}guides/`}"${page === 'hub' ? ' aria-current="page"' : ''}>Guides</a>${p.cli ? `<a href="${p.dir}docs/">Docs</a>` : ''}</div>
    <div class="nav-actions">
      <a href="${p.secondary.href}" class="btn btn-ghost">${esc(p.secondary.label)}</a>
      <a href="${p.primary.href}" class="btn btn-accent">${esc(p.primary.label)}</a>
    </div>
  </nav>
</header>
`;
}

function foot(p, more = !p.cli) {
  const links = p.footerLinks.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join(' · ');
  return `<noscript>
  <footer class="noscript-footer">
    <p>${links}</p>
    <p><a href="/">Wodiom</a> · <a href="${p.dir}">${esc(p.name)}</a></p>
  </footer>
</noscript>
<script src="/assets/footer.js" data-product="${esc(p.name)}" data-more="${more ? '1' : '0'}" data-links-only="1" data-links="${esc(p.footerLinks.map(([l, h]) => `${l}|${h}`).join(', '))}"></script>
<script src="/assets/attribution.js"></script>
<script src="/assets/handoff.js"></script>
</body>
</html>
`;
}

const pageUrl = (p, g) => `${SITE}${p.dir}${g.kind === 'vs' ? 'vs' : 'guides'}/${g.slug}/`;
const pagePath = (p, g) => `${p.dir}${g.kind === 'vs' ? 'vs' : 'guides'}/${g.slug}/`;

function related(p, g) {
  const all = p.pages.filter((x) => x !== g);
  const picked = (g.related || []).map((s) => all.find((x) => x.slug === s)).filter(Boolean);
  for (const x of all) if (picked.length < 4 && !picked.includes(x)) picked.push(x);
  return picked.slice(0, 4);
}

function media(m) {
  if (!m) return '';
  // A clip with a -m.mp4 phone cut gets it first, so phones skip the desktop file.
  const phone = m.video && m.video.replace(/\.mp4$/, '-m.mp4');
  const sources = m.video && fs.existsSync(path.join(ROOT, phone)) ? `<source src="${phone}" media="(max-width: 700px)"><source src="${m.video}">` : '';
  const inner = m.video
    ? `<video${sources ? '' : ` src="${m.video}"`} poster="${m.src}" width="${m.w}" height="${m.h}" muted loop playsinline controls preload="none" aria-label="${esc(m.alt)}">${sources}</video>`
    : `<img src="${m.src}" width="${m.w}" height="${m.h}" alt="${esc(m.alt)}" loading="lazy" decoding="async">`;
  return `<figure class="shot">${inner}${m.caption ? `<figcaption>${m.caption}</figcaption>` : ''}</figure>`;
}

// On phones a wide table scrolls inside its wrapper, so the wrapper takes
// keyboard focus, named after its section.
function table(tb, heading) {
  if (!tb) return '';
  const th = tb.head.map((h) => `<th scope="col">${h}</th>`).join('');
  const rows = tb.rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n');
  return `<div class="table-wrap" role="region" aria-label="${esc(strip(heading))}" tabindex="0"><table class="cols-${Math.min(tb.head.length, 5)}"><thead><tr>${th}</tr></thead><tbody>\n${rows}\n</tbody></table></div>${tb.note ? `<p class="note">${tb.note}</p>` : ''}`;
}

function article(p, g) {
  const url = pageUrl(p, g);
  const crumbs = [['Wodiom', `${SITE}/`], [p.name, `${SITE}${p.dir}`], ['Guides', `${SITE}${p.dir}guides/`], [g.crumb || g.h1, url]];
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': p.cli ? 'TechArticle' : 'Article', headline: g.h1, description: g.description,
      url, mainEntityOfPage: url, inLanguage: 'en', dateModified: g.updated, datePublished: g.published || g.updated,
      image: `${SITE}${p.og}`, author: ORG, publisher: ORG, about: { '@id': `${SITE}${p.dir}#app` },
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ];
  if (g.faq?.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });

  const sections = g.sections.map((s) => `<section>\n<h2>${s.h}</h2>\n${[s.html, table(s.table, s.h) + media(s.media)].filter(Boolean).join('\n')}\n</section>`).join('\n');
  const faq = g.faq?.length ? `<section class="faq">\n<h2>Questions</h2>\n${g.faq.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('\n')}\n</section>` : '';
  const rel = related(p, g).map((x) => `<li><a href="${pagePath(p, x)}"><span>${esc(x.crumb || x.h1)}</span><small>${esc(x.kind === 'vs' ? 'Comparison' : 'Guide')}</small></a></li>`).join('\n');

  return head(p, 'article', { title: g.title, description: g.description, url, jsonld }) + `<main id="main" class="page">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Wodiom</a><span>/</span><a href="${p.dir}">${esc(p.name)}</a><span>/</span><a href="${p.dir}guides/">Guides</a></nav>
<article>
<header class="lead">
<p class="eyebrow">${g.kind === 'vs' ? 'Comparison' : 'Guide'} · Updated <time datetime="${g.updated}">${longDate(g.updated)}</time></p>
<h1>${g.h1}</h1>
<div class="answer">${g.answer}</div>
</header>
${media(g.media)}
${sections}
${faq}
</article>
<aside class="product">
<img src="${p.icon.replace(/(-320)?\.png$/, '-160.webp')}" width="64" height="64" alt="" loading="lazy" decoding="async">
<div><p class="product-name">${esc(p.name)}</p><p>${p.pitch}</p></div>
<div class="product-actions"><a href="${p.dir}" class="btn btn-ghost">${p.cli ? 'Read about it' : 'See the app'}</a><a href="${p.primary.href}" class="btn btn-accent">${esc(p.primary.label)}</a></div>
</aside>
<section class="related"><h2>More ${esc(p.name)} guides</h2><ul>
${rel}
</ul></section>
</main>
` + foot(p);
}

const videoPath = (p, v) => `${p.dir}videos/${v.slug}/`;

// A watch page. Google indexes a video only where it is the page's main
// content, so there is one plain player at the top, a short text under it and
// nothing else: no other videos, no FAQ and no More from Wodiom.
function watch(p, v) {
  const url = SITE + videoPath(p, v);
  const crumbs = [['Wodiom', `${SITE}/`], [p.name, `${SITE}${p.dir}`], [v.h1, url]];
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'VideoObject', name: v.h1, description: v.description,
      thumbnailUrl: [SITE + v.thumb], uploadDate: v.uploaded, duration: `PT${v.seconds}S`, contentUrl: SITE + v.file,
      url, mainEntityOfPage: url, inLanguage: 'en', width: v.w, height: v.h, publisher: ORG, about: { '@id': `${SITE}${p.dir}#app` },
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ];
  return head(p, 'video', { title: v.title, description: v.description, url, jsonld, video: v }) + `<main id="main" class="page watch">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Wodiom</a><span>/</span><a href="${p.dir}">${esc(p.name)}</a></nav>
<div class="watch-video"><video src="${v.file}" poster="${v.thumb}" width="${v.w}" height="${v.h}" style="--ar:${v.w} / ${v.h}" controls muted playsinline preload="metadata" aria-label="${esc(v.h1)}"></video></div>
<h1>${v.h1}</h1>
<div class="watch-text">${v.html}</div>
</main>
` + foot(p, false);
}

function hub(p) {
  const url = `${SITE}${p.dir}guides/`;
  const list = (kind) => p.pages.filter((g) => g.kind === kind).map((g) => `<li><a href="${pagePath(p, g)}"><span>${esc(g.crumb || g.h1)}</span><small>${esc(g.blurb || g.description)}</small></a></li>`).join('\n');
  const guides = list('guide');
  const apps = list('app');
  const vs = list('vs');
  const videos = (p.videos || []).map((v) => `<li><a href="${videoPath(p, v)}"><span>${esc(v.h1)}</span><small>${esc(v.description)}</small></a></li>`).join('\n');
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: p.hub.title, description: p.hub.description, url, inLanguage: 'en', publisher: ORG, about: { '@id': `${SITE}${p.dir}#app` },
      hasPart: p.pages.map((g) => ({ '@type': p.cli ? 'TechArticle' : 'Article', headline: g.h1, url: pageUrl(p, g) })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Wodiom', `${SITE}/`], [p.name, `${SITE}${p.dir}`], ['Guides', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ];
  return head(p, 'hub', { title: p.hub.title, description: p.hub.description, url, jsonld }) + `<main id="main" class="page">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Wodiom</a><span>/</span><a href="${p.dir}">${esc(p.name)}</a></nav>
<header class="lead"><h1>${p.hub.h1}</h1><div class="answer"><p>${p.hub.intro}</p></div></header>
${guides ? `<section class="index"><h2>Guides</h2><ul>\n${guides}\n</ul></section>` : ''}
${apps ? `<section class="index"><h2>${esc(p.hub.appsHeading)}</h2><ul>\n${apps}\n</ul></section>` : ''}
${vs ? `<section class="index"><h2>Comparisons</h2><ul>\n${vs}\n</ul></section>` : ''}${videos ? `
<section class="index"><h2>Video</h2><ul>\n${videos}\n</ul></section>` : ''}
</main>
` + foot(p);
}

function write(rel, html) {
  const file = path.join(ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const dataDir = path.join(HERE, 'data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.mjs')).sort();
const urls = [];
const videos = {};
let count = 0, hubs = 0;
for (const f of files) {
  const p = (await import(pathToFileURL(path.join(dataDir, f)))).default;
  p.pages = [
    ...(p.guides || []).map((g) => ({ ...g, kind: 'guide' })),
    ...(p.apps || []).map((g) => ({ ...g, kind: 'app' })),
    ...(p.vs || []).map((g) => ({ ...g, kind: 'vs' })),
  ];
  for (const v of p.videos || []) {
    for (const k of ['slug', 'title', 'h1', 'description', 'html', 'file', 'thumb', 'w', 'h', 'seconds', 'uploaded']) if (!v[k]) throw new Error(`${f}: video ${v.slug} has no ${k}`);
    for (const a of [v.file, v.thumb]) if (!fs.existsSync(path.join(ROOT, a))) throw new Error(`${f}: ${a} doesn't exist`);
    write(videoPath(p, v), watch(p, v));
    const url = SITE + videoPath(p, v);
    urls.push(url);
    videos[url] = { title: v.h1, description: v.description, thumb: SITE + v.thumb, file: SITE + v.file, seconds: v.seconds, uploaded: v.uploaded };
  }
  if (!p.pages.length) continue;
  const slugs = new Set();
  for (const g of p.pages) {
    const key = `${g.kind}/${g.slug}`;
    if (slugs.has(key)) throw new Error(`${f}: duplicate ${key}`);
    slugs.add(key);
    for (const k of ['slug', 'title', 'h1', 'description', 'updated', 'answer', 'sections']) if (!g[k]) throw new Error(`${f}: ${key} has no ${k}`);
    write(pagePath(p, g), article(p, g));
    urls.push(pageUrl(p, g));
    count++;
  }
  write(`${p.dir}guides/`, hub(p));
  hubs++;
  urls.push(`${SITE}${p.dir}guides/`);
}
fs.writeFileSync(path.join(HERE, 'urls.json'), JSON.stringify(urls, null, 1) + '\n');
fs.writeFileSync(path.join(HERE, 'videos.json'), JSON.stringify(videos, null, 1) + '\n');
console.log(`${count} pages, ${Object.keys(videos).length} video pages and ${hubs} hubs written; urls.json has ${urls.length} URLs.`);
