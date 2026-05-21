"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    label: "Graphic Design & Art Direction",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
  },
  {
    label: "Motion Graphics & Animation",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
  },
  {
    label: "Video Editing & Post-Production",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 2l-4 5-4-5" />
      </svg>
    ),
  },
  {
    label: "Brand Identity & Visual Systems",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    label: "Content Strategy & Campaign Planning",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    label: "Channel Management & Growth",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    label: "Ad & Poster Design",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
];

function NotionIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/>
    </svg>
  );
}

function ClaudeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="2.5" x2="12" y2="21.5" />
      <line x1="3.2" y1="7.25" x2="20.8" y2="16.75" />
      <line x1="20.8" y1="7.25" x2="3.2" y2="16.75" />
    </svg>
  );
}

const tools: { label?: string; title: string; bg: string; icon?: React.ReactNode }[] = [
  { label: "Pr", title: "Premiere Pro", bg: "#9999FF" },
  { label: "Ae", title: "After Effects", bg: "#00005B" },
  { label: "Ps", title: "Photoshop", bg: "#31A8FF" },
  { label: "Lr", title: "Lightroom", bg: "#1C6EAF" },
  { label: "Ai", title: "Illustrator", bg: "#FF9A00" },
  { title: "Notion", bg: "#FFFFFF", icon: <NotionIcon /> },
  { title: "Claude", bg: "#CC785C", icon: <ClaudeIcon /> },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="px-8 md:px-16 lg:px-24 py-28 border-t border-white/5"
      id="about"
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">

        {/* ── Left: heading + toolbox ─────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="lg:col-span-2 flex flex-col justify-between gap-14"
        >
          {/* Heading */}
          <div>
            <h2 className="leading-tight mb-0" style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
              <span className="text-white/35 font-light block" style={{ fontFamily: "Helvetica Neue, Helvetica, sans-serif" }}>Services that</span>
              <span className="text-white block tracking-tight" style={{ fontFamily: "var(--font-agpx)" }}>SHAPE YOUR STORY.</span>
            </h2>
          </div>

          {/* Toolbox */}
          <div>
            <p className="text-white/25 text-xs tracking-[0.22em] uppercase mb-4">
              My creative toolbox
            </p>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => {
                const isDark = tool.bg === "#FFFFFF" || tool.bg === "#FF9A00" || tool.bg === "#1C6EAF";
                return (
                  <div
                    key={tool.title}
                    title={tool.title}
                    className="w-11 h-11 rounded-xl flex items-center justify-center select-none"
                    style={{
                      background: tool.bg,
                      color: tool.bg === "#FFFFFF" ? "#000" : "#fff",
                      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                      fontWeight: 700,
                      fontSize: "11px",
                    }}
                  >
                    {tool.icon ?? <span>{tool.label}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ── Right: services list ────────────────────── */}
        <div className="lg:col-span-3 flex flex-col gap-0 divide-y divide-white/[0.06]">
          {services.map((svc, i) => (
            <motion.div
              key={svc.label}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.07,
                ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
              }}
              className="flex items-center gap-5 py-5"
            >
              {/* Circular icon */}
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/40">
                {svc.icon}
              </div>

              <span
                className="text-white/60 font-light"
                style={{ fontSize: "clamp(14px, 1.5vw, 17px)" }}
              >
                {svc.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
