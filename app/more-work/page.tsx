import Link from "next/link";
import { moreProjects } from "@/lib/more-projects";

export const metadata = { title: "More Work — gabo page" };

function ProjectCard({ project }: { project: (typeof moreProjects)[0] }) {
  return (
    <Link href={`/more-work/${project.slug}`} className="group flex flex-col gap-3" data-cursor>
      {/* Thumbnail — no forced aspect ratio, no cropping */}
      <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl border border-white/8 relative" style={{ background: "#fff" }}>
        {project.thumbnail ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={project.thumbnail}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            style={{ background: "#fff" }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-black/5" />
            </div>
          </div>
        )}
      </div>

      {/* Labels */}
      <div className="flex items-start justify-between gap-4 px-1">
        <div>
          <p className="text-white/35 text-xs tracking-widest uppercase mb-1" style={{ fontFamily: "var(--font-dm)" }}>
            {project.role}
          </p>
          <h3
            className="text-white/70 group-hover:text-white text-base leading-tight transition-colors duration-200"
            style={{ fontFamily: "var(--font-agpx)" }}
          >
            {project.title.toUpperCase()}
          </h3>
        </div>
        <span
          className="text-white/0 group-hover:text-white/50 text-sm flex items-center gap-1 group-hover:gap-2 transition-[color,gap] duration-200 ease-out flex-shrink-0 pt-5"
          style={{ fontFamily: "var(--font-dm)" }}
        >
          view <span>→</span>
        </span>
      </div>
    </Link>
  );
}

export default function MoreWorkPage() {
  return (
    <main className="min-h-screen px-8 md:px-16 lg:px-24 py-24" style={{ background: "#0a0a0a" }}>
      {/* Back */}
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-white/35 hover:text-white text-sm transition-colors duration-200 tracking-wide mb-16"
        style={{ fontFamily: "var(--font-dm)" }}
      >
        ← back
      </Link>

      {/* Header */}
      <div className="mb-12">
        <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-2" style={{ fontFamily: "var(--font-dm)" }}>
          portfolio
        </p>
        <h1
          className="text-white tracking-tight"
          style={{ fontFamily: "var(--font-agpx)", fontSize: "clamp(32px, 4vw, 52px)" }}
        >
          MORE WORK
        </h1>
      </div>

      {/* 2-col grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {moreProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
