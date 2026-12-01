"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { UniAbout1Data } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function AboutUs({ data }: { data: UniAbout1Data }) {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <section
      id={data.sectionId}
      className="relative flex min-h-[450px] w-full items-center overflow-hidden bg-[#041A3A] text-white sm:min-h-[500px] lg:min-h-[530px]"
    >
      {/* ───────── Background ───────── */}
      <motion.img
        src={data.bgImage}
        alt={data.bgImageAlt}
        initial={{ scale: reduce ? 1 : 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover object-[70%_center] lg:object-right"
      />

      {/* desktop navy gradient */}
      <div
        aria-hidden
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,26,58,0.96) 0%, rgba(4,26,58,0.82) 26%, rgba(4,26,58,0.38) 52%, rgba(4,26,58,0.08) 76%)",
        }}
      />

      {/* phone / tablet navy gradient */}
      <div
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(4,26,58,0.92) 0%, rgba(4,26,58,0.74) 48%, rgba(4,26,58,0.94) 100%)",
        }}
      />

      {/* bottom fade */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            "linear-gradient(0deg, rgba(3,20,46,0.9) 0%, rgba(3,20,46,0.45) 55%, rgba(3,20,46,0) 100%)",
        }}
      />

      {/* top-left gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-28 -top-28 h-72 w-72 rounded-full bg-[#EAB308]/10 blur-3xl"
      />

      {/* ───────── Content ───────── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-7 sm:py-10 lg:px-12 lg:py-11">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-3xl"
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white sm:text-sm">
              {data.eyebrow}
            </span>
            <motion.span
              variants={{
                hidden: { scaleX: 0 },
                show: {
                  scaleX: 1,
                  transition: { duration: 0.65, delay: 0.15, ease: EASE },
                },
              }}
              className="h-[3px] w-10 origin-left bg-[#EAB308] sm:w-16"
            />
          </motion.div>

          <motion.h2
            variants={item}
            className="mt-2 text-[2rem] font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:mt-3 sm:text-5xl lg:text-[68px]"
          >
            {data.titleLine1}
            <br />
            {data.titleLine2}
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-2.5 text-sm font-normal leading-snug text-white/95 sm:mt-3.5 sm:text-xl lg:text-[26px] lg:leading-[1.15]"
          >
            {data.subtitleLine1}{" "}
            <br className="hidden sm:inline" />
            {data.subtitleLine2}
          </motion.p>
        </motion.div>

        {/* divider */}
        <motion.div
          initial={{ scaleX: reduce ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
          className="my-5 h-px w-full origin-left bg-white/75 sm:my-6 lg:my-7"
        />

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.35, ease: EASE }}
          className="max-w-xl space-y-2.5 text-xs leading-relaxed text-slate-100 sm:space-y-3 sm:text-sm lg:ml-auto lg:w-[48%] lg:max-w-none lg:text-[15px] lg:leading-[1.45]"
        >
          {data.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}