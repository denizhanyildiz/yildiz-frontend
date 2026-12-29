import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Anasayfa from './pages/Anasayfa.jsx';
import Projeler from './pages/Projeler.jsx';
import BizKimiz from './pages/BizKimiz.jsx';
import Iletisim from './pages/Iletisim.jsx';
import Hizmet from './pages/Hizmet.jsx';
import NotFound from './pages/NotFound.jsx';
import { LANGS, PATHS, SERVICE_PAGES } from './routes.js';

const ELEMENTS = {
  home: <Anasayfa />, projects: <Projeler />, about: <BizKimiz />, contact: <Iletisim />,
  ...Object.fromEntries(SERVICE_PAGES.map((page) => [page, <Hizmet page={page} />])),
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        {LANGS.flatMap((lang) => Object.entries(PATHS[lang]).map(([page, path]) => (
          <Route key={path} path={path} element={ELEMENTS[page]} />
        )))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
