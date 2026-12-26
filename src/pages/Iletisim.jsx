import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import QuoteForm from '../components/QuoteForm.jsx';
import Seo from '../components/Seo.jsx';
import '../styles/iletisim.css';

export default function Iletisim() {
  const { t } = useTranslation();
  const phone = t('contact.phoneNumber');
  const address = t('contact.adress');
  const q = encodeURIComponent(address);

  return (
    <main className="page-iletisim">
      <Seo page="contact" />
      <section className="container page-head">
        <h1>{t('contact.header')}</h1>
        <p className="lead">{t('contact.intro')}</p>
      </section>
      <section className="container contact-row">
        <dl className="info-list">
          <div><dt>{t('contact.phoneLabel')}</dt><dd><a dir="ltr" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></dd></div>
          <div>
            <dt>{t('contact.addressLabel')}</dt>
            <dd>{address}</dd>
            <dd>
              <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
                {t('contact.openMap')} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
        <QuoteForm />
      </section>
      <div className="map">
        <iframe
          title={t('contact.mapTitle')}
          src={`https://www.google.com/maps?q=${q}&hl=${t('contact.mapLang', { defaultValue: 'tr' })}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </main>
  );
}
