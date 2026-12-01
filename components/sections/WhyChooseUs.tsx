"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Users, BookOpen } from "lucide-react";
import type { UniWhyChoose1Data } from "@/types";

const iconMap = {
  graduation: GraduationCap,
  users: Users,
  book: BookOpen,
};

const EASE = [0.22, 1, 0.36, 1] as const;

const OFFSETS = ["", "sm:ml-[6%] lg:ml-[17%]", "sm:ml-[12%] lg:ml-[34%]"];

export default function WhyChooseUs({ data }: { data: UniWhyChoose1Data }) {
  const reduce = useReducedMotion();

  return (
    <section
      id={data.sectionId}
      className="relative w-full overflow-hidden bg-sky-50 py-8 sm:py-12 lg:py-14"
    >
      {/* ───────── Background theme ───────── */}
      <img
        src={data.bgImage}
        alt={data.bgImageAlt}
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-white/90 via-sky-50/55 to-white/15 sm:from-white/80 sm:via-sky-50/40"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#BFDBFE]/70 blur-3xl sm:h-[24rem] sm:w-[24rem]"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 h-56 w-56 rounded-full bg-[#C81E1E]/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ───────── Heading ───────── */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mx-auto max-w-5xl text-center"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#C81E1E] sm:gap-3 sm:text-xl lg:text-2xl">
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-right bg-[#C81E1E] sm:w-16 lg:w-20"
            />
            <span>{data.eyebrow}</span>
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-left bg-[#C81E1E] sm:w-16 lg:w-20"
            />
          </div>

          <h2 className="mt-2 text-2xl font-extrabold leading-[1.18] tracking-tight text-[#071330] sm:mt-3 sm:text-4xl lg:text-[44px]">
            {data.titlePrefix}{" "}
            <span className="relative inline-block whitespace-nowrap text-[#C81E1E]">
              {data.titleHighlight}
              <svg
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                aria-hidden
                className="absolute -bottom-2 left-0 h-2 w-full text-[#C81E1E] sm:-bottom-3 sm:h-3"
                fill="none"
              >
                <motion.path
                  d="M4 11C72 2 152 2 216 9"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.85, delay: 0.45, ease: EASE }}
                />
              </svg>
            </span>
          </h2>

          <div className="mt-5 flex items-stretch justify-center sm:mt-7">
            <div className="flex max-w-xl items-stretch gap-2.5 text-left sm:gap-3.5">
              <span className="w-1 shrink-0 rounded-full bg-[#0B46C6]" />
              <p className="text-xs font-medium leading-relaxed text-[#071330] sm:text-base">
                {data.subtitle}
              </p>
            </div>
          </div>
        </motion.div>

        {/* ───────── Feature cards ───────── */}
        <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4 lg:space-y-5">
          {data.features.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isRed = item.accent === "red";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: reduce ? 0 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE }}
                whileHover={reduce ? undefined : { x: 6 }}
                className={`flex w-full items-center gap-2.5 rounded-2xl border-r-4 bg-white/88 px-3.5 py-3 shadow-[0_10px_28px_rgba(15,23,42,0.1)] backdrop-blur-md sm:w-[88%] sm:gap-4 sm:rounded-[28px] sm:border-r-[5px] sm:px-6 sm:py-4 lg:w-[58%] ${
                  isRed ? "border-[#C81E1E]" : "border-[#051E52]"
                } ${OFFSETS[idx % OFFSETS.length]}`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md sm:h-14 sm:w-14 sm:rounded-2xl ${
                    isRed
                      ? "bg-gradient-to-br from-[#E03131] to-[#B91C1C]"
                      : "bg-gradient-to-br from-[#0B2A6B] to-[#051E52]"
                  }`}
                >
                  <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                </div>

                <span className="h-8 w-px shrink-0 bg-slate-300 sm:h-11" />

                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold leading-snug text-[#071330] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-slate-700 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}