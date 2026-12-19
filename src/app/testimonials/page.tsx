import Link from "next/link";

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
      "The experience of working through this project was impressive. The design direction was clear, the layout felt professional, and the overall presentation gave the business a stronger digital identity. Communication and attention to detail made the process easier to follow.",
    tags: ["Professional Design", "Communication", "User Experience"],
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
      "I wanted a digital experience that was more than just attractive. I wanted something structured, easy to navigate and capable of presenting products properly. The concept demonstrated a thoughtful approach to both functionality and visual presentation.",
    tags: ["Functionality", "Structure", "Product Presentation"],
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
      "The attention given to the website's appearance and structure stood out. The design direction created a premium impression, while the page organization made the experience feel more intentional and easier to navigate.",
    tags: ["Visual Direction", "Organization", "Brand Presentation"],
  },
];

const principles = [
  {
    number: "01",
    title: "Understand the vision",
    description:
      "Every successful project begins with understanding the client's goals, audience, expectations and business needs.",
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "Design and development decisions should serve a purpose, from the interface structure to the smallest interaction.",
  },
  {
    number: "03",
    title: "Value the experience",
    description:
      "A finished website should be more than visually appealing. It should be useful, accessible and thoughtfully implemented.",
  },
  {
    number: "04",
    title: "Keep improving",
    description:
      "Feedback creates opportunities to identify weaknesses, improve the process and deliver stronger results.",
  },
];

const collaborationStages = [
  {
    number: "01",
    title: "The conversation",
    description:
      "We discuss the idea, business objectives, target audience and what success should look like.",
  },
  {
    number: "02",
    title: "The direction",
    description:
      "The structure, design direction and project requirements are established before development progresses.",
  },
  {
    number: "03",
    title: "The development",
    description:
      "The website or application is developed with attention to functionality, responsiveness and quality.",
  },
  {
    number: "04",
    title: "The delivery",
    description:
      "The result is reviewed, refined and prepared for delivery according to the agreed project scope.",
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
              Great digital experiences are built through understanding,
              collaboration and attention to detail. Explore illustrative
              examples of how feedback can be presented on this portfolio.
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
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#98A8A0]">Illustrative profiles</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[#A5FFE3]">03</p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#98A8A0]">Project categories</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-4xl font-semibold text-[#A5FFE3]">01</p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#98A8A0]">Standard: authenticity</p>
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
                These fictional examples demonstrate the intended presentation
                of future client feedback. The portraits are stock images and
                are not the people quoted.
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
                      <p className="mt-1 text-[10px] text-[#FFD39A]">Illustrative profile</p>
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
                A good website is only part of the <span className="text-[#00C896]">experience.</span>
              </h2>
              <p className="mt-7 leading-8 text-[#98A8A0]">
                The quality of a project is not measured by appearance alone.
                Understanding the brief, communicating clearly, making
                thoughtful decisions and delivering a useful result are all
                important parts of the experience.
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
              The principles behind <span className="text-[#00C896]">every project.</span>
            </h2>
            <p className="mt-6 leading-8 text-[#98A8A0]">
              A strong client experience starts long before the final website
              is delivered. These are the principles that guide my approach.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {principles.map((item) => (
              <article key={item.number} className="testimonial-card rounded-3xl p-7 sm:p-9">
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
                From the first conversation to <span className="text-[#00C896]">the final result.</span>
              </h2>
              <p className="mt-6 leading-8 text-[#98A8A0]">
                Every project follows a clear direction. The exact process
                depends on its scope, but the goal remains the same: a
                thoughtful and well-executed result.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {collaborationStages.map((stage) => (
                <div key={stage.number} className="flex gap-6 border-t border-[#00C896]/30 pt-7">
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
                Let&apos;s build something worth <span className="text-[#00C896]">talking about.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl leading-8 text-[#98A8A0]">
                Have a business idea, website requirement or digital product
                in mind? Let&apos;s start with a conversation.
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