import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-[120px] px-20 border-t border-border max-md:px-7 max-md:py-20"
    >
      {/* Header */}
      <div className="reveal mb-[60px]">
        <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-3 flex items-center gap-3">
          <span className="w-7 h-px bg-gold block" />
          Expertise
        </div>
        <h2
          className="font-cormorant font-light leading-[1.1] text-text-base"
          style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
        >
          My <em className="italic text-gold">Skills</em>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-px bg-border max-md:grid-cols-2">
        {Object.entries(skills).map(([category, items], i) => (
          <div
            key={category}
            className={`bg-surface p-10 flex flex-col reveal reveal-delay-${i + 1}`}
          >
            {/* Category label */}
            <div className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim mb-6 pb-4 border-b border-border">
              {category}
            </div>

            {/* Skills list */}
            <ul className="flex flex-col gap-3.5">
              {items.map((skill) => (
                <li key={skill} className="flex items-center gap-3 group">
                  <span className="w-1 h-1 rounded-full bg-gold-dim block shrink-0 transition-colors duration-300 group-hover:bg-gold" />
                  <span className="font-cormorant text-[1.05rem] font-light text-text-mid transition-colors duration-300 group-hover:text-text-base">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}