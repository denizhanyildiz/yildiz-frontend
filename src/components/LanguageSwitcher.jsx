import React from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LANGS, PATHS, pageFromPath } from "../routes.js";
import "../styles/languageSwitcher.css";

const LABELS = { tr: "TR", en: "EN", ar: "عربي" };

// Bilerek düz bağlantı: sayfa yeni dilde (ve Arapçada sağdan sola) baştan yüklenir.
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const page = pageFromPath(useLocation().pathname) || "home";
  return (
    <div className="lang-switcher" role="group" aria-label={t("actions.change_language")}>
      {LANGS.map((lang) => (
        <a key={lang} href={PATHS[lang][page]} lang={lang} hrefLang={lang} aria-current={lang === i18n.language ? "true" : undefined}>
          {LABELS[lang]}
        </a>
      ))}
    </div>
  );
}
