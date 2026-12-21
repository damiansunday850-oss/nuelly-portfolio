
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me | NUELLY — Junior Web Developer",
  description:
    "Learn about Sunday Emmanuel Emmanuel, a Junior Web Developer interested in frontend development, creative problem-solving and building useful digital experiences.",
  alternates: {
    canonical: "/about",
  },
};

const journey = [
  {
    number: "01",
    title: "Where It All Began",
    paragraphs: [
      "My journey into technology started with an experience at an event that introduced me to possibilities I had not fully considered before. It sparked a curiosity that gradually grew into an interest in technology and digital development.",
      "I became interested in how websites were created, how different elements worked together and how an idea could become something people could interact with and use.",
    ],
  },
  {
    number: "02",
    title: "Discovering Web Development",
    paragraphs: [
      "As my interest developed, I started exploring web development and learning about the technologies behind modern websites.",
      "I discovered that building a website involves more than making something attractive. It requires logical thinking, creativity, problem-solving and an understanding of how different parts of a system communicate.",
      "I became particularly interested in the relationship between design and functionality. A good digital experience should be useful, accessible, responsive and easy to navigate.",
    ],
  },
  {
    number: "03",
    title: "Learning Through Building",
    paragraphs: [
      "I believe one of the most effective ways to understand technology is to work with it. I learn by experimenting, writing code and creating practical projects.",
      "My learning journey has involved frontend development, responsive design, programming languages and exploring the backend side of web applications.",
      "Some concepts take time to understand, and some errors require patience to solve. I see these challenges as opportunities to improve my approach and become more confident.",
    ],
  },
  {
    number: "04",
    title: "Where Creativity Meets Technology",
    paragraphs: [
      "Beyond web development, I also have an interest in graphic design. This creative background influences how I approach digital experiences.",
      "I pay attention to visual hierarchy, spacing, typography, colour combinations and the overall presentation of a product.",
      "I enjoy bringing both perspectives together: understanding how something should look and working towards making it function.",
    ],
  },
  {
    number: "05",
    title: "Growing as a Developer",
    paragraphs: [
      "My goal is to develop beyond the visual side of websites and understand more of the process involved in building digital products.",
      "I am working towards becoming a Full-Stack Web Developer. I want to strengthen my understanding of frontend interfaces, backend systems, databases, authentication and application development.",
      "I continue to explore modern technologies and improve my skills through practical projects. Learning is an ongoing process, and I intend to keep growing with the technology I work with.",
    ],
  },
  {
    number: "06",
    title: "My Vision",
    paragraphs: [
      "My long-term vision is to become a developer who can take an idea from its early stages and turn it into a functional and meaningful digital product.",
      "I want to build solutions that are visually appealing, reliable and practical. I am interested in projects that challenge my thinking and allow me to create real value.",
      "NUELLY represents my growth, creativity, technical interests and the direction I am working towards. I am still learning, still building and committed to improving with every project.",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Purpose before appearance",
    description:
      "A digital product should solve a real problem. Visual design should support its purpose.",
  },
  {
    number: "02",
    title: "Function meets creativity",
    description:
      "I value the relationship between thoughtful visual presentation and dependable functionality.",
  },
  {
    number: "03",
    title: "Progress through practice",
    description:
      "I approach development as a continuous process of learning, experimenting, building and improving.",
  },
];

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Supabase",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border)] px-6 py-28 lg:px-10 lg:py-40">
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[var(--blue-glow)] blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--blue)]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--blue)]">
              A little about me
            </p>
          </div>

          <h1 className="max-w-6xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[100px]">
            Behind the code.
            <br />
            <span className="text-[var(--blue)]">Beyond the screen.</span>
          </h1>

          <div className="mt-16 grid gap-10 border-t border-[var(--border)] pt-10 lg:grid-cols-[1fr_0.7fr] lg:gap-24">
            <p className="max-w-2xl text-2xl leading-relaxed text-[var(--foreground)] sm:text-3xl">
              I'm Sunday Emmanuel Emmanuel, a Junior Web Developer,
              creative thinker and someone passionate about turning
              ideas into digital experiences.
            </p>

            <div className="flex flex-col justify-between gap-8">
              <p className="leading-8 text-[var(--muted)]">
                My interests lie at the intersection of technology,
                design and problem-solving. I'm building my skills,
                exploring new possibilities and working towards
                becoming a Full-Stack Web Developer.
              </p>

              <div className="flex items-center gap-3 text-sm text-[var(--blue)]">
                <span className="h-2 w-2 rounded-full bg-[var(--blue)]" />
                Learning. Building. Evolving.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MY JOURNEY */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              The person behind NUELLY
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Every journey has a story.
            </h2>

            <p className="mt-7 max-w-sm leading-8 text-[var(--muted)]">
              This is mine. A continuous journey of curiosity,
              creativity, learning and the pursuit of meaningful
              digital work.
            </p>

            <div className="mt-10 hidden border-l border-[var(--blue)] pl-5 lg:block">
              <p className="text-sm text-[var(--muted)]">MY APPROACH</p>
              <p className="mt-2 text-lg text-[var(--blue)]">
                Stay curious. Keep creating.
              </p>
            </div>
          </div>

          <div className="space-y-16">
            {journey.map((item) => (
              <article
                key={item.number}
                className="border-b border-[var(--border)] pb-14 last:border-0 last:pb-0"
              >
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-sm font-medium text-[var(--blue)]">
                    {item.number}
                  </span>
                  <span className="h-px flex-1 bg-[var(--border)]" />
                </div>

                <h3 className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {item.title}
                </h3>

                <div className="space-y-5">
                  {item.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              What guides my work
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              How I think about building.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--blue)]"
              >
                <span className="text-sm text-[var(--blue)]">
                  {principle.number}
                </span>

                <h3 className="mt-14 text-2xl font-semibold leading-snug">
                  {principle.title}
                </h3>

                <p className="mt-5 leading-8 text-[var(--muted)]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              My development direction
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Understanding the whole picture.
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-[var(--muted)]">
              I'm working towards understanding more of the development
              process, from creating user interfaces to connecting
              applications with backend systems and databases.
            </p>
          </div>

          <div>
            <p className="mb-6 text-sm text-[var(--muted)]">
              TECHNOLOGIES IN MY LEARNING PATH
            </p>

            <div className="flex flex-wrap gap-3">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-5 py-3 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-10 border-t border-[var(--border)] pt-7">
              <p className="text-sm leading-7 text-[var(--muted)]">
                My focus is on developing practical knowledge,
                strengthening my foundations and applying what I
                learn through projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-8 py-20 sm:px-16 lg:py-28">
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[var(--blue-glow)] blur-[120px]" />

          <div className="relative">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--blue)]">
              The journey continues
            </p>

            <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              The vision is bigger. The best work is still ahead.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              I'm still learning, still building and still discovering
              what's possible. I'm intentional about the journey and
              committed to improving with every project.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center rounded-full bg-[var(--blue)] px-8 py-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-80"
            >
              Let's create something
              <span className="ml-3">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border)] px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="text-xl font-bold tracking-[0.2em] text-[var(--foreground)]"
          >
            NUELLY<span className="text-[var(--blue)]">.</span>
          </Link>

          <p className="text-sm text-[var(--muted)]">
            © 2026 NUELLY. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm text-[var(--muted)] transition hover:text-[var(--blue)]"
          >
            Back to Home ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}
