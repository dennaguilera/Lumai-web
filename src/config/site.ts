/**
 * LUMAI — Configuración central de marca y contacto
 * ─────────────────────────────────────────────────
 * Todos los botones y enlaces de WhatsApp deben usar
 * los valores de este archivo. No duplicar el número
 * en otros componentes.
 */

export const siteConfig = {
  name: "LUMAI",
  tagline: {
    "pt-BR": "Experiências turísticas na Região dos Lagos e Rio de Janeiro",
    es: "Experiencias turísticas en la Região dos Lagos y Río de Janeiro",
    en: "Tourism experiences in the Região dos Lagos and Rio de Janeiro",
  },
  description: {
    "pt-BR":
      "Passeios de barco, buggy, mergulho, city tours e muito mais em Arraial do Cabo, Cabo Frio, Búzios e Rio de Janeiro.",
    es: "Paseos en barco, buggy, buceo, city tours y mucho más en Arraial do Cabo, Cabo Frio, Búzios y Río de Janeiro.",
    en: "Boat trips, buggy rides, diving, city tours and more in Arraial do Cabo, Cabo Frio, Búzios and Rio de Janeiro.",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumai.com.br",
  locale: {
    default: "pt-BR",
    supported: ["pt-BR", "es", "en"] as const,
  },
} as const;

/**
 * Configuración de WhatsApp comercial
 * Modificar únicamente este objeto si el número cambia.
 */
export const whatsappConfig = {
  /** Número en formato internacional sin espacios ni guiones */
  number: "5521972604116",
  /** URL base del enlace de WhatsApp */
  baseUrl: "https://wa.me/5521972604116",
  /** Número formateado para mostrar al usuario */
  displayNumber: "+55 21 97260-4116",
} as const;

export type Locale = (typeof siteConfig.locale.supported)[number];
