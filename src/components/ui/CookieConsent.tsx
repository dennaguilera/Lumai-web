"use client";

import { useState, useEffect } from "react";

type Locale = "pt-BR" | "es" | "en";

type Props = {
  locale: string;
};

const texts = {
  "pt-BR": {
    title: "Privacidade e Cookies",
    description:
      "Utilizamos cookies essenciais para o funcionamento do site e para aprimorar sua experiência. Não compartilhamos seus dados com anunciantes.",
    accept: "Aceitar todos",
    essentialOnly: "Apenas essenciais",
    settings: "Preferências de cookies",
    manageTitle: "Gerenciar preferências de privacidade",
    analytics: "Cookies de desempenho e análise anônima",
    save: "Salvar escolhas",
    close: "Fechar",
  },
  es: {
    title: "Privacidad y Cookies",
    description:
      "Utilizamos cookies esenciales para el funcionamiento del sitio y para mejorar tu experiencia. No compartimos tus datos con anunciantes.",
    accept: "Aceptar todas",
    essentialOnly: "Solo esenciales",
    settings: "Preferencias de cookies",
    manageTitle: "Gestionar preferencias de privacidad",
    analytics: "Cookies de rendimiento y análisis anónimo",
    save: "Guardar preferencias",
    close: "Cerrar",
  },
  en: {
    title: "Privacy & Cookies",
    description:
      "We use essential cookies to ensure site functionality and enhance your experience. We do not sell your personal data to advertisers.",
    accept: "Accept all",
    essentialOnly: "Essential only",
    settings: "Cookie preferences",
    manageTitle: "Manage privacy preferences",
    analytics: "Performance and anonymous analytics cookies",
    save: "Save preferences",
    close: "Close",
  },
};

export default function CookieConsent({ locale }: Props) {
  const loc = (locale in texts ? locale : "pt-BR") as Locale;
  const t = texts[loc];

  const [isOpen, setIsOpen] = useState(false);
  const [showManage, setShowManage] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lumai_cookie_consent");
    if (!saved) {
      const timer = setTimeout(() => setIsOpen(true), 1200);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(saved);
        setAnalyticsEnabled(!!parsed.analytics);
      } catch {
        // Ignorar error de parsing
      }
    }

    const handleOpenConsent = () => {
      setIsOpen(true);
      setShowManage(true);
    };

    window.addEventListener("lumai-open-cookie-settings", handleOpenConsent);
    return () => window.removeEventListener("lumai-open-cookie-settings", handleOpenConsent);
  }, []);

  const handleSave = (all: boolean, analytics: boolean) => {
    localStorage.setItem(
      "lumai_cookie_consent",
      JSON.stringify({
        essential: true,
        analytics: all || analytics,
        timestamp: new Date().toISOString(),
      })
    );
    setAnalyticsEnabled(all || analytics);
    setIsOpen(false);
    setShowManage(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-modal="true"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md bg-stone-900/95 backdrop-blur-md text-white p-6 rounded-2xl shadow-2xl border border-stone-800 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-teal-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h2 id="cookie-consent-title" className="text-base font-bold text-white">
            {showManage ? t.manageTitle : t.title}
          </h2>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-stone-400 hover:text-white p-1 rounded-lg transition-colors"
          aria-label={t.close}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p className="text-xs text-stone-300 leading-relaxed mb-5">
        {t.description}
      </p>

      {showManage && (
        <div className="mb-5 p-3 rounded-xl bg-stone-800/80 border border-stone-700/60 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-200">Cookies essenciais</span>
            <span className="text-teal-400 font-mono text-[11px] uppercase tracking-wider">Sempre ativos</span>
          </div>
          <label className="flex items-center justify-between text-xs cursor-pointer pt-2 border-t border-stone-700/50">
            <span className="text-stone-300">{t.analytics}</span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="rounded border-stone-600 text-teal-500 focus:ring-teal-400"
            />
          </label>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        {showManage ? (
          <button
            onClick={() => handleSave(false, analyticsEnabled)}
            className="w-full bg-[var(--color-lumai-sunset)] hover:bg-[var(--color-lumai-sunset-hover)] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-md"
          >
            {t.save}
          </button>
        ) : (
          <>
            <button
              onClick={() => handleSave(true, true)}
              className="flex-1 bg-[var(--color-lumai-sunset)] hover:bg-[var(--color-lumai-sunset-hover)] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-md"
            >
              {t.accept}
            </button>
            <button
              onClick={() => handleSave(false, false)}
              className="flex-1 bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-semibold py-2.5 px-3 rounded-xl transition-colors"
            >
              {t.essentialOnly}
            </button>
            <button
              onClick={() => setShowManage(true)}
              className="text-stone-400 hover:text-white text-xs underline py-1 px-2 transition-colors sm:self-center"
            >
              ⚙
            </button>
          </>
        )}
      </div>
    </div>
  );
}
