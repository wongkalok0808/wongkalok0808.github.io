import { ChevronDown, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#fef5f2]">
      {/* Exception: image flush to screen top + right (outside 90% content) */}
      <div className="pointer-events-none absolute top-0 right-0 z-0 hidden h-[min(64vh,700px)] w-1/2 md:block">
        <img
          src="/images/FF1BE811-63F9-4791-AF20-98FAA5F61A4E.PNG"
          alt=""
          aria-hidden
          className="h-full w-full object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,#fef5f2_0%,rgba(254,245,242,0.75)_8%,rgba(254,245,242,0.28)_22%,rgba(254,245,242,0)_40%)]"
          aria-hidden
        />
      </div>

      {/* Content stays 90% width */}
      <div className="relative z-10 mx-auto flex w-[90%] flex-col md:h-[min(64vh,700px)] md:flex-row md:items-center">
        <div className="max-w-md pb-6 pt-24 md:w-1/2 md:max-w-[26rem] md:pb-0 md:pr-10 md:pt-0">
          <p className="animate-fade-up font-display text-lg italic text-[#6b4f3a] md:text-xl">
            Hello, I&apos;m
          </p>

          <h1 className="animate-fade-up delay-1 mt-0.5 font-display text-[2.25rem] leading-[1.08] font-semibold tracking-tight text-[#2c221c] sm:text-[2.6rem] md:text-[2.75rem]">
            Isabel Wong
          </h1>

          <p className="animate-fade-up delay-1 mt-1.5 font-display text-[15px] font-semibold text-[#3d2b22] md:text-base">
            Web &amp; Mobile Application Developer
          </p>

          <div
            className="animate-fade-up delay-2 mt-3.5 h-px w-11 bg-[#9a7b5a]/70"
            aria-hidden
          />

          <p className="animate-fade-up delay-2 mt-3.5 text-[13.5px] leading-relaxed text-[#5c4638] md:text-sm">
            5 years of experience building web, mobile and interactive
            applications, from concept to development and testing — with AI
            tools and Firebase to deliver efficient, high-quality solutions.
          </p>

          <div className="animate-fade-up delay-3 mt-5 flex flex-wrap gap-2.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#8d6b56_0%,#b08968_100%)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(141,107,86,0.28)] transition hover:brightness-[1.04]"
            >
              View Projects
              <ChevronDown size={15} strokeWidth={1.8} />
            </a>
            <a
              href="/Isabel_Wong_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#8d6b56]/55 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#5c4638] transition hover:border-[#8d6b56] hover:bg-[#fff9f5]"
            >
              <Download size={15} strokeWidth={1.8} />
              Download CV
            </a>
          </div>
        </div>

        <div className="relative mt-4 md:hidden">
          <img
            src="/images/FF1BE811-63F9-4791-AF20-98FAA5F61A4E.PNG"
            alt="Workspace with laptop, coffee, and plant"
            className="h-auto max-h-[40vh] w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,#fef5f2_0%,rgba(254,245,242,0)_22%,rgba(254,245,242,0)_78%,#fef5f2_100%)]"
            aria-hidden
          />
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-4 pt-2 md:pb-5">
        <a
          href="#projects"
          aria-label="Scroll to projects"
          className="animate-float inline-flex h-8 w-8 items-center justify-center text-[#6b4f3a] transition hover:text-[#3d2b22]"
        >
          <ChevronDown size={20} strokeWidth={1.6} />
        </a>
      </div>
    </section>
  );
}
