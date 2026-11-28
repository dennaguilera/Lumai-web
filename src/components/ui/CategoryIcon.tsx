import React from "react";
import type { ExcursionCategory } from "@/data/excursiones";

type Props = {
  category: ExcursionCategory | string;
  className?: string;
};

export default function CategoryIcon({ category, className = "w-4 h-4" }: Props) {
  switch (category) {
    case "barco":
      // Barco / Velero
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 19c2 1 4 1 6 0 2-1 4-1 6 0 2 1 4 1 6 0M4 16l2.5-4h11l2.5 4H4zm8-13v9M7 8l5-5 5 5" />
        </svg>
      );
    case "buggy":
      // Vehículo Buggy / Offroad
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4zM4 14l2-6h12l2 6M2 14h20v4H2z" />
        </svg>
      );
    case "quadriciclo":
      // ATV / Cuatriciclo
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="6" cy="18" r="3" strokeWidth={2} />
          <circle cx="18" cy="18" r="3" strokeWidth={2} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18h6m-4-6l-2-4H5m10 0l-2 4-2-2m-3 2h8" />
        </svg>
      );
    case "mergulho":
      // Buceo con escafandra / máscara
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10a5 5 0 0110 0v2a5 5 0 01-10 0v-2zm10 2h6m-6-4h4a2 2 0 012 2v6a2 2 0 01-2 2h-4" />
          <circle cx="9" cy="11" r="2" strokeWidth={2} />
        </svg>
      );
    case "lancha":
      // Lancha rápida
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 18c3 1 6 1 9 0 3-1 6-1 9 0M4 14l3-5h10l4 5H4zm5-5V5l5 4" />
        </svg>
      );
    case "jetski":
      // Moto de agua
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 19c2 1 4 1 6 0 2-1 4-1 6 0 2 1 4 1 6 0M3 15h15l3-3h-6l-2-3h-3l1 3H5l-2 3zm9-6l2-3h2" />
        </svg>
      );
    case "surf":
      // Tabla de surf + ola
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 3c-4 1-9 6-11 12l3 3c6-2 11-7 12-11 .5-2-2-4.5-4-4zM9 18l-3-3M2 21c2 1 4 1 6 0" />
        </svg>
      );
    case "kayak":
      // Kayak con remo
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 16c4 2 16 2 20 0-4-2-16-2-20 0zM5 5l14 14M4 4l2 2M18 18l2 2" />
        </svg>
      );
    case "transfer":
      // Auto
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 17H3v-5l2-5h14l2 5v5h-2M5 12h14M7 17a2 2 0 104 0 2 2 0 00-4 0zm6 0a2 2 0 104 0 2 2 0 00-4 0z" />
        </svg>
      );
    case "city-tour":
    default:
      // Mapa / Tour guiado
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      );
  }
}
