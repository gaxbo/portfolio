import { getMoreProject, moreProjects } from "@/lib/more-projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import ImageLightbox from "@/components/ImageLightbox";
import { StatsRow, ServicesList, CreatorsGrid, WorkSamples, CaseStudyBlock } from "@/components/ProjectSections";

export function generateStaticParams() {
  return moreProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getMoreProject(slug);
  if (!project) return {};
  return { title: `${project.title} — gabo page` };
}

export default async function MoreWorkProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getMoreProject(slug);
  if (!project) notFound();

  const hasImages = project.images && project.images.length > 0;

  return (
    <main className="min-h-screen pb-24" style={{ background: "#0a0a0a", fontFamily: "var(--font-dm)" }}>

      {/* ── Back nav ── */}
      <div className="px-8 md:px-16 lg:px-24 pt-10 pb-10">
        <Link
          href="/more-work"
          className="inline-flex items-center gap-2 text-white/35 hover:text-white text-sm transition-colors duration-200 tracking-wide"
        >
          ← more work
        </Link>
      </div>

      {/* ── Title + meta ── */}
      <div className="px-8 md:px-16 lg:px-24 pb-12 border-b border-white/[0.06]">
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
              <p className="text-white/60 text-sm font-light">{project.client}</p>
            </div>
            <div>
              <p className="text-white/25 text-xs tracking-[0.2em] uppercase mb-1">Role</p>
              <p className="text-white/60 text-sm font-light">{project.role}</p>
            </div>
            <div>
              <p className="text-white/25 text-xs tracking-[0.2em] uppercase mb-1">Year</p>
              <p className="text-white/60 text-sm font-light">{project.year}</p>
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

      {project.stats && project.stats.length > 0 && <StatsRow stats={project.stats} />}
      {project.services && project.services.length > 0 && <ServicesList services={project.services} />}
      {project.creatorImages && project.creatorImages.length > 0 && <CreatorsGrid images={project.creatorImages} />}

      {/* ── Image grid ── */}
      {hasImages && (
        <div className="px-8 md:px-16 lg:px-24 mt-12">
          <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-6">Work</p>
          <ImageLightbox images={project.images!} alt={project.title} whiteBg />
        </div>
      )}

      {project.workSampleVideos && project.workSampleVideos.length > 0 && <WorkSamples videos={project.workSampleVideos} />}
      {project.caseStudies?.map((cs, ci) => <CaseStudyBlock key={ci} study={cs} />)}

    </main>
  );
}
