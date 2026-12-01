"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, animate, useInView, useReducedMotion } from "framer-motion";
import { GraduationCap, Users, Award, BookOpenCheck } from "lucide-react";
import type { UniStats1Data } from "@/types";

const iconMap = {
  graduation: GraduationCap,
  users: Users,
  award: Award,
  bookCheck: BookOpenCheck,
};

const EASE = [0.22, 1, 0.36, 1] as const;

function CountUp({ value, start }: { value: string; start: boolean }) {
  const reduce = useReducedMotion();
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(match && !reduce ? 0 : match ? Number(match[2]) : 0);

  useEffect(() => {
    if (!match || reduce || !start) return;
    const target = Number(match[2]);
    const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration: 1.5,
      ease: EASE,
      onUpdate: (v) => setDisplay(Number(v.toFixed(decimals))),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, value, reduce]);

  if (!match) return <>{value}</>;
  return (
    <>
      {match[1]}
      {display}
      {match[3]}
    </>
  );
}

function StatCard({
  stat,
  idx,
}: {
  stat: UniStats1Data["items"][number];
  idx: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const Icon = iconMap[stat.icon];
  const isOrange = stat.accent === "orange";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
      whileHover={reduce ? undefined : { y: -4 }}
      className={`group flex items-center gap-2.5 rounded-2xl border-b-4 bg-white px-3 py-3 shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-shadow duration-300 sm:gap-3.5 sm:rounded-[24px] sm:px-4 sm:py-4 xl:px-5 xl:py-5 ${
        isOrange
          ? "border-[#F97316] hover:shadow-[0_16px_36px_rgba(249,115,22,0.18)]"
          : "border-[#0B5FCB] hover:shadow-[0_16px_36px_rgba(11,95,203,0.18)]"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-13 sm:w-13 sm:rounded-2xl xl:h-14 xl:w-14 ${
          isOrange
            ? "bg-gradient-to-br from-[#FB8A1E] to-[#EA580C]"
            : "bg-gradient-to-br from-[#1169CF] to-[#07388A]"
        }`}
      >
        <Icon className="h-5 w-5 sm:h-6 sm:w-6 xl:h-7 xl:w-7" />
      </div>

      <span className="h-8 w-px shrink-0 bg-slate-200 sm:h-11" />

      <div className="min-w-0">
        <div className="text-xl font-black leading-none tracking-tight text-[#0A0A3C] sm:text-3xl xl:text-[36px]">
          <CountUp value={stat.value} start={inView} />
        </div>
        <div className="mt-1 text-[11px] font-semibold leading-tight text-[#0A0A3C] sm:text-xs xl:text-sm">
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
}

export default function StatsStrip({ data }: { data: UniStats1Data }) {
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
            backgroundSize: "22px 22px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 50%, #000 25%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 50%, #000 25%, transparent 75%)",
          }}
        />
        <div className="absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#0B5FCB]/10 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute -right-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#F97316]/10 blur-3xl sm:h-72 sm:w-72" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:gap-6">
          {data.items.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}