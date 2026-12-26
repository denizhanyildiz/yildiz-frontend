import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Site içinde gezinirken başlık ve açıklamayı günceller.
// İlk açılıştaki etiketleri scripts/prerender.mjs doğrudan HTML'e yazar.
export default function Seo({ page }) {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = t(`seo.${page}.title`);
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(`seo.${page}.description`));
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(window.location.pathname, canonical.href).href;
  }, [page, t]);
  return null;
}
