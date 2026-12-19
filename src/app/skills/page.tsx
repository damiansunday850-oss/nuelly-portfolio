import Link from "next/link";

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
      { name: "Next.js", detail: "Modern React applications and full-stack web development." },
      { name: "Tailwind CSS", detail: "Utility-first styling and consistent design systems." },
    ],
  },
  {
    number: "02",
    category: "Backend & Database",
    description:
      "Working with application logic, data management and the systems that support modern web experiences.",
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
      "Using development tools to organize projects, write code and manage the development workflow.",
    skills: [
      { name: "Git", detail: "Version control and tracking development changes." },
      { name: "GitHub", detail: "Repository management and collaborative development workflows." },
      { name: "Visual Studio Code", detail: "Code editing, debugging and project development." },
    ],
  },
];

const developmentFocus = [
  "Building complete full-stack applications",
  "Connecting frontend interfaces to databases",
  "Developing secure authentication systems",
  "Creating responsive and accessible experiences",
  "Improving application structure and maintainability",
  "Learning through practical project development",
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090D0C] text-[#F4F7F4]">
      <style>{`
        .skills-page {
          --skill-emerald: #00C896;
          --skill-mint: #A5FFE3;
          --skill-muted: #98A8A0;
        }

        .skills-glow {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 999px;
          filter: blur(110px);
          opacity: 0.12;
          pointer-events: none;
          animation: skillsFloat 12s ease-in-out infinite alternate;
        }

        .skills-glow-one {
          top: 100px;
          right: -150px;
          background: #00C896;
        }

        .skills-glow-two {
          top: 900px;
          left: -180px;
          background: #A5FFE3;
          animation-delay: -5s;
        }

        .skills-grid {
          background-image:
            linear-gradient(rgba(165,255,227,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(165,255,227,.025) 1px, transparent 1px);
          background-size: 58px 58px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
          pointer-events: none;
        }

        .skill-card {
          border: 1px solid rgba(165,255,227,.11);
          background: linear-gradient(145deg, rgba(20,34,30,.8), rgba(12,19,16,.82));
          transition: transform .35s ease, border-color .35s ease, background .35s ease;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          border-color: rgba(0,200,150,.48);
          background: linear-gradient(145deg, rgba(20,42,34,.95), rgba(12,19,16,.95));
        }

        .skill-number {
          color: rgba(165,255,227,.55);
          font-variant-numeric: tabular-nums;
        }

        .skill-tag {
          border: 1px solid rgba(165,255,227,.13);
          background: rgba(165,255,227,.035);
          transition: border-color .25s ease, background .25s ease, transform .25s ease;
        }

        .skill-tag:hover {
          border-color: rgba(0,200,150,.55);
          background: rgba(0,200,150,.08);
          transform: translateY(-2px);
        }

        .skills-line {
          background: linear-gradient(90deg, transparent, #00C896, transparent);
          opacity: .55;
        }

        .skills-orbit {
          animation: skillsSpin 30s linear infinite;
        }

        .skills-reveal {
          animation: skillsReveal .8s ease both;
        }

        .skills-delay-one { animation-delay: .12s; }
        .skills-delay-two { animation-delay: .24s; }
        .skills-delay-three { animation-delay: .36s; }

        @keyframes skillsFloat {
          from { transform: translate3d(0,0,0) scale(1); }
          to { transform: translate3d(-25px,35px,0) scale(1.12); }
        }

        @keyframes skillsSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes skillsReveal {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-page *,
          .skills-page *::before,
          .skills-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="skills-page relative isolate">
        <div className="skills-glow skills-glow-one" />
        <div className="skills-glow skills-glow-two" />
        <div className="skills-grid absolute inset-0 -z-10" />

        {/* Hero */}
        <section className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 lg:px-10 lg:pb-36 lg:pt-36">
          <div className="absolute right-10 top-24 hidden h-64 w-64 items-center justify-center rounded-full border border-[#A5FFE3]/10 md:flex">
            <div className="skills-orbit absolute inset-5 rounded-full border border-dashed border-[#00C896]/30" />
            <div className="h-24 w-24 rounded-full bg-[#00C896]/10 blur-2xl" />
            <span className="absolute text-4xl font-light text-[#A5FFE3]/70">{"</>"}</span>
          </div>

          <div className="skills-reveal max-w-4xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00C896]" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#A5FFE3]">
                My Technical Arsenal
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Skills built
              <br />
              through <span className="text-[#00C896]">creation.</span>
            </h1>

            <p className="mt-9 max-w-2xl text-base leading-8 text-[#98A8A0] sm:text-lg">
              The technologies, tools and development practices I work with
              to turn ideas into functional digital experiences. My approach
              combines structured problem-solving, practical learning and a
              continuous commitment to improving my craft.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#technical-skills"
                className="rounded-full bg-[#00C896] px-7 py-4 text-sm font-bold text-[#090D0C] transition hover:bg-[#A5FFE3]"
              >
                EXPLORE MY SKILLS <span className="ml-2">↓</span>
              </Link>
              <Link
                href="/projects"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#00C896]/60 hover:text-[#A5FFE3]"
              >
                VIEW PROJECTS
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold text-[#A5FFE3]">03</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#98A8A0]">Skill categories</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-[#A5FFE3]">12</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#98A8A0]">Listed technologies & tools</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-3xl font-semibold text-[#A5FFE3]">∞</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#98A8A0]">Room to keep growing</p>
            </div>
          </div>
        </section>

        <div className="skills-line h-px w-full" />

        {/* Technical skills */}
        <section id="technical-skills" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="mb-16 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
              01 / Technical capabilities
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              The tools behind <span className="text-[#00C896]">the work.</span>
            </h2>
            <p className="mt-6 leading-8 text-[#98A8A0]">
              My development toolkit is organized around the different parts
              of building and maintaining modern web applications.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {skillGroups.map((group, index) => (
              <article
                key={group.number}
                className={`skill-card skills-reveal rounded-3xl p-7 sm:p-9 ${
                  index === 2 ? "lg:col-span-2" : ""
                } ${
                  index === 1 ? "skills-delay-one" : ""
                } ${
                  index === 2 ? "skills-delay-two" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="skill-number text-xs tracking-[0.2em]">{group.number} / CATEGORY</p>
                    <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">{group.category}</h3>
                  </div>
                  <span className="text-3xl text-[#00C896]/60">
                    {index === 0 ? "◈" : index === 1 ? "⌘" : "↗"}
                  </span>
                </div>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#98A8A0]">
                  {group.description}
                </p>

                <div className={`mt-8 grid gap-3 ${
                  index === 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                }`}>
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="skill-tag rounded-2xl p-4">
                      <h4 className="font-semibold text-[#A5FFE3]">{skill.name}</h4>
                      <p className="mt-2 text-xs leading-6 text-[#98A8A0]">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Development focus */}
        <section className="relative border-y border-white/[0.07] bg-[#14221E]/35">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-2 lg:px-10 lg:py-36">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                02 / Continuous development
              </p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Beyond knowing tools. <span className="text-[#00C896]">Building with them.</span>
              </h2>
              <p className="mt-7 max-w-xl leading-8 text-[#98A8A0]">
                Technology is useful when it solves a real problem. I focus on
                applying what I learn through practical projects, improving
                the way I structure applications and understanding how the
                different parts of a product work together.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {developmentFocus.map((item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#090D0C]/50 p-5 transition hover:border-[#00C896]/40"
                >
                  <span className="mt-0.5 text-sm font-semibold text-[#00C896]">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-7 text-[#D5DED9]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                03 / My approach
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                Learn. Apply. <span className="text-[#00C896]">Improve.</span>
              </h2>
            </div>

            <div className="space-y-6 text-sm leading-8 text-[#98A8A0] sm:text-base">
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
            {[
              {
                number: "01",
                title: "Understand",
                description: "Build a clear foundation before choosing how to solve a problem.",
              },
              {
                number: "02",
                title: "Apply",
                description: "Turn concepts into practical features and working projects.",
              },
              {
                number: "03",
                title: "Improve",
                description: "Review the result, identify weaknesses and refine the implementation.",
              },
            ].map((item) => (
              <div key={item.number} className="border-t border-[#00C896]/40 pt-6">
                <p className="text-xs tracking-[0.2em] text-[#00C896]">{item.number}</p>
                <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#98A8A0]">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-28 lg:px-10 lg:pb-36">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#00C896]/20 bg-gradient-to-br from-[#14221E] to-[#0C1411] px-7 py-16 text-center sm:px-14 sm:py-24">
            <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[#00C896]/10 blur-[90px]" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A5FFE3]">
                Let&apos;s create something meaningful
              </p>
              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                Skills mean more when they create <span className="text-[#00C896]">real value.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl leading-8 text-[#98A8A0]">
                Explore the projects I am building or get in touch to discuss
                a website or digital product.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  href="/projects"
                  className="rounded-full bg-[#00C896] px-7 py-4 text-sm font-bold text-[#090D0C] transition hover:bg-[#A5FFE3]"
                >
                  EXPLORE PROJECTS
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-[#00C896] hover:text-[#A5FFE3]"
                >
                  CONTACT ME
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] px-6 py-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-[#98A8A0] sm:flex-row sm:items-center">
            <Link href="/" className="text-xl font-black tracking-[0.16em] text-white">
              NUELLY<span className="text-[#00C896]">.</span>
            </Link>
            <p>Building thoughtful digital experiences.</p>
            <span>© 2026 NUELLY. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </main>
  );
}