export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-20 flex items-center justify-between max-md:px-7 max-md:flex-col max-md:gap-2">
      <span className="font-syne font-bold text-[0.85rem] tracking-[0.1em] text-text-dim">
        Sohan Jerripothula
      </span>
      <span className="font-mono text-[0.6rem] tracking-[0.15em] text-text-dim">
        © {new Date().getFullYear()} · All rights reserved
      </span>
    </footer>
  );
}
