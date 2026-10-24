"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  title?: string;
};

export default function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  title,
}: Props) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        if (currentIndex > 0) onNavigate(currentIndex - 1);
        else onNavigate(images.length - 1);
      } else if (e.key === "ArrowRight") {
        if (currentIndex < images.length - 1) onNavigate(currentIndex + 1);
        else onNavigate(0);
      }
    },
    [isOpen, currentIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Visualizador de imagen ampliada"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md transition-opacity"
      onClick={onClose}
    >
      {/* Botón de cierre */}
      <button
        onClick={onClose}
        aria-label="Cerrar visor"
        className="absolute top-5 right-5 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Contador superior si hay varias imágenes */}
      {images.length > 1 && (
        <div className="absolute top-6 left-6 z-50 text-white/80 text-sm font-semibold bg-black/40 px-3.5 py-1.5 rounded-full border border-white/15">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* Flecha anterior */}
      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(currentIndex > 0 ? currentIndex - 1 : images.length - 1);
          }}
          aria-label="Imagen anterior"
          className="absolute left-4 sm:left-6 z-50 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Contenedor de imagen centrado */}
      <div
        className="relative max-w-6xl max-h-[85vh] w-full h-full p-4 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full max-h-[80vh] flex items-center justify-center">
          <Image
            src={currentImage}
            alt={title || "Fotografía de la excursión"}
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 95vw, 1200px"
            priority
          />
        </div>
      </div>

      {/* Flecha siguiente */}
      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(currentIndex < images.length - 1 ? currentIndex + 1 : 0);
          }}
          aria-label="Imagen siguiente"
          className="absolute right-4 sm:right-6 z-50 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
