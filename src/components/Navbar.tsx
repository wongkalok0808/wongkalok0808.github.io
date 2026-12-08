import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream/90 shadow-[0_1px_0_#e8ddd3] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-[90%] items-center justify-between md:h-[72px]">
        <a
          href="#home"
          className="font-sans text-[15px] font-semibold tracking-tight text-brown-deep md:text-base"
        >
          Isabel Wong{" "}
          <span className="font-normal text-brown-muted">/ Portfolio</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brown-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-brown-deep"
            >
              {link.label}
            </a>
          ))}
          <a href="#projects" className="btn-cta btn-cta-sm">
            See my work
            <ArrowRight size={15} strokeWidth={2.2} className="btn-cta-icon" />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brown-deep md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border bg-cream px-5 pb-6 pt-2">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-brown-deep transition hover:bg-cream-dark"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#projects"
              onClick={() => setOpen(false)}
              className="btn-cta mt-2 justify-center"
            >
              See my work
              <ArrowRight size={16} className="btn-cta-icon" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
