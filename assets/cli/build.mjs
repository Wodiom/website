// Builds the command-line tools' docs from their GitHub wikis: Viaduct CLI's
// at /viaduct-cli/docs/ (the Viaduct-CLI wiki, Safari) and Lavaduct CLI's at
// /lavaduct-cli/docs/ (the Lavaduct wiki, Firefox). The wikis stay the source;
// this renders every page into the site's own shell, so the docs live on the
// domain and get indexed with it. Run it after a wiki edit:
//
//   node assets/cli/build.mjs
//
// It clones each wiki fresh into the system temp folder. To build from a local
// checkout instead, set WIKI_VIADUCT_CLI and/or WIKI_LAVADUCT to its path.
//
// Mermaid diagrams are rendered to SVG once and kept in each tool's
// docs/_diagrams/ under a hash of their source and theme, so a rebuild only
// renders new or changed diagrams. Rendering needs mermaid-isomorphic (with
// Playwright's Chromium); see loadMermaid() for where it is looked up.
// Each page is also written as Markdown beside its folder (docs/index.md for
// the front page, docs/cli-reference.md and so on) with its links made
// absolute, for agents that read Markdown; the HTML page links to it.
// Afterwards run viaduct/extensions/build.js so the sitemap and llms.txt pick
// up added or removed pages.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { Marked, Renderer } from './vendor/marked.esm.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const SITE = 'https://wodiom.com';
const STUDIO = 'Wodiom';
const CSS = '/assets/cli/cli.css?v=2';
const JS = '/assets/cli/cli.js?v=2';
const NAV_CSS = '/viaduct/assets/nav.css?v=7';
const NAV_JS = '/viaduct/assets/nav.js?v=7';

const CSP = "default-src 'self'; script-src 'self' https://cloud.umami.is https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com; media-src 'self'; connect-src 'self' https://gateway.umami.is https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com; form-action 'self'; base-uri 'self'; object-src 'none'; frame-src https://www.googletagmanager.com https://td.doubleclick.net";

// Bump when either diagram theme changes, so every diagram re-renders.
const DIAGRAM_THEME_VERSION = 1;
const diagramTheme = (c) => ({
  background: 'transparent',
  fontFamily: 'Helvetica, Arial, sans-serif',
  fontSize: '14px',
  primaryColor: c.box, primaryBorderColor: c.accent, primaryTextColor: c.ink,
  secondaryColor: c.surface, tertiaryColor: c.surface,
  lineColor: c.mute, textColor: c.body,
  edgeLabelBackground: c.canvas,
  clusterBkg: c.surface, clusterBorder: c.rule,
  actorBkg: c.box, actorBorder: c.accent, actorTextColor: c.ink, actorLineColor: c.rule,
  signalColor: c.body, signalTextColor: c.ink,
  labelBoxBkgColor: c.box, labelBoxBorderColor: c.rule, labelTextColor: c.ink,
  noteBkgColor: c.note, noteBorderColor: c.rule, noteTextColor: c.body,
});

// One entry per tool. `dir` is its folder at the site root; the landing page
// is <dir>/index.html (hand-written), the docs go to <dir>/docs/.
const PRODUCTS = [
  {
    key: 'viaduct',
    dir: 'viaduct-cli',
    name: 'Viaduct CLI',
    browser: 'Safari',
    wiki: 'Viaduct-CLI',
    // Pages that still link to the Aqueduct wiki mean these docs.
    aliases: ['aqueduct'],
    env: 'WIKI_VIADUCT_CLI',
    github: 'https://github.com/Wodiom/Viaduct-CLI',
    npm: 'https://www.npmjs.com/package/@wodiom/viaduct',
    mark: { src: '/viaduct/assets/viaduct-appicon.png', w: 21, h: 21, word: 'Viaduct' },
    favicon: '/viaduct/assets/viaduct-icon-dark.png',
    og: '/viaduct-cli/assets/viaduct-cli-og.jpg',
    theme: '#070908',
    app: ['Viaduct for Mac', '/viaduct/'],
    security: '/viaduct/security.html',
    colors: { canvas: '#070908', surface: '#0E1211', box: '#151A19', note: '#1B211F', ink: '#ECF2F0', body: '#A3B0AD', mute: '#85938F', rule: '#2A3331', accent: '#2DD4BF' },
  },
  {
    key: 'lavaduct',
    dir: 'lavaduct-cli',
    name: 'Lavaduct CLI',
    browser: 'Firefox',
    wiki: 'Lavaduct',
    aliases: [],
    env: 'WIKI_LAVADUCT',
    github: 'https://github.com/Wodiom/Lavaduct',
    npm: 'https://www.npmjs.com/package/@wodiom/lavaduct',
    mark: { src: '/lavaduct/assets/lavaduct-mark.png', w: 25, h: 24, word: 'Lavaduct' },
    favicon: '/lavaduct/assets/lavaduct-appicon-dark-320.png',
    og: '/lavaduct-cli/assets/lavaduct-cli-og.jpg',
    theme: '#0F0907',
    app: ['Lavaduct app', '/lavaduct/'],
    security: '/lavaduct/security.html',
    colors: { canvas: '#0F0907', surface: '#170F0C', box: '#1E1612', note: '#251B16', ink: '#F7EEE8', body: '#B7A79E', mute: '#94857C', rule: '#3A2A22', accent: '#EF7A3B' },
  },
];

// ---------------------------------------------------------------- helpers --
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const plain = (html) => unesc(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
// The wiki's own page names use dashes for spaces: "CLI Reference" is CLI-Reference.md.
const pageName = (s) => s.trim().replace(/ /g, '-');
const docsBase = (p) => `/${p.dir}/docs`;
// The wiki's Home is the docs' front page.
const urlOf = (p, name, hash = '') => `${docsBase(p)}/${name === 'Home' ? '' : `${name.toLowerCase()}/`}${hash ? `#${hash}` : ''}`;
const pageLabel = (name) => (name === 'Home' ? 'Overview' : name.replace(/-/g, ' '));
const mdUrlOf = (p, name) => `${docsBase(p)}/${name === 'Home' ? 'index' : name.toLowerCase()}.md`;

// The wiki source with every wiki link turned into an absolute site URL.
function markdownOf(p, src) {
  const abs = (href) => (href.startsWith('/') ? `${SITE}${href}` : href);
  return src
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => {
      const [text, target] = b ? [a, b] : [a.split('#')[0], a];
      const [name, hash] = target.trim().split('#');
      return `[${text.trim()}](${abs(urlOf(p, pageName(name), hash))})`;
    })
    .replace(/\]\(([^)\s]+)\)/g, (_, href) => `](${abs(resolveHref(href, p))})`);
}

// GitHub's heading anchors (github-slugger): lowercase, punctuation dropped,
// each space a dash. The wikis link to these, so the ids have to match.
function githubSlug(text, seen) {
  const base = text.toLowerCase().replace(/[^\p{L}\p{N}\p{M} _-]/gu, '').replace(/ /g, '-');
  let id = base;
  for (let n = 1; seen.has(id); n++) id = `${base}-${n}`;
  seen.add(id);
  return id;
}

function shortDescription(html) {
  const text = plain(html);
  if (text.length <= 158) return text;
  const cut = text.slice(0, 155);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

// ------------------------------------------------------------------ input --
function fetchWiki(p) {
  const local = process.env[p.env];
  if (local) return path.resolve(local);
  const dir = path.join(os.tmpdir(), 'wodiom-cli-wikis', p.wiki);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  execFileSync('git', ['clone', '--quiet', '--depth', '1', `https://github.com/Wodiom/${p.wiki}.wiki.git`, dir], { stdio: 'inherit' });
  return dir;
}

// _Sidebar.md: a title line, then bold group names over lists of [[links]].
function parseSidebar(src) {
  const groups = [];
  for (const line of src.split('\n')) {
    const g = /^\*\*(.+)\*\*\s*$/.exec(line.trim());
    if (g) { groups.push({ title: g[1], pages: [] }); continue; }
    const item = /^[-*]\s+\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/.exec(line.trim());
    if (item && groups.length) {
      const [, a, b] = item;
      // GitHub wiki syntax is [[Text|Page]].
      groups.at(-1).pages.push(pageName(b || a));
    }
  }
  return groups;
}

// --------------------------------------------------------------- mermaid --
async function loadMermaid() {
  const candidates = ['mermaid-isomorphic'];
  try {
    const globalRoot = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
    candidates.push(path.join(globalRoot, 'mermaid-isomorphic'));
    // mcp-mermaid bundles it with its own Playwright.
    candidates.push(path.join(globalRoot, 'mcp-mermaid', 'node_modules', 'mermaid-isomorphic'));
  } catch { /* npm missing: only a local install can work */ }
  const require = createRequire(import.meta.url);
  for (const c of candidates) {
    try {
      const resolved = c.includes(path.sep) ? path.join(c, JSON.parse(fs.readFileSync(path.join(c, 'package.json'), 'utf8')).exports.default) : require.resolve(c);
      return await import(pathToFileURL(resolved).href);
    } catch { /* try the next one */ }
  }
  throw new Error('New or changed Mermaid diagrams need mermaid-isomorphic: npm i -g mermaid-isomorphic playwright && npx playwright install chromium');
}

const mermaidOptions = (p) => ({
  theme: 'base',
  fontFamily: 'Helvetica, Arial, sans-serif',
  // SVG text rather than HTML in foreignObject, so the file draws the same as an <img>.
  htmlLabels: false,
  flowchart: { curve: 'basis', padding: 14, htmlLabels: false },
  themeVariables: diagramTheme(p.colors),
});

const diagramHash = (p, src) => crypto.createHash('sha1').update(`${DIAGRAM_THEME_VERSION}\n${JSON.stringify(p.colors)}\n${src}`).digest('hex').slice(0, 12);

// Alt text for a diagram: its kind, then every label in the order written.
function diagramAlt(src) {
  const kind = /^\s*sequenceDiagram/.test(src) ? 'Sequence diagram' : 'Flowchart';
  const labels = [];
  for (const m of src.matchAll(/\[\s*"?([^\]"]+)"?\s*\]|\{\s*"?([^}"]+)"?\s*\}|\|([^|]+)\||participant \S+ as (.+)|:\s*(.+)$/gm)) {
    const t = (m[1] || m[2] || m[3] || m[4] || m[5] || '').replace(/<br\s*\/?>/g, ' ').replace(/\s+/g, ' ').trim();
    if (t && !labels.includes(t)) labels.push(t);
  }
  return `${kind}: ${labels.join('; ')}.`.replace(/-->/g, '→');
}

let mermaid;
async function renderDiagrams(p, sources) {
  const dir = path.join(ROOT, p.dir, 'docs', '_diagrams');
  fs.mkdirSync(dir, { recursive: true });
  const missing = [...new Set(sources)].filter((s) => !fs.existsSync(path.join(dir, `${diagramHash(p, s)}.svg`)));
  if (missing.length) {
    mermaid ??= (await loadMermaid()).createMermaidRenderer();
    for (const src of missing) {
      const hash = diagramHash(p, src);
      const [result] = await mermaid([src], { prefix: `d${hash}`, mermaidConfig: mermaidOptions(p) });
      if (result.status !== 'fulfilled') throw new Error(`Mermaid failed on ${p.dir} diagram ${hash}: ${result.reason}`);
      // Served through <img>, so the file needs its own size instead of width="100%".
      const { svg, width, height } = result.value;
      const sized = svg.replace(/^<svg([^>]*?) width="[^"]*"/, `<svg$1 width="${Math.ceil(width)}" height="${Math.ceil(height)}"`).replace(/ style="max-width:[^"]*"/, '');
      fs.writeFileSync(path.join(dir, `${hash}.svg`), sized);
    }
    console.log(`${p.dir}: ${missing.length} diagram(s) rendered.`);
  }
  // Drop diagrams no page uses any more.
  const used = new Set(sources.map((s) => `${diagramHash(p, s)}.svg`));
  for (const f of fs.readdirSync(dir)) if (!used.has(f)) fs.rmSync(path.join(dir, f));
}

// --------------------------------------------------------------- markdown --
// Turns a wiki href into a site URL when it points at one of the wikis or at
// this site. Pages here are folders, so their links end in a slash.
function resolveHref(href, p) {
  const own = /^https?:\/\/(?:www\.)?wodiom\.com(\/[^?#]*)?([?#].*)?$/i.exec(href);
  if (own) {
    const route = own[1] || '/';
    return `${/\/$|\.[^/]*$/.test(route) ? route : `${route}/`}${own[2] || ''}`;
  }
  const abs = /^https?:\/\/github\.com\/(?:magicelk235|Wodiom)\/([^/]+)\/wiki\/?([^#?]*)(?:#(.*))?$/i.exec(href);
  if (abs) {
    const repo = abs[1].toLowerCase();
    const target = PRODUCTS.find((t) => t.wiki.toLowerCase() === repo || t.aliases.includes(repo));
    if (!target) return href;
    const page = abs[2] ? pageName(decodeURIComponent(abs[2])) : 'Home';
    return target.names.has(page) ? urlOf(target, page, abs[3]) : href;
  }
  if (/^[a-z]+:|^\/|^#|^\./i.test(href)) return href;
  const [name, hash] = href.split('#');
  const page = pageName(decodeURIComponent(name));
  return p.names.has(page) ? urlOf(p, page, hash) : href;
}

// The wikis write <a id="…"></a> on the line above some headings. Those ids are
// taken before any heading gets its slug, so no id appears twice; an anchor
// right above a heading goes to that heading, which drops it when it only
// repeats the heading's own slug.
function claimAnchors(marked, tokens, state) {
  marked.walkTokens(tokens, (token) => {
    const id = token.type === 'html' && /^<a\s+(?:id|name)="([^"]+)"/.exec(token.raw)?.[1];
    if (id) state.ids.add(id);
  });
  for (let i = tokens.length - 1; i > 0; i--) {
    if (tokens[i].type !== 'heading' || tokens[i - 1].type !== 'paragraph') continue;
    const id = /^<a\s+(?:id|name)="([^"]+)"><\/a>\s*$/.exec(tokens[i - 1].raw)?.[1];
    if (!id) continue;
    tokens[i].anchor = id;
    tokens.splice(i - 1, 1);
  }
  return tokens;
}

function makeRenderer(p, state) {
  const marked = new Marked({ gfm: true });
  const base = new Renderer();
  marked.use({
    hooks: { processAllTokens: (tokens) => claimAnchors(marked, tokens, state) },
    extensions: [{
      name: 'wikilink',
      level: 'inline',
      start: (src) => src.indexOf('[['),
      tokenizer(src) {
        const m = /^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/.exec(src);
        if (!m) return undefined;
        const [text, target] = m[2] ? [m[1], m[2]] : [m[1].split('#')[0], m[1]];
        return { type: 'wikilink', raw: m[0], text: text.trim(), target: target.trim() };
      },
      renderer(token) {
        const [name, hash] = token.target.split('#');
        return `<a href="${esc(urlOf(p, pageName(name), hash))}">${esc(token.text)}</a>`;
      },
    }],
    walkTokens(token) {
      if (token.type === 'link') token.href = resolveHref(token.href, p);
    },
    renderer: {
      heading({ tokens, depth, anchor }) {
        const inner = this.parser.parseInline(tokens);
        const text = plain(inner);
        if (anchor) state.ids.delete(anchor);
        const id = githubSlug(text, state.ids);
        const extra = anchor && anchor !== id ? `<p><a id="${esc(anchor)}"></a></p>\n` : '';
        if (extra) state.ids.add(anchor);
        if (depth === 1 && !state.title) { state.title = text; return extra; }
        if (depth === 2) state.toc.push({ id, text });
        return `${extra}<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</h${depth}>\n`;
      },
      code({ text, lang }) {
        if ((lang || '').trim() === 'mermaid') {
          state.diagrams.push(text);
          return `<!--diagram:${diagramHash(p, text)}|${esc(diagramAlt(text))}-->`;
        }
        const cls = lang ? ` class="language-${esc(lang.trim())}"` : '';
        return `<div class="code"><pre><code${cls}>${esc(text.replace(/\n$/, ''))}</code></pre></div>\n`;
      },
      table(token) { return `<div class="table-wrap">${base.table.call(this, token)}</div>\n`; },
      link(token) {
        const html = base.link.call(this, token);
        return /^https?:/.test(token.href) ? html.replace('<a ', '<a rel="noopener" ') : html;
      },
    },
  });
  return marked;
}

// ------------------------------------------------------------------- shell --
function nav(p) {
  return `<header id="nav" class="nav">
  <nav class="nav-pill" aria-label="Primary">
    <a href="/${p.dir}/" class="brand" aria-label="${p.name} home">
      <img src="${p.mark.src}" width="${p.mark.w}" height="${p.mark.h}" alt="">
      <span>${p.mark.word}</span> <b class="brand-cli">CLI</b>
    </a>
    <div class="nav-links">
      <a href="/${p.dir}/#features">Features</a>
      <a href="/${p.dir}/#requirements">Requirements</a>
      <a href="${docsBase(p)}/">Docs</a>
      <a href="${p.app[1]}">${p.app[0]}</a>
    </div>
    <div class="nav-actions">
      <a href="${p.github}" class="btn-ghost btn-sm nav-download">GitHub</a>
      <a href="${docsBase(p)}/" class="btn-accent btn-sm">Start using</a>
    </div>
  </nav>
</header>`;
}

const footerLinks = (p) => [
  [p.name, `/${p.dir}/`],
  ['Docs', `${docsBase(p)}/`],
  ['GitHub', p.github],
  ['npm', p.npm],
  p.app,
  ['Security', p.security],
];

function footer(p) {
  const links = footerLinks(p);
  return `<div id="site-footer"></div>
<script src="/assets/footer.js" data-product="${p.name}" data-links-only="1" data-links="${links.map(([l, h]) => `${l}|${h}`).join(', ')}"></script>
<noscript>
  <footer class="foot">
    <p><a href="/">${STUDIO}</a> · ${p.name}</p>
    <nav aria-label="Footer">
${links.map(([l, h]) => `      <a href="${h}">${l}</a>`).join('\n')}
    </nav>
  </footer>
</noscript>`;
}

function page(p, { title, description, canonical, markdown, body, jsonld }) {
  return `<!doctype html>
<html lang="en" class="p-${p.key}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" type="text/markdown" href="${markdown}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${STUDIO}">
<meta property="og:image" content="${SITE}${p.og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${p.theme}">
<meta name="color-scheme" content="dark">
<link rel="icon" type="image/png" href="${p.favicon}">
<link rel="apple-touch-icon" href="${p.favicon}">
<link rel="preload" href="/assets/fonts/cabinet-grotesk-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/fonts.css?v=1">
<link rel="stylesheet" href="${NAV_CSS}">
<link rel="stylesheet" href="${CSS}">
<script type="application/ld+json">
${JSON.stringify(jsonld)}
</script>
<script defer src="/assets/analytics.js"></script>
</head>
<body class="docs">
<a class="skip" href="#main">Skip to content</a>
${nav(p)}
${body}
${footer(p)}
<script src="${NAV_JS}"></script>
<script src="${JS}"></script>
<script src="/assets/attribution.js"></script>
</body>
</html>
`;
}

const jsonldFor = (title, description, canonical, crumbs) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: title,
      description,
      url: canonical,
      inLanguage: 'en',
      isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#website`, name: STUDIO, url: `${SITE}/` },
      publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: STUDIO, url: `${SITE}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${url}` })),
    },
  ],
});

function sideNav(p, current) {
  const link = (name) => {
    const cur = name === current ? ' aria-current="page"' : '';
    return `<li><a href="${urlOf(p, name)}"${cur}>${esc(pageLabel(name))}</a></li>`;
  };
  return `<aside class="docs-side">
    <details class="docs-menu" open>
      <summary>Contents</summary>
      <nav aria-label="${p.name} docs">
        <ul class="side-list">${link('Home')}</ul>
${p.groups.map((g) => `        <p class="side-group">${esc(g.title)}</p>
        <ul class="side-list">${g.pages.filter((n) => p.names.has(n)).map(link).join('')}</ul>`).join('\n')}
      </nav>
    </details>
  </aside>`;
}

// ------------------------------------------------------------------- build --
async function main() {
  // Read every wiki first: a page in one can link to a page in the other.
  for (const p of PRODUCTS) {
    const dir = fetchWiki(p);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
    p.dirPath = dir;
    p.names = new Set(files.map((f) => f.replace(/\.md$/, '')));
    p.groups = parseSidebar(fs.readFileSync(path.join(dir, '_Sidebar.md'), 'utf8'));
    p.footerMd = fs.existsSync(path.join(dir, '_Footer.md')) ? fs.readFileSync(path.join(dir, '_Footer.md'), 'utf8').trim() : '';
    // Reading order: Home, then the sidebar, then anything the sidebar leaves out.
    const listed = p.groups.flatMap((g) => g.pages).filter((n) => p.names.has(n));
    p.order = ['Home', ...listed, ...[...p.names].filter((n) => n !== 'Home' && !listed.includes(n)).sort()];
  }

  let count = 0;
  for (const p of PRODUCTS) {
    const rendered = p.order.map((name) => {
      const state = { ids: new Set(), toc: [], diagrams: [], title: '' };
      const html = makeRenderer(p, state).parse(fs.readFileSync(path.join(p.dirPath, `${name}.md`), 'utf8'));
      return { name, html, state };
    });
    await renderDiagrams(p, rendered.flatMap((r) => r.state.diagrams));

    // Clear the last build's pages, keeping the diagram cache.
    const docs = path.join(ROOT, p.dir, 'docs');
    for (const entry of fs.readdirSync(docs)) if (entry !== '_diagrams') fs.rmSync(path.join(docs, entry), { recursive: true, force: true });

    const footerHtml = p.footerMd ? makeRenderer(p, { ids: new Set(), toc: [], diagrams: [], title: 'x' }).parseInline(p.footerMd) : '';
    for (const { name, html, state } of rendered) {
      const body = html.replace(/<!--diagram:([0-9a-f]+)\|([^>]*)-->/g, (_, h, alt) => {
        const svg = fs.readFileSync(path.join(docs, '_diagrams', `${h}.svg`), 'utf8');
        const [, vw, vh] = /viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(svg);
        // An <img> keeps the page's CSS out of the diagram and the diagram's out of the page.
        return `<figure class="diagram"><img src="${docsBase(p)}/_diagrams/${h}.svg" width="${Math.ceil(vw)}" height="${Math.ceil(vh)}" alt="${alt}" loading="lazy" decoding="async"></figure>\n`;
      });
      const heading = state.title || name.replace(/-/g, ' ');
      const canonical = `${SITE}${urlOf(p, name)}`;
      const firstPara = /<p>([\s\S]*?)<\/p>/.exec(body);
      const description = firstPara ? shortDescription(firstPara[1]) : `${heading}, from the ${p.name} docs.`;
      const title = name === 'Home'
        ? `${p.name} docs: convert Chrome extensions for ${p.browser}`
        : `${heading} · ${p.name} docs`;
      const i = p.order.indexOf(name);
      const prev = p.order[i - 1];
      const next = p.order[i + 1];
      const crumbs = [[p.name, `/${p.dir}/`], ['Docs', urlOf(p, 'Home')]];
      if (name !== 'Home') crumbs.push([heading, urlOf(p, name)]);

      const out = page(p, {
        title,
        description,
        canonical,
        markdown: mdUrlOf(p, name),
        jsonld: jsonldFor(title, description, canonical, crumbs),
        body: `<div class="docs-shell">
  ${sideNav(p, name)}
  <main id="main" class="docs-main">
    <p class="crumb"><a href="/${p.dir}/">${p.name}</a><span>/</span>${name === 'Home' ? 'Docs' : `<a href="${urlOf(p, 'Home')}">Docs</a><span>/</span>${esc(heading)}`}</p>
    <article class="prose">
      <h1>${esc(heading)}</h1>
${body}
    </article>
    <nav class="pager" aria-label="Pages">
      ${prev ? `<a class="pager-prev" href="${urlOf(p, prev)}"><small>Previous</small>${esc(pageLabel(prev))}</a>` : '<span></span>'}
      ${next ? `<a class="pager-next" href="${urlOf(p, next)}"><small>Next</small>${esc(pageLabel(next))}</a>` : '<span></span>'}
    </nav>
    <p class="docs-foot">${footerHtml}<br><a href="${p.github}/wiki/${name}" rel="noopener">This page on GitHub</a></p>
  </main>
  ${state.toc.length > 1 ? `<aside class="docs-toc" aria-label="On this page"><p>On this page</p><ul>${state.toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ul></aside>` : '<aside class="docs-toc"></aside>'}
</div>`,
      });
      const dir = path.join(docs, name === 'Home' ? '' : name.toLowerCase());
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), out);
      const source = fs.readFileSync(path.join(p.dirPath, `${name}.md`), 'utf8');
      fs.writeFileSync(path.join(ROOT, mdUrlOf(p, name)), markdownOf(p, source));
      count++;
    }
  }
  console.log(`${count} docs pages (HTML and Markdown) written to ${PRODUCTS.map((p) => `${p.dir}/docs/`).join(' and ')}.`);
}

main().catch((err) => { console.error(err.message || err); process.exit(1); });
