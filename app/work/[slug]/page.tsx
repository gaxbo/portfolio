import { getProject, projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import ImageLightbox from "@/components/ImageLightbox";
import { StatsRow, ServicesList, CreatorsGrid, WorkSamples, CaseStudyBlock } from "@/components/ProjectSections";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: `${project.title} — gabo page` };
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
  const hasFeaturedVideo = !!project.featuredVideo;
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

      {hasStats && <StatsRow stats={project.stats!} />}

      {hasServices && <ServicesList services={project.services!} />}

      {hasCreators && <CreatorsGrid images={project.creatorImages!} />}

      {/* ── Image grid with lightbox ── */}
      {hasImageGrid && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">Work</p>
          <ImageLightbox images={project.images} alt={project.title} />
        </div>
      )}

      {/* ── Featured YouTube video ── */}
      {hasFeaturedVideo && (
        <div className="px-8 md:px-16 lg:px-24 mt-16">
          <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/5">
            <iframe
              src={`https://www.youtube.com/embed/${project.featuredVideo}`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              style={{ border: "none" }}
            />
          </div>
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
            style={{ maxHeight: "70vh", objectFit: "contain", background: "#fff" }}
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
            <ImageLightbox
              images={section.images}
              alt={`${project.title} — ${section.label}`}
              whiteBg={section.whiteBg}
              masonry={section.layout === "tall" ? "tall" : section.layout === "masonry"}
            />
          )}
        </div>
      ))}

      {hasWorkSamples && <WorkSamples videos={project.workSampleVideos!} />}

      {hasCaseStudies && project.caseStudies!.map((cs, ci) => <CaseStudyBlock key={ci} study={cs} />)}

      <div className="pb-24" />
    </main>
  );
}
