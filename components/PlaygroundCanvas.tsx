"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { playgroundAssets, PlaygroundAsset } from "@/lib/playground-assets";

// ─── individual draggable item ───────────────────────────────────────────────

function DraggableItem({
  asset,
  zIndex,
  onFocus,
}: {
  asset: PlaygroundAsset;
  zIndex: number;
  onFocus: () => void;
}) {
  const [dragging, setDragging] = useState(false);
  const isEmbed = asset.type === "youtube" || asset.type === "tiktok";

  const embedSrc =
    asset.type === "youtube"
      ? `https://www.youtube.com/embed/${asset.src}?rel=0`
      : `https://www.tiktok.com/embed/v2/${asset.src}`;

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragStart={() => setDragging(true)}
      onDragEnd={() => setDragging(false)}
      onPointerDown={onFocus}
      style={{
        position: "absolute",
        left: asset.x,
        top: asset.y,
        width: asset.width,
        rotate: asset.rotation,
        zIndex,
        userSelect: "none",
        touchAction: "none",
        filter: "drop-shadow(0 8px 40px rgba(0,0,0,0.7))",
      }}
      whileDrag={{ scale: 1.03 }}
      transition={{ scale: { duration: 0.15 } }}
      className={isEmbed ? "" : "cursor-grab active:cursor-grabbing"}
    >
      {/* ── media ── */}
      {isEmbed ? (
        <div className="rounded-xl overflow-hidden" style={{ background: "#111" }}>
          {/* Drag handle strip — always grabbable */}
          <div
            className="cursor-grab active:cursor-grabbing flex items-center gap-1.5 px-3 h-7"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
            <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
            <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
          </div>
          {/* Transparent drag overlay — only active while dragging so iframe stays interactive otherwise */}
          <div style={{ position: "relative" }}>
            {dragging && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 10,
                  cursor: "grabbing",
                }}
              />
            )}
            <iframe
              src={embedSrc}
              width={asset.width}
              height={asset.height ?? 400}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ display: "block", border: "none" }}
            />
          </div>
        </div>
      ) : asset.type === "video" ? (
        <video
          src={asset.src}
          autoPlay
          muted
          loop
          playsInline
          className="w-full rounded-xl pointer-events-none block"
          draggable={false}
        />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={asset.src}
          alt=""
          className="w-full rounded-xl pointer-events-none block"
          draggable={false}
        />
      )}
    </motion.div>
  );
}

// ─── canvas ──────────────────────────────────────────────────────────────────

export default function PlaygroundCanvas() {
  const [zCounter, setZCounter] = useState(10);
  const [zMap, setZMap] = useState<Record<string, number>>({});

  const bringToFront = useCallback((id: string) => {
    setZCounter((z) => {
      const next = z + 1;
      setZMap((m) => ({ ...m, [id]: next }));
      return next;
    });
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden select-none"
      style={{ background: "#0a0a0a" }}
    >
      {/* Hint */}
      <div className="absolute bottom-8 right-10 z-[9998] pointer-events-none">
        <p
          className="text-white/10 text-xs tracking-[0.3em] uppercase"
          style={{ fontFamily: "var(--font-dm)" }}
        >
          drag to explore
        </p>
      </div>

      {playgroundAssets.map((asset) => (
        <DraggableItem
          key={asset.id}
          asset={asset}
          zIndex={zMap[asset.id] ?? 1}
          onFocus={() => bringToFront(asset.id)}
        />
      ))}
    </div>
  );
}
