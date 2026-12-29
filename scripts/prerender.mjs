// Derlemenin son adımı: her sayfayı her dilde hazır HTML olarak yazar; sitemap.xml ve robots.txt üretir.
import fs from 'node:fs';
import path from 'node:path';
import { render, PATHS, LANGS, PAGES, SERVICE_PAGES } from '../dist-ssr/entry-server.js';

// Vercel'de özel alan adı bağlanınca VERCEL_PROJECT_PRODUCTION_URL kendiliğinden o adres olur.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = (process.env.SITE_URL || (vercel ? `https://${vercel}` : 'https://yildiz-frontend.vercel.app')).replace(/\/$/, '');

const template = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function business(t, trT) {
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${SITE}/#firma`,
    name: trT('brand'),
    ...(t('brand') !== trT('brand') && { alternateName: t('brand') }),
    description: t('yildizDescription'),
    url: `${SITE}/`,
    telephone: t('contact.phoneNumber'),
    logo: `${SITE}/icon-512.png`,
    image: `${SITE}/og.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Konak, Göl Sk. 3A',
      postalCode: '16265',
      addressLocality: 'Nilüfer',
      addressRegion: 'Bursa',
      addressCountry: 'TR',
    },
    areaServed: { '@type': 'City', name: 'Bursa' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t('mainJobs'),
      itemListElement: ['construction', 'agriculture', 'technology'].map((key) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: t(`services.${key}.title`), description: t(`services.${key}.desc`) },
      })),
    },
  };
}

// Google'ın sonuçlarda gösterdiği site adı; yalnızca alan adının ana sayfasından okunur.
const website = (trT) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#site`,
  name: trT('brand'),
  alternateName: ['Ata Yildiz Group', new URL(SITE).hostname.replace(/^www\./, '')],
  url: `${SITE}/`,
  publisher: { '@id': `${SITE}/#firma` },
});

const service = (t, page, url) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: t(`servicePages.${page}.name`),
  description: t(`seo.${page}.description`),
  url: SITE + url,
  areaServed: { '@type': 'City', name: 'Bursa' },
  provider: { '@id': `${SITE}/#firma` },
});

const faq = (t) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: t('faq.items', { returnObjects: true }).map(({ q, a }) => ({
    '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

const alternates = (page) => [
  ...LANGS.map((lang) => [lang, SITE + PATHS[lang][page]]),
  ['x-default', SITE + PATHS.tr[page]],
];

function write(file, { html, lang, dir }, head, rootAttr = '') {
  const swap = (s, from, to) => {
    if (!s.match(from)) throw new Error(`index.html içinde bulunamadı: ${from}`);
    return s.replace(from, () => to);
  };
  let out = swap(template, /<html[^>]*>/, `<html lang="${lang}" dir="${dir}">`);
  out = swap(out, /<!--seo-->[\s\S]*<!--\/seo-->/, head.join('\n    '));
  out = swap(out, '<div id="root"></div>', `<div id="root"${rootAttr}>${html}</div>`);
  const target = path.join('dist', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, out);
}

const { t: trT } = await render('/');

for (const lang of LANGS) {
  for (const page of PAGES) {
    const url = PATHS[lang][page];
    const result = await render(url);
    const { t } = result;
    const title = esc(t(`seo.${page}.title`));
    const description = esc(t(`seo.${page}.description`));
    write(url === '/' ? 'index.html' : `${url.slice(1)}.html`, result, [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<link rel="canonical" href="${SITE}${url}" />`,
      ...alternates(page).map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${href}" />`),
      '<meta property="og:type" content="website" />',
      `<meta property="og:site_name" content="${esc(t('brand'))}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${SITE}${url}" />`,
      `<meta property="og:locale" content="${{ tr: 'tr_TR', en: 'en_US', ar: 'ar_AR' }[lang]}" />`,
      `<meta property="og:image" content="${SITE}/og.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      jsonLd(business(t, trT)),
      ...(url === '/' ? [jsonLd(website(trT))] : []),
      ...(SERVICE_PAGES.includes(page) ? [jsonLd(service(t, page, url))] : []),
      ...(page === 'home' ? [jsonLd(faq(t))] : []),
    ]);
  }
}

write('404.html', await render('/404'), [`<title>404 | ${esc(trT('brand'))}</title>`, '<meta name="robots" content="noindex" />'], ' data-not-found');

const entries = LANGS.flatMap((lang) => PAGES.map((page) => `  <url>
    <loc>${SITE}${PATHS[lang][page]}</loc>
${alternates(page).map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`).join('\n')}
  </url>`));
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.rmSync('dist-ssr', { recursive: true });
console.log(`${entries.length} sayfa + 404, sitemap.xml ve robots.txt yazıldı (${SITE})`);
