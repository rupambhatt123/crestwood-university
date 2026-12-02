"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ChevronRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import type { CommonData, UniFooter1Data } from "@/types";

interface FooterProps {
  common: CommonData;
  data: UniFooter1Data;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type BrandIcon = React.FC<{ className?: string }>;

type SocialPlatform =
  | "facebook"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "twitter"
  | null;

const DEFAULT_SOCIAL_URLS: Record<Exclude<SocialPlatform, null>, string> = {
  facebook: "https://www.facebook.com",
  instagram: "https://www.instagram.com",
  youtube: "https://www.youtube.com",
  linkedin: "https://www.linkedin.com",
  twitter: "https://x.com",
};

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const Facebook: BrandIcon = ({ className }) => (
  <svg {...svgProps} className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram: BrandIcon = ({ className }) => (
  <svg {...svgProps} className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Youtube: BrandIcon = ({ className }) => (
  <svg {...svgProps} className={className}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const Linkedin: BrandIcon = ({ className }) => (
  <svg {...svgProps} className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter: BrandIcon = ({ className }) => (
  <svg {...svgProps} className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const PLATFORM_ICON_MAP: Record<Exclude<SocialPlatform, null>, BrandIcon> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  twitter: Twitter,
};

function detectPlatform(item: {
  id?: string;
  label?: string;
  mark?: string;
  href?: string;
}): SocialPlatform {
  const key = `${item.id ?? ""} ${item.label ?? ""} ${item.mark ?? ""} ${
    item.href ?? ""
  }`.toLowerCase();
  if (/(facebook|\bfb\b|fb\.com|facebook\.com)/.test(key)) return "facebook";
  if (/(instagram|insta|\big\b|instagram\.com)/.test(key)) return "instagram";
  if (/(youtube|\byt\b|youtube\.com|youtu\.be)/.test(key)) return "youtube";
  if (/(linkedin|\bin\b|linkedin\.com)/.test(key)) return "linkedin";
  if (/(twitter|\bx\b|twitter\.com|x\.com)/.test(key)) return "twitter";
  return null;
}

function resolveSocialHref(
  rawHref: string | undefined,
  platform: SocialPlatform
): string {
  const trimmed = (rawHref ?? "").trim();
  const fallback = platform ? DEFAULT_SOCIAL_URLS[platform] : "#";

  if (!trimmed || trimmed.startsWith("#") || trimmed === "/") {
    return fallback;
  }

  if (/^(javascript|data|vbscript):/i.test(trimmed)) {
    return fallback;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed.replace(/^\/+/, "")}`;
}

const linkClass =
  "group/link inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base lg:text-lg text-slate-100 transition-all duration-300 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded";

export default function Footer({ common, data }: FooterProps) {
  const reduce = useReducedMotion();
  const logoSrc = data.logo || common.footerLogo || common.logo;

  const grid: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const col: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  const telHref = `tel:${common.phone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${common.email}`;
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    common.address
  )}`;

  const Divider = () => (
    <span
      aria-hidden
      className="absolute bottom-0 left-0 top-0 hidden w-px bg-gradient-to-b from-transparent via-blue-300/50 to-transparent lg:block"
    />
  );

  const Heading = ({ children }: { children: React.ReactNode }) => (
    <>
      <h3 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">{children}</h3>
      <motion.div
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.6, delay: 0.25, ease: EASE } },
        }}
        className="mt-1.5 h-1 w-12 origin-left rounded-full bg-[#E11D2A] sm:mt-2 sm:w-14"
      />
    </>
  );

  const contactItems = [
    { icon: Phone, text: common.phone, href: telHref, label: `Call ${common.phone}` },
    { icon: Mail, text: common.email, href: mailHref, label: `Email ${common.email}` },
    {
      icon: MapPin,
      text: common.address,
      href: mapHref,
      label: `Open ${common.address} in maps`,
      external: true,
    },
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-[#021C47] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#031D4F] via-[#02194A] to-[#011238]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#1A4BBF]/25 to-transparent" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1.2px)",
            backgroundSize: "26px 26px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, #000 15%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, #000 15%, transparent 75%)",
          }}
        />
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2F63E0]/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#E11D2A]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-7 pt-9 sm:px-6 sm:pb-9 sm:pt-12 lg:px-8 lg:pt-14">
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-[1.45fr_1fr_1fr_1.5fr] lg:gap-x-0"
        >
          <motion.div variants={col} className="col-span-2 lg:col-span-1 lg:pr-8">
            <a
              href="#home"
              className="inline-flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <img
                src={logoSrc}
                alt={`${common.siteNamePrimary} ${common.siteNameAccent} logo`}
                className="h-16 w-auto max-w-[230px] object-contain sm:h-20 sm:max-w-[260px] lg:h-[84px]"
              />
            </a>

            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-slate-100 sm:mt-4 sm:text-base lg:text-lg">
              {common.tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3.5">
              {common.socialLinks.map((item) => {
                const platform = detectPlatform(item);
                const Icon = platform ? PLATFORM_ICON_MAP[platform] : null;
                const safeHref = resolveSocialHref(item.href, platform);
                const isExternal = safeHref !== "#";

                return (
                  <a
                    key={item.id}
                    href={safeHref}
                    aria-label={item.label || platform || "Social link"}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 text-xs font-bold uppercase text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#021C47] hover:shadow-[0_8px_20px_rgba(255,255,255,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#021C47] sm:h-11 sm:w-11 sm:text-sm"
                  >
                    {Icon ? <Icon className="h-4 w-4 sm:h-5 sm:w-5" /> : item.mark}
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={col} className="relative lg:px-8">
            <Divider />
            <Heading>{data.quickLinksHeading}</Heading>
            <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {data.quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-white transition-colors duration-300 group-hover/link:text-[#FF4655] sm:h-4 sm:w-4"
                      strokeWidth={3}
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={col} className="relative lg:px-8">
            <Divider />
            <Heading>{data.moreLinksHeading}</Heading>
            <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {data.moreLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-white transition-colors duration-300 group-hover/link:text-[#FF4655] sm:h-4 sm:w-4"
                      strokeWidth={3}
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={col} className="relative col-span-2 lg:col-span-1 lg:pl-8">
            <Divider />
            <Heading>{data.contactHeading}</Heading>
            <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
              {contactItems.map(({ icon: Icon, text, href, label, external }) => (
                <li key={text}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group/contact flex items-center gap-3 rounded-lg text-sm text-white transition-colors duration-300 hover:text-[#BFD3FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:gap-3.5 sm:text-base lg:text-lg"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B57D0] text-white shadow-md transition-all duration-300 group-hover/contact:scale-110 group-hover/contact:bg-[#1B6DEB] group-hover/contact:shadow-[0_8px_20px_rgba(27,109,235,0.45)] sm:h-11 sm:w-11">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} />
                    </span>
                    <span className="min-w-0 break-words">{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
        />
        <div className="px-4 py-4 text-center text-xs leading-relaxed text-white sm:py-5 sm:text-base lg:text-lg">
          {data.copyrightPrefix}{" "}
          <span className="font-semibold text-[#FF2D3D]">{data.copyrightBrand}</span>
          {data.copyrightSuffix}{" "}
          {data.poweredByPrefix}{" "}
          <a
            href={data.poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#FF2D3D] underline-offset-4 hover:underline transition-colors"
          >
            {data.poweredByName}
          </a>
          .
        </div>
      </div>
    </footer>
  );
}
