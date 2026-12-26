import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePath } from '../routes.js';

export default function NotFound() {
  const { t } = useTranslation();
  const path = usePath();
  return (
    <main className="container page-head">
      <h1>404</h1>
      <p className="lead">{t('notFound.text')}</p>
      <Link className="btn btn-primary" to={path('home')}>{t('notFound.back')}</Link>
    </main>
  );
}
