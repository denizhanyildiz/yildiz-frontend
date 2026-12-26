import React from 'react';
import { useTranslation } from 'react-i18next';
import { whatsappUrl } from '../whatsapp.js';
import '../styles/quoteForm.css';

const SERVICES = ['construction', 'agriculture', 'technology'];

// Form bir yere kaydedilmez: bilgiler hazır mesaj olarak WhatsApp'ta açılır, ziyaretçi oradan gönderir.
export default function QuoteForm() {
  const { t } = useTranslation();

  const onSubmit = (e) => {
    e.preventDefault();
    const { name, service, message } = Object.fromEntries(new FormData(e.currentTarget));
    const text = [
      t('quote.subject'),
      `${t('quote.name')}: ${name}`,
      `${t('quote.service')}: ${t(`services.${service}.title`)}`,
      '',
      message,
    ].join('\n');
    window.open(whatsappUrl(t('contact.phoneNumber'), text), '_blank', 'noopener');
  };

  return (
    <form className="quote-form" onSubmit={onSubmit}>
      <h2>{t('quote.title')}</h2>
      <label>{t('quote.name')}<input name="name" required autoComplete="name" /></label>
      <label>{t('quote.service')}
        <select name="service" defaultValue="construction">
          {SERVICES.map((s) => <option key={s} value={s}>{t(`services.${s}.title`)}</option>)}
        </select>
      </label>
      <label>{t('quote.message')}<textarea name="message" rows="4" required /></label>
      <button className="btn btn-primary" type="submit">{t('quote.submit')}</button>
      <p className="quote-note">{t('quote.note')}</p>
    </form>
  );
}
