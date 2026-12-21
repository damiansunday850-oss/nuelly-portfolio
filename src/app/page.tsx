
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NUELLY | Junior Web Developer",
  description:
    "I'm Sunday Emmanuel Emmanuel, a Junior Web Developer working with React, Next.js and TypeScript to build modern, responsive web experiences.",
  alternates: {
    canonical: "/",
  },
};

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive websites built with performance, usability and scalability in mind.",
    tag: "Development",
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Responsive user interfaces built with React, Next.js and modern frontend technologies.",
    tag: "Frontend",
  },
  {
    number: "03",
    title: "Database Integration",
    description:
      "Learning and implementing structured data systems and backend integrations.",
    tag: "Backend",
  },
];

const skillGroups = [
  {
    level: "Advanced",
    description: "Core web foundations",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    level: "Intermediate",
    description: "Frontend development",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    level: "Beginner",
    description: "Backend and data technologies",
    skills: ["TypeScript", "Supabase", "PostgreSQL"],
  },
];

const strengths = [
  {
    number: "01",
    title: "Creative Problem Solving",
    description:
      "Approaching development challenges with curiosity, logic and practical thinking.",
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "Paying attention to the small decisions that contribute to a polished digital experience.",
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Exploring modern tools and improving through practical development work.",
  },
  {
    number: "04",
    title: "Structured Development",
    description:
      "Breaking ideas into manageable stages and building solutions with clarity and purpose.",
  },
  {
    number: "05",
    title: "Responsive Design",
    description:
      "Considering how websites and applications should work across different screen sizes.",
  },
  {
    number: "06",
    title: "Adaptability",
    description:
      "Staying open to feedback and better ways to solve technical problems.",
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/nuelly.vibes/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61591611628238",
  },
  {
    label: "X",
    href: "https://x.com/Nuelly6rr",
  },
  {
    label: "Email",
    href: "mailto:damiansunday850@gmail.com",
  },
];

function MovingTicker() {
  const items = [
    "WEB DEVELOPMENT",
    "✳",
    "FRONTEND ENGINEERING",
    "✳",
    "REACT & NEXT.JS",
    "✳",
    "DIGITAL EXPERIENCES",
    "✳",
    "RESPONSIVE DESIGN",
    "✳",
  ];

  return (
    <section className="ticker-section overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-6">
      <div className="ticker-track">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="ticker-group"
            aria-hidden={group === 1}
          >
            {items.map((item, index) => (
              <span
                key={`${group}-${index}`}
                className={item === "✳" ? "ticker-symbol" : ""}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .ticker-track {
          display: flex;
          width: max-content;
          animation: nuelly-marquee 32s linear infinite;
        }

        .ticker-group {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          gap: 3rem;
          padding-right: 3rem;
          white-space: nowrap;
        }

        .ticker-group span {
          color: var(--foreground);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
        }

        .ticker-group .ticker-symbol {
          color: var(--blue);
          font-size: 1rem;
        }

        @keyframes nuelly-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .ticker-section:hover .ticker-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .ticker-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <style>{`
        .hero-orb {
          animation: nuelly-float 14s ease-in-out infinite alternate;
        }

        @keyframes nuelly-float {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(-35px, 25px, 0) scale(1.12); }
        }

        .skill-card,
        .strength-card,
        .service-card {
          transition: transform 250ms ease, border-color 250ms ease,
            background-color 250ms ease;
        }

        .skill-card:hover,
        .strength-card:hover,
        .service-card:hover {
          transform: translateY(-5px);
          border-color: var(--blue);
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-orb {
            animation: none;
          }

          .skill-card,
          .strength-card,
          .service-card {
            transition: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative mx-auto flex min-h-[680px] max-w-7xl flex-col justify-center overflow-hidden px-6 py-24 lg:min-h-[760px] lg:px-10">
        <div className="hero-orb pointer-events-none absolute right-[-180px] top-10 h-[500px] w-[500px] rounded-full bg-[var(--blue-glow)] blur-[140px]" />

        <div className="relative z-10 max-w-5xl">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--blue)]" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              Junior Web Developer
            </p>
          </div>

          <h1 className="text-6xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[110px]">
            Building
            <br />
            <span className="text-[var(--blue)]">digital</span> experiences.
          </h1>

          <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-[var(--muted)] md:text-lg">
              I'm Sunday Emmanuel Emmanuel, a Junior Web Developer
              working with React, Next.js and modern web technologies
              to build thoughtful, responsive digital experiences.
            </p>

            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-4 border-b border-[var(--blue)] pb-3 text-sm font-semibold text-[var(--blue)] transition-colors hover:text-[var(--foreground)]"
            >
              Explore my work
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 hidden text-right lg:block">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
            Portfolio
          </p>
          <p className="mt-2 text-sm text-[var(--blue)]">
            2026 — Beyond
          </p>
        </div>
      </section>

      <MovingTicker />

      {/* ABOUT */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center lg:px-10 lg:py-32">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              01 / A little about me
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Technology meets
              <span className="text-[var(--blue)]"> creativity.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[var(--muted)]">
              I approach web development as more than writing code.
              It involves understanding problems, designing useful
              solutions and bringing ideas to life through technology.
            </p>

            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              My interests include frontend development, web
              applications, database systems and digital product
              experiences. I continue to develop my skills through
              practical projects and consistent learning.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-[var(--blue)] hover:text-[var(--foreground)]"
            >
              Discover my story
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              02 / Technical skills
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Tools of my
              <span className="text-[var(--blue)]"> trade.</span>
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-8 text-[var(--muted)] md:justify-self-end">
            Technologies and tools I work with as I develop my
            understanding of modern web development.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.level}
              className="skill-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] text-[var(--muted)]">
                  0{index + 1}
                </span>

                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--blue)]">
                  {group.level}
                </span>
              </div>

              <h3 className="mt-12 text-2xl font-semibold">
                {group.description}
              </h3>

              <div className="mt-7 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--muted)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-6 text-[var(--muted)]">
            Skill levels are self-assessments of my current working
            ability and will develop as I gain more practical experience.
          </p>

          <Link
            href="/skills"
            className="shrink-0 text-sm font-semibold text-[var(--blue)] hover:text-[var(--foreground)]"
          >
            Explore all skills ↗
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[var(--surface)]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
                03 / What I do
              </p>

              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Areas of <span className="text-[var(--blue)]">focus.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
              Building practical digital experiences around
              functionality, thoughtful design and modern technology.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="service-card group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--blue)]">
                    {service.number}
                  </span>

                  <span className="text-xs text-[var(--muted)]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-16 text-2xl font-semibold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  {service.description}
                </p>

                <div className="mt-10 text-xl text-[var(--blue)] transition-transform duration-300 group-hover:translate-x-2">
                  ↗
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-right">
            <Link
              href="/services"
              className="text-sm text-[var(--blue)] hover:text-[var(--foreground)]"
            >
              View all services ↗
            </Link>
          </div>
        </div>
      </section>

      {/* STRENGTHS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              04 / Beyond the code
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Professional
              <span className="text-[var(--blue)]"> strengths.</span>
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-8 text-[var(--muted)] md:justify-self-end">
            Good development involves more than technical knowledge.
            These are the qualities I bring to my approach to projects
            and challenges.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((strength) => (
            <article
              key={strength.number}
              className="strength-card rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7"
            >
              <span className="text-sm font-medium text-[var(--blue)]">
                {strength.number}
              </span>

              <h3 className="mt-9 text-xl font-semibold tracking-tight">
                {strength.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {strength.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] px-6 py-28 lg:px-10 lg:py-36">
        <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[var(--blue-glow)] blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--blue)]">
              05 / Let's connect
            </p>

            <h2 className="text-5xl font-semibold leading-tight tracking-[-0.05em] md:text-7xl">
              Have something
              <br />
              <span className="text-[var(--blue)]">in mind?</span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)]">
              I'm open to meaningful conversations, interesting ideas
              and opportunities to contribute to useful digital
              experiences. Let's connect.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-4 rounded-full bg-[var(--blue)] px-8 py-4 text-sm font-bold text-[var(--background)] transition-opacity hover:opacity-80"
            >
              Get in touch
              <span>↗</span>
            </Link>
          </div>

          <div className="border-t border-[var(--border)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
              Find me online
            </p>

            <div className="flex flex-wrap gap-4">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  title={label}
                  className="flex h-12 items-center justify-center rounded-full border border-[var(--border)] px-5 text-sm text-[var(--muted)] transition-all hover:border-[var(--blue)] hover:text-[var(--blue)]"
                >
                  {label}
                </a>
              ))}
            </div>

            <p className="mt-8 text-sm leading-7 text-[var(--muted)]">
              Prefer a direct conversation? Visit the contact page
              to send an enquiry.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] hover:text-[var(--foreground)]"
            >
              Contact page
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 md:items-center lg:px-10">
          <div>
            <Link
              href="/"
              className="text-2xl font-black tracking-tight"
            >
              NUELLY<span className="text-[var(--blue)]">.</span>
            </Link>

            <p className="mt-2 text-xs text-[var(--muted)]">
              Junior Web Developer
            </p>
          </div>

          <div className="flex items-center gap-6 md:justify-center">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={label}
                title={label}
                className="text-xs text-[var(--muted)] transition-colors hover:text-[var(--blue)]"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="md:text-right">
            <p className="text-xs text-[var(--muted)]">
              © 2026 Nuelly. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
