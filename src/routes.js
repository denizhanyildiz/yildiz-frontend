import { useTranslation } from 'react-i18next';

// Her sayfanın her dilde kendi adresi vardır; dil yalnızca adresten okunur.
export const PATHS = {
  tr: { home: '/', projects: '/projeler', about: '/biz-kimiz', contact: '/iletisim', housing: '/konut-insaati', orchard: '/meyve-bahcesi-kurulumu', irrigation: '/akilli-sulama' },
  en: { home: '/en', projects: '/en/projects', about: '/en/about', contact: '/en/contact', housing: '/en/housing-construction', orchard: '/en/orchard-planting', irrigation: '/en/smart-irrigation' },
  ar: { home: '/ar', projects: '/ar/projects', about: '/ar/about', contact: '/ar/contact', housing: '/ar/housing-construction', orchard: '/ar/orchard-planting', irrigation: '/ar/smart-irrigation' },
};
export const LANGS = Object.keys(PATHS);
export const PAGES = Object.keys(PATHS.tr);
export const SERVICE_PAGES = ['housing', 'orchard', 'irrigation'];

export const langFromPath = (pathname) => {
  const first = pathname.split('/')[1];
  return first !== 'tr' && LANGS.includes(first) ? first : 'tr';
};

export const pageFromPath = (pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return PAGES.find((page) => PATHS[langFromPath(pathname)][page] === clean);
};

// Etkin dildeki sayfa adresini verir: path('contact') -> /en/contact
export function usePath() {
  const { i18n } = useTranslation();
  return (page) => PATHS[i18n.language][page];
}
