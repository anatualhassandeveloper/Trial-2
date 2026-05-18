"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { PropertyImage } from "@/types";

interface PropertyGalleryProps {
  images: PropertyImage[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const sorted = [...images].sort((a, b) => a.sort_order - b.sort_order);
  const displayImages =
    sorted.length > 0
      ? sorted
      : [
          {
            id: "fallback",
            property_id: "",
            image_url:
              "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
            sort_order: 0,
          },
        ];

  const next = () => setCurrent((c) => (c + 1) % displayImages.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + displayImages.length) % displayImages.length);

  return (
    <>
      <div className="grid gap-2 lg:grid-cols-4 lg:grid-rows-2">
        <div
          className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-sm lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[480px]"
          onClick={() => setLightbox(true)}
        >
          <Image
            src={displayImages[current]?.image_url}
            alt={`${title} - Image ${current + 1}`}
            fill
            priority
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-charcoal-900/0 transition-colors group-hover:bg-charcoal-900/20">
            <Expand className="h-8 w-8 text-white opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          {displayImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal-900 opacity-0 transition-opacity group-hover:opacity-100"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal-900 opacity-0 transition-opacity group-hover:opacity-100"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {displayImages.slice(1, 5).map((img, i) => (
          <button
            key={img.id}
            onClick={() => {
              setCurrent(i + 1);
              setLightbox(true);
            }}
            className="relative hidden aspect-[4/3] overflow-hidden rounded-sm lg:block"
          >
            <Image
              src={img.image_url}
              alt={`${title} - Image ${i + 2}`}
              fill
              className="object-cover transition-transform hover:scale-105"
              sizes="25vw"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal-900/95 p-4"
            onClick={() => setLightbox(false)}
          >
            <button
              onClick={() => setLightbox(false)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>
            <div
              className="relative h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={displayImages[current]?.image_url}
                alt={`${title} - Full view`}
                fill
                className="object-contain"
                sizes="100vw"
              />
              {displayImages.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-0 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-0 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white"
                    aria-label="Next"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
