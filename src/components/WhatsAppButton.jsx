import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { whatsappUrl } from '../whatsapp.js';
import '../styles/whatsapp.css';

export default function WhatsAppButton() {
  const { t } = useTranslation();
  return (
    <a
      className="whatsapp-fab"
      href={whatsappUrl(t('contact.phoneNumber'), t('contact.whatsappMessage'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('contact.whatsapp')}
    >
      <MessageCircle size={26} aria-hidden="true" />
      <span>{t('contact.whatsapp')}</span>
    </a>
  );
}
