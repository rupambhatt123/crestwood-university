"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import {
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { UniFaculty1Data, FacultyMemberItem } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

function FacultyCard({
  member,
  idx,
  reduce,
  compact = false,
  visibilityClass = "",
}: {
  member: FacultyMemberItem;
  idx: number;
  reduce: boolean | null;
  compact?: boolean;
  visibilityClass?: string;
}) {
  return (
    <motion.article
      layout={!compact ? "position" : undefined}
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={!compact ? { opacity: 1, y: 0 } : undefined}
      animate={compact ? { opacity: 1, x: 0 } : undefined}
      exit={compact ? { opacity: 0, x: reduce ? 0 : -18 } : undefined}
      viewport={!compact ? { once: true, amount: 0.15 } : undefined}
      transition={{
        duration: compact ? 0.28 : 0.55,
        delay: compact ? 0 : idx * 0.08,
        ease: EASE,
        layout: { duration: 0.4, ease: EASE },
      }}
      whileHover={reduce ? undefined : { y: -5 }}
      className={`${visibilityClass} group flex-col overflow-hidden bg-white text-[#071330] transition-shadow duration-300 ${
        compact
          ? "w-full rounded-2xl p-1 shadow-[0_12px_28px_rgba(2,12,60,0.4)]"
          : "rounded-[28px] p-1.5 shadow-[0_0_0_2px_rgba(255,255,255,0.55),0_18px_40px_rgba(2,12,60,0.42)] hover:shadow-[0_0_0_2px_rgba(255,255,255,0.8),0_24px_50px_rgba(2,12,60,0.52)]"
      }`}
    >
      <div
        className={`flex items-start justify-between gap-2 ${
          compact
            ? "px-2.5 pb-2 pt-2"
            : "px-3.5 pb-3 pt-3 sm:min-h-[7.25rem] sm:px-4 md:min-h-[6.75rem] lg:min-h-[6.5rem] xl:min-h-[7.5rem]"
        }`}
      >
        <div className="min-w-0">
          <h3
            className={`font-extrabold leading-[1.12] text-[#0B2A8A] ${
              compact ? "text-base" : "text-xl xl:text-[26px]"
            }`}
          >
            {member.name}
          </h3>
          <p
            className={`mt-0.5 font-medium leading-snug text-slate-700 ${
              compact ? "text-[11px]" : "text-xs sm:text-sm xl:text-[15px]"
            }`}
          >
            {member.role}
          </p>
        </div>
        <span
          className={`flex shrink-0 items-center justify-center rounded-full bg-[#E11D1D] text-white shadow-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-110 ${
            compact ? "h-7 w-7" : "h-9 w-9 xl:h-10 xl:w-10"
          }`}
        >
          <ArrowRight
            className={compact ? "h-3 w-3" : "h-4 w-4 xl:h-5 xl:w-5"}
            strokeWidth={3}
          />
        </span>
      </div>

      <div
        className={`w-full overflow-hidden bg-slate-100 ${
          compact ? "aspect-square rounded-b-xl" : "aspect-[4/4.4] rounded-b-[22px]"
        }`}
      >
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    </motion.article>
  );
}

export default function OurFaculty({ data }: { data: UniFaculty1Data }) {
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const totalMembers = data.members.length;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? totalMembers - 1 : prev - 1));

  const handleNext = () =>
    setActiveIndex((prev) => (prev === totalMembers - 1 ? 0 : prev + 1));

  const orderedFaculty = [
    ...data.members.slice(activeIndex),
    ...data.members.slice(0, activeIndex),
  ];

  const currentMember = data.members[activeIndex];

  const left: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const leftItem: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  const visibility = (idx: number) =>
    idx === 0 ? "flex" : idx === 1 ? "hidden sm:flex" : "hidden md:flex";

  const arrowBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#E11D1D] bg-white text-[#E11D1D] shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition-colors duration-200 hover:bg-[#E11D1D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#05298A] sm:h-11 sm:w-11 cursor-pointer";

  return (
    <section
      id={data.sectionId}
      className="relative w-full overflow-hidden bg-[#05298A] py-8 text-white sm:py-10 lg:py-12"
    >
      {/* ───────── Background theme ───────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A33A8] via-[#05298A] to-[#041F6B]" />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1.2px)",
            backgroundSize: "26px 26px",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 60% 45%, #000 20%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 60% 45%, #000 20%, transparent 75%)",
          }}
        />
        <div className="absolute -right-40 top-1/2 hidden h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-white/10 lg:block" />
        <div className="absolute -right-24 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-white/10 lg:block" />
        <motion.div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#3B6BFF]/30 blur-3xl sm:h-96 sm:w-96"
          animate={reduce ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-[#E11D1D]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.15fr_3fr] lg:gap-8 xl:gap-10">
          {/* ───────── Left copy ───────── */}
          <motion.div
            variants={left}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center lg:text-left"
          >
            <motion.div
              variants={leftItem}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-tight text-[#05298A] shadow-md sm:text-xs"
            >
              <GraduationCap className="h-4 w-4 text-[#E11D1D]" />
              <span>{data.badge}</span>
            </motion.div>

            <motion.h2
              variants={leftItem}
              className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight sm:mt-4 sm:text-4xl lg:text-3xl xl:text-[38px]"
            >
              <span className="block">
                {data.titleFirst}{" "}
                <span className="font-semibold italic">{data.titleItalic}</span>
              </span>
              <span className="mt-1.5 inline-block whitespace-nowrap rounded-xl bg-[#E11D1D] px-3 py-0.5 text-white not-italic shadow-[0_8px_20px_rgba(225,29,29,0.35)]">
                {data.titleHighlight}
              </span>
            </motion.h2>

            <motion.div
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { duration: 0.65, delay: 0.15, ease: EASE } },
              }}
              className="mx-auto mt-3.5 h-[3px] w-16 origin-left rounded-full bg-white lg:mx-0"
            />

            <motion.p
              variants={leftItem}
              className="mx-auto mt-3.5 max-w-md text-xs font-medium leading-relaxed text-white sm:text-sm lg:mx-0 xl:text-base"
            >
              {data.description}
            </motion.p>

            {/* Desktop / Tablet Arrows */}
            <motion.div
              variants={leftItem}
              className="mt-5 hidden items-center gap-3 sm:flex"
            >
              <motion.button
                type="button"
                onClick={handlePrev}
                aria-label={data.prevAriaLabel}
                whileHover={reduce ? undefined : { scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className={arrowBtn}
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3} />
              </motion.button>
              <motion.button
                type="button"
                onClick={handleNext}
                aria-label={data.nextAriaLabel}
                whileHover={reduce ? undefined : { scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className={arrowBtn}
              >
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3} />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ───────── Phone View: Compact Card + Slide Arrows Below ───────── */}
          {totalMembers > 0 && currentMember && (
            <div className="sm:hidden">
              <div className="mx-auto max-w-[235px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMember.id}
                    initial={{ opacity: 0, x: reduce ? 0 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: reduce ? 0 : -20 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    <FacultyCard
                      member={currentMember}
                      idx={activeIndex}
                      reduce={reduce}
                      compact
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {totalMembers > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={data.prevAriaLabel}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#E11D1D] bg-white text-[#E11D1D] shadow-sm active:scale-95 transition"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={3} />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {data.members.map((member, idx) => (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${member.name}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-4 bg-white"
                            : "w-2 bg-white/40"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={data.nextAriaLabel}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#E11D1D] bg-white text-[#E11D1D] shadow-sm active:scale-95 transition"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={3} />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ───────── Tablet & Desktop Faculty Cards ───────── */}
          <div className="mx-auto hidden w-full max-w-none grid-cols-2 gap-5 sm:grid md:grid-cols-3 lg:gap-6 xl:gap-7">
            {orderedFaculty.map((member, idx) => (
              <FacultyCard
                key={member.id}
                member={member}
                idx={idx}
                reduce={reduce}
                visibilityClass={`${visibility(idx)} ${
                  idx >= 3 ? "hidden md:flex" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}