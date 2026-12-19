
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NUELLY | Full-Stack Web Developer",
  description:
    "I'm Sunday Emmanuel Emmanuel, a Full-Stack Web Developer building modern, responsive websites and digital experiences with Next.js, React and modern web technologies.",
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
    title: "Full-Stack Solutions",
    description:
      "Complete web applications connecting intuitive interfaces with reliable backend systems.",
    tag: "Engineering",
  },
  {
    number: "03",
    title: "Database Integration",
    description:
      "Structured data systems, authentication and backend integrations for modern applications.",
    tag: "Backend",
  },
];

const skillGroups = [
  {
    level: "Advanced",
    description: "Core web foundations",
    skills: ["HTML", "CSS", "JavaScript"],
    accent: "text-[#A5FFE3]",
    border: "border-[#00C896]/35",
  },
  {
    level: "Intermediate",
    description: "Frontend development",
    skills: ["React", "Next.js", "Tailwind CSS"],
    accent: "text-[#A5FFE3]",
    border: "border-[#A5FFE3]/20",
  },
  {
    level: "Beginner",
    description: "Backend and data technologies",
    skills: ["TypeScript", "Supabase", "PostgreSQL"],
    accent: "text-[#98A8A0]",
    border: "border-white/[0.10]",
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
      "Exploring modern tools, improving existing knowledge and developing through practical work.",
  },
  {
    number: "04",
    title: "Structured Development",
    description:
      "Breaking ideas into manageable stages and building solutions with clarity and purpose.",
  },
  {
    number: "05",
    title: "Responsive Design Thinking",
    description:
      "Considering how websites and applications should work across different screen sizes.",
  },
  {
    number: "06",
    title: "Adaptability",
    description:
      "Staying open to new approaches, feedback and better ways to solve technical problems.",
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/nuelly.vibes/",
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61591611628238",
    Icon: FacebookIcon,
  },
  {
    label: "X",
    href: "https://x.com/Nuelly6rr",
    Icon: XIcon,
  },
  {
    label: "Email",
    href: "mailto:damiansunday850@gmail.com",
    Icon: MailIcon,
  },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.1L5.7 22H2.5l7.3-8.4L2 2h6.5l4.5 6.5L18.9 2Zm-1.1 17.9h1.7L7.5 4H5.7l12.1 15.9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function MovingTicker() {
  const items = [
    "WEB DEVELOPMENT",
    "✳",
    "FRONTEND ENGINEERING",
    "✳",
    "BACKEND SYSTEMS",
    "✳",
    "DIGITAL EXPERIENCES",
    "✳",
    "DATABASE INTEGRATION",
    "✳",
  ];

  return (
    <section className="ticker-section overflow-hidden border-y border-[#00C896]/15 bg-[#101714] py-6">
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
    </section>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#090D0C] text-[#F4F7F4]">
      <style>{`
        .hero-orb {
          will-change: transform, opacity;
        }

        .hero-orb-one {
          animation: nuelly-float-one 12s ease-in-out infinite alternate;
        }

        .hero-orb-two {
          animation: nuelly-float-two 16s ease-in-out infinite alternate;
        }

        @keyframes nuelly-float-one {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.65;
          }
          50% {
            transform: translate3d(-55px, 35px, 0) scale(1.12);
            opacity: 1;
          }
          100% {
            transform: translate3d(35px, -25px, 0) scale(0.95);
            opacity: 0.7;
          }
        }

        @keyframes nuelly-float-two {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(45px, -35px, 0) scale(1.15);
          }
          100% {
            transform: translate3d(-35px, 25px, 0) scale(0.95);
          }
        }

        .ticker-track {
          display: flex;
          width: max-content;
          animation: nuelly-marquee 32s linear infinite;
          will-change: transform;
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
          color: #A5FFE3;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.22em;
        }

        .ticker-group .ticker-symbol {
          color: #00C896;
          font-size: 1rem;
        }

        @keyframes nuelly-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .ticker-section:hover .ticker-track {
          animation-play-state: paused;
        }

        .skill-card,
        .strength-card {
          transition:
            transform 350ms ease,
            border-color 350ms ease,
            background-color 350ms ease;
        }

        .skill-card:hover,
        .strength-card:hover {
          transform: translateY(-5px);
          border-color: rgba(0, 200, 150, 0.5);
          background-color: #14221E;
        }

        .skill-chip {
          transition:
            color 250ms ease,
            border-color 250ms ease,
            background-color 250ms ease;
        }

        .skill-chip:hover {
          color: #A5FFE3;
          border-color: rgba(0, 200, 150, 0.55);
          background-color: rgba(0, 200, 150, 0.08);
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-orb,
          .ticker-track {
            animation: none !important;
          }

          .skill-card,
          .strength-card,
          .skill-chip {
            transition: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative mx-auto flex min-h-[720px] max-w-7xl flex-col justify-center px-6 py-28 lg:min-h-[820px] lg:px-10">
        <div className="hero-orb hero-orb-one pointer-events-none absolute right-[-180px] top-10 h-[550px] w-[550px] rounded-full bg-[#00C896]/10 blur-[150px]" />

        <div className="hero-orb hero-orb-two pointer-events-none absolute bottom-0 left-[-200px] h-[400px] w-[400px] rounded-full bg-[#00C896]/[0.06] blur-[130px]" />

        <div className="relative z-10 max-w-5xl">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-10 bg-[#00C896]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#A5FFE3]">
              Independent Developer · Digital Creator
            </p>
          </div>

          <h1 className="text-6xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[110px]">
            Building
            <br />
            <span className="text-[#A5FFE3]">digital</span> experiences.
          </h1>

          <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-[#98A8A0] md:text-lg">
              I'm Sunday Emmanuel Emmanuel, a Full-Stack Web Developer
              focused on creating thoughtful digital experiences through
              modern web technologies, creative thinking and purposeful design.
            </p>

            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-4 border-b border-[#00C896]/50 pb-3 text-sm font-semibold text-[#A5FFE3] transition-colors hover:border-[#A5FFE3] hover:text-white"
            >
              Explore my work
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 hidden text-right lg:block">
          <p className="text-xs uppercase tracking-[0.3em] text-[#64756C]">
            Portfolio
          </p>
          <p className="mt-2 text-sm text-[#A5FFE3]">2026 — Beyond</p>
        </div>
      </section>

      {/* MOVING TEXT STRIP */}
      <MovingTicker />

      {/* INTRODUCTION */}
      <section className="border-y border-white/[0.07] bg-[#101714]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center lg:px-10 lg:py-32">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#00C896]">
              01 / A little about me
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Technology meets
              <span className="text-[#A5FFE3]"> creativity.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#98A8A0]">
              I approach web development as more than writing code. It's
              about understanding problems, designing useful solutions and
              bringing ideas to life through technology.
            </p>

            <p className="mt-5 text-base leading-8 text-[#98A8A0]">
              My interests span frontend development, backend engineering,
              database systems and digital product experiences. I'm
              continuously learning, experimenting and improving my craft.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-[#A5FFE3] transition-colors hover:text-white"
            >
              Discover my story
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* EXPERTISE & SKILLS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#00C896]">
              02 / Technical arsenal
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Expertise &
              <span className="text-[#A5FFE3]"> skills.</span>
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-8 text-[#98A8A0] md:justify-self-end">
            The technologies and tools I work with as I build my
            understanding of modern web development, from frontend
            foundations to backend systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.level}
              className={`skill-card rounded-2xl border ${group.border} bg-[#101714] p-7 md:p-8`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] text-[#64756C]">
                  0{index + 1}
                </span>

                <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${group.accent}`}>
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
                    className="skill-chip rounded-full border border-white/[0.10] px-4 py-2.5 text-sm text-[#A5B3AC]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-6 text-[#64756C]">
            Skill levels are self-assessments of my current working ability
            and will develop as I gain more practical experience.
          </p>

          <Link
            href="/skills"
            className="shrink-0 text-sm font-semibold text-[#A5FFE3] transition-colors hover:text-white"
          >
            Explore all skills ↗
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#101714]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#00C896]">
                03 / What I do
              </p>

              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Areas of <span className="text-[#A5FFE3]">focus.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#98A8A0]">
              Practical digital solutions built around functionality,
              thoughtful design and modern technology.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden border border-white/[0.08] bg-[#090D0C] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#00C896]/50 hover:bg-[#14221E]"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#00C896]/0 blur-[70px] transition-colors duration-500 group-hover:bg-[#00C896]/15" />

                <div className="relative flex items-center justify-between">
                  <span className="text-sm text-[#00C896]">
                    {service.number}
                  </span>

                  <span className="text-xs text-[#64756C]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="relative mt-16 text-2xl font-semibold tracking-tight">
                  {service.title}
                </h3>

                <p className="relative mt-5 text-sm leading-7 text-[#98A8A0]">
                  {service.description}
                </p>

                <div className="relative mt-10 text-xl text-[#00C896] transition-transform duration-300 group-hover:translate-x-2">
                  ↗
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-right">
            <Link
              href="/services"
              className="text-sm text-[#A5FFE3] transition-colors hover:text-white"
            >
              View all services ↗
            </Link>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL STRENGTHS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#00C896]">
              04 / Beyond the code
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Professional
              <span className="text-[#A5FFE3]"> strengths.</span>
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-8 text-[#98A8A0] md:justify-self-end">
            Good development involves more than technical knowledge.
            These are the principles and personal qualities I bring
            to the way I approach projects and challenges.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((strength) => (
            <article
              key={strength.number}
              className="strength-card rounded-xl border border-white/[0.08] bg-[#101714] p-7"
            >
              <span className="text-sm font-medium text-[#00C896]">
                {strength.number}
              </span>

              <h3 className="mt-9 text-xl font-semibold tracking-tight">
                {strength.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#98A8A0]">
                {strength.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* LET'S CONNECT */}
      <section className="relative overflow-hidden border-y border-[#00C896]/15 bg-[#101714] px-6 py-28 lg:px-10 lg:py-36">
        <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#00C896]/10 blur-[140px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[400px] w-[400px] rounded-full bg-[#00C896]/[0.06] blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
              05 / Let's connect
            </p>

            <h2 className="text-5xl font-semibold leading-tight tracking-[-0.05em] md:text-7xl">
              Have something
              <br />
              <span className="text-[#A5FFE3]">in mind?</span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#98A8A0]">
              I'm open to meaningful conversations, interesting ideas
              and opportunities to build useful digital experiences.
              Let's connect and see what we can create.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-4 rounded-full bg-[#00C896] px-8 py-4 text-sm font-bold text-[#090D0C] transition-all duration-300 hover:bg-[#A5FFE3] hover:shadow-[0_0_35px_rgba(0,200,150,0.2)]"
            >
              Get in touch
              <span>↗</span>
            </Link>
          </div>

          <div className="border-t border-white/[0.10] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#64756C]">
              Find me online
            </p>

            <div className="flex flex-wrap gap-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  title={label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.12] text-[#A5B3AC] transition-all duration-300 hover:-translate-y-1 hover:border-[#00C896]/60 hover:bg-[#00C896]/10 hover:text-[#A5FFE3]"
                >
                  <Icon />
                </a>
              ))}
            </div>

            <p className="mt-8 text-sm leading-7 text-[#98A8A0]">
              Prefer a direct conversation? Visit the contact page
              to send an enquiry.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#A5FFE3] hover:text-white"
            >
              Contact page
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#070A09]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 md:items-center lg:px-10">
          <div>
            <Link
              href="/"
              className="text-2xl font-black tracking-tight"
            >
              NUELLY<span className="text-[#00C896]">.</span>
            </Link>

            <p className="mt-2 text-xs text-[#64756C]">
              Full-Stack Web Developer
            </p>
          </div>

          <div className="flex items-center gap-6 md:justify-center">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={label}
                title={label}
                className="text-[#98A8A0] transition-all duration-300 hover:-translate-y-1 hover:text-[#00C896]"
              >
                <Icon />
              </a>
            ))}
          </div>

          <div className="md:text-right">
            <p className="text-xs text-[#64756C]">
              © 2026 Nuelly. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
