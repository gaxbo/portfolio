"use client";

import Marquee from "react-fast-marquee";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const clients = [
  { name: "Annie DiRusso",      img: "/clients/annie-drisso.webp"     },
  { name: "Triple Zero",       img: "/clients/triple-zero.webp"       },
  { name: "Isolated Vision",   img: "/clients/isolated-vision.webp", whiteBg: true },
  { name: "House of Feelings", img: "/clients/house-of-feelings.webp" },
  { name: "Creator",           img: "/clients/creator-1.webp"         },
  { name: "Creator",           img: "/clients/creator-2.webp"         },
  { name: "Creator",           img: "/clients/creator-3.webp"         },
  { name: "Creator",           img: "/clients/creator-4.webp"         },
];

const SIZE = 160;

function ClientCard({ name, img, whiteBg }: { name: string; img: string; whiteBg?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mx-3 flex-shrink-0" style={{ width: SIZE, height: SIZE }}>
      <div
        className="w-full h-full rounded-2xl overflow-hidden flex items-center justify-center"
        style={{ background: whiteBg ? "#fff" : "#111", border: whiteBg ? "none" : "1px solid rgba(255,255,255,0.08)" }}
      >
        {!failed ? (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img}
              alt={name}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{ width: "100%", height: "100%", objectFit: whiteBg ? "contain" : "cover", display: "block", padding: whiteBg ? "16px" : "0" }}
              onError={() => setFailed(true)}
            />
            {/* Tint overlay */}
            <div className="absolute inset-0" style={{ background: whiteBg ? "rgba(0,0,0,0.38)" : "rgba(0,0,0,0.55)" }} />
          </div>
        ) : (
          /* Fallback: show name until the image file is added */
          <span
            className="text-white/40 text-xs text-center px-3 font-light leading-snug"
          >
            {name}
          </span>
        )}
      </div>
    </div>
  );
}

export default function BrandsMarquee() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 border-t border-b border-white/5 overflow-hidden">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center text-white/40 text-xs tracking-[0.25em] uppercase mb-10 font-light"
      >
        brands &amp; creators i&apos;ve worked with
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Marquee
          speed={40}
          gradient
          gradientColor="#0a0a0a"
          gradientWidth={100}
        >
          {[...clients, ...clients].map((c, i) => (
            <ClientCard key={`${c.img}-${i}`} name={c.name} img={c.img} whiteBg={c.whiteBg} />
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
