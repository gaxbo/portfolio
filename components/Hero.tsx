"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

/* ── Thumbnail data ──────────────────────────────────────────────
   initX/Y/R  = pile state (visible on page load, no scroll)
   finalX/Y/R = spread state (animates in as user scrolls)
   z=1 is bottom of the pile, z=4 is top (most visible) card.
──────────────────────────────────────────────────────────────── */
const thumbs = [
  { id: 1, w: 340, h: 230,
    initX:  -14, initY:  22, initR: -13,
    finalX: -175, finalY: -105, finalR:  -7,
    z: 1, bg: "#1e1e1e", src: "/projects/thumbs/time-kills.webp" },
  { id: 2, w: 334, h: 226,
    initX:   26, initY: -16, initR:   9,
    finalX:  160, finalY: -95, finalR:   5,
    z: 2, bg: "#191919", src: "/projects/thumbs/ad-social.webp" },
  { id: 3, w: 338, h: 228,
    initX:  -10, initY:   6, initR:  -5,
    finalX: -155, finalY: 115, finalR:  -4,
    z: 3, bg: "#161616", src: "/projects/youtube-editor.jpg" },
  { id: 4, w: 336, h: 226,
    initX:   10, initY:  -8, initR:   2,
    finalX:  150, finalY: 108, finalR:   6,
    z: 4, bg: "#141414", src: "/projects/thumbs/hero-photo.webp" },
];

/* ── Single card ──────────────────────────────────────────────── */
function Thumb({
  data,
  progress,
}: {
  data: (typeof thumbs)[0];
  progress: MotionValue<number>;
}) {
  const x      = useTransform(progress, [0, 1], [data.initX,  data.finalX]);
  const y      = useTransform(progress, [0, 1], [data.initY,  data.finalY]);
  const rotate = useTransform(progress, [0, 1], [data.initR,  data.finalR]);
  const scale  = useTransform(progress, [0, 1], [1, 0.96]);

  return (
    <motion.div
      className="absolute rounded-[18px] overflow-hidden"
      style={{
        x, y, rotate, scale,
        width: data.w,
        height: data.h,
        background: data.bg,
        zIndex: data.z,
        boxShadow: "0 6px 24px rgba(0,0,0,0.5)",
        willChange: "transform",
      }}
    >
      {/* Photo / project thumbnail */}
      {data.src && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={data.src}
          alt=""
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {/* Depth overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
    </motion.div>
  );
}

/* ── Thumbnail cluster ────────────────────────────────────────── */
function HeroThumbnails() {
  const { scrollY } = useScroll();
  // Spread completes by the time the user scrolls 380px
  const progress = useTransform(scrollY, [0, 380], [0, 1]);

  return (
    /* Overflow visible so rotated corners aren't clipped */
    <div className="relative flex items-center justify-center w-full h-[440px]">
      {thumbs.map((t) => (
        <Thumb key={t.id} data={t} progress={progress} />
      ))}
    </div>
  );
}

/* ── Framer Motion variants ───────────────────────────────────── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.18 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
  },
};

/* ── Hero section ─────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section className="relative flex items-center min-h-[100dvh] px-8 md:px-16 lg:px-24 overflow-hidden">
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* ── Left: text ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex-1 max-w-xl"
      >
        <motion.p
          variants={fadeUp}
          className="text-white/50 text-base md:text-lg mb-4 tracking-wide font-light"
        >
          hey there! i&apos;m
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="text-white leading-[0.88] select-none tracking-tight"
          style={{
            fontFamily: "var(--font-agpx)",
            fontSize: "clamp(68px, 11vw, 170px)",
          }}
        >
          GABO
          <br />
          PAGE
        </motion.h1>

        <motion.div variants={fadeUp} className="mt-10">
          <button
            onClick={() => window.dispatchEvent(new Event("open-contact"))}
            className="inline-flex items-center gap-2 border border-white/15 text-white/55 hover:text-white hover:border-white/45 text-sm px-6 py-3 rounded-full transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] tracking-wider font-light"
          >
            let&apos;s work together
            <span className="text-base leading-none">→</span>
          </button>
        </motion.div>
      </motion.div>

      {/* ── Right: pile of thumbnails (desktop only) ── */}
      <motion.div
        className="flex-1 hidden lg:flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.5 }}
      >
        <HeroThumbnails />
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-8 md:left-16 lg:left-24 flex items-center gap-3"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/15 to-transparent" />
        <span className="text-white/32 text-xs tracking-[0.2em] uppercase font-light">
          scroll
        </span>
      </motion.div>
    </section>
  );
}
