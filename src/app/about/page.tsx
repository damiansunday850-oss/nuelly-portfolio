
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me | NUELLY — Full-Stack Web Developer",
  description:
    "Learn about Sunday Emmanuel Emmanuel's journey into web development, creative thinking, technical growth and ambition to build meaningful digital experiences.",
  alternates: {
    canonical: "/about",
  },
};

const journey = [
  {
    number: "01",
    title: "Where It All Began",
    paragraphs: [
      "Every journey has a beginning, and mine started with an experience at an event that introduced me to possibilities I had not fully considered before. At the time, I did not know exactly where that experience would lead, but it sparked a curiosity that gradually grew into an interest in technology and digital development.",
      "I began to pay more attention to the digital world around me. I became interested in how websites were created, how different elements worked together, and how an idea could be transformed into something people could interact with and use.",
    ],
  },
  {
    number: "02",
    title: "Discovering Web Development",
    paragraphs: [
      "As my interest developed, I started exploring web development and learning about the technologies behind modern websites. I discovered that building a website involves much more than making something look attractive. It requires logical thinking, creativity, problem-solving and an understanding of how different parts of a system communicate.",
      "I became particularly interested in the relationship between design and functionality. A good digital experience should not only look impressive; it should also be useful, accessible, responsive and easy to navigate.",
      "This discovery changed the way I looked at websites. Instead of seeing them simply as pages on the internet, I started seeing them as products built through ideas, planning, design and code.",
    ],
  },
  {
    number: "03",
    title: "Learning Through Building",
    paragraphs: [
      "I believe that one of the most effective ways to understand technology is to work with it. Rather than limiting myself to reading about development, I became interested in experimenting, writing code and creating practical projects.",
      "My learning journey has involved exploring frontend development, understanding how websites respond to different screen sizes, working with programming languages and gradually discovering the backend side of web applications.",
      "There have been challenges along the way. Some concepts take time to understand, some errors require patience to solve, and some ideas do not work as expected on the first attempt. However, these experiences have become part of the learning process.",
      "Each challenge presents an opportunity to understand something better, improve my approach and become more confident in what I do.",
    ],
  },
  {
    number: "04",
    title: "Where Creativity Meets Technology",
    paragraphs: [
      "Beyond web development, I also have an interest in graphic design. This creative background has influenced how I approach digital experiences.",
      "I pay attention to visual hierarchy, spacing, typography, colour combinations and the overall presentation of a product. I believe that design and development should complement each other rather than exist as completely separate processes.",
      "For me, the exciting part is being able to bring both perspectives together: understanding how something should look and having the technical ability to work towards making it function.",
    ],
  },
  {
    number: "05",
    title: "Growing Into Full-Stack Development",
    paragraphs: [
      "My ambition is to develop beyond the visual side of websites and understand the complete process of building digital products.",
      "This is why I am working towards becoming a Full-Stack Web Developer. I want to understand how frontend interfaces connect with backend systems, how databases manage information, how authentication works and how applications can be developed to solve practical problems.",
      "I am continuously exploring modern technologies and improving my understanding of the tools used in today's web development environment.",
      "I do not see learning as something that ends after mastering a particular programming language or framework. Technology continues to evolve, and I believe a good developer must remain curious, adaptable and willing to improve.",
    ],
  },
  {
    number: "06",
    title: "My Vision",
    paragraphs: [
      "My long-term vision is to become a developer who can take an idea from its early stages and turn it into a complete, functional and meaningful digital product.",
      "I want to build solutions that are not only visually appealing but also reliable, practical and capable of making everyday tasks easier. I am interested in working on projects that challenge my thinking, expose me to new possibilities and allow me to create real value.",
      "NUELLY represents more than a personal portfolio. It is a reflection of my growth, creativity, technical interests and the direction I am working towards.",
      "I am still learning, still building and still discovering what is possible. But I am intentional about the journey and committed to becoming better with every project.",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Purpose before appearance",
    description:
      "A digital product should solve a real problem. Visual design should support its purpose, not distract from it.",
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
    <main className="about-page relative min-h-screen overflow-hidden bg-[#090D0C] text-[#F4F7F4]">

     

      <style>{`
        .about-ambience {
          position: fixed;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .about-content {
          position: relative;
          z-index: 1;
        }

        .ambient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.15;
          will-change: transform;
        }

        .orb-one {
          width: 360px;
          height: 360px;
          background: #00C896;
          top: 4%;
          left: -170px;
          animation: drift-one 19s ease-in-out infinite alternate;
        }

        .orb-two {
          width: 320px;
          height: 320px;
          background: #00C896;
          top: 38%;
          right: -160px;
          opacity: 0.11;
          animation: drift-two 23s ease-in-out infinite alternate;
        }

        .orb-three {
          width: 400px;
          height: 400px;
          background: #14221E;
          bottom: 0;
          left: 25%;
          opacity: 0.35;
          animation: drift-three 21s ease-in-out infinite alternate;
        }

        .ambient-grid {
          position: absolute;
          inset: 0;
          opacity: 0.12;
          background-image:
            linear-gradient(rgba(165,255,227,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(165,255,227,0.035) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
          animation: grid-shift 35s linear infinite;
        }

        .ambient-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #A5FFE3;
          box-shadow: 0 0 12px #00C896;
          opacity: 0;
          animation: particle-float 12s ease-in-out infinite;
        }

        .particle-one { left: 12%; top: 18%; animation-delay: 0s; }
        .particle-two { left: 82%; top: 28%; animation-delay: 3s; }
        .particle-three { left: 65%; top: 56%; animation-delay: 6s; }
        .particle-four { left: 22%; top: 76%; animation-delay: 2s; }
        .particle-five { left: 91%; top: 86%; animation-delay: 8s; }

        .hero-orbit {
          position: absolute;
          width: 360px;
          height: 360px;
          right: -70px;
          top: 50%;
          transform: translateY(-50%);
          border: 1px solid rgba(165,255,227,0.12);
          border-radius: 50%;
          animation: orbit-pulse 8s ease-in-out infinite;
        }

        .hero-orbit::before {
          content: "";
          position: absolute;
          inset: 25px;
          border: 1px dashed rgba(0,200,150,0.25);
          border-radius: 50%;
          animation: orbit-spin 35s linear infinite;
        }

        .hero-orbit::after {
          content: "";
          position: absolute;
          width: 9px;
          height: 9px;
          top: 43px;
          left: 55px;
          border-radius: 50%;
          background: #00C896;
          box-shadow: 0 0 20px #00C896;
        }

        .section-line {
          position: relative;
          overflow: hidden;
        }

        .section-line::after {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 45%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #00C896, transparent);
          animation: light-sweep 7s ease-in-out infinite;
        }

        .animated-card {
          transition: transform 0.4s ease, border-color 0.4s ease,
            background 0.4s ease;
        }

        .animated-card:hover {
          transform: translateY(-7px);
          border-color: rgba(0,200,150,0.45);
          background: rgba(20,34,30,0.65);
        }

        .technology-chip {
          transition: transform 0.3s ease, border-color 0.3s ease,
            background 0.3s ease;
        }

        .technology-chip:hover {
          transform: translateY(-4px);
          border-color: rgba(0,200,150,0.65);
          background: rgba(0,200,150,0.1);
        }

        @keyframes drift-one {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(170px, 200px, 0) scale(1.3); }
        }

        @keyframes drift-two {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(-180px, 130px, 0) scale(1.25); }
        }

        @keyframes drift-three {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(130px, -150px, 0) scale(1.2); }
        }

        @keyframes grid-shift {
          from { background-position: 0 0; }
          to { background-position: 65px 65px; }
        }

        @keyframes particle-float {
          0% { transform: translateY(35px) scale(0.5); opacity: 0; }
          25% { opacity: 0.7; }
          75% { opacity: 0.45; }
          100% { transform: translateY(-100px) scale(1.2); opacity: 0; }
        }

        @keyframes orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbit-pulse {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 1; }
        }

        @keyframes light-sweep {
          0%, 15% { left: -100%; }
          65%, 100% { left: 150%; }
        }

        @media (max-width: 767px) {
          .hero-orbit {
            width: 190px;
            height: 190px;
            right: -110px;
            opacity: 0.45;
          }

          .hero-orbit::before {
            inset: 15px;
          }

          .hero-orbit::after {
            top: 20px;
            left: 30px;
          }

          .ambient-orb {
            filter: blur(75px);
            opacity: 0.1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-page *,
          .about-page *::before,
          .about-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="about-ambience" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
        <div className="ambient-orb orb-three" />
        <div className="ambient-particle particle-one" />
        <div className="ambient-particle particle-two" />
        <div className="ambient-particle particle-three" />
        <div className="ambient-particle particle-four" />
        <div className="ambient-particle particle-five" />
      </div>

      <div className="about-content">
        <section className="relative overflow-hidden px-6 pb-24 pt-28 lg:px-10 lg:pb-36 lg:pt-40">
          <div className="hero-orbit pointer-events-none" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#00C896]" />
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#00C896]">
                A little about me
              </p>
            </div>

            <h2 className="max-w-6xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[100px]">
              Behind the code.
              <br />
              <span className="text-[#00C896]">Beyond the screen.</span>
            </h2>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-[1fr_0.7fr] lg:gap-24">
              <p className="max-w-2xl text-2xl leading-relaxed text-white/80 sm:text-3xl">
                I'm Sunday Emmanuel Emmanuel, a developer in progress,
                creative thinker and someone passionate about turning ideas
                into digital experiences.
              </p>

              <div className="flex flex-col justify-between gap-8">
                <p className="leading-8 text-white/50">
                  My interest lies at the intersection of technology, design
                  and problem-solving. I'm building my skills, exploring new
                  possibilities and working towards becoming a Full-Stack Web
                  Developer.
                </p>

                <div className="flex items-center gap-3 text-sm text-[#A5FFE3]">
                  <span className="h-2 w-2 rounded-full bg-[#00C896] shadow-[0_0_12px_#00C896]" />
                  Learning. Building. Evolving.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-line border-y border-white/[0.08] bg-[#101714]/75 px-6 py-20 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                The person behind NUELLY
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Every journey has a story.
              </h2>

              <p className="mt-7 max-w-sm leading-8 text-white/45">
                This is mine. A continuous journey of curiosity, creativity,
                learning and the pursuit of meaningful digital work.
              </p>

              <div className="mt-10 hidden border-l border-[#00C896]/40 pl-5 lg:block">
                <p className="text-sm text-white/35">MY APPROACH</p>
                <p className="mt-2 text-lg text-[#A5FFE3]">
                  Stay curious. Keep creating.
                </p>
              </div>
            </div>

            <div className="space-y-16">
              {journey.map((item) => (
                <article
                  key={item.number}
                  className="relative border-b border-white/10 pb-14 last:border-0 last:pb-0"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <span className="text-sm font-medium text-[#00C896]">
                      {item.number}
                    </span>
                    <span className="h-px flex-1 bg-white/10" />
                  </div>

                  <h3 className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {item.title}
                  </h3>

                  <div className="space-y-5">
                    {item.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-base leading-8 text-white/55 sm:text-lg sm:leading-9"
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

        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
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
                  className="animated-card rounded-2xl border border-white/10 bg-white/[0.025] p-8"
                >
                  <span className="text-sm text-[#00C896]">
                    {principle.number}
                  </span>
                  <h3 className="mt-14 text-2xl font-semibold leading-snug">
                    {principle.title}
                  </h3>
                  <p className="mt-5 leading-8 text-white/45">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-line border-y border-white/[0.08] bg-[#101714]/75 px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                My development direction
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Understanding the whole picture.
              </h2>
              <p className="mt-7 max-w-xl leading-8 text-white/50">
                I'm working towards understanding the complete development
                process, from creating user interfaces to connecting
                applications with backend systems and databases.
              </p>
            </div>

            <div>
              <p className="mb-6 text-sm text-white/40">
                TECHNOLOGIES IN MY LEARNING PATH
              </p>
              <div className="flex flex-wrap gap-3">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="technology-chip rounded-full border border-[#A5FFE3]/15 bg-[#14221E]/60 px-5 py-3 text-sm text-[#A5FFE3]"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-sm leading-7 text-white/40">
                  My focus is on developing practical knowledge, strengthening
                  my foundations and applying what I learn through real projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#00C896]/20 bg-gradient-to-br from-[#14221E] via-[#101714] to-[#090D0C] px-8 py-20 sm:px-16 lg:py-28">
            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#00C896]/10 blur-[120px]" />

            <div className="relative">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                The journey continues
              </p>
              <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                The vision is bigger. The best work is still ahead.
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">
                I'm still learning, still building and still discovering
                what's possible. I'm intentional about the journey and
                committed to becoming better with every project.
              </p>
              <Link
                href="/contact"
                className="mt-10 inline-flex items-center rounded-full bg-[#00C896] px-8 py-4 text-sm font-semibold text-[#090D0C] transition hover:bg-[#A5FFE3]"
              >
                Let's create something <span className="ml-3">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 px-6 py-9 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="text-xl font-bold tracking-[0.2em] text-[#A5FFE3]"
            >
              NUELLY<span className="text-[#00C896]">.</span>
            </Link>
            <p className="text-sm text-white/35">
              © 2026 NUELLY. All rights reserved.
            </p>
            <Link
              href="/"
              className="text-sm text-white/45 transition hover:text-[#A5FFE3]"
            >
              Back to Home ↑
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
