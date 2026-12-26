import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Brand from './Brand.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { usePath } from '../routes.js';
import '../styles/header.css';

const links = [
  { page: 'home', key: 'nav.home' },
  { page: 'projects', key: 'nav.projects' },
  { page: 'about', key: 'nav.about' },
  { page: 'contact', key: 'nav.contact' },
];

export default function Header() {
  const { t } = useTranslation();
  const path = usePath();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <nav className="container nav" aria-label={t('common.menu')}>
        <Link to={path('home')} className="brand" onClick={() => setOpen(false)}><Brand /></Link>
        <div id="site-menu" className={`menu ${open ? 'is-open' : ''}`}>
          {links.map(({ page, key }) => (
            <NavLink key={page} to={path(page)} end onClick={() => setOpen(false)}>{t(key)}</NavLink>
          ))}
        </div>
        <LanguageSwitcher />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-menu"
          aria-label={t(open ? 'common.close' : 'common.menu')} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
