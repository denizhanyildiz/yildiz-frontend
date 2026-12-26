import React from 'react';
import { useTranslation } from 'react-i18next';

// Logo tek renk basılır (CSS mask); rengi bulunduğu zeminden alır.
export default function Brand() {
  const { t } = useTranslation();
  return (
    <>
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-name"><strong>{t('brand')}</strong> <small>{t('tagline')}</small></span>
    </>
  );
}
