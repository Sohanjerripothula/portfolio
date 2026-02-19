import { contactLinks } from "@/data/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-[120px] px-20 border-t border-border relative overflow-hidden max-md:px-7 max-md:py-20"
    >
      {/* Background watermark text */}
      <div
        className="absolute right-[60px] top-1/2 -translate-y-1/2 font-syne font-extrabold leading-none pointer-events-none select-none"
        style={{
          fontSize: "10rem",
          color: "rgba(201,168,76,0.03)",
          letterSpacing: "0.05em",
        }}
        aria-hidden
      >
        CONNECT!
      </div>

      <div className="grid grid-cols-2 gap-20 items-start max-md:grid-cols-1 max-md:gap-10">
        {/* Left — heading + intro */}
        <div className="reveal">
          <div className="font-mono text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-3 flex items-center gap-3">
            <span className="w-7 h-px bg-gold block" />
            Get in Touch
          </div>
          <h2
            className="font-cormorant font-light leading-[1.1] text-text-base mb-4"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
          >
             <em className="italic text-gold">Contact</em>
          </h2>
          {/* ✏️ Edit your contact intro here */}
          <p className="font-cormorant text-[1.2rem] font-light leading-[1.8] text-text-mid mt-4">
             If you are interested in reaching out for any reason, feel free to contact me through 
             any of the platforms listed on the right. Looking forward to hearing from you!
          </p>
        </div>

        {/* Right — links */}
        <div className="reveal reveal-delay-2 flex flex-col">
          {contactLinks.map((item, i) => (
            <a
              key={i}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center justify-between py-7 border-b border-border no-underline group transition-all duration-300 hover:pl-3 first:border-t first:border-border"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-text-dim">
                  {item.platform}
                </span>
                <span className="font-cormorant text-[1.3rem] font-normal text-text-base transition-colors duration-300 group-hover:text-gold">
                  {item.handle}
                </span>
              </div>
              <span className="text-text-dim text-xl transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
