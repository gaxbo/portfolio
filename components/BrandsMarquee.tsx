"use client";

import Marquee from "react-fast-marquee";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const clients = [
  { name: "Annie Drísso",      img: "/clients/annie-drisso.webp"     },
  { name: "Triple Zero",       img: "/clients/triple-zero.png"       },
  { name: "Isolated Vision",   img: "/clients/isolated-vision.webp"  },
  { name: "House of Feelings", img: "/clients/house-of-feelings.jpg" },
  { name: "Creator",           img: "/clients/creator-1.jpg"         },
  { name: "Creator",           img: "/clients/creator-2.jpg"         },
  { name: "Creator",           img: "/clients/creator-3.jpg"         },
  { name: "Creator",           img: "/clients/creator-4.jpg"         },
];

const SIZE = 160;

function ClientCard({ name, img }: { name: string; img: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mx-3 flex-shrink-0" style={{ width: SIZE, height: SIZE }}>
      <div
        className="w-full h-full rounded-2xl overflow-hidden border border-white/8 flex items-center justify-center"
        style={{ background: "#111" }}
      >
        {!failed ? (
          <div className="relative w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img}
              alt={name}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={() => setFailed(true)}
            />
            {/* Dark tint overlay */}
            <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.55)" }} />
          </div>
        ) : (
          /* Fallback: show name until the image file is added */
          <span
            className="text-white/25 text-xs text-center px-3 font-light leading-snug"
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
        className="text-center text-white/25 text-xs tracking-[0.25em] uppercase mb-10 font-light"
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
            <ClientCard key={`${c.img}-${i}`} name={c.name} img={c.img} />
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
