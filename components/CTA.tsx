"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="contact"
      className="px-8 md:px-16 lg:px-24 py-32 border-t border-white/5 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }}
      >
        <p
          className="text-white/40 text-xs tracking-[0.25em] uppercase mb-6"
          style={{ fontFamily: "var(--font-dm)" }}
        >
          get in touch
        </p>

        <h2
          className="text-white leading-tight mb-4 tracking-tight"
          style={{
            fontFamily: "var(--font-agpx)",
            fontSize: "clamp(40px, 7vw, 100px)",
          }}
        >
          GOT A PROJECT
          <br />
          IN MIND?
        </h2>

        <p
          className="text-white/55 text-base md:text-lg max-w-md mx-auto mb-12"
          style={{ fontFamily: "var(--font-dm)" }}
        >
          i&apos;m open to creative collaborations, brand work, and content
          strategy projects. let&apos;s make something great.
        </p>

        <motion.button
          onClick={() => window.dispatchEvent(new Event("open-contact"))}
          className="inline-flex items-center gap-3 border border-white/30 text-white px-10 py-4 rounded-full text-sm tracking-wide hover:bg-white hover:text-black transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97]"
          style={{ fontFamily: "var(--font-dm)", fontWeight: 500 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          let&apos;s talk
          <span className="text-base">→</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
