import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import BuildingReveal from '../components/BuildingReveal.jsx';
import { usePath } from '../routes.js';
import '../styles/anasayfa.css';

const services = ['construction', 'agriculture', 'technology'];

// w/h: fotoğrafın gerçek ölçüsü; sıra kırpılmadan eşit yüksekliğe oturur.
const stages = [
  { key: 'structure', src: '/projects/besevler/6.webp', w: 945, h: 1364 },
  { key: 'facade', src: '/projects/besevler/4.webp', w: 945, h: 938 },
  { key: 'finished', src: '/projects/besevler/2.webp', w: 899, h: 1339 },
];
const seasons = [
  { key: 'spring', src: '/projects/tarim/7.webp', w: 1400, h: 654 },
  { key: 'summer', src: '/projects/tarim/5.webp', w: 1050, h: 1400 },
  { key: 'winter', src: '/projects/tarim/8.webp', w: 654, h: 1400 },
];

function PhotoRow({ photos, prefix, title, t }) {
  return (
    <div className="photo-row">
      {photos.map(({ key, src, w, h }) => (
        <figure key={key} style={{ '--ratio': w / h }}>
          <img src={src} width={w} height={h} alt={`${title}: ${t(`${prefix}.${key}`)}`} loading="lazy" />
          <figcaption>{t(`${prefix}.${key}`)}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Anasayfa() {
  const { t } = useTranslation();
  const path = usePath();
  const phone = t('contact.phoneNumber');
  const tel = `tel:${phone.replace(/\s/g, '')}`;

  return (
    <main className="page-anasayfa">
      <Seo page="home" />
      <section className="hero">
        <div className="hero-text">
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.text')}</p>
          <div className="quick">
            <Link className="btn btn-primary" to={path('contact')}>{t('hero.cta')}</Link>
            <a className="text-link" dir="ltr" href={tel}>{phone}</a>
          </div>
        </div>
        <figure className="hero-photo">
          <BuildingReveal alt={t('projects.project1.title')} />
          <figcaption>{t('hero.caption')}</figcaption>
        </figure>
      </section>

      <section className="container services" aria-label={t('mainJobs')}>
        {services.map((key) => (
          <div key={key}>
            <h2>{t(`services.${key}.title`)}</h2>
            <p>{t(`services.${key}.desc`)}</p>
          </div>
        ))}
      </section>

      <section className="container work">
        <div className="work-head">
          <h2>{t('projects.project1.title')}</h2>
          <p>{t('stages.text')} <Link to={path('projects')}>{t('stages.link')}</Link></p>
        </div>
        <PhotoRow photos={stages} prefix="stages" title={t('projects.project1.title')} t={t} />
      </section>

      <section className="container work">
        <div className="work-head">
          <h2>{t('seasons.title')}</h2>
          <p>{t('seasons.text')} <Link to={path('projects')}>{t('seasons.link')}</Link></p>
        </div>
        <PhotoRow photos={seasons} prefix="seasons" title={t('seasons.title')} t={t} />
      </section>

      <section className="container know">
        <div>
          <h2>{t('process.title')}</h2>
          <p>{t('process.text')}</p>
          <a className="know-phone" dir="ltr" href={tel}>{phone}</a>
        </div>
        <dl>
          {t('faq.items', { returnObjects: true }).map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
