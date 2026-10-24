"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightbox from "@/components/ui/ImageLightbox";

type Props = {
  coverImage: string;
  images: string[];
  title: string;
};

export default function ExcursionGallery({ coverImage, images, title }: Props) {
  // Consolidar imágenes únicas manteniendo coverImage primera
  const allImages = Array.from(new Set([coverImage, ...images]));
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="space-y-4">
        {/* Imagen principal interactiva con indicador visual */}
        <button
          type="button"
          onClick={() => openLightbox(0)}
          className="group relative w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-md bg-stone-200 focus:outline-none focus:ring-4 focus:ring-orange-400 text-left cursor-zoom-in"
          aria-label={`Ampliar imagen principal de ${title}`}
        >
          <Image
            src={coverImage}
            alt={title}
            fill
            priority
            className="object-cover group-hover:scale-103 transition-transform duration-500"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5 shadow">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
              Ver en pantalla completa
            </span>
          </div>
        </button>

        {/* Miniaturas interactivas */}
        {allImages.length > 1 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {allImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm bg-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-zoom-in"
                aria-label={`Ver imagen ${idx + 1} de ${title}`}
              >
                <Image
                  src={img}
                  alt={`${title} - foto ${idx + 1}`}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-300"
                  sizes="(max-width: 1024px) 33vw, 15vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </button>
            ))}
          </div>
        )}
      </div>

      <ImageLightbox
        images={allImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setCurrentIndex(newIdx)}
        title={title}
      />
    </>
  );
}
