import { getProject, projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import ImageLightbox from "@/components/ImageLightbox";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: `${project.title} — gabo page` };
}

function PlaceholderCard({ aspect = "aspect-video" }: { aspect?: string }) {
  return (
    <div
      className={`w-full ${aspect} rounded-2xl border border-white/5 flex items-center justify-center`}
      style={{ background: "#111" }}
    >
      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-white/5" />
      </div>
    </div>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasStats        = project.stats && project.stats.length > 0;
  const hasServices     = project.services && project.services.length > 0;
  const hasCreators     = project.creatorImages && project.creatorImages.length > 0;
  const hasWorkSamples  = project.workSampleVideos && project.workSampleVideos.length > 0;
  const hasImageGrid    = project.images.length > 1;
  const hasFeatured     = !!project.featuredMedia;
  const hasSections     = project.sections && project.sections.length > 0;
  const hasCaseStudies  = project.caseStudies && project.caseStudies.length > 0;

  return (
    <main className="min-h-screen" style={{ background: "#0a0a0a", fontFamily: "var(--font-dm)" }}>

      {/* ── Back nav ── */}
      <div className="px-8 md:px-16 lg:px-24 pt-10 pb-6">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-white/35 hover:text-white text-sm transition-colors duration-200 tracking-wide"
        >
          ← back to work
        </Link>
      </div>

      {/* ── Hero ── */}
      <div className="w-full aspect-[16/7] relative overflow-hidden" style={{ background: "#111" }}>
        {project.thumbnail ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white/5" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      {/* ── Title + meta ── */}
      <div className="px-8 md:px-16 lg:px-24 pt-12 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-3">{project.tag}</p>
            <h1
              className="text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-agpx)", fontSize: "clamp(32px, 5vw, 68px)" }}
            >
              {project.title.toUpperCase()}
            </h1>
            <p className="text-white/50 text-base font-light leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-white/25 text-xs tracking-[0.2em] uppercase mb-1">Client</p>
              <p className="text-white/70 text-sm font-light">{project.client}</p>
            </div>
            <div>
              <p className="text-white/25 text-xs tracking-[0.2em] uppercase mb-1">Category</p>
              <p className="text-white/70 text-sm font-light">{project.category}</p>
            </div>
            <div>
              <p className="text-white/25 text-xs tracking-[0.2em] uppercase mb-1">Year</p>
              <p className="text-white/70 text-sm font-light">{project.year}</p>
            </div>
            <div>
              <p className="text-white/25 text-xs tracking-[0.2em] uppercase mb-2">Tools</p>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-white/40 text-xs border border-white/10 rounded-full px-3 py-1 font-light tracking-wide"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats row ── */}
      {hasStats && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <div
            className={`grid grid-cols-2 gap-px border border-white/[0.06] rounded-2xl overflow-hidden ${
              project.stats!.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
            }`}
          >
            {project.stats!.map((stat, i) => (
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
      )}

      {/* ── Services ── */}
      {hasServices && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">What I did</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y divide-white/[0.05] border-t border-white/[0.05]">
            {project.services!.map((svc, i) => (
              <div key={i} className="flex items-center gap-4 py-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" />
                <span className="text-white/55 text-sm font-light">{svc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Creators I worked with ── */}
      {hasCreators && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">Creators I worked with</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {project.creatorImages!.map((src, i) => (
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
      )}

      {/* ── Image grid with lightbox ── */}
      {hasImageGrid && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">Work</p>
          <ImageLightbox images={project.images} alt={project.title} />
        </div>
      )}

      {/* ── Featured media (GIF / image) ── */}
      {hasFeatured && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.featuredMedia}
            alt={project.title}
            className="w-full rounded-2xl border border-white/5"
            style={{ maxHeight: "70vh", objectFit: "contain", background: "#111" }}
          />
        </div>
      )}

      {/* ── Sections (Variations, Working Versions, etc.) ── */}
      {hasSections && project.sections!.map((section, si) => (
        <div key={si} className="px-8 md:px-16 lg:px-24 mt-16">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">{section.label}</p>
          {section.layout === "pair" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section.images.map((src, i) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} ${i + 1}`}
                  className="w-full rounded-2xl border border-white/5"
                />
              ))}
            </div>
          ) : (
            <ImageLightbox images={section.images} alt={`${project.title} — ${section.label}`} whiteBg={section.whiteBg} />
          )}
        </div>
      ))}

      {/* ── Work samples (video embeds) ── */}
      {hasWorkSamples && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">Work samples</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.workSampleVideos!.map((video, i) =>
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
                <PlaceholderCard key={i} aspect="aspect-video" />
              )
            )}
          </div>
        </div>
      )}

      {/* ── Case studies ── */}
      {hasCaseStudies && project.caseStudies!.map((cs, ci) => (
        <div key={ci} className="px-8 md:px-16 lg:px-24 mt-20">

          {/* Divider + heading */}
          <div className="border-t border-white/[0.06] pt-12 mb-10">
            <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-3">Case study</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2">
              <h2
                className="text-white leading-tight"
                style={{ fontFamily: "var(--font-agpx)", fontSize: "clamp(24px, 3.5vw, 48px)" }}
              >
                {cs.name.toUpperCase()}
              </h2>
              <span className="text-white/25 text-sm font-light">{cs.period}</span>
            </div>
            <p className="text-white/25 text-xs tracking-widest uppercase mt-1">{cs.subtitle}</p>
          </div>

          {/* Description */}
          <p className="text-white/50 text-base font-light leading-relaxed max-w-2xl mb-12">
            {cs.description}
          </p>

          {/* Before / After stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {/* Before */}
            <div className="rounded-2xl border border-white/[0.06] overflow-hidden" style={{ background: "#0f0f0f" }}>
              <div className="px-6 pt-5 pb-3 border-b border-white/[0.06]">
                <span className="text-white/25 text-xs tracking-[0.2em] uppercase">Before</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/[0.06]">
                {cs.beforeStats.map((s, i) => (
                  <div key={i} className={`px-6 py-5 ${i >= 2 ? "border-t border-white/[0.06]" : ""}`}>
                    <p
                      className="text-white text-2xl tracking-tight mb-0.5"
                      style={{ fontFamily: "var(--font-agpx)" }}
                    >
                      {s.value}
                    </p>
                    <p className="text-white/30 text-xs tracking-[0.1em] uppercase font-light">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* After */}
            <div className="rounded-2xl border border-white/10 overflow-hidden" style={{ background: "#0f0f0f" }}>
              <div className="px-6 pt-5 pb-3 border-b border-white/[0.06]">
                <span className="text-white/50 text-xs tracking-[0.2em] uppercase">After</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/[0.06]">
                {cs.afterStats.map((s, i) => (
                  <div key={i} className={`px-6 py-5 ${i >= 2 ? "border-t border-white/[0.06]" : ""}`}>
                    <p
                      className="text-white text-2xl tracking-tight mb-0.5"
                      style={{ fontFamily: "var(--font-agpx)" }}
                    >
                      {s.value}
                    </p>
                    <p className="text-white/30 text-xs tracking-[0.1em] uppercase font-light">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Analytics screenshots */}
          {cs.analyticsImages.length > 0 && (
            <div className="flex flex-col gap-3">
              {cs.analyticsImages.map((src, i) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={i}
                  src={src}
                  alt={`${cs.name} analytics ${i === 0 ? "before" : "after"}`}
                  className="w-full rounded-2xl border border-white/5 object-cover"
                  style={{ filter: "brightness(0.9)" }}
                />
              ))}
            </div>
          )}


        </div>
      ))}

      <div className="pb-24" />
    </main>
  );
}
