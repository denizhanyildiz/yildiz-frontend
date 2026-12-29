import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';
import i18n from './i18n.js';
import { langFromPath } from './routes.js';

export { PATHS, LANGS, PAGES, SERVICE_PAGES } from './routes.js';

// scripts/prerender.mjs tarafından derleme sırasında her adres için çağrılır.
export async function render(url) {
  const lang = langFromPath(url);
  await i18n.changeLanguage(lang);
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}><App /></StaticRouter>
    </React.StrictMode>
  );
  return { html, lang, dir: i18n.dir(lang), t: i18n.getFixedT(lang) };
}
