"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { GraduationCap, Plus } from "lucide-react";
import type { UniFaqs1Data } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Faqs({ data }: { data: UniFaqs1Data }) {
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(
    data.defaultOpenIndex
  );

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id={data.sectionId}
      className="relative w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* ───────── Background theme ───────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F6F8FF] to-white" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(11,70,198,0.13) 1px, transparent 1.2px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 55% 50%, #000 25%, transparent 78%)",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 55% 50%, #000 25%, transparent 78%)",
          }}
        />
        <div className="absolute -left-28 top-10 h-64 w-64 rounded-full bg-[#0B46C6]/10 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute -right-28 bottom-0 h-64 w-64 rounded-full bg-[#C81E1E]/10 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[0.52fr_1fr] lg:gap-9 xl:gap-11">
          {/* ───────── Photo ───────── */}
          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative mx-auto w-full max-w-[270px] sm:max-w-sm lg:mx-0 lg:mt-4 lg:max-w-none"
          >
            <div
              aria-hidden
              className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-gradient-to-br from-[#05298A]/20 to-[#C81E1E]/15 sm:translate-x-3 sm:translate-y-3 sm:rounded-3xl"
            />
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-[0_14px_34px_rgba(15,23,42,0.14)] sm:aspect-[4/4.5] sm:rounded-3xl lg:aspect-[7/8.2]">
              <motion.img
                src={data.image}
                alt={data.imageAlt}
                loading="lazy"
                decoding="async"
                initial={{ scale: reduce ? 1 : 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: EASE }}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* ───────── Heading + accordion ───────── */}
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF1FA] px-3.5 py-1.5 text-xs font-bold text-[#05298A] shadow-xs sm:text-sm">
                <GraduationCap className="h-4 w-4 text-[#C81E1E] sm:h-5 sm:w-5" />
                <span>{data.badge}</span>
              </div>

              <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#0A0F4D] sm:mt-2.5 sm:text-4xl lg:text-[46px]">
                {data.titlePrefix}{" "}
                <span className="text-[#E11D1D]">{data.titleHighlight}</span>
              </h2>

              <motion.div
                initial={{ scaleX: reduce ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
                className="mx-auto mt-2.5 h-1 w-20 origin-left rounded-full bg-[#05298A] sm:mt-3 sm:h-1.5 sm:w-24 lg:mx-0"
              />
            </motion.div>

            <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {data.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${data.sectionId ?? "faqs"}-${idx}`;

                return (
                  <motion.div
                    key={item.question}
                    initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                    className={`overflow-hidden rounded-xl transition-[background-color,box-shadow] duration-300 sm:rounded-2xl ${
                      isOpen
                        ? "bg-[#08279A] text-white shadow-[0_12px_28px_rgba(8,39,154,0.3)]"
                        : "bg-[#F0F1F8] text-[#0A0F4D] shadow-[0_4px_12px_rgba(15,23,42,0.05)] hover:bg-[#E6E9F6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-left text-xs font-bold leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05298A] focus-visible:ring-offset-2 sm:gap-4 sm:px-5 sm:py-4 sm:text-base lg:text-lg"
                    >
                      <span>{item.question}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="shrink-0"
                      >
                        <Plus
                          className={`h-4 w-4 sm:h-5 sm:w-5 ${
                            isOpen ? "text-white" : "text-[#0A0F4D]"
                          }`}
                          strokeWidth={3}
                        />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="mx-3.5 border-t border-white/35 pb-3.5 pt-2.5 text-xs leading-relaxed text-white sm:mx-5 sm:pb-4 sm:pt-3 sm:text-sm">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}