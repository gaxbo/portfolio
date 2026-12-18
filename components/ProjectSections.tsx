import type { Stat, Video, CaseStudy } from "@/lib/projects";

const label = "text-white/25 text-xs tracking-[0.25em] uppercase mb-6";

function PlaceholderCard() {
  return (
    <div
      className="w-full aspect-video rounded-2xl border border-white/5 flex items-center justify-center"
      style={{ background: "#111" }}
    >
      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-white/5" />
      </div>
    </div>
  );
}

export function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <div className="px-8 md:px-16 lg:px-24 mt-16">
      <div
        className={`grid grid-cols-2 gap-px border border-white/[0.06] rounded-2xl overflow-hidden ${
          stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
        }`}
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center py-8 px-6 text-center"
            style={{ background: "#0f0f0f" }}
          >
            <span
              className="text-white text-3xl md:text-4xl tracking-tight mb-1"
              style={{ fontFamily: "var(--font-agpx)" }}
            >
              {stat.value}
            </span>
            <span className="text-white/30 text-xs tracking-[0.15em] uppercase font-light">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesList({ services }: { services: string[] }) {
  return (
    <div className="px-8 md:px-16 lg:px-24 mt-16">
      <p className={label}>What I did</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y divide-white/[0.05] border-t border-white/[0.05]">
        {services.map((svc, i) => (
          <div key={i} className="flex items-center gap-4 py-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" />
            <span className="text-white/55 text-sm font-light">{svc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CreatorsGrid({ images }: { images: string[] }) {
  return (
    <div className="px-8 md:px-16 lg:px-24 mt-16">
      <p className={label}>Creators I worked with</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map((src, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={i}
            src={src}
            alt={`Creator ${i + 1}`}
            className="w-full aspect-square object-cover rounded-2xl border border-white/5"
            style={{ filter: "brightness(0.75)" }}
          />
        ))}
      </div>
    </div>
  );
}

export function WorkSamples({ videos }: { videos: Video[] }) {
  return (
    <div className="px-8 md:px-16 lg:px-24 mt-16">
      <p className={label}>Work samples</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video, i) =>
          video.youtubeId ? (
            <div key={i} className="flex flex-col gap-3">
              <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/5">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title || `Work sample ${i + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  style={{ border: "none" }}
                />
              </div>
              {video.views && (
                <p className="text-white/25 text-xs tracking-wide text-right px-1">
                  {video.views} views
                </p>
              )}
            </div>
          ) : (
            <PlaceholderCard key={i} />
          )
        )}
      </div>
    </div>
  );
}

function StatsCard({ title, stats, active }: { title: string; stats: Stat[]; active?: boolean }) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden ${active ? "border-white/10" : "border-white/[0.06]"}`}
      style={{ background: "#0f0f0f" }}
    >
      <div className="px-6 pt-5 pb-3 border-b border-white/[0.06]">
        <span className={`${active ? "text-white/50" : "text-white/25"} text-xs tracking-[0.2em] uppercase`}>
          {title}
        </span>
      </div>
      <div className="grid grid-cols-2 divide-x divide-white/[0.06]">
        {stats.map((s, i) => (
          <div key={i} className={`px-6 py-5 ${i >= 2 ? "border-t border-white/[0.06]" : ""}`}>
            <p className="text-white text-2xl tracking-tight mb-0.5" style={{ fontFamily: "var(--font-agpx)" }}>
              {s.value}
            </p>
            <p className="text-white/30 text-xs tracking-[0.1em] uppercase font-light">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyBlock({ study }: { study: CaseStudy }) {
  return (
    <div className="px-8 md:px-16 lg:px-24 mt-20">
      <div className="border-t border-white/[0.06] pt-12 mb-10">
        <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-3">Case study</p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2">
          <h2
            className="text-white leading-tight"
            style={{ fontFamily: "var(--font-agpx)", fontSize: "clamp(24px, 3.5vw, 48px)" }}
          >
            {study.name.toUpperCase()}
          </h2>
          <span className="text-white/25 text-sm font-light">{study.period}</span>
        </div>
        <p className="text-white/25 text-xs tracking-widest uppercase mt-1">{study.subtitle}</p>
      </div>

      <p className="text-white/50 text-base font-light leading-relaxed max-w-2xl mb-12">
        {study.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        <StatsCard title="Before" stats={study.beforeStats} />
        <StatsCard title="After" stats={study.afterStats} active />
      </div>

      {study.analyticsImages.length > 0 && (
        <div className="flex flex-col gap-3">
          {study.analyticsImages.map((src, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={i}
              src={src}
              alt={`${study.name} analytics ${i === 0 ? "before" : "after"}`}
              className="w-full rounded-2xl border border-white/5 object-cover"
              style={{ filter: "brightness(0.9)" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
