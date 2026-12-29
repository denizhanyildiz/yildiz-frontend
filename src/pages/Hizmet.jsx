import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PhotoRow from '../components/PhotoRow.jsx';
import Seo from '../components/Seo.jsx';
import { SERVICE_PAGES, usePath } from '../routes.js';
import '../styles/anasayfa.css';
import '../styles/hizmet.css';

// Açıklamalar çeviri dosyalarında aynı sırayla durur: servicePages.<sayfa>.photos
const PHOTOS = {
  housing: [
    { src: '/projects/besevler/3.webp', w: 822, h: 830 },
    { src: '/projects/besevler/4.webp', w: 945, h: 938 },
    { src: '/projects/besevler/1.webp', w: 888, h: 1232 },
  ],
  orchard: [
    { src: '/projects/tarim/1.webp', w: 1400, h: 1050 },
    { src: '/projects/tarim/5.webp', w: 1050, h: 1400 },
    { src: '/projects/tarim/8.webp', w: 654, h: 1400 },
  ],
  irrigation: [
    { src: '/projects/tarim/6.webp', w: 787, h: 1400 },
    { src: '/projects/tarim/2.webp', w: 1050, h: 1400 },
    { src: '/projects/tarim/7.webp', w: 1400, h: 654 },
  ],
};

export default function Hizmet({ page }) {
  const { t } = useTranslation();
  const path = usePath();
  const { title, lead, photos, sections, faq } = t(`servicePages.${page}`, { returnObjects: true });
  const phone = t('contact.phoneNumber');
  const tel = `tel:${phone.replace(/\s/g, '')}`;

  return (
    <main className="page-hizmet">
      <Seo page={page} />
      <section className="container page-head">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="quick">
          <Link className="btn btn-primary" to={path('contact')}>{t('hero.cta')}</Link>
          <a className="text-link" dir="ltr" href={tel}>{phone}</a>
        </div>
      </section>

      <section className="container work">
        <PhotoRow title={title} loading="eager" photos={PHOTOS[page].map((photo, i) => ({ ...photo, caption: photos[i] }))} />
      </section>

      <div className="container service-text">
        {sections.map(({ h, p }) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </div>

      <section className="container know">
        <div>
          <h2>{t('process.title')}</h2>
          <p>{t('process.text')}</p>
          <a className="know-phone" dir="ltr" href={tel}>{phone}</a>
        </div>
        <dl>
          {faq.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="container service-more" aria-label={t('mainJobs')}>
        {SERVICE_PAGES.filter((other) => other !== page).map((other) => (
          <Link key={other} className="text-link" to={path(other)}>{t(`servicePages.${other}.name`)}</Link>
        ))}
        <Link className="text-link" to={path('projects')}>{t('nav.projects')}</Link>
      </nav>
    </main>
  );
}
