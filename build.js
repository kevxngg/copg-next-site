/* Generates one static page per language (es/, ru/, ja/…) and sitemap.xml from index.html
   and i18n.js, so search engines can index every translation. Run after editing either:
   node build.js */
const fs = require('fs'), path = require('path');
const BASE = 'https://kevxngg.github.io/copg-next-site/';
const src = fs.readFileSync('i18n.js', 'utf8');
const from = src.indexOf('const T = {') + 'const T = '.length;
const T = new Function('return ' + src.slice(from, src.indexOf('\n  };', from) + 4))();
const LANGS = ['en', ...Object.keys(T)];
const url = l => BASE + (l === 'en' ? '' : l + '/');
const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

let en = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
const alternates = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n') +
  `\n<link rel="alternate" hreflang="x-default" href="${BASE}">`;
en = en.replace(/<!-- alternates -->[\s\S]*?<!-- \/alternates -->/, () => `<!-- alternates -->\n${alternates}\n<!-- /alternates -->`);
fs.writeFileSync('index.html', en);

for (const l of Object.keys(T)) {
  const t = T[l];
  const title = esc(`COPG Next — ${t.hero_eyebrow} · ${t.hero_tag}`), desc = esc(t.hero_lead);
  let h = en
    .replace('<html lang="en">', `<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" data-page-lang="${l}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + desc)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + title)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + desc)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url(l))
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url(l))
    .replace(/((?:src|href)=")(assets\/|style\.css|i18n\.js|main\.js)/g, '$1../$2')
    .replace(/(<(\w+)[^>]*\sdata-i18n="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (m, a, _, k, z) => t[k] ? a + esc(t[k]) + z : m)
    .replace(/(<span data-version>)[^<]*/, (_, a) => a + esc(t.v_latest));
  fs.mkdirSync(l, { recursive: true });
  fs.writeFileSync(path.join(l, 'index.html'), h);
}
fs.writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  LANGS.map(l => `  <url><loc>${url(l)}</loc></url>`).join('\n') + '\n</urlset>\n');
console.log(LANGS.length + ' languages');
