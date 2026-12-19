
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Development Services | NUELLY",
  description:
    "Explore website development, full-stack web applications, website redesign and technical support services offered by NUELLY.",
  alternates: {
    canonical: "/services",
  },
};

const services = [
  {
    number: "01",
    category: "Digital presence",
    title: "Website Design & Development",
    description:
      "A business deserves a website that communicates its value, establishes credibility and makes it easy for potential customers to take action. I build modern, responsive websites designed around your brand, audience and business objectives.",
    deliverables: [
      "Business and corporate websites",
      "Personal and professional portfolios",
      "Restaurant and hospitality websites",
      "Landing pages and promotional websites",
      "Responsive layouts for mobile and desktop",
    ],
    outcome:
      "A professional online presence that gives your business a clear place to be discovered, understood and contacted.",
    icon: "◈",
  },
  {
    number: "02",
    category: "Application development",
    title: "Full-Stack Web Applications",
    description:
      "When a project needs more than static pages, I work with modern frontend technologies and backend services to develop interactive web applications with structured functionality and connected data.",
    deliverables: [
      "Interactive web application interfaces",
      "Database integration",
      "User registration and authentication",
      "Forms and data submission workflows",
      "Structured application components",
    ],
    outcome:
      "A functional digital product built around specific requirements, workflows and user needs.",
    icon: "⌘",
  },
  {
    number: "03",
    category: "Website improvement",
    title: "Website Redesign & Improvement",
    description:
      "An existing website should not become a limitation to business growth. I help improve outdated website experiences through better structure, cleaner presentation, improved responsiveness and more intuitive navigation.",
    deliverables: [
      "Visual and structural improvements",
      "Mobile responsiveness corrections",
      "Navigation and usability improvements",
      "Content presentation refinement",
      "Frontend performance improvements",
    ],
    outcome:
      "A more consistent, modern and usable website that better represents your business.",
    icon: "↗",
  },
  {
    number: "04",
    category: "Ongoing website support",
    title: "Website Maintenance & Technical Support",
    description:
      "Launching a website is only one part of its lifecycle. Websites need attention as content changes, functionality evolves and technical issues appear. I can help with defined maintenance and improvement tasks.",
    deliverables: [
      "Content and page updates",
      "Minor layout and design adjustments",
      "Bug investigation and corrections",
      "Website functionality checks",
      "Technical improvements and refinements",
    ],
    outcome:
      "A website that can continue evolving as your business and its requirements change.",
    icon: "⚙",
  },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We discuss your business, your audience, the problem you want to solve and what the website or application needs to achieve.",
    detail: "Understanding the project",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "I establish the page structure, essential features, content requirements and technical direction before development begins.",
    detail: "Defining the direction",
  },
  {
    number: "03",
    title: "Development",
    description:
      "The approved direction is translated into a working digital experience using suitable modern web technologies.",
    detail: "Building the solution",
  },
  {
    number: "04",
    title: "Testing & Refinement",
    description:
      "The implementation is reviewed across screen sizes, important interactions are tested and identified issues are corrected.",
    detail: "Checking the details",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "The completed project is prepared for handover or deployment, with an explanation of the delivered functionality and any agreed next steps.",
    detail: "Preparing for launch",
  },
];

const benefits = [
  {
    number: "01",
    title: "Responsive by design",
    description:
      "Layouts are developed to adapt to smartphones, tablets and desktop screens rather than treating mobile as an afterthought.",
  },
  {
    number: "02",
    title: "Purposeful structure",
    description:
      "Pages and features are organized around what visitors need to understand and the actions they should be able to take.",
  },
  {
    number: "03",
    title: "Modern technologies",
    description:
      "Projects use appropriate modern development tools, with attention to maintainability and a clean implementation.",
  },
  {
    number: "04",
    title: "Clear communication",
    description:
      "Project requirements, progress, revisions and delivery expectations are discussed throughout the development process.",
  },
  {
    number: "05",
    title: "Attention to detail",
    description:
      "Navigation, spacing, readability, interactions and the overall experience are considered as part of the finished product.",
  },
  {
    number: "06",
    title: "Room to grow",
    description:
      "Where appropriate, projects are structured so that additional pages and functionality can be introduced as requirements evolve.",
  },
];

const faqs = [
  {
    number: "01",
    question: "How do I start a project?",
    answer:
      "Start by contacting me through the contact page. Explain what your business does, what you want to build and any important requirements. We can then discuss the project scope and the next steps.",
  },
  {
    number: "02",
    question: "How much does a website cost?",
    answer:
      "Pricing depends on the type of website, number of pages, functionality, integrations and overall complexity. Every project is assessed individually, and a cost estimate is discussed before development begins.",
  },
  {
    number: "03",
    question: "How long does development take?",
    answer:
      "Timelines depend on the project scope, the features required, content availability and feedback during development. A realistic timeline is agreed upon after the requirements have been reviewed.",
  },
  {
    number: "04",
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. Responsive design is an important part of the development process. Layouts and interfaces are built and checked for different screen sizes.",
  },
  {
    number: "05",
    question: "Can you work on an existing website?",
    answer:
      "Yes. Existing websites can be reviewed for redesign, layout improvements, responsiveness corrections, functionality updates and other agreed technical changes.",
  },
  {
    number: "06",
    question: "Can I request changes after delivery?",
    answer:
      "The project scope and included revision arrangements will be discussed before work begins. Additional changes or ongoing support can also be agreed upon separately.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090D0C] text-[#F4F7F4]">
      <style>{`
        .services-page {
          --service-green: #00C896;
          --service-mint: #A5FFE3;
          --service-muted: #98A8A0;
        }

        .services-glow {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 999px;
          filter: blur(110px);
          opacity: .13;
          pointer-events: none;
          animation: serviceFloat 12s ease-in-out infinite alternate;
        }

        .services-glow-one {
          top: 100px;
          right: -150px;
          background: #00C896;
        }

        .services-glow-two {
          top: 1650px;
          left: -180px;
          background: #A5FFE3;
          animation-delay: -5s;
        }

        .services-grid {
          background-image:
            linear-gradient(rgba(165,255,227,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(165,255,227,.025) 1px, transparent 1px);
          background-size: 58px 58px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
          pointer-events: none;
        }

        .service-card {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(165,255,227,.11);
          background: linear-gradient(145deg, rgba(20,34,30,.85), rgba(12,19,16,.92));
          transition: transform .35s ease, border-color .35s ease, background .35s ease;
        }

        .service-card:hover {
          transform: translateY(-6px);
          border-color: rgba(0,200,150,.5);
          background: linear-gradient(145deg, rgba(20,42,34,.96), rgba(12,19,16,.98));
        }

        .service-number {
          color: rgba(165,255,227,.58);
          font-variant-numeric: tabular-nums;
        }

        .service-deliverable {
          border: 1px solid rgba(165,255,227,.09);
          background: rgba(165,255,227,.025);
        }

        .service-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #00C896, transparent);
          opacity: .55;
        }

        .service-benefit {
          border-top: 1px solid rgba(165,255,227,.2);
          transition: border-color .3s ease, padding-left .3s ease;
        }

        .service-benefit:hover {
          border-color: #00C896;
          padding-left: 12px;
        }

        .service-process {
          position: relative;
          border-top: 1px solid rgba(165,255,227,.25);
        }

        .service-process::before {
          content: "";
          position: absolute;
          top: -4px;
          left: 0;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #00C896;
          box-shadow: 0 0 15px rgba(0,200,150,.5);
        }

        .service-faq {
          border-bottom: 1px solid rgba(165,255,227,.12);
        }

        .service-faq summary {
          list-style: none;
          cursor: pointer;
        }

        .service-faq summary::-webkit-details-marker {
          display: none;
        }

        .service-faq .faq-icon {
          transition: transform .3s ease, color .3s ease;
        }

        .service-faq[open] .faq-icon {
          transform: rotate(45deg);
          color: #00C896;
        }

        .service-faq .faq-answer {
          animation: faqReveal .3s ease both;
        }

        .services-orbit {
          animation: serviceSpin 30s linear infinite;
        }

        .services-reveal {
          animation: serviceReveal .8s ease both;
        }

        .service-delay-one { animation-delay: .12s; }
        .service-delay-two { animation-delay: .24s; }

        @keyframes serviceFloat {
          from { transform: translate3d(0,0,0) scale(1); }
          to { transform: translate3d(-25px,35px,0) scale(1.12); }
        }

        @keyframes serviceSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes serviceReveal {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes faqReveal {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .services-page *,
          .services-page *::before,
          .services-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="services-page relative isolate">
        <div className="services-glow services-glow-one" />
        <div className="services-glow services-glow-two" />
        <div className="services-grid absolute inset-0 -z-10" />

        {/* HERO */}
        <section className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 lg:px-10 lg:pb-36 lg:pt-36">
          <div className="absolute right-10 top-24 hidden h-64 w-64 items-center justify-center rounded-full border border-[#A5FFE3]/10 md:flex">
            <div className="services-orbit absolute inset-5 rounded-full border border-dashed border-[#00C896]/30" />
            <div className="h-24 w-24 rounded-full bg-[#00C896]/10 blur-2xl" />
            <span className="absolute text-4xl font-light text-[#A5FFE3]/70">
              {"</>"}
            </span>
          </div>

          <div className="services-reveal max-w-4xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00C896]" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#A5FFE3]">
                What I Offer
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Digital solutions
              <br />
              built with <span className="text-[#00C896]">purpose.</span>
            </h1>

            <p className="mt-9 max-w-2xl text-base leading-8 text-[#98A8A0] sm:text-lg">
              I help businesses, individuals and growing brands establish
              and improve their digital presence through modern website
              development and practical web solutions. Every project begins
              with understanding what you need and building towards a
              meaningful result.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#00C896] px-7 py-4 text-sm font-bold text-[#090D0C] transition hover:bg-[#A5FFE3]"
              >
                DISCUSS YOUR PROJECT <span className="ml-2">↗</span>
              </Link>

              <Link
                href="#services"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#00C896]/60 hover:text-[#A5FFE3]"
              >
                EXPLORE SERVICES <span className="ml-2">↓</span>
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold text-[#A5FFE3]">04</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#98A8A0]">
                Service areas
              </p>
            </div>

            <div>
              <p className="text-3xl font-semibold text-[#A5FFE3]">05</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#98A8A0]">
                Development stages
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-3xl font-semibold text-[#A5FFE3]">01</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#98A8A0]">
                Focus: meaningful results
              </p>
            </div>
          </div>
        </section>

        <div className="service-line w-full" />

        {/* SERVICES */}
        <section
          id="services"
          className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36"
        >
          <div className="mb-16 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
              01 / Services
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              What I can help{" "}
              <span className="text-[#00C896]">you build.</span>
            </h2>

            <p className="mt-6 leading-8 text-[#98A8A0]">
              From establishing a business website to improving an existing
              digital product, these services cover the main areas of web
              development I work with. Project scope and deliverables are
              agreed upon before development begins.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.number}
                className={`service-card services-reveal rounded-3xl p-7 sm:p-9 ${
                  index === 1 ? "service-delay-one" : ""
                } ${index === 2 ? "service-delay-two" : ""}`}
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="service-number text-xs tracking-[0.2em]">
                      {service.number} / SERVICE
                    </p>

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00C896]">
                      {service.category}
                    </p>

                    <h3 className="mt-3 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
                      {service.title}
                    </h3>
                  </div>

                  <span className="text-4xl text-[#A5FFE3]/55">
                    {service.icon}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-8 text-[#98A8A0]">
                  {service.description}
                </p>

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A5FFE3]">
                    What this can include
                  </p>

                  <div className="mt-4 grid gap-3">
                    {service.deliverables.map((item) => (
                      <div
                        key={item}
                        className="service-deliverable flex items-start gap-3 rounded-xl px-4 py-3"
                      >
                        <span className="mt-0.5 text-sm text-[#00C896]">
                          ↗
                        </span>
                        <span className="text-xs leading-6 text-[#C0CCC5]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00C896]">
                    The objective
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#AAB8B0]">
                    {service.outcome}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.13em] text-[#A5FFE3] transition hover:text-[#00C896]"
                >
                  DISCUSS THIS SERVICE <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* VALUE */}
        <section className="relative border-y border-white/[0.07] bg-[#14221E]/35">
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
            <div className="grid gap-14 md:grid-cols-2 md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                  02 / The working standard
                </p>

                <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                  More than a website.{" "}
                  <span className="text-[#00C896]">A useful experience.</span>
                </h2>
              </div>

              <p className="text-sm leading-8 text-[#98A8A0] sm:text-base">
                A good digital product should do more than look attractive.
                It should communicate clearly, work reliably and help people
                accomplish what they came to do. These are the considerations
                that guide my approach to every project.
              </p>
            </div>

            <div className="mt-20 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => (
                <article key={item.number} className="service-benefit pt-6">
                  <p className="text-xs tracking-[0.2em] text-[#00C896]">
                    {item.number} / PRINCIPLE
                  </p>

                  <h3 className="mt-5 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#98A8A0]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
          <div className="mb-20 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
              03 / How I work
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              From the first idea{" "}
              <span className="text-[#00C896]">to delivery.</span>
            </h2>

            <p className="mt-6 leading-8 text-[#98A8A0]">
              A clear development process makes it easier to manage
              expectations, identify requirements and keep the project
              moving in the right direction.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <article key={step.number} className="service-process pt-7">
                <p className="text-xs tracking-[0.2em] text-[#00C896]">
                  STEP {step.number}
                </p>

                <h3 className="mt-6 text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#A5FFE3]/70">
                  {step.detail}
                </p>

                <p className="mt-5 text-sm leading-7 text-[#98A8A0]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-20 rounded-3xl border border-[#00C896]/15 bg-[#14221E]/40 p-7 sm:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00C896]">
                  A collaborative process
                </p>

                <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
                  Your input matters at every important stage.
                </h3>
              </div>

              <p className="text-sm leading-8 text-[#98A8A0]">
                You should understand what is being built, why particular
                decisions are made and what is expected from both sides.
                Feedback and agreed project requirements help guide the
                finished result.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-y border-white/[0.07] bg-[#14221E]/35">
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
            <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                  04 / Frequently asked questions
                </p>

                <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                  Questions worth{" "}
                  <span className="text-[#00C896]">answering.</span>
                </h2>

                <p className="mt-6 max-w-md text-sm leading-8 text-[#98A8A0]">
                  Here are answers to some common questions about working
                  together, project requirements and the development process.
                </p>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#A5FFE3] transition hover:text-[#00C896]"
                >
                  HAVE ANOTHER QUESTION? <span>↗</span>
                </Link>
              </div>

              <div>
                {faqs.map((faq) => (
                  <details key={faq.number} className="service-faq group py-6">
                    <summary className="flex items-center justify-between gap-6">
                      <div className="flex items-start gap-5">
                        <span className="pt-1 text-xs tracking-[0.15em] text-[#00C896]">
                          {faq.number}
                        </span>

                        <h3 className="text-base font-semibold leading-7 sm:text-lg">
                          {faq.question}
                        </h3>
                      </div>

                      <span className="faq-icon text-2xl font-light text-[#A5FFE3]">
                        +
                      </span>
                    </summary>

                    <div className="faq-answer ml-9 mt-5 max-w-xl">
                      <p className="text-sm leading-8 text-[#98A8A0]">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-28 pt-28 lg:px-10 lg:pb-36">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#00C896]/20 bg-gradient-to-br from-[#14221E] to-[#0C1411] px-7 py-16 text-center sm:px-14 sm:py-24">
            <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[#00C896]/10 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#A5FFE3]/5 blur-[90px]" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A5FFE3]">
                Your next digital project starts here
              </p>

              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                Let's turn your idea into{" "}
                <span className="text-[#00C896]">something real.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-[#98A8A0]">
                Whether you are establishing your online presence, improving
                an existing website or planning a web application, let's
                discuss your requirements and determine the right approach.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#00C896] px-7 py-4 text-sm font-bold text-[#090D0C] transition hover:bg-[#A5FFE3]"
                >
                  LET'S DISCUSS YOUR PROJECT
                </Link>

                <Link
                  href="/projects"
                  className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-[#00C896] hover:text-[#A5FFE3]"
                >
                  EXPLORE MY WORK
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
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
