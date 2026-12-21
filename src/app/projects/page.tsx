
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | NUELLY — Junior Web Developer",
  description:
    "Explore development projects and website concepts by NUELLY, including restaurant websites, e-commerce platforms and hospitality experiences.",
  alternates: {
    canonical: "/projects",
  },
};

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  status: string;
  type: "real" | "concept";
  technologies: string[];
  github?: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "Harvard Restaurant",
    category: "Restaurant & Hospitality",
    description:
      "A premium restaurant and lounge website currently in development. The project focuses on presenting menu offerings, improving the reservation experience and making online ordering easier.",
    status: "In Development",
    type: "real",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    name: "Henry Gadgets",
    category: "E-commerce",
    description:
      "An online technology storefront prototype designed to showcase smartphones, laptops and accessories through a structured shopping experience.",
    status: "Prototype",
    type: "real",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    github: "https://github.com/damiansunday850-oss/henry-gadgets",
  },
  {
    number: "03",
    name: "VINPY Hotels",
    category: "Hospitality Website",
    description:
      "A hotel website prototype designed to present rooms, facilities, galleries and reservation information through a refined hospitality experience.",
    status: "Prototype",
    type: "real",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "04",
    name: "Elevate Fitness",
    category: "Fitness Website Concept",
    description:
      "A fitness website concept focused on bold visual presentation, membership information, training programmes and a clear user journey.",
    status: "Concept",
    type: "concept",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "05",
    name: "Medora Health",
    category: "Healthcare Website Concept",
    description:
      "A healthcare website concept focused on communicating medical services, introducing healthcare professionals and simplifying appointment enquiries.",
    status: "Concept",
    type: "concept",
    technologies: ["Next.js", "TypeScript", "CSS"],
  },
  {
    number: "06",
    name: "Maison Élan",
    category: "Fashion E-commerce Concept",
    description:
      "A luxury fashion storefront concept exploring editorial layouts, product presentation and a refined online shopping experience.",
    status: "Concept",
    type: "concept",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
];

function ProjectCard({ project }: { project: Project }) {
  const isConcept = project.type === "concept";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--shadow)]">
      <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--surface-light)] p-6 sm:min-h-[220px] sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-[0.2em] text-[var(--blue)]">
            PROJECT {project.number}
          </span>

          <span className="text-xs text-[var(--muted)]">
            {isConcept ? "01 / CONCEPT" : "02 / DEVELOPMENT"}
          </span>
        </div>

        <div className="relative z-10">
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            NUELLY — SELECTED WORK
          </p>

          <h2 className="max-w-md text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            {project.name}
            <span className="text-[var(--blue)]">.</span>
          </h2>
        </div>

        <span className="absolute -bottom-12 -right-3 select-none text-[150px] font-black leading-none tracking-tighter text-[var(--foreground)]/[0.035] sm:text-[180px]">
          {project.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
            {project.category}
          </span>

          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
              isConcept
                ? "border-[var(--border)] text-[var(--muted)]"
                : "border-[var(--blue)]/30 text-[var(--blue)]"
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="flex-1 text-sm leading-7 text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mt-7 border-t border-[var(--border)] pt-5">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[var(--border)] px-3 py-1.5 text-[11px] text-[var(--foreground)]"
              >
                {technology}
              </span>
            ))}
          </div>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] transition-colors hover:opacity-70"
            >
              View GitHub repository
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <p className="mt-6 text-xs text-[var(--muted)]">
              {isConcept
                ? "Independent website concept"
                : "Development project"}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const developmentProjects = projects.filter(
    (project) => project.type === "real"
  );

  const conceptProjects = projects.filter(
    (project) => project.type === "concept"
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
      <section className="px-6 pb-20 pt-28 sm:pt-36 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-[var(--blue)]" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              My selected work
            </p>
          </div>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Building ideas into
            <span className="block text-[var(--blue)]">
              digital experiences.
            </span>
          </h1>

          <div className="mt-12 grid gap-10 border-t border-[var(--border)] pt-8 lg:grid-cols-[1fr_0.65fr] lg:gap-20">
            <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              A selection of development projects and website concepts
              reflecting my approach to building useful, responsive and
              well-structured digital experiences.
            </p>

            <div className="grid grid-cols-3 gap-5">
              <div>
                <p className="text-3xl font-semibold tabular-nums sm:text-4xl">
                  06
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-[var(--muted)] sm:text-xs">
                  Projects
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold tabular-nums sm:text-4xl">
                  03
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-[var(--muted)] sm:text-xs">
                  Development
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold tabular-nums sm:text-4xl">
                  03
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-[var(--muted)] sm:text-xs">
                  Concepts
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development projects */}
      <section className="border-y border-[var(--border)] bg-[var(--surface-light)]/40 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
              01 — Development work
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Projects in progress.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              Websites and application projects I have worked on, including
              prototypes and projects currently under development.
            </p>
          </div>

          <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {developmentProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Concept projects */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
              02 — Creative exploration
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Website concepts.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              Independent design and development concepts exploring how
              different industries can present their services online.
            </p>
          </div>

          <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {conceptProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 pb-24 pt-8 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-7 py-14 sm:px-12 sm:py-20">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
            Have something in mind?
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Let's build something meaningful.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
            I'm interested in opportunities to contribute to meaningful
            web projects, collaborate with teams and continue growing as a
            developer.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--blue)] px-7 py-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-80"
          >
            Get in touch
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="text-xl font-black tracking-[-0.06em]"
          >
            NUELLY<span className="text-[var(--blue)]">.</span>
          </Link>

          <p className="text-xs text-[var(--muted)]">
            © 2026 NUELLY. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--blue)]"
          >
            Back to Home ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}
