"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import {
  GraduationCap,
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  ChevronDown,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import type { UniContact1Data } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

function Field({
  icon: Icon,
  children,
  variants,
  alignTop = false,
  className = "",
}: {
  icon: LucideIcon;
  children: React.ReactNode;
  variants: Variants;
  alignTop?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      variants={variants}
      className={`group relative flex gap-2.5 border-b-[1.5px] border-slate-300 pb-2.5 sm:gap-3.5 sm:pb-3 ${
        alignTop ? "items-start" : "items-center"
      } ${className}`}
    >
      <Icon
        className={`h-4 w-4 shrink-0 text-slate-800 transition-colors duration-300 group-focus-within:text-[#0B46C6] sm:h-5 sm:w-5 ${
          alignTop ? "mt-0.5" : ""
        }`}
      />
      {children}
      <span
        aria-hidden
        className="absolute -bottom-[1.5px] left-0 h-[2px] w-full origin-left scale-x-0 bg-[#0B46C6] transition-transform duration-300 group-focus-within:scale-x-100"
      />
    </motion.div>
  );
}

const controlBase =
  "w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-700 focus:outline-none sm:text-base lg:text-lg";

export default function ContactSection({ data }: { data: UniContact1Data }) {
  const reduce = useReducedMotion();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const form: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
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
              "radial-gradient(ellipse 75% 65% at 50% 50%, #000 20%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 50%, #000 20%, transparent 75%)",
          }}
        />
        <div className="absolute -left-28 top-10 h-64 w-64 rounded-full bg-[#0B46C6]/10 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute -right-28 bottom-0 h-64 w-64 rounded-full bg-[#C81E1E]/10 blur-3xl sm:h-80 sm:w-80" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* ───────── Heading ───────── */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#E11D1D] sm:gap-3 sm:text-xl">
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-right bg-[#E11D1D] sm:w-16"
            />
            <GraduationCap className="h-4 w-4 shrink-0 sm:h-6 sm:w-6" />
            <span>{data.eyebrow}</span>
            <motion.span
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className="h-[2px] w-6 origin-left bg-[#E11D1D] sm:w-16"
            />
          </div>

          <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#071330] sm:mt-2.5 sm:text-4xl lg:text-[46px]">
            {data.titlePrefix}{" "}
            <span className="text-[#0B5CFF]">{data.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-relaxed text-slate-700 sm:mt-3 sm:text-base">
            {data.subtitle}
          </p>
        </motion.div>

        {/* ───────── Form ───────── */}
        <motion.form
          onSubmit={handleSubmit}
          variants={form}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 space-y-5 sm:mt-9 sm:space-y-6"
        >
          <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:gap-y-6 md:grid-cols-2 lg:gap-x-14">
            <Field icon={User} variants={item}>
              <input
                type="text"
                aria-label={data.form.fields.name}
                placeholder={data.form.fields.name}
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className={controlBase}
                required
              />
            </Field>

            <Field icon={Mail} variants={item}>
              <input
                type="email"
                aria-label={data.form.fields.email}
                placeholder={data.form.fields.email}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={controlBase}
                required
              />
            </Field>

            <Field icon={Phone} variants={item}>
              <input
                type="tel"
                aria-label={data.form.fields.phone}
                placeholder={data.form.fields.phone}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={controlBase}
                required
              />
            </Field>

            <Field icon={GraduationCap} variants={item}>
              <select
                aria-label={data.form.fields.courseDefault}
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className={`${controlBase} cursor-pointer appearance-none pr-7 ${
                  formData.course ? "text-slate-900" : "text-slate-700"
                }`}
                required
              >
                <option value="" disabled>
                  {data.form.fields.courseDefault}
                </option>
                {data.form.courses.map((course) => (
                  <option key={course.value} value={course.value}>
                    {course.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-[65%] text-slate-800 sm:h-5 sm:w-5" />
            </Field>
          </div>

          <Field icon={MessageSquare} variants={item} alignTop className="pb-3.5 sm:pb-4">
            <textarea
              rows={2}
              aria-label={data.form.fields.message}
              placeholder={data.form.fields.message}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={`${controlBase} resize-none`}
            />
          </Field>

          <motion.div variants={item} className="pt-1 text-center">
            <motion.button
              type="submit"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#C80014] px-8 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(200,0,20,0.28)] transition-[background-color,box-shadow] duration-300 hover:bg-[#A60010] hover:shadow-[0_14px_30px_rgba(200,0,20,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C80014] focus-visible:ring-offset-2 sm:w-auto sm:min-w-[280px] sm:py-3.5 sm:text-lg"
            >
              <span>{data.form.submitLabel}</span>
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 sm:h-5 sm:w-5" />
            </motion.button>

            <AnimatePresence>
              {submitted && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-emerald-700 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                  {data.form.successMessage}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}