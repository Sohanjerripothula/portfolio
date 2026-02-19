export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-[60px] py-7"
      style={{
        background:
          "linear-gradient(to bottom, rgba(10,9,8,0.95) 0%, transparent 100%)",
        backdropFilter: "blur(2px)",
      }}
    >
      <a
        href="#hero"
        className="font-syne font-extrabold text-[1.1rem] tracking-[0.12em] text-gold uppercase no-underline"
      >
        SJ
      </a>

      <ul className="flex gap-10 list-none">
        {[
          { label: "About", href: "#hero" },
          { label: "Projects", href: "#projects" },
          { label: "Contact", href: "#contact" },
        ].map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-text-dim no-underline transition-colors duration-300 hover:text-gold"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
