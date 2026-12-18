"use client";

import { useEffect, useState, useRef } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? "";

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-contact", handler);
    return () => window.removeEventListener("open-contact", handler);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAILJS_SERVICE_ID) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, message },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setName(""); setEmail(""); setMessage("");
    } catch {
      setStatus("error");
    }
  };

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[99997] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
      onClick={(e) => { if (e.target === overlayRef.current) setOpen(false); }}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-white/10 p-8 md:p-10"
        style={{ background: "#111" }}
      >
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-5 right-5 text-white/45 hover:text-white transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Heading */}
        <p className="text-white/45 text-xs tracking-[0.25em] uppercase mb-2" style={{ fontFamily: "var(--font-dm)" }}>
          get in touch
        </p>
        <h2 className="text-white mb-8 leading-tight" style={{ fontFamily: "var(--font-agpx)", fontSize: "clamp(24px, 4vw, 36px)" }}>
          LET&apos;S WORK TOGETHER
        </h2>

        {status === "sent" ? (
          <div className="text-center py-8">
            <p className="text-white/70 text-base mb-2" style={{ fontFamily: "var(--font-dm)" }}>Message sent!</p>
            <p className="text-white/50 text-sm" style={{ fontFamily: "var(--font-dm)" }}>I&apos;ll get back to you soon.</p>
            <button
              onClick={() => { setStatus("idle"); setOpen(false); }}
              className="mt-6 px-6 py-2 border border-white/20 rounded-full text-white/60 text-sm hover:text-white transition-colors"
            >
              close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 border border-white/10 bg-white/5 focus:outline-none focus:border-white/30 transition-colors"
              style={{ fontFamily: "var(--font-dm)" }}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 border border-white/10 bg-white/5 focus:outline-none focus:border-white/30 transition-colors"
              style={{ fontFamily: "var(--font-dm)" }}
            />
            <textarea
              placeholder="What are you working on?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 border border-white/10 bg-white/5 focus:outline-none focus:border-white/30 transition-colors resize-none"
              style={{ fontFamily: "var(--font-dm)" }}
            />
            {status === "error" && (
              <p className="text-red-400 text-xs" style={{ fontFamily: "var(--font-dm)" }}>
                {!EMAILJS_SERVICE_ID ? "EmailJS not configured yet — reach out directly below." : "Something went wrong. Try again or reach out directly."}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3 rounded-full border border-white/25 text-white/80 hover:bg-white hover:text-black text-sm tracking-wide transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] disabled:opacity-40"
              style={{ fontFamily: "var(--font-dm)" }}
            >
              {status === "sending" ? "sending…" : "send message →"}
            </button>
          </form>
        )}

        {/* Direct contact links */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col gap-3">
          <p className="text-white/32 text-xs tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "var(--font-dm)" }}>
            or reach out directly
          </p>
          <a
            href="mailto:gabo.page04@gmail.com"
            className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            gabo.page04@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/gabo-page-86895824b/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
            </svg>
            LinkedIn
          </a>
          <a
            href="https://drive.google.com/file/d/1bHbommCDj4Q5b20h7sZGrFvDgBXiNgby/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
            Resume ↗
          </a>
        </div>
      </div>
    </div>
  );
}
