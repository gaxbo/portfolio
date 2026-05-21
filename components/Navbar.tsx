"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <div className="fixed top-5 inset-x-0 z-[9999] flex justify-center px-4">
      <nav className="flex items-center gap-1 px-3 py-3 rounded-full border border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md shadow-[0_4px_48px_rgba(0,0,0,0.7)]">

        {/* Wordmark */}
        <Link
          href="/"
          className="px-5 py-2 text-white text-sm tracking-widest uppercase leading-none"
          style={{ fontFamily: "var(--font-agpx)" }}
        >
          GABO PAGE
        </Link>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-1.5 flex-shrink-0" />

        {/* Anchor nav links */}
        {["about", "work"].map((item) => (
          <Link
            key={item}
            href={`/#${item}`}
            className="px-5 py-2 text-sm tracking-wide text-white/45 hover:text-white transition-colors duration-200 capitalize"
          >
            {item}
          </Link>
        ))}

        {/* Playground route link */}
        <Link
          href="/playground"
          className="px-5 py-2 text-sm tracking-wide text-white/45 hover:text-white transition-colors duration-200"
        >
          Playground
        </Link>

        {/* Contact pill button */}
        <Link
          href="/#contact"
          className="ml-1.5 px-5 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-black text-sm tracking-wide transition-all duration-200"
        >
          contact
        </Link>
      </nav>
    </div>
  );
}
