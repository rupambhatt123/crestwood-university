"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { UniPrograms1Data, ProgramCardItem } from "@/types";

const iconMap = {
  graduation: GraduationCap,
  book: BookOpen,
  award: Award,
};

const EASE = [0.22, 1, 0.36, 1] as const;

function ProgramCard({
  program,
  idx,
  reduce,
  compact = false,
}: {
  program: ProgramCardItem;
  idx: number;
  reduce: boolean | null;
  compact?: boolean;
}) {
  const IconComponent = iconMap[program.icon];
  const isBlue = program.accent === "blue";
  const accent = isBlue ? "#0B46C6" : "#C81E1E";

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
      whileHover={reduce ? undefined : { y: -5 }}
      className={`group w-full overflow-hidden rounded-3xl border-b-4 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(11,70,198,0.14)] ${
        compact ? "" : "sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-3rem)/3)]"
      } ${isBlue ? "border-[#0B46C6]" : "border-[#C81E1E]"}`}
    >
      {/* photo */}
      <div
        className={`w-full overflow-hidden ${
          compact ? "h-40" : "h-44 sm:h-48 lg:h-52"
        }`}
      >
        <img
          src={program.image}
          alt={program.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* body */}
      <div className={compact ? "px-3.5 pb-4" : "px-4 pb-5 sm:px-5 sm:pb-6"}>
        <div className="flex items-start gap-2.5 sm:gap-3">
          <div className="-mt-3 shrink-0 rounded-t-2xl bg-white px-1 pt-1 sm:-mt-3.5 sm:px-1.5 sm:pt-1.5">
            <div
              className={`flex items-center justify-center rounded-xl text-white shadow-md transition-transform duration-300 group-hover:scale-105 ${
                compact ? "h-11 w-11" : "h-12 w-12 sm:h-13 sm:w-13"
              }`}
              style={{ backgroundColor: accent }}
            >
              <IconComponent
                className={compact ? "h-5 w-5" : "h-6 w-6"}
              />
            </div>
          </div>

          <h3
            className={`pt-3 font-bold leading-snug text-[#0B1F5C] sm:pt-3.5 ${
              compact ? "text-base" : "text-base sm:text-lg"
            }`}
          >
            {program.title}
          </h3>
        </div>

        <p
          className={`leading-relaxed text-slate-700 ${
            compact
              ? "mt-2 text-xs sm:text-sm"
              : "mt-2.5 text-xs sm:text-sm"
          }`}
        >
          {program.description}
        </p>

        <span
          className={`block h-[3px] rounded-full transition-[width] duration-500 ${
            compact
              ? "mt-3.5 w-16 group-hover:w-28"
              : "mt-4 w-20 group-hover:w-32"
          }`}
          style={{
            backgroundImage: `linear-gradient(90deg, ${accent}, transparent)`,
          }}
        />
      </div>
    </motion.article>
  );
}

export default function OurPrograms({ data }: { data: UniPrograms1Data }) {
  const reduce = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const totalCards = data.cards.length;

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalCards - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalCards - 1 ? 0 : prev + 1));
  };

  const currentCard = data.cards[activeSlide];

  return (
    <section
      id={data.sectionId}
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-14"
    >
      {/* ───────── Background theme ───────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F4F7FF] to-white" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(11,70,198,0.14) 1px, transparent 1.2px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 65% at 50% 45%, #000 25%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 80% 65% at 50% 45%, #000 25%, transparent 75%)",
          }}
        />
        <div className="absolute -left-28 top-14 h-64 w-64 rounded-full bg-[#0B46C6]/10 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute -right-28 bottom-8 h-64 w-64 rounded-full bg-[#C81E1E]/10 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ───────── Heading ───────── */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#C81E1E] sm:gap-3 sm:text-base">
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-right bg-[#C81E1E] sm:w-14"
            />
            <GraduationCap className="h-4 w-4 shrink-0 text-[#C81E1E] sm:h-5 sm:w-5" />
            <span>{data.eyebrow}</span>
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-left bg-[#C81E1E] sm:w-14"
            />
          </div>

          <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#071330] sm:mt-3 sm:text-4xl lg:text-[44px]">
            {data.titlePrefix}{" "}
            <span className="text-[#0B46C6]">{data.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-700 sm:mt-3 sm:text-base">
            {data.subtitle}
          </p>
        </motion.div>

        {/* ───────── Phone View: Single Front Card + Slide Arrows ───────── */}
        {totalCards > 0 && currentCard && (
          <div className="mt-6 sm:hidden">
            <div className="mx-auto max-w-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCard.id}
                  initial={{ opacity: 0, x: reduce ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : -24 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <ProgramCard
                    program={currentCard}
                    idx={activeSlide}
                    reduce={reduce}
                    compact
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {totalCards > 1 && (
              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous program"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F5C] shadow-sm active:scale-95 transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {data.cards.map((card, idx) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show ${card.title}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide
                          ? "w-5 bg-[#0B46C6]"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next program"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F5C] shadow-sm active:scale-95 transition"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ───────── Tablet & Desktop View: All Cards Grid ───────── */}
        <div className="mt-8 hidden flex-wrap justify-center gap-5 sm:flex lg:gap-6">
          {data.cards.map((program, idx) => (
            <ProgramCard
              key={program.id}
              program={program}
              idx={idx}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  );
}