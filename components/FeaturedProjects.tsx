"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { projects } from "@/lib/projects";

function ProjectCard({
  project,
  delay,
}: {
  project: (typeof projects)[0];
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
      }}
    >
      <Link
        href={`/work/${project.slug}`}
        className="block group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/5"
        data-cursor
      >
        {/* Background: image or dark placeholder */}
        {project.thumbnail ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            style={{ background: "#141414" }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-white/5" />
              </div>
            </div>
            <div
              className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundSize: "200px 200px",
              }}
            />
          </div>
        )}

        {/* Gradient always visible at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Labels */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <span
            className="text-white/50 group-hover:text-white/50 text-xs tracking-widest uppercase mb-2 transition-colors duration-300"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            {project.tag}
          </span>
          <div className="flex items-end justify-between gap-4">
            <h3
              className="text-white text-lg md:text-xl leading-tight"
              style={{ fontFamily: "var(--font-agpx)" }}
            >
              {project.title.toUpperCase()}
            </h3>
            <span
              className="text-white/0 group-hover:text-white/80 text-sm flex items-center gap-2 group-hover:gap-3 transition-[color,gap] duration-200 ease-out flex-shrink-0 pb-0.5"
              style={{ fontFamily: "var(--font-dm)" }}
            >
              view <span>→</span>
            </span>
          </div>
          <p
            className="text-white/45 text-sm mt-1 font-light"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            {project.client}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function FeaturedProjects() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section className="px-8 md:px-16 lg:px-24 py-24" id="work">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-end justify-between mb-12"
      >
        <div>
          <p
            className="text-white/40 text-xs tracking-[0.25em] uppercase mb-2"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            portfolio
          </p>
          <h2
            className="text-white tracking-tight mb-4"
            style={{ fontFamily: "var(--font-agpx)", fontSize: "clamp(32px, 4vw, 52px)" }}
          >
            SELECTED WORK
          </h2>
          {/* More work button — left, below heading */}
          <Link
            href="/more-work"
            className="inline-flex items-center gap-2 border border-white/25 hover:border-white/70 hover:bg-white text-white/70 hover:text-black text-sm px-5 py-2 rounded-full transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] tracking-wide"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            more work <span>→</span>
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} delay={i * 0.1} />
        ))}
      </div>
    </section>
  );
}
