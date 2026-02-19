import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen grid grid-cols-2 relative overflow-hidden max-md:grid-cols-1"
    >
      {/* LEFT — Text content */}
      <div className="flex items-center justify-center px-20 py-36 relative z-10 max-md:px-7 max-md:pt-32 max-md:pb-16">
        <div className="max-w-[520px]">
          {/* Eyebrow */}
          <div
            className="font-mono text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-7 flex items-center gap-3.5"
            style={{ animation: "fadeUp 0.8s ease 0.2s both" }}
          >
            <span className="w-10 h-px bg-gold block" />
            Data Analytics | Product | Strategy
          </div>

          {/* Name */}
          <h1
            className="font-cormorant font-light leading-[1.0] tracking-tight text-text-base mb-3"
            style={{
              fontSize: "clamp(3.5rem, 6vw, 5.5rem)",
              animation: "fadeUp 0.8s ease 0.35s both",
            }}
          >
            Sohan
            <br />
            <em className="italic text-gold">Jerripothula</em>
          </h1>

          {/* Divider */}
          <div
            className="w-15 h-px bg-border my-7"
            style={{ animation: "fadeUp 0.8s ease 0.5s both" }}
          />

          {/* Description — ✏️ Edit your bio here */}
          <p
            className="font-cormorant text-[1.15rem] font-light leading-[1.75] text-text-mid mb-12"
            style={{ animation: "fadeUp 0.8s ease 0.6s both" }}
          >
            Hi! Glad you stopped by. I am an individual passionate about leveraging data to drive decision making
            that leads to impactful solutions. With a degree in Computer
            Science from the University of Minnesota - Twin Cities, I currently work as a Data Analyst
            and software developer at Lionhills. I have experience in healthcare analytics, insurance,
            project management, AI application development, and more. I am looking to further my career
            in the future preferably in a product management, consulting, or strategy role.  
          </p>

          {/* CTA */}
          <a
            href="#projects"
            className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-gold no-underline border-b border-gold-dim pb-1 inline-flex items-center gap-3.5 transition-all duration-300 hover:gap-6"
            style={{ animation: "fadeUp 0.8s ease 0.75s both" }}
          >
            View my work <span className="text-base">→</span>
          </a>
        </div>
      </div>

      {/* RIGHT — Photo */}
      <div style={{ position: "relative", minHeight: "100vh" }}>

        {/* Photo frame */}
        <div
          style={{
            position: "absolute",
            top: "120px",
            bottom: "40px",
            left: "0",
            right: "0",
            overflow: "hidden",
            borderRadius: "2px",
            border: "1px solid #2a2520",
            animation: "fadeUp 0.9s ease 0.4s both",
          }}
        >
          <Image
            src="/photo.JPG"
            alt="Sohan Jerripothula"
            fill
            sizes="50vw"
            className="object-cover object-top"
            style={{ filter: "grayscale(20%) contrast(1.05)" }}
          />

          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(to right, #0a0908 0%, transparent 25%), linear-gradient(to top, #0a0908 0%, transparent 20%)",
            }}
          />

          {/* Corner accents */}
          <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-gold" />
          <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-gold" />
        </div>

        {/* Vertical label */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 font-mono text-[0.55rem] tracking-[0.35em] uppercase text-text-dim z-10 whitespace-nowrap">
          Sohan Jerripothula · 2025
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-9 left-20 flex items-center gap-3.5 font-mono text-[0.6rem] tracking-[0.25em] uppercase text-text-dim max-md:left-7">
        <div
          className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
          style={{ animation: "scrollLine 2s ease infinite" }}
        />
        Scroll
      </div>
    </section>
  );
}