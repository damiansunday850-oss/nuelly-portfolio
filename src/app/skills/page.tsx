
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Skills | NUELLY — Junior Web Developer",
  description:
    "Explore the web development technologies, tools and practical skills of Sunday Emmanuel Emmanuel.",
  alternates: {
    canonical: "/skills",
  },
};

const skillGroups = [
  {
    number: "01",
    category: "Frontend Development",
    description:
      "Building responsive, accessible and engaging interfaces that work across different screen sizes.",
    skills: [
      { name: "HTML", detail: "Semantic structure and accessible page foundations." },
      { name: "CSS", detail: "Layouts, styling, responsive design and visual presentation." },
      { name: "JavaScript", detail: "Interactive interfaces and application functionality." },
      { name: "React", detail: "Reusable components and component-based interfaces." },
      { name: "Next.js", detail: "Modern React applications and web development." },
      { name: "Tailwind CSS", detail: "Utility-first styling and consistent design systems." },
    ],
  },
  {
    number: "02",
    category: "Backend & Database",
    description:
      "Developing my understanding of application logic, data management and backend systems.",
    skills: [
      { name: "TypeScript", detail: "Structured JavaScript development with static typing." },
      { name: "Supabase", detail: "Backend services, authentication and database integration." },
      { name: "PostgreSQL", detail: "Relational database concepts and data management." },
    ],
  },
  {
    number: "03",
    category: "Development Tools",
    description:
      "Using development tools to organize projects, write code and manage development workflows.",
    skills: [
      { name: "Git", detail: "Version control and tracking development changes." },
      { name: "GitHub", detail: "Repository management and collaborative workflows." },
      { name: "Visual Studio Code", detail: "Code editing, debugging and project development." },
    ],
  },
];

const developmentFocus = [
  "Building complete web applications",
  "Connecting frontend interfaces to databases",
  "Developing authentication systems",
  "Creating responsive user experiences",
  "Improving application structure and maintainability",
  "Learning through practical project development",
];

const principles = [
  {
    number: "01",
    title: "Understand",
    description:
      "Build a clear foundation before choosing how to solve a problem.",
  },
  {
    number: "02",
    title: "Apply",
    description:
      "Turn concepts into practical features and working projects.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "Review the result, identify weaknesses and refine the implementation.",
  },
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <style>{`
        .skills-card {
          transition: transform 250ms ease, border-color 250ms ease,
            background-color 250ms ease;
        }

        .skills-card:hover {
          transform: translateY(-5px);
          border-color: var(--blue);
        }

        .skills-tag {
          transition: border-color 200ms ease, background-color 200ms ease;
        }

        .skills-tag:hover {
          border-color: var(--blue);
          background: var(--blue-glow);
        }

        .skills-orbit {
          animation: skills-spin 30s linear infinite;
        }

        .skills-glow {
          animation: skills-float 12s ease-in-out infinite alternate;
        }

        @keyframes skills-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes skills-float {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-25px, 25px, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-card,
          .skills-tag,
          .skills-orbit,
          .skills-glow {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl overflow-hidden px-6 pb-24 pt-24 lg:px-10 lg:pb-32 lg:pt-32">
        <div className="skills-glow pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[var(--blue-glow-strong)] blur-[120px]" />

        <div className="relative max-w-4xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--blue)]" />
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--blue)]">
              Technical Skills
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
            Skills built
            <br />
            through <span className="text-[var(--blue)]">creation.</span>
          </h1>

          <p className="mt-9 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            The technologies, tools and development practices I work with
            to turn ideas into functional digital experiences. My approach
            combines structured problem-solving, practical learning and a
            continuous commitment to improving my craft.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#technical-skills"
              className="rounded-full bg-[var(--blue)] px-7 py-4 text-sm font-bold text-[var(--background)] transition-opacity hover:opacity-80"
            >
              Explore my skills ↓
            </Link>

            <Link
              href="/projects"
              className="rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
            >
              View projects ↗
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
          <div>
            <p className="text-3xl font-semibold text-[var(--blue)]">03</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Skill categories
            </p>
          </div>

          <div>
            <p className="text-3xl font-semibold text-[var(--blue)]">12</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Technologies and tools
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-3xl font-semibold text-[var(--blue)]">∞</p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Room to keep growing
            </p>
          </div>
        </div>
      </section>

      <div className="h-px w-full bg-[var(--border)]" />

      {/* TECHNICAL SKILLS */}
      <section
        id="technical-skills"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
            01 / Technical capabilities
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            The tools behind{" "}
            <span className="text-[var(--blue)]">the work.</span>
          </h2>

          <p className="mt-6 leading-8 text-[var(--muted)]">
            My development toolkit is organized around the different parts
            of building and maintaining modern web applications.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <article
              key={group.number}
              className={`skills-card rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9 ${
                index === 2 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-xs tracking-[0.2em] text-[var(--muted)]">
                    {group.number} / CATEGORY
                  </p>

                  <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
                    {group.category}
                  </h3>
                </div>

                <span className="text-3xl text-[var(--blue)]">
                  {index === 0 ? "◈" : index === 1 ? "⌘" : "↗"}
                </span>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                {group.description}
              </p>

              <div
                className={`mt-8 grid gap-3 ${
                  index === 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                }`}
              >
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skills-tag rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4"
                  >
                    <h4 className="font-semibold text-[var(--blue)]">
                      {skill.name}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 border-t border-[var(--border)] pt-6 text-xs leading-6 text-[var(--muted)]">
          These technologies represent my current working toolkit.
          My experience and proficiency continue to develop through
          practical implementation and project work.
        </p>
      </section>

      {/* DEVELOPMENT FOCUS */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
              02 / Continuous development
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Beyond knowing tools.{" "}
              <span className="text-[var(--blue)]">Building with them.</span>
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-[var(--muted)]">
              Technology is useful when it solves a real problem. I focus
              on applying what I learn through practical projects, improving
              how I structure applications and understanding how different
              parts of a product work together.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {developmentFocus.map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 transition-colors hover:border-[var(--blue)]"
              >
                <span className="mt-0.5 text-sm font-semibold text-[var(--blue)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-sm leading-7 text-[var(--foreground)]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PHILOSOPHY */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
              03 / My approach
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              Learn. Apply.{" "}
              <span className="text-[var(--blue)]">Improve.</span>
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-8 text-[var(--muted)] sm:text-base">
            <p>
              I believe strong development skills are built through
              understanding fundamentals, applying knowledge and learning
              from the challenges that come with real implementation.
            </p>

            <p>
              Rather than treating technologies as isolated tools, I am
              working towards understanding how interfaces, application
              logic, databases and deployment fit together to form complete
              digital products.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {principles.map((item) => (
            <article
              key={item.number}
              className="skills-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7"
            >
              <p className="text-xs tracking-[0.2em] text-[var(--blue)]">
                {item.number}
              </p>

              <h3 className="mt-5 text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] px-7 py-16 text-center sm:px-14 sm:py-24">
          <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[var(--blue-glow-strong)] blur-[90px]" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--blue)]">
              Let's create something meaningful
            </p>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Skills mean more when they create{" "}
              <span className="text-[var(--blue)]">real value.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-[var(--muted)]">
              Explore the projects I am building or get in touch to discuss
              a website or digital product.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/projects"
                className="rounded-full bg-[var(--blue)] px-7 py-4 text-sm font-bold text-[var(--background)] transition-opacity hover:opacity-80"
              >
                Explore projects
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
              >
                Contact me
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
