import React from 'react';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import '../styles/bizkimiz.css';

export default function BizKimiz() {
  const { t } = useTranslation();
  return (
    <main className="page-bizkimiz container">
      <Seo page="about" />
      <div className="about-text">
        <h1>{t('about.title')}</h1>
        <p>{t('about.description')}</p>
        <p>{t('about.record')}</p>
        <p>{t('approach.description')}</p>
      </div>
      <figure>
        <img src="/projects/besevler/3.webp" alt={t('about.caption')} width="822" height="830" />
        <figcaption>{t('about.caption')}</figcaption>
      </figure>
    </main>
  );
}
