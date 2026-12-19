
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Experiences | NUELLY — Full-Stack Web Developer",
  description:
    "Discover the values, development approach and client experience behind NUELLY. Explore illustrative feedback examples, project collaboration principles and the process of building meaningful digital experiences.",
  alternates: {
    canonical: "/testimonials",
  },
};

const testimonials = [
  {
    number: "01",
    name: "Illustrative Profile 01",
    role: "Business Owner",
    project: "Business Website",
    category: "Website Development",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
    quote:
      "What stood out most was the attention given to understanding the business before making design and development decisions. The entire concept felt intentional, from the structure of the pages to the way important information was presented. Rather than simply putting together a website that looked attractive, the focus was on creating an experience that communicated professionalism, established credibility and made it easier for potential customers to understand the business. The result demonstrated how thoughtful design, clear organization and attention to detail can contribute to a stronger digital identity.",
    tags: [
      "Professional Design",
      "Communication",
      "Business Identity",
      "User Experience",
    ],
  },
  {
    number: "02",
    name: "Illustrative Profile 02",
    role: "Entrepreneur",
    project: "E-commerce Concept",
    category: "Web Application",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces",
    quote:
      "The goal was to create a digital experience that could present products professionally while making the entire browsing experience straightforward for customers. The concept demonstrated a good understanding of how visual presentation and functionality should work together. Product organization, navigation, page structure and the overall interface were approached with the user in mind. What made the direction particularly interesting was the consideration given to how customers would interact with the platform, not just how the pages would look. It showed that an effective online store needs both a strong visual identity and a practical foundation.",
    tags: [
      "Functionality",
      "Structure",
      "Product Presentation",
      "Customer Experience",
    ],
  },
  {
    number: "03",
    name: "Illustrative Profile 03",
    role: "Hospitality Professional",
    project: "Restaurant Website",
    category: "Hospitality Website",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces",
    quote:
      "The overall direction placed considerable attention on creating an online presence that reflected the quality and personality of the hospitality brand. The visual presentation felt premium, while the page organization made important information easier to discover. Details such as the arrangement of content, consistency of the interface and presentation of services helped give the concept a more complete identity. It was a reminder that a restaurant or hospitality website should do more than display information. It should communicate an atmosphere, build confidence and give visitors a reason to take the next step.",
    tags: [
      "Visual Direction",
      "Brand Presentation",
      "Organization",
      "User Experience",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Understand before building",
    description:
      "Every project begins with listening and asking the right questions. I take time to understand the business, its objectives, target audience, challenges and expectations. This creates a clearer foundation for making decisions that are relevant to the actual needs of the project rather than relying on assumptions or unnecessary features.",
  },
  {
    number: "02",
    title: "Build with purpose",
    description:
      "Every design and development decision should contribute something meaningful to the final experience. From the structure of a page to the smallest interaction, I aim to create solutions that are intentional, functional and consistent with the project's objectives. The goal is not simply to make something look impressive, but to make it work effectively.",
  },
  {
    number: "03",
    title: "Prioritize the experience",
    description:
      "A website should make it easy for people to understand a business, find relevant information and complete important actions. I consider usability, accessibility, responsiveness, navigation and performance throughout development. A successful digital experience should feel natural to use across different devices and screen sizes.",
  },
  {
    number: "04",
    title: "Pay attention to the details",
    description:
      "Professional results are often shaped by details that are easy to overlook. Consistent spacing, readable typography, clear content hierarchy, responsive layouts and reliable interactions all contribute to the quality of a website. I approach these details as essential parts of the development process, not optional finishing touches.",
  },
  {
    number: "05",
    title: "Communicate with clarity",
    description:
      "A productive working relationship requires clear expectations and consistent communication. I believe clients should understand the direction of their project, what is being developed and what to expect at each stage. Questions, feedback and revisions should be handled constructively so that the final result remains aligned with the agreed objectives.",
  },
  {
    number: "06",
    title: "Keep learning and improving",
    description:
      "Technology and user expectations continue to evolve, and good development requires a willingness to improve. I value feedback, review my decisions and look for opportunities to strengthen both the process and the final product. Each project should contribute to better thinking, stronger implementation and a more refined development approach.",
  },
];

const collaborationStages = [
  {
    number: "01",
    title: "Discovery and conversation",
    description:
      "The process begins with a proper conversation about your business, idea or digital product. We discuss your objectives, target audience, existing challenges, preferred functionality and expectations. This stage helps establish what the project needs to achieve and prevents important requirements from being overlooked.",
  },
  {
    number: "02",
    title: "Planning and direction",
    description:
      "Once the requirements are understood, the project structure and development direction are established. This includes identifying the necessary pages, features, content organization, technical requirements and visual direction. A clear plan provides a foundation for development and helps keep the project focused on its original purpose.",
  },
  {
    number: "03",
    title: "Design and development",
    description:
      "The planned solution begins to take shape through design and implementation. Attention is given to the interface, responsive behaviour, functionality, navigation and the technical structure behind the experience. Development progresses with the aim of balancing visual quality with practical usability.",
  },
  {
    number: "04",
    title: "Testing and refinement",
    description:
      "Before delivery, the project is reviewed to identify inconsistencies and areas that need improvement. Important interactions, page layouts, responsiveness and functionality are checked. Feedback is considered within the agreed scope, allowing necessary adjustments to be made before the final handover.",
  },
  {
    number: "05",
    title: "Delivery and handover",
    description:
      "The completed project is prepared for delivery according to the agreed requirements. This includes reviewing the final result, confirming that the essential features work as expected and providing the relevant project information or access. The objective is to deliver a solution that is ready for its intended use.",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090D0C] text-[#F4F7F4]">
      <style>{`
        .testimonials-page {
          --emerald: #00C896;
          --mint: #A5FFE3;
          --muted: #98A8A0;
        }

        .testimonials-glow {
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          filter: blur(115px);
          opacity: .12;
          pointer-events: none;
          animation: testimonialFloat 13s ease-in-out infinite alternate;
        }

        .testimonial-grid {
          background-image:
            linear-gradient(rgba(165,255,227,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(165,255,227,.025) 1px, transparent 1px);
          background-size: 58px 58px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
          pointer-events: none;
        }

        .testimonial-card {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(165,255,227,.12);
          background: linear-gradient(145deg, rgba(20,34,30,.88), rgba(12,19,16,.94));
          transition: transform .4s ease, border-color .4s ease, background .4s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-7px);
          border-color: rgba(0,200,150,.48);
          background: linear-gradient(145deg, rgba(24,43,35,.96), rgba(12,19,16,.98));
        }

        .testimonial-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 20%, rgba(165,255,227,.035), transparent 65%);
          opacity: 0;
          transition: opacity .4s ease;
          pointer-events: none;
        }

        .testimonial-card:hover::after {
          opacity: 1;
        }

        .testimonial-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #00C896, transparent);
          opacity: .55;
        }

        .testimonial-orbit {
          animation: testimonialSpin 35s linear infinite;
        }

        .testimonial-reveal {
          animation: testimonialReveal .8s ease both;
        }

        .testimonial-delay-one { animation-delay: .12s; }
        .testimonial-delay-two { animation-delay: .24s; }

        .testimonial-tag {
          border: 1px solid rgba(165,255,227,.14);
          background: rgba(165,255,227,.035);
        }

        .sample-label {
          border: 1px solid rgba(255,190,100,.32);
          background: rgba(255,190,100,.07);
          color: #FFD39A;
        }

        .testimonial-number {
          color: rgba(165,255,227,.45);
          font-variant-numeric: tabular-nums;
        }

        .testimonial-photo {
          width: 64px;
          height: 64px;
          object-fit: cover;
          border-radius: 50%;
          border: 2px solid rgba(0,200,150,.5);
          background: #14221E;
        }

        @keyframes testimonialFloat {
          from { transform: translate3d(0,0,0) scale(1); }
          to { transform: translate3d(-25px,35px,0) scale(1.12); }
        }

        @keyframes testimonialSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes testimonialReveal {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonials-page *,
          .testimonials-page *::before,
          .testimonials-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="testimonials-page relative isolate">
        <div className="testimonials-glow right-[-180px] top-40 bg-[#00C896]" />
        <div className="testimonials-glow left-[-180px] top-[1100px] bg-[#A5FFE3]" />
        <div className="testimonial-grid absolute inset-0 -z-10" />

        {/* Hero */}
        <section className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 lg:px-10 lg:pb-36 lg:pt-36">
          <div className="absolute right-10 top-24 hidden h-64 w-64 items-center justify-center rounded-full border border-[#A5FFE3]/10 md:flex">
            <div className="testimonial-orbit absolute inset-5 rounded-full border border-dashed border-[#00C896]/35" />
            <div className="h-24 w-24 rounded-full bg-[#00C896]/10 blur-2xl" />
            <span className="absolute font-serif text-8xl text-[#A5FFE3]/60">“</span>
          </div>

          <div className="testimonial-reveal max-w-4xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00C896]" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#A5FFE3]">
                Client Experiences
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Every project.
              <br />
              Every experience.
              <br />
              <span className="text-[#00C896]">Every impression.</span>
            </h1>

            <p className="mt-9 max-w-2xl text-base leading-8 text-[#98A8A0] sm:text-lg">
              A successful digital project is about more than the final
              appearance of a website. It is about understanding the people
              behind the idea, translating their goals into a meaningful
              digital experience and paying attention to every detail along
              the way. This page reflects the standards, values and
              collaborative approach that guide my work as a web developer.
            </p>

            <div className="sample-label mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em]">
              <span className="h-2 w-2 rounded-full bg-[#FFD39A]" />
              Illustrative profiles and fictional reviews
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#reviews"
                className="rounded-full bg-[#00C896] px-7 py-4 text-sm font-bold text-[#090D0C] transition hover:bg-[#A5FFE3]"
              >
                EXPLORE REVIEWS ↓
              </Link>
              <Link
                href="/projects"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:border-[#00C896]/60 hover:text-[#A5FFE3]"
              >
                VIEW PROJECTS
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-white/10 pt-9 sm:grid-cols-3">
            <div>
              <p className="text-4xl font-semibold text-[#A5FFE3]">03</p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#98A8A0]">
                Illustrative profiles
              </p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[#A5FFE3]">05</p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#98A8A0]">
                Collaboration stages
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-4xl font-semibold text-[#A5FFE3]">01</p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#98A8A0]">
                Standard: authenticity
              </p>
            </div>
          </div>
        </section>

        <div className="testimonial-line" />

        {/* Reviews */}
        <section id="reviews" className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                01 / The testimonials
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                What the experience <span className="text-[#00C896]">looks like.</span>
              </h2>
              <p className="mt-6 leading-8 text-[#98A8A0]">
                Trust is built through the quality of the work and the
                experience of getting there. These fictional examples
                demonstrate how future client feedback may be presented,
                covering different project types, expectations and aspects
                of a successful development process. They are illustrative
                samples, not verified client reviews.
              </p>
            </div>

            <span className="sample-label inline-flex w-fit rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-wider">
              Illustrative content
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((item, index) => (
              <article
                key={item.number}
                className={`testimonial-card testimonial-reveal rounded-3xl p-7 sm:p-9 ${
                  index === 0 ? "lg:col-span-2" : ""
                } ${index === 1 ? "testimonial-delay-one" : ""} ${
                  index === 2 ? "testimonial-delay-two" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="testimonial-number text-xs tracking-[0.2em]">
                    PROFILE / {item.number}
                  </p>
                  <span className="sample-label rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider">
                    Fictional example
                  </span>
                </div>

                <div className="mt-8 text-5xl leading-none text-[#00C896]">“</div>

                <blockquote className="mt-5 max-w-4xl text-lg leading-9 text-[#E0E9E4] sm:text-xl">
                  {item.quote}
                </blockquote>

                <div className="mt-8 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="testimonial-tag rounded-full px-3 py-2 text-[10px] text-[#A5FFE3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={`Stock portrait used for ${item.name}`}
                      className="testimonial-photo"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-semibold text-white">{item.name}</h3>
                      <p className="mt-1 text-xs text-[#98A8A0]">{item.role}</p>
                      <p className="mt-1 text-[10px] text-[#FFD39A]">
                        Illustrative profile
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-[10px] uppercase tracking-[0.17em] text-[#00C896]">
                      {item.category}
                    </p>
                    <p className="mt-1 text-sm text-[#D5DED9]">{item.project}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Featured experience */}
        <section className="border-y border-white/[0.07] bg-[#14221E]/35">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-36">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                02 / The bigger picture
              </p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                A good website is only part of the{" "}
                <span className="text-[#00C896]">experience.</span>
              </h2>
              <p className="mt-7 leading-8 text-[#98A8A0]">
                A website is often one of the first points of contact between
                a business and its potential customers. That first impression
                matters, but the experience should not end there. Visitors
                should be able to understand what a business offers, navigate
                its information without confusion and identify the next step
                they need to take.
              </p>
              <p className="mt-5 leading-8 text-[#98A8A0]">
                This is why I approach web development as a combination of
                communication, structure, design and functionality. The
                objective is to create digital experiences that represent a
                business professionally while remaining practical and easy
                to use. Every decision should support the purpose of the
                project and the people who will interact with it.
              </p>
            </div>

            <div className="testimonial-card rounded-3xl p-8 sm:p-10">
              <div className="text-6xl leading-none text-[#00C896]">“</div>
              <p className="mt-5 text-2xl font-medium leading-relaxed text-[#E0E9E4]">
                The best digital experiences combine thoughtful design,
                meaningful functionality and a clear understanding of the
                people they are built for.
              </p>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A5FFE3]">
                  NUELLY
                </p>
                <p className="mt-2 text-xs text-[#98A8A0]">
                  Development philosophy — not a client quotation
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
              03 / What guides my work
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              The principles behind{" "}
              <span className="text-[#00C896]">every project.</span>
            </h2>
            <p className="mt-6 leading-8 text-[#98A8A0]">
              Good development is not defined by technology alone. It also
              requires discipline, thoughtful decision-making and a clear
              understanding of the people a solution is intended to serve.
              These principles influence how I approach projects, solve
              problems and work towards delivering meaningful results.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {principles.map((item) => (
              <article
                key={item.number}
                className="testimonial-card rounded-3xl p-7 sm:p-9"
              >
                <p className="testimonial-number text-xs tracking-[0.2em]">
                  PRINCIPLE / {item.number}
                </p>
                <h3 className="mt-7 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-5 text-sm leading-8 text-[#98A8A0]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Collaboration process */}
        <section className="border-y border-white/[0.07] bg-[#14221E]/35">
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                04 / Working together
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                From the first conversation to{" "}
                <span className="text-[#00C896]">the final result.</span>
              </h2>
              <p className="mt-6 leading-8 text-[#98A8A0]">
                A well-executed project requires more than writing code and
                publishing a website. It needs a clear process that connects
                the original idea to a practical final solution. I believe
                that every stage should have a purpose, with enough
                communication and planning to keep the work aligned with
                the agreed expectations.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {collaborationStages.map((stage) => (
                <div
                  key={stage.number}
                  className="flex gap-6 border-t border-[#00C896]/30 pt-7"
                >
                  <span className="text-sm font-semibold text-[#00C896]">
                    {stage.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{stage.title}</h3>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-[#98A8A0]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-28 lg:px-10 lg:py-36">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#00C896]/20 bg-gradient-to-br from-[#14221E] to-[#0C1411] px-7 py-20 text-center sm:px-14 sm:py-28">
            <div className="pointer-events-none absolute -left-24 -top-32 h-72 w-72 rounded-full bg-[#00C896]/10 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full bg-[#A5FFE3]/10 blur-[90px]" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A5FFE3]">
                Your project could be next
              </p>
              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                Let&apos;s build something worth{" "}
                <span className="text-[#00C896]">talking about.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl leading-8 text-[#98A8A0]">
                Whether you are establishing your business online, improving
                an existing website or developing a new digital product, the
                right starting point is a clear conversation. Tell me what
                you have in mind, what you want to achieve and the challenges
                you are trying to solve. Together, we can explore a practical
                direction for bringing the idea to life.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#00C896] px-8 py-4 text-sm font-bold text-[#090D0C] transition hover:bg-[#A5FFE3]"
                >
                  START A PROJECT ↗
                </Link>
                <Link
                  href="/services"
                  className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold transition hover:border-[#00C896] hover:text-[#A5FFE3]"
                >
                  EXPLORE SERVICES
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] px-6 py-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-[#98A8A0] sm:flex-row sm:items-center">
            <Link
              href="/"
              className="text-xl font-black tracking-[0.16em] text-white"
            >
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
