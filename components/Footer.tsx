"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <footer
      ref={ref}
      className="px-8 md:px-16 lg:px-24 py-10 border-t border-white/5"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* Wordmark + copyright */}
        <div className="flex items-center gap-3">
          <span
            className="text-white/50 text-xs tracking-widest"
            style={{ fontFamily: "var(--font-agpx)" }}
          >
            GABO PAGE
          </span>
          <span className="text-white/32 text-xs font-light">
            © 2026
          </span>
        </div>

        {/* Fun easter egg */}
        <p
          className="text-white/32 text-xs tracking-wide"
          style={{ fontFamily: "var(--font-dm)" }}
        >
          made with too much coffee
        </p>

        {/* Social links */}
        <div className="flex items-center gap-5">
          {[
            { href: "https://www.instagram.com/kruma.ps/", label: "Instagram", Icon: InstagramIcon },
            { href: "#", label: "YouTube", Icon: YouTubeIcon },
            { href: "https://www.linkedin.com/in/gabo-page-86895824b/", label: "LinkedIn", Icon: LinkedInIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/80 transition-colors duration-200"
            >
              <Icon />
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
