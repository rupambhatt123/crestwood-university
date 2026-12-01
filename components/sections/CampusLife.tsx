"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import { GraduationCap, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { UniCampusLife1Data, CampusGalleryItem } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

function Tile({
  img,
  className = "",
  pos = "object-top",
  variants,
  onSelect,
}: {
  img: CampusGalleryItem;
  className?: string;
  pos?: string;
  variants: Variants;
  onSelect: (item: CampusGalleryItem) => void;
}) {
  return (
    <motion.div
      variants={variants}
      onClick={() => onSelect(img)}
      role="button"
      tabIndex={0}
      aria-label={`View larger: ${img.alt}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(img);
        }
      }}
      className={`group relative min-h-0 cursor-pointer overflow-hidden rounded-2xl bg-slate-100 shadow-[0_8px_24px_rgba(15,23,42,0.09)] ring-1 ring-white/70 transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(11,70,198,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B46C6] sm:rounded-3xl ${className}`}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`h-full w-full object-cover ${pos} transition-transform duration-700 ease-out group-hover:scale-105`}
      />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.div>
  );
}

export default function CampusLife({ data }: { data: UniCampusLife1Data }) {
  const reduce = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<CampusGalleryItem | null>(null);

  const allPhotos: CampusGalleryItem[] = [
    ...data.col1,
    data.col2,
    data.col3Top,
    data.col3Mid,
    ...data.col3Bottom,
    ...data.col4,
  ];

  const totalSlides = allPhotos.length;
  const currentPhoto = allPhotos[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  const grid: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };
  const tile: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18, scale: reduce ? 1 : 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <section
      id={data.sectionId}
      className="relative w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* ───────── Background theme ───────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F6F9FF] to-white" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(11,70,198,0.13) 1px, transparent 1.2px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 50%, #000 25%, transparent 78%)",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 50%, #000 25%, transparent 78%)",
          }}
        />
        <div className="absolute -left-28 top-20 h-64 w-64 rounded-full bg-[#0B46C6]/10 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute -right-28 bottom-12 h-64 w-64 rounded-full bg-[#C81E1E]/10 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ───────── Heading ───────── */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#C81E1E] sm:gap-3 sm:text-xl">
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-right bg-[#C81E1E] sm:w-16"
            />
            <GraduationCap className="h-4 w-4 shrink-0 text-[#C81E1E] sm:h-6 sm:w-6" />
            <span>{data.eyebrow}</span>
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-left bg-[#C81E1E] sm:w-16"
            />
          </div>

          <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#071330] sm:mt-3 sm:text-4xl lg:text-[46px]">
            {data.titlePrefix}{" "}
            <span className="text-[#0B46C6]">{data.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-3xl text-xs leading-relaxed text-slate-700 sm:mt-3 sm:text-base">
            {data.subtitle}
          </p>
        </motion.div>

        {/* ───────── Phone View: Single Photo Front + Slide Arrows ───────── */}
        {totalSlides > 0 && currentPhoto && (
          <div className="mt-6 sm:hidden">
            <div className="mx-auto max-w-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto.id}
                  initial={{ opacity: 0, x: reduce ? 0 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : -20 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  onClick={() => setSelectedPhoto(currentPhoto)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${currentPhoto.alt} in full view`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPhoto(currentPhoto);
                    }
                  }}
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-slate-100 shadow-[0_10px_28px_rgba(15,23,42,0.1)] ring-1 ring-slate-200/80"
                >
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {totalSlides > 1 && (
              <div className="mt-3.5 flex items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous campus photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#071330] shadow-sm active:scale-95 transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {allPhotos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show photo ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide
                          ? "w-4 bg-[#0B46C6]"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next campus photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#071330] shadow-sm active:scale-95 transition"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ───────── Tablet & Desktop Mosaic ───────── */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-8 hidden grid-cols-2 gap-4 sm:grid lg:h-[460px] lg:grid-cols-[1.2fr_1fr_1.8fr_1.3fr] lg:grid-rows-1 lg:gap-5 xl:h-[520px]"
        >
          {/* col 1 */}
          <div className="flex min-h-0 flex-col gap-4 lg:gap-5">
            {data.col1.map((item, i) => (
              <Tile
                key={item.id}
                img={item}
                variants={tile}
                onSelect={setSelectedPhoto}
                className={`h-48 lg:h-auto ${
                  i === 0 ? "lg:flex-[296_1_0%]" : "lg:flex-[250_1_0%]"
                }`}
              />
            ))}
          </div>

          {/* col 2 */}
          <Tile
            img={data.col2}
            variants={tile}
            onSelect={setSelectedPhoto}
            className="h-full min-h-[320px]"
            pos="object-center"
          />

          {/* col 3 */}
          <div className="col-span-2 flex min-h-0 flex-col gap-4 lg:col-span-1 lg:gap-5">
            <Tile
              img={data.col3Top}
              variants={tile}
              onSelect={setSelectedPhoto}
              className="h-44 lg:h-auto lg:flex-[200_1_0%]"
            />
            <Tile
              img={data.col3Mid}
              variants={tile}
              onSelect={setSelectedPhoto}
              pos="object-center"
              className="h-36 lg:h-auto lg:flex-[150_1_0%]"
            />
            <div className="grid h-40 grid-cols-2 gap-4 lg:h-auto lg:flex-[180_1_0%] lg:grid-cols-[1.03fr_1fr] lg:gap-5">
              {data.col3Bottom.map((item) => (
                <Tile
                  key={item.id}
                  img={item}
                  variants={tile}
                  onSelect={setSelectedPhoto}
                  className="h-full"
                />
              ))}
            </div>
          </div>

          {/* col 4 */}
          <div className="col-span-2 grid min-h-0 grid-cols-2 gap-4 lg:col-span-1 lg:flex lg:flex-col lg:gap-5">
            {data.col4.map((item, i) => (
              <Tile
                key={item.id}
                img={item}
                variants={tile}
                onSelect={setSelectedPhoto}
                className={`h-48 lg:h-auto ${
                  i === 0 ? "lg:flex-[296_1_0%]" : "lg:flex-[250_1_0%]"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ───────── Lightbox Modal on Click ───────── */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-2 shadow-2xl sm:rounded-3xl sm:p-3"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close enlarged photo"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-h-[80vh] w-full rounded-xl object-contain bg-slate-950 sm:rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}