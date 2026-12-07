import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "../data/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="group animate-fade-up relative overflow-hidden rounded-[1.75rem] px-6 py-7 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(80,52,36,0.1)] sm:px-8 sm:py-8"
      style={{
        animationDelay: `${index * 0.08}s`,
        background: `linear-gradient(135deg, ${project.tint} 0%, #fffaf6 55%, #ffffff 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute -right-6 top-8 h-44 w-44 rounded-full blur-3xl sm:h-56 sm:w-56"
        style={{ background: project.glow }}
        aria-hidden
      />

      <div className="relative flex items-center gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs font-semibold tracking-[0.18em] text-brown-muted">
              {project.number}
            </span>
            <span className="h-px w-10 bg-brown/25" aria-hidden />
          </div>

          <h3 className="mt-3 font-sans text-[1.45rem] font-bold tracking-tight text-brown-deep sm:text-[1.75rem]">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-brown sm:text-[15px]">
            {project.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${project.tagTone}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-brown-muted">
            {project.description}
          </p>

          <Link
            to={`/project/${project.id}`}
            className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-brown-deep transition hover:text-brown"
          >
            View Project
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brown text-white transition group-hover:bg-brown-dark">
              <ArrowRight size={15} strokeWidth={2} />
            </span>
          </Link>
        </div>

        <div className="relative hidden w-[42%] shrink-0 sm:block lg:w-[44%]">
          <div
            className="absolute inset-4 rounded-full blur-2xl"
            style={{ background: project.glow }}
            aria-hidden
          />
          <div className="relative">
            <img
              src={project.image}
              alt={project.name}
              className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#fef5f2] py-16 md:pb-10 md:pt-16"
    >
      <div className="mx-auto w-[90%]">
        <div className="mb-8 md:mb-10">
          <h2 className="font-display text-3xl font-semibold text-[#3d2b22] md:text-[2.4rem]">
            <span className="text-[#9a7b5a]">/</span> My Work
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#8a7466] md:text-[15px]">
            A collection of projects across mobile, admin, game and web,
            showcasing my full-stack development capability.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
