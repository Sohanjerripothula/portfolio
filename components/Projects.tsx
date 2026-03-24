import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-[120px] px-20 border-t border-border max-md:px-7 max-md:py-20"
      style={{ background: "#110f0d" }}
    >
      {/* Header */}
      <div className="flex items-end justify-between mb-[60px] reveal">
        <div>
          <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-3 flex items-center gap-3">
            <span className="w-7 h-px bg-gold block" />
            Portfolio
          </div>
          <h2
            className="font-cormorant font-light leading-[1.1] text-text-base"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
          >
            My <em className="italic text-gold">Projects</em>
          </h2>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-[2px] max-md:grid-cols-1">
        {projects.map((project, i) => (
          <div
            key={project.id}
            className={[
              "bg-surface border border-border p-11 relative overflow-hidden flex flex-col group transition-colors duration-400 hover:border-gold-dim reveal",
              project.featured ? "col-span-2 max-md:col-span-1" : "",
              i > 0 ? `reveal-delay-${i}` : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{
              background: project.featured
                ? "linear-gradient(135deg, #1e1a14 0%, #161310 100%)"
                : undefined,
            }}
          >
            {/* Gold shimmer on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

            <div className="font-mono text-[0.6rem] tracking-[0.2em] text-text-dim mb-8">
              0{project.id}
            </div>

            <div className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim mb-4">
              {project.tag}
            </div>

            <h3
              className="font-cormorant font-normal leading-[1.2] text-text-base mb-4 transition-colors duration-300 group-hover:text-[#e8c97a]"
              style={{ fontSize: project.featured ? "2.2rem" : "1.6rem" }}
            >
              {project.title}
            </h3>

            <p className="font-cormorant text-[0.95rem] font-light leading-[1.7] text-text-dim flex-1 mb-8">
              {project.description}
            </p>

            <a
              href={`/projects/${project.slug}`}
              className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-gold no-underline inline-flex items-center gap-2.5 transition-all duration-300 hover:gap-5"
            >
              Read more →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}