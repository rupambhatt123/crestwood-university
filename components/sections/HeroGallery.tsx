"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Landmark, GraduationCap, BookOpen } from "lucide-react";
import type { UniHero1Data } from "@/types";

const isDropped = (index: number) => index % 2 === 1;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroGallery({ data }: { data: UniHero1Data }) {
  const reduce = useReducedMotion();

  const headline: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
  };
  const line: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <section
      id={data.sectionId}
      className="relative w-full overflow-hidden bg-white pt-4 pb-8 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14"
    >
      {/* ───────── Background theme ───────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F3F7FF] via-white to-[#FFF6F6]" />

        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(11,70,198,0.16) 1px, transparent 1.2px)",
            backgroundSize: "22px 22px",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 60% at 50% 40%, #000 30%, transparent 78%)",
            maskImage:
              "radial-gradient(ellipse 75% 60% at 50% 40%, #000 30%, transparent 78%)",
          }}
        />

        <motion.div
          className="absolute -left-24 top-8 h-56 w-56 rounded-full bg-[#0B46C6]/15 blur-3xl sm:h-80 sm:w-80"
          animate={reduce ? undefined : { x: [0, 32, 0], y: [0, 24, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 top-20 h-56 w-56 rounded-full bg-[#C81E1E]/12 blur-3xl sm:h-80 sm:w-80"
          animate={reduce ? undefined : { x: [0, -32, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#0B46C6]/10 blur-3xl sm:w-[26rem]"
          animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute left-[3%] top-[46%] hidden text-[#0B46C6]/25 lg:block"
          animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <GraduationCap className="h-10 w-10" />
        </motion.div>
        <motion.div
          className="absolute right-[3%] top-[50%] hidden text-[#C81E1E]/25 lg:block"
          animate={reduce ? undefined : { y: [0, 12, 0], rotate: [6, -6, 6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <BookOpen className="h-9 w-9" />
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ───────── Gallery ───────── */}
        <div className="mx-auto grid max-w-[330px] grid-cols-2 items-start gap-2.5 pt-1 sm:max-w-none sm:grid-cols-5 sm:gap-3.5 md:gap-5 lg:gap-6">
          {data.students.map((student, index) => {
            const dropped = isDropped(index);
            const isFifth = index === data.students.length - 1;

            return (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
                className={`
                  ${isFifth ? "col-span-2 mx-auto w-[48%] sm:col-span-1 sm:mx-0 sm:w-full" : "w-full"}
                  ${dropped ? "mt-3 sm:mt-8 lg:mt-16 xl:mt-20" : isFifth ? "mt-0.5 sm:mt-0" : "mt-0"}
                `}
              >
                <motion.div
                  animate={reduce ? undefined : { y: dropped ? [0, 6, 0] : [0, -6, 0] }}
                  transition={{
                    duration: 5 + (index % 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  whileHover={reduce ? undefined : { y: -6, scale: 1.02 }}
                  className="group rounded-2xl bg-white p-1 shadow-[0_8px_22px_rgba(15,23,42,0.09)] ring-1 ring-slate-200/70 transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(11,70,198,0.18)] sm:rounded-[24px] sm:p-1.5 lg:p-2"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl bg-slate-100 sm:rounded-[18px] ${
                      isFifth
                        ? "aspect-[4/3.6] sm:aspect-[3/4.1]"
                        : dropped
                          ? "aspect-[4/3.8] sm:aspect-[3/3.8]"
                          : "aspect-[4/4.1] sm:aspect-[3/4.1]"
                    }`}
                  >
                    <img
                      src={student.image}
                      alt={student.alt}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ───────── Text block ───────── */}
        <div className="mx-auto mt-5 max-w-4xl text-center sm:mt-9 lg:mt-11">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#0B46C6] sm:gap-3 sm:text-sm md:text-base"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="h-[2px] w-4 origin-right bg-[#C81E1E] sm:w-10"
            />
            <Landmark className="h-3.5 w-3.5 shrink-0 text-[#C81E1E] sm:h-4 sm:w-4" />
            <span>{data.eyebrow}</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="h-[2px] w-4 origin-left bg-[#C81E1E] sm:w-10"
            />
          </motion.div>

          <motion.h1
            variants={headline}
            initial="hidden"
            animate="show"
            className="mt-2 text-[1.22rem] font-extrabold leading-[1.2] tracking-tight text-[#071330] sm:mt-3 sm:text-4xl md:text-5xl lg:text-[52px]"
          >
            <motion.span variants={line} className="block sm:inline">
              {data.headlinePrefix}{" "}
              <motion.span
                className="whitespace-nowrap bg-gradient-to-r from-[#0B46C6] via-[#3B82F6] to-[#0B46C6] bg-clip-text text-transparent"
                style={{ backgroundSize: "200% 100%" }}
                animate={reduce ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                {data.headlineBlue}
              </motion.span>
            </motion.span>
            <br className="hidden sm:block" />{" "}
            <motion.span variants={line} className="block sm:inline">
              {data.headlineMiddle}{" "}
              <span className="whitespace-nowrap text-[#C81E1E]">
                {data.headlineRed}
              </span>
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65, ease: EASE }}
            className="mx-auto mt-2.5 max-w-2xl px-1 text-xs leading-relaxed text-slate-700 sm:mt-4 sm:px-0 sm:text-base md:text-lg"
          >
            {data.subheadline}
          </motion.p>
        </div>
      </div>
    </section>
  );
}