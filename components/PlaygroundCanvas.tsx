"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { playgroundAssets, type PlaygroundAsset } from "@/lib/playground-assets";

/* ── tuning ─────────────────────────────────────────────────────────────── */
const SPACING = 0.82;      // pulls the layout together (1 = original spread)
const MIN_SCALE = 0.2;
const MAX_SCALE = 2.5;
const TAP_SLOP = 4;        // px of movement before a press counts as a drag
const LOAD_TIMEOUT = 8000; // never hold the loading screen longer than this

type View = { x: number; y: number; scale: number };
type Offset = { x: number; y: number };

const clamp = (n: number, lo: number, hi: number) => Math.min(Math.max(n, lo), hi);
const isEmbed = (a: PlaygroundAsset) => a.type === "youtube" || a.type === "tiktok";
const EMBED_BAR = 28;

/* ── single item ────────────────────────────────────────────────────────── */

const Item = memo(function Item({
  asset,
  embedActive,
  onLoad,
}: {
  asset: PlaygroundAsset;
  embedActive: boolean;
  onLoad: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only play a video while it's actually on screen
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.1 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const shadow = "0 6px 28px rgba(0,0,0,0.55)";

  return (
    <div
      data-asset={asset.id}
      data-rot={asset.rotation}
      style={{
        position: "absolute",
        left: asset.x,
        top: asset.y,
        width: asset.width,
        transform: `rotate(${asset.rotation}deg)`,
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      {isEmbed(asset) ? (
        <div className="rounded-xl overflow-hidden" style={{ background: "#111", boxShadow: shadow }}>
          <div
            className="flex items-center gap-1.5 px-3"
            style={{ height: EMBED_BAR, background: "rgba(255,255,255,0.06)" }}
          >
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />
            ))}
          </div>

          {embedActive ? (
            <iframe
              src={
                asset.type === "youtube"
                  ? `https://www.youtube.com/embed/${asset.src}?rel=0&autoplay=1`
                  : `https://www.tiktok.com/embed/v2/${asset.src}`
              }
              width={asset.width}
              height={asset.height ?? 400}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
              style={{ display: "block", border: "none" }}
            />
          ) : (
            <div
              data-embed={asset.id}
              className="relative flex items-center justify-center"
              style={{ width: asset.width, height: asset.height ?? 400 }}
            >
              {asset.type === "youtube" && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={`https://i.ytimg.com/vi/${asset.src}/hqdefault.jpg`}
                  alt=""
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover opacity-70"
                />
              )}
              <div
                className="relative flex flex-col items-center gap-3 text-white/80"
                style={{ fontFamily: "var(--font-dm)" }}
              >
                <div className="w-12 h-12 rounded-full border border-white/40 bg-black/40 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/60">
                  {asset.type === "tiktok" ? "tiktok · tap to load" : "tap to play"}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : asset.type === "video" ? (
        <video
          ref={videoRef}
          src={asset.src}
          muted
          loop
          playsInline
          preload="metadata"
          draggable={false}
          onLoadedData={onLoad}
          onError={onLoad}
          className="block w-full rounded-xl pointer-events-none"
          style={{ boxShadow: shadow }}
        />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={asset.src}
          alt=""
          decoding="async"
          draggable={false}
          onLoad={onLoad}
          onError={onLoad}
          className="block w-full rounded-xl pointer-events-none"
          style={{ boxShadow: shadow }}
        />
      )}
    </div>
  );
});

/* ── canvas ─────────────────────────────────────────────────────────────── */

function Canvas({ isMobile }: { isMobile: boolean }) {
  // Phones skip videos and embeds — too heavy for mobile memory
  const items = useMemo(
    () =>
      playgroundAssets
        .filter((a) => !isMobile || a.type === "image" || a.type === "gif")
        .map((a) => ({ ...a, x: Math.round(a.x * SPACING), y: Math.round(a.y * SPACING) })),
    [isMobile]
  );

  const mediaTotal = items.filter((a) => !isEmbed(a)).length;
  const [loaded, setLoaded] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const [activeEmbeds, setActiveEmbeds] = useState<Set<string>>(() => new Set());
  const ready = loaded >= mediaTotal || timedOut;

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), LOAD_TIMEOUT);
    return () => clearTimeout(t);
  }, []);

  const handleLoad = useCallback(() => setLoaded((c) => c + 1), []);

  /* view + gesture state lives in refs: moving things never re-renders React */
  const wrapperRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const view = useRef<View>({ x: 0, y: 0, scale: 1 });
  const offsets = useRef(new Map<string, Offset>());
  const zTop = useRef(10);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<
    | null
    | { kind: "pan" }
    | { kind: "item"; el: HTMLElement; id: string }
    | { kind: "pinch"; dist: number; mx: number; my: number }
  >(null);
  const press = useRef<{ x: number; y: number; target: HTMLElement; moved: boolean } | null>(null);

  const applyView = useCallback(() => {
    const el = worldRef.current;
    if (!el) return;
    const { x, y, scale } = view.current;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }, []);

  const applyItem = (el: HTMLElement, o: Offset) => {
    el.style.transform = `translate3d(${o.x}px, ${o.y}px, 0) rotate(${el.dataset.rot ?? 0}deg)`;
  };

  const zoomAt = useCallback(
    (cx: number, cy: number, factor: number) => {
      const v = view.current;
      const next = clamp(v.scale * factor, MIN_SCALE, MAX_SCALE);
      const k = next / v.scale;
      view.current = { x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, scale: next };
      applyView();
    },
    [applyView]
  );

  /* Fit everything into view on first paint */
  const fit = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minX = Math.min(...items.map((a) => a.x));
    const minY = Math.min(...items.map((a) => a.y));
    const maxX = Math.max(...items.map((a) => a.x + a.width));
    const maxY = Math.max(...items.map((a) => a.y + (a.height ?? 300) + (isEmbed(a) ? EMBED_BAR : 0)));
    const bw = maxX - minX;
    const bh = maxY - minY;
    const scale = clamp(Math.min((vw - 64) / bw, (vh - 160) / bh), MIN_SCALE, 1);
    view.current = {
      scale,
      x: (vw - bw * scale) / 2 - minX * scale,
      y: (vh - bh * scale) / 2 - minY * scale + 24,
    };
    applyView();
  }, [items, applyView]);

  useEffect(() => {
    fit();
  }, [fit]);

  /* Wheel: scroll pans, ctrl/cmd + scroll (or trackpad pinch) zooms */
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0025));
      } else {
        view.current.x -= e.deltaX;
        view.current.y -= e.deltaY;
        applyView();
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt, applyView]);

  /* ── pointer gestures ── */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") {
      if (e.button !== 0) return;
      pointers.current.clear(); // a mouse can't pinch; drop any stale pointer
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current = {
        kind: "pinch",
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        mx: (a.x + b.x) / 2,
        my: (a.y + b.y) / 2,
      };
      if (press.current) press.current.moved = true;
      return;
    }
    if (pointers.current.size > 2) return;

    try {
      wrapperRef.current?.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone */
    }

    const target = e.target as HTMLElement;
    press.current = { x: e.clientX, y: e.clientY, target, moved: false };

    const itemEl = isMobile ? null : (target.closest("[data-asset]") as HTMLElement | null);
    if (itemEl) {
      itemEl.style.zIndex = String(++zTop.current);
      gesture.current = { kind: "item", el: itemEl, id: itemEl.dataset.asset! };
    } else {
      gesture.current = { kind: "pan" };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };
    pointers.current.set(e.pointerId, cur);

    const p = press.current;
    if (p && !p.moved && Math.hypot(cur.x - p.x, cur.y - p.y) > TAP_SLOP) p.moved = true;

    const g = gesture.current;
    if (!g) return;

    if (g.kind === "pinch") {
      if (pointers.current.size !== 2) return;
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (g.dist > 0) zoomAt(mx, my, dist / g.dist);
      view.current.x += mx - g.mx;
      view.current.y += my - g.my;
      applyView();
      g.dist = dist;
      g.mx = mx;
      g.my = my;
      return;
    }

    const dx = cur.x - prev.x;
    const dy = cur.y - prev.y;

    if (g.kind === "item") {
      const o = offsets.current.get(g.id) ?? { x: 0, y: 0 };
      o.x += dx / view.current.scale;
      o.y += dy / view.current.scale;
      offsets.current.set(g.id, o);
      applyItem(g.el, o);
    } else {
      view.current.x += dx;
      view.current.y += dy;
      applyView();
    }
  };

  const onPointerEnd = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);

    if (gesture.current?.kind === "pinch" && pointers.current.size < 2) {
      // Lifting one finger of a pinch carries on as a pan; it never counts as a tap
      gesture.current = pointers.current.size === 1 ? { kind: "pan" } : null;
      if (press.current) press.current.moved = true;
      return;
    }
    if (pointers.current.size > 0) return;

    const p = press.current;
    if (p && !p.moved && e.type === "pointerup") {
      const embedId = (p.target.closest("[data-embed]") as HTMLElement | null)?.dataset.embed;
      if (embedId) setActiveEmbeds((s) => new Set(s).add(embedId));
    }
    gesture.current = null;
    press.current = null;
  };

  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  const btn =
    "w-10 h-10 flex items-center justify-center text-white/60 hover:text-white active:scale-[0.94] transition-[color,transform] duration-150 ease-out";

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 overflow-hidden"
      style={{ background: "#0a0a0a", touchAction: "none", overscrollBehavior: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
    >
      {/* World: one transformed layer holds every item */}
      <div
        ref={worldRef}
        style={{ position: "absolute", top: 0, left: 0, transformOrigin: "0 0", willChange: "transform" }}
      >
        {items.map((asset) => (
          <Item key={asset.id} asset={asset} embedActive={activeEmbeds.has(asset.id)} onLoad={handleLoad} />
        ))}
      </div>

      {/* Loading overlay */}
      <div
        className="fixed inset-0 z-[9997] flex flex-col items-center justify-center gap-4 transition-opacity duration-300 ease-out"
        style={{ background: "#0a0a0a", opacity: ready ? 0 : 1, pointerEvents: ready ? "none" : "auto" }}
        aria-hidden={ready}
      >
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-white/40 animate-pulse"
              style={{ animationDelay: `${i * 160}ms` }}
            />
          ))}
        </div>
        <p className="text-white/40 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "var(--font-dm)" }}>
          loading {Math.min(loaded, mediaTotal)} / {mediaTotal}
        </p>
      </div>

      {/* Controls */}
      <div
        className="fixed bottom-6 left-6 z-[9996] flex items-center rounded-full border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md"
        onPointerDown={stop}
        onPointerMove={stop}
        onPointerUp={stop}
      >
        <button
          className={btn}
          aria-label="Zoom out"
          onClick={() => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1 / 1.3)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M5 12h14" />
          </svg>
        </button>
        <button className={`${btn} text-[11px] tracking-widest uppercase`} aria-label="Fit all" onClick={fit} style={{ fontFamily: "var(--font-dm)" }}>
          fit
        </button>
        <button
          className={btn}
          aria-label="Zoom in"
          onClick={() => zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.3)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      <p
        className="pointer-events-none fixed bottom-8 right-8 z-[9996] text-white/35 text-xs tracking-[0.3em] uppercase text-right"
        style={{ fontFamily: "var(--font-dm)" }}
      >
        {isMobile ? "drag to pan · pinch to zoom" : "drag canvas or posters · ctrl + scroll to zoom"}
      </p>
    </div>
  );
}

export default function PlaygroundCanvas() {
  // Decide phone vs desktop before mounting, so phones never start downloading videos
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (isMobile === null) {
    return <div className="fixed inset-0" style={{ background: "#0a0a0a" }} />;
  }
  return <Canvas key={isMobile ? "mobile" : "desktop"} isMobile={isMobile} />;
}
