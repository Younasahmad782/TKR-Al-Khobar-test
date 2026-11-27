#!/usr/bin/env node
/* Generates the static (crawlable) English index.html and Arabic ar/index.html:
   - fills every data-i18n text/alt/placeholder/aria-label from the translations in app.js
   - pre-renders the full menu (from data/menu.json) so search engines see it without running JavaScript (app.js replaces it on load)
   - sets <html lang/dir>, title, description, canonical, og tags per language.
   Run from project root after editing index.html, app.js or data/menu.json:  node tools/build_pages.js */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const T = new Function(app.slice(app.indexOf('const T = {'), app.indexOf('/* ---------- helpers')) + '; return T;')();
const MENU = JSON.parse(fs.readFileSync(path.join(root, 'data/menu.json'), 'utf8'));
const D = 'https://tkr-al-khobar.vercel.app';
let src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const q = s => String(s).replace(/"/g, '&quot;');
function build(lang) {
  const L = T[lang]; let h = src;
  h = h.replace(/<(\w+)([^>]*?)\sdata-i18n="(\w+)"([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, a, key, b, inner) => typeof L[key] === 'string' ? `<${tag}${a} data-i18n="${key}"${b}>${L[key]}</${tag}>` : m);
  h = h.replace(/<[^>]*data-i18n-(alt|ph|aria)="(\w+)"[^>]*>/g, (m, kind, key) => { const attr = { alt: 'alt', ph: 'placeholder', aria: 'aria-label' }[kind]; const v = L[key]; return typeof v === 'string' ? m.replace(new RegExp(`${attr}="[^"]*"`), `${attr}="${q(v)}"`) : m; });
  const [p, o] = lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'];
  const menu = MENU.map(s => `<section class="msec"><h3 class="mh">${esc(s[p])}<small lang="${o}">${esc(s[o])}</small></h3><ul class="ssr-l">${s.items.map(i => `<li>${esc(i[p])} — ${esc(i[o])}: ${i.prices && i.prices.length ? i.prices.join(' / ') + ' ' + L.cur : L.tbc}</li>`).join('')}</ul></section>`).join('');
  h = h.replace(/<p class="loading"[^>]*>[\s\S]*?<\/p>/, menu);
  const url = lang === 'ar' ? `${D}/ar/` : `${D}/`;
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(L.title)}</title>`);
  h = h.replace(/(<meta name="description" content=")[^"]*"/, `$1${q(L.desc)}"`);
  h = h.replace(/(<meta property="og:title" content=")[^"]*"/, `$1${q(L.title)}"`).replace(/(<meta property="og:description" content=")[^"]*"/, `$1${q(L.desc)}"`);
  h = h.replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${q(L.title)}"`);
  h = h.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`).replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`);
  if (lang === 'ar') {
    h = h.replace('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">').replace('<meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="ar_SA">', '<meta property="og:locale" content="ar_SA"><meta property="og:locale:alternate" content="en_US">');
    h = h.replace(/<a id="altLang"[^>]*>[^<]*<\/a>/, '<a id="altLang" href="/" hreflang="en" lang="en">English</a>');
  }
  return h;
}
fs.writeFileSync(path.join(root, 'index.html'), build('en'));
fs.mkdirSync(path.join(root, 'ar'), { recursive: true });
fs.writeFileSync(path.join(root, 'ar/index.html'), build('ar'));
console.log('built index.html and ar/index.html');
