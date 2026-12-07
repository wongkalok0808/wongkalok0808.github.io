import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Layers,
  Monitor,
  Sparkles,
  Target,
  User,
  X,
} from "lucide-react";
import { getProjectById } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = id ? getProjectById(id) : undefined;
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  if (!project) {
    return <Navigate to="/#projects" replace />;
  }

  return (
    <div className="min-h-svh bg-[#fef5f2] text-brown-deep">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-[#fef5f2]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-[90%] items-center justify-between md:h-[72px]">
          <Link
            to="/"
            className="font-sans text-[15px] font-semibold tracking-tight text-brown-deep"
          >
            Isabel Wong{" "}
            <span className="font-normal text-brown-muted">/ Portfolio</span>
          </Link>

          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full bg-cream-dark px-4 py-2 text-sm font-medium text-brown-deep transition hover:bg-sand"
          >
            <ArrowLeft size={15} strokeWidth={1.8} />
            Back to Work
          </Link>
        </div>
      </header>

      <main className="mx-auto w-[90%] py-10 md:py-14">
        <section className="grid items-start gap-6 lg:grid-cols-[0.95fr_1.1fr_0.9fr] lg:gap-5">
          <div>
            <p className="font-display text-lg italic text-brown-muted">
              {project.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-brown-deep md:text-[2.75rem]">
              {project.name}
            </h1>
            <p className="mt-3 text-base font-medium text-brown md:text-[15px]">
              {project.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${project.tagTone}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-brown-muted md:text-[15px]">
              {project.description}
            </p>
          </div>

          <div className="relative order-3 lg:order-none">
            <img
              src={project.image}
              alt={project.name}
              className="relative h-auto w-full object-contain"
            />
          </div>

          <aside className="order-2 rounded-[1.75rem] bg-[#fdf7f3] p-6 shadow-[0_8px_28px_rgba(80,52,36,0.06)] md:p-7 lg:order-none">
            <h2 className="font-display text-2xl font-semibold text-brown-deep">
              Project Overview
            </h2>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-dark text-brown">
                  <User size={16} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-brown-muted uppercase">
                    Role
                  </p>
                  <p className="mt-1 text-sm text-brown-deep">{project.overview.role}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-dark text-brown">
                  <Monitor size={16} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-brown-muted uppercase">
                    Platform
                  </p>
                  <p className="mt-1 text-sm text-brown-deep">
                    {project.overview.platform}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-dark text-brown">
                  <Layers size={16} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-brown-muted uppercase">
                    Tech Stack
                  </p>
                  <p className="mt-1 text-sm text-brown-deep">{project.overview.tech}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-dark text-brown">
                  <Sparkles size={16} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-brown-muted uppercase">
                    {project.overview.deliverableLabel ?? "Deliverable"}
                  </p>
                  <p className="mt-1 text-sm text-brown-deep">
                    {project.overview.deliverable}
                  </p>
                </div>
              </li>
            </ul>
          </aside>
        </section>

        <section className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-6">
          <article className="rounded-[1.75rem] bg-[#fdf7f3] p-6 shadow-[0_8px_28px_rgba(80,52,36,0.06)] md:p-7">
            <div className="flex items-center gap-2 text-brown">
              <Target size={18} strokeWidth={1.8} />
              <h2 className="font-display text-2xl font-semibold text-brown-deep">
                The Background & My Role
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brown-muted md:text-[15px]">
              {project.background}
            </p>
          </article>

          <article className="rounded-[1.75rem] bg-[#fdf7f3] p-6 shadow-[0_8px_28px_rgba(80,52,36,0.06)] md:p-7">
            <div className="flex items-center gap-2 text-brown">
              <Sparkles size={18} strokeWidth={1.8} />
              <h2 className="font-display text-2xl font-semibold text-brown-deep">
                Key Features
              </h2>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {project.features.map((feature) => (
                <div
                  key={feature.title}
                  className={`rounded-2xl p-4 ${feature.tone}`}
                >
                  <h3 className="text-sm font-semibold text-brown-deep">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-brown-muted sm:text-[13px]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-5 grid gap-5 lg:mt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <article className="rounded-[1.75rem] bg-[#fdf7f3] p-6 shadow-[0_8px_28px_rgba(80,52,36,0.06)] md:p-7">
            <div className="flex items-center gap-2 text-brown">
              <Layers size={18} strokeWidth={1.8} />
              <h2 className="font-display text-2xl font-semibold text-brown-deep">
                Development Process
              </h2>
            </div>
            <ol className="mt-6 grid gap-4 sm:grid-cols-5">
              {project.process.map((step) => (
                <li key={step.number} className="min-w-0">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brown text-xs font-semibold text-white">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-brown-deep">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brown-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-[1.75rem] bg-[#fdf7f3] p-6 shadow-[0_8px_28px_rgba(80,52,36,0.06)] md:p-7">
            <h2 className="font-display text-2xl font-semibold text-brown-deep">
              {project.previewLabel}
            </h2>
            <div
              className={`mt-5 grid gap-3 ${
                project.previews.length <= 2
                  ? "grid-cols-2"
                  : "grid-cols-3"
              }`}
            >
              {project.previews.map((preview) => (
                <button
                  key={preview.title}
                  type="button"
                  onClick={() =>
                    setLightbox({ src: preview.image, title: preview.title })
                  }
                  className="group min-w-0 text-left"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-cream-dark/60">
                    <img
                      src={preview.image}
                      alt={preview.title}
                      className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-2 text-center text-xs font-medium text-brown-muted">
                    {preview.title}
                  </p>
                </button>
              ))}
            </div>
          </article>
        </section>

        <div className="mt-10 flex justify-center">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full bg-brown px-6 py-3 text-sm font-semibold text-white transition hover:bg-brown-dark"
          >
            <ArrowLeft size={15} strokeWidth={1.8} />
            Back to Work
          </Link>
        </div>
      </main>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brown-deep shadow-soft transition hover:bg-white"
            onClick={() => setLightbox(null)}
          >
            <X size={18} strokeWidth={1.8} />
          </button>
          <div
            className="max-h-[90vh] max-w-[min(92vw,720px)]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[82vh] w-auto max-w-full rounded-2xl object-contain shadow-soft"
            />
            <p className="mt-3 text-center text-sm font-medium text-white">
              {lightbox.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
