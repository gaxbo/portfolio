"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAnchor = (id: string) => {
    setMenuOpen(false);
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openContact = () => {
    setMenuOpen(false);
    window.dispatchEvent(new Event("open-contact"));
  };

  const navLinks = [
    { label: "about",      href: pathname === "/" ? "#about" : "/#about", onClick: () => handleAnchor("about") },
    { label: "work",       href: pathname === "/" ? "#work"  : "/#work",  onClick: () => handleAnchor("work")  },
    { label: "Playground", href: "/playground", onClick: () => setMenuOpen(false) },
    { label: "Resume ↗",   href: "https://drive.google.com/file/d/1bHbommCDj4Q5b20h7sZGrFvDgBXiNgby/view?usp=sharing", external: true, onClick: () => setMenuOpen(false) },
  ];

  return (
    <div className="fixed top-5 inset-x-0 z-[9999] flex justify-center px-4">
      <nav
        className="border border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md shadow-[0_4px_48px_rgba(0,0,0,0.7)] w-full max-w-fit overflow-hidden rounded-2xl md:rounded-full"
      >
        {/* ── Top row ── */}
        <div className="flex items-center gap-1 px-3 py-3">

          {/* Wordmark */}
          <Link
            href="/"
            className="px-4 py-2 text-white text-sm tracking-widest uppercase leading-none"
            style={{ fontFamily: "var(--font-agpx)" }}
          >
            GABO PAGE
          </Link>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mx-1 flex-shrink-0" />

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, href, external, onClick }) =>
              external ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClick}
                  className="px-4 py-2 text-sm tracking-wide text-white/45 hover:text-white transition-colors duration-200"
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={label}
                  href={href}
                  onClick={onClick}
                  className="px-4 py-2 text-sm tracking-wide text-white/45 hover:text-white transition-colors duration-200 capitalize"
                >
                  {label}
                </Link>
              )
            )}

            <button
              onClick={openContact}
              className="ml-1 px-4 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-black text-sm tracking-wide transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97]"
            >
              contact
            </button>
          </div>

          {/* Mobile: contact + hamburger */}
          <div className="flex md:hidden items-center gap-2 ml-1">
            <button
              onClick={openContact}
              className="px-4 py-2 border border-white/20 rounded-full text-white/80 text-sm tracking-wide"
            >
              contact
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="px-3 py-2 text-white/60 hover:text-white transition-colors"
              aria-label="Menu"
            >
              <motion.div
                animate={{ rotate: menuOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
                  </svg>
                )}
              </motion.div>
            </button>
          </div>

        </div>

        {/* ── Mobile dropdown — lives inside the pill ── */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="border-t border-white/8 py-2 px-2">
                {navLinks.map(({ label, href, external, onClick }) =>
                  external ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClick}
                      className="block px-4 py-3 text-sm tracking-wide text-white/60 hover:text-white rounded-xl hover:bg-white/5 transition-colors"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link
                      key={label}
                      href={href}
                      onClick={onClick}
                      className="block px-4 py-3 text-sm tracking-wide text-white/60 hover:text-white rounded-xl hover:bg-white/5 transition-colors capitalize"
                    >
                      {label}
                    </Link>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </nav>
    </div>
  );
}
