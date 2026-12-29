import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Brand from './Brand.jsx';
import { SERVICE_PAGES, usePath } from '../routes.js';
import '../styles/footer.css';

export default function Footer() {
  const { t } = useTranslation();
  const path = usePath();
  const phone = t('contact.phoneNumber');
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to={path('home')} className="brand"><Brand /></Link>
          <p>{t('yildizDescription')}</p>
        </div>
        <ul>
          {SERVICE_PAGES.map((page) => (
            <li key={page}><Link to={path(page)}>{t(`servicePages.${page}.name`)}</Link></li>
          ))}
        </ul>
        <ul>
          <li><Link to={path('projects')}>{t('nav.projects')}</Link></li>
          <li><Link to={path('about')}>{t('nav.about')}</Link></li>
          <li><Link to={path('contact')}>{t('nav.contact')}</Link></li>
        </ul>
        <ul>
          <li><a dir="ltr" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>
          <li>{t('contact.adress')}</li>
        </ul>
      </div>
      <div className="container footer-bottom" suppressHydrationWarning>© {new Date().getFullYear()} {t('brand')}. {t('common.rights')}</div>
    </footer>
  );
}
