
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | NUELLY — Web Development Portfolio",
  description:
    "Explore web development projects and creative website concepts by NUELLY, featuring modern business websites, e-commerce experiences and responsive digital products.",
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
  preview: "restaurant" | "store" | "hotel" | "fitness" | "health" | "fashion";
  technologies: string[];
  github?: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "Harvard Restaurant",
    category: "Restaurant Website",
    description:
      "A premium restaurant and lounge website concept focused on presenting the dining experience, showcasing menu offerings and making reservations and online ordering easier.",
    status: "In Development",
    type: "real",
    preview: "restaurant",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    name: "Henry Gadgets",
    category: "E-commerce",
    description:
      "An online technology storefront designed to showcase smartphones, laptops and accessories through a structured shopping experience.",
    status: "Prototype",
    type: "real",
    preview: "store",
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
    preview: "hotel",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "04",
    name: "Elevate Fitness",
    category: "Fitness Website Concept",
    description:
      "A modern fitness website concept built around bold visual presentation, membership information, training programmes and a clear user journey.",
    status: "Concept Project",
    type: "concept",
    preview: "fitness",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "05",
    name: "Medora Health",
    category: "Healthcare Website Concept",
    description:
      "A clean healthcare website concept focused on communicating medical services, introducing healthcare professionals and simplifying appointment enquiries.",
    status: "Concept Project",
    type: "concept",
    preview: "health",
    technologies: ["Next.js", "TypeScript", "CSS"],
  },
  {
    number: "06",
    name: "Maison Élan",
    category: "Fashion E-commerce Concept",
    description:
      "A luxury fashion storefront concept exploring editorial layouts, product presentation and a refined online shopping experience.",
    status: "Concept Project",
    type: "concept",
    preview: "fashion",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },
];

function ProjectPreviewDesign({ type }: { type: Project["preview"] }) {
  return (
    <div className={`project-preview preview-${type}`}>
      <div className="preview-browser">
        <div className="browser-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-address">preview.nuelly.dev</div>
      </div>

      {type === "restaurant" && (
        <div className="preview-restaurant">
          <div className="mini-nav">
            <strong>HARVARD.</strong>
            <span>HOME　 MENU　 ABOUT</span>
          </div>
          <div className="restaurant-content">
            <span>AN EXPERIENCE BEYOND DINING</span>
            <h3>
              Good food.
              <br />
              Great moments.
            </h3>
            <div className="mini-button">EXPLORE MENU ↗</div>
          </div>
          <div className="restaurant-bottom">
            RESTAURANT · LOUNGE · EXPERIENCE
          </div>
        </div>
      )}

      {type === "store" && (
        <div className="preview-store">
          <div className="mini-nav">
            <strong>
              HENRY<span>GADGETS</span>
            </strong>
            <span>PHONES　 LAPTOPS　 ACCESSORIES</span>
          </div>
          <div className="store-content">
            <div>
              <span>TECHNOLOGY, REDEFINED</span>
              <h3>
                Upgrade
                <br />
                your world.
              </h3>
              <div className="mini-button">SHOP NOW ↗</div>
            </div>
            <div className="phone-mockup">
              <div className="phone-camera" />
              <div className="phone-screen">H</div>
            </div>
          </div>
          <div className="store-footer">
            SMARTPHONES　 ·　 LAPTOPS　 ·　 MORE
          </div>
        </div>
      )}

      {type === "hotel" && (
        <div className="preview-hotel">
          <div className="mini-nav">
            <strong>VINPY HOTELS</strong>
            <span>STAY　 EXPERIENCE　 CONTACT</span>
          </div>
          <div className="hotel-content">
            <span>YOUR COMFORT, OUR PRIORITY</span>
            <h3>
              Stay somewhere
              <br />
              exceptional.
            </h3>
            <div className="mini-button">DISCOVER OUR ROOMS ↗</div>
          </div>
          <div className="hotel-footer">
            A BETTER WAY TO EXPERIENCE HOSPITALITY
          </div>
        </div>
      )}

      {type === "fitness" && (
        <div className="preview-fitness">
          <div className="mini-nav">
            <strong>
              ELV<span>ATE.</span>
            </strong>
            <span>PROGRAMMES　 TRAINERS</span>
          </div>
          <div className="fitness-content">
            <span>BUILT THROUGH DISCIPLINE</span>
            <h3>
              STRONGER
              <br />
              EVERY DAY.
            </h3>
            <div className="mini-button">START YOUR JOURNEY ↗</div>
          </div>
          <div className="fitness-mark">E.</div>
        </div>
      )}

      {type === "health" && (
        <div className="preview-health">
          <div className="mini-nav">
            <strong>
              medora<span>+</span>
            </strong>
            <span>CARE　 SERVICES　 ABOUT</span>
          </div>
          <div className="health-content">
            <span>CARE THAT COMES FIRST</span>
            <h3>
              Your health.
              <br />
              Our priority.
            </h3>
            <div className="mini-button">EXPLORE SERVICES ↗</div>
          </div>
          <div className="health-symbol">+</div>
        </div>
      )}

      {type === "fashion" && (
        <div className="preview-fashion">
          <div className="mini-nav">
            <strong>MAISON ÉLAN</strong>
            <span>COLLECTIONS　 JOURNAL</span>
          </div>
          <div className="fashion-content">
            <span>THE ART OF PERSONAL STYLE</span>
            <h3>
              Less, but
              <br />
              exceptional.
            </h3>
            <div className="mini-button">DISCOVER COLLECTION ↗</div>
          </div>
          <div className="fashion-mark">M.</div>
        </div>
      )}
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <details className="project-flip">
      <summary aria-label={`View details about ${project.name}`}>
        <div className="project-flip-inner">
          <div className="project-flip-front">
            <ProjectPreviewDesign type={project.preview} />
            <div className="preview-hint">HOVER TO EXPLORE ↗</div>
          </div>

          <div className="project-flip-back">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
              {project.category}
            </span>

            <h3 className="mt-5 text-2xl font-semibold">
              {project.name}
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/65">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/65"
                >
                  {technology}
                </span>
              ))}
            </div>

            <span className="mt-auto pt-5 text-xs text-[#A5FFE3]">
              {project.status} · Click to return
            </span>
          </div>
        </div>
      </summary>
    </details>
  );
}

export default function ProjectsPage() {
  return (
    <main className="projects-page min-h-screen overflow-hidden bg-[#090D0C] text-[#F4F7F4]">
      <style>{`
        .projects-page {
          position: relative;
          isolation: isolate;
        }

        .projects-page::before {
          content: "";
          position: absolute;
          top: 0;
          left: -180px;
          width: 450px;
          height: 450px;
          border-radius: 50%;
          background: #00C896;
          filter: blur(170px);
          opacity: 0.09;
          pointer-events: none;
          z-index: -1;
        }

        .projects-hero {
          position: relative;
        }

        .projects-hero::after {
          content: "";
          position: absolute;
          width: 340px;
          height: 340px;
          right: -130px;
          top: 15%;
          border: 1px solid rgba(0,200,150,0.13);
          border-radius: 50%;
          box-shadow: 0 0 0 35px rgba(0,200,150,0.025),
                      0 0 0 75px rgba(0,200,150,0.018);
          pointer-events: none;
        }

        /* Consistent project card alignment */

        .project-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: border-color 0.4s ease, background 0.4s ease;
        }

        .project-card:hover {
          border-color: rgba(0,200,150,0.4);
          background: rgba(20,34,30,0.55);
        }

        .project-card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
        }

        .project-card-description {
          flex: 1;
        }

        .project-card-bottom {
          margin-top: auto;
        }

        /* Equal-sized preview windows */

        .project-flip {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          perspective: 1200px;
          border-radius: 12px;
          overflow: hidden;
          background: #121916;
        }

        .project-flip summary {
          display: block;
          width: 100%;
          height: 100%;
          cursor: pointer;
          list-style: none;
        }

        .project-flip summary::-webkit-details-marker {
          display: none;
        }

        .project-flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.75s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .project-flip:hover .project-flip-inner,
        .project-flip[open] .project-flip-inner {
          transform: rotateY(180deg);
        }

        .project-flip-front,
        .project-flip-back {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 12px;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .project-flip-front {
          background: #121916;
        }

        .project-flip-front .project-preview {
          width: 100%;
          height: 100%;
          border-radius: 12px;
        }

        .project-flip-back {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding: clamp(16px, 2vw, 28px);
          background: linear-gradient(145deg, #19372d, #101a16 70%, #090D0C);
          border: 1px solid rgba(0,200,150,0.3);
          transform: rotateY(180deg);
        }

        .project-flip-back h3 {
          font-size: clamp(18px, 2vw, 25px);
        }

        .project-flip-back p {
          font-size: clamp(11px, 1vw, 13px);
          line-height: 1.7;
        }

        .preview-hint {
          position: absolute;
          right: 12px;
          bottom: 12px;
          z-index: 5;
          padding: 6px 9px;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 20px;
          background: rgba(5,10,8,0.75);
          color: #A5FFE3;
          font-size: 8px;
          letter-spacing: 0.12em;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .project-flip-front:hover .preview-hint {
          opacity: 1;
        }

        .project-preview {
          position: relative;
          height: 100%;
          overflow: hidden;
          border-radius: 12px;
          background: #121916;
          isolation: isolate;
        }

        .preview-browser {
          position: absolute;
          z-index: 3;
          top: 0;
          left: 0;
          right: 0;
          height: 27px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 12px;
          background: rgba(8,12,11,0.85);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .browser-dots {
          display: flex;
          gap: 4px;
        }

        .browser-dots span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #718079;
        }

        .browser-address {
          margin: auto;
          font-size: 8px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.08em;
        }

        .mini-nav {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding: 16px 20px;
          font-size: 8px;
          letter-spacing: 0.1em;
        }

        .mini-nav strong {
          font-size: 12px;
          letter-spacing: 0.13em;
        }

        .mini-nav span {
          font-size: 7px;
          opacity: 0.65;
        }

        .mini-button {
          display: inline-block;
          margin-top: 16px;
          padding: 9px 12px;
          border: 1px solid currentColor;
          font-size: 7px;
          font-weight: 700;
          letter-spacing: 0.08em;
        }

        .preview-restaurant {
          position: absolute;
          inset: 27px 0 0;
          color: #f5eee1;
          background:
            radial-gradient(ellipse at 80% 65%, rgba(160,104,49,0.3), transparent 45%),
            linear-gradient(120deg, #201b17, #35261c 65%, #171310);
        }

        .restaurant-content {
          padding: 38px 25px 10px;
        }

        .restaurant-content > span,
        .hotel-content > span,
        .fitness-content > span,
        .health-content > span,
        .fashion-content > span {
          font-size: 7px;
          letter-spacing: 0.2em;
          opacity: 0.7;
        }

        .restaurant-content h3,
        .hotel-content h3,
        .health-content h3,
        .fashion-content h3 {
          margin-top: 12px;
          font-family: Georgia, serif;
          font-size: 30px;
          line-height: 1.05;
          font-weight: 400;
        }

        .restaurant-content .mini-button {
          color: #e8c58f;
        }

        .restaurant-bottom,
        .store-footer,
        .hotel-footer {
          position: absolute;
          bottom: 13px;
          left: 20px;
          font-size: 7px;
          letter-spacing: 0.16em;
          opacity: 0.55;
        }

        .preview-store {
          position: absolute;
          inset: 27px 0 0;
          color: #f5f5f5;
          background: radial-gradient(ellipse at 78% 60%, #214c4a, transparent 50%), #101a1b;
        }

        .preview-store .mini-nav strong span {
          color: #39d6b1;
        }

        .store-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 25px 30px;
        }

        .store-content > div:first-child > span {
          font-size: 7px;
          letter-spacing: 0.18em;
          color: #64d8bd;
        }

        .store-content h3 {
          margin-top: 8px;
          font-size: 32px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: -0.06em;
        }

        .store-content .mini-button {
          color: #5be0be;
        }

        .phone-mockup {
          position: relative;
          width: 80px;
          height: 140px;
          margin-right: 12px;
          padding: 6px;
          border: 2px solid #91a7a2;
          border-radius: 15px;
          background: #1a2928;
          transform: rotate(9deg);
          box-shadow: 0 15px 35px rgba(0,0,0,0.4);
        }

        .phone-camera {
          position: absolute;
          top: 9px;
          left: 50%;
          width: 20px;
          height: 5px;
          transform: translateX(-50%);
          border-radius: 5px;
          background: #0a1110;
        }

        .phone-screen {
          display: grid;
          place-items: center;
          height: 100%;
          border-radius: 10px;
          background: linear-gradient(145deg, #214d46, #0a1514);
          font-size: 35px;
          font-weight: 800;
          color: #5be0be;
        }

        .preview-hotel {
          position: absolute;
          inset: 27px 0 0;
          color: #f6ead7;
          background:
            linear-gradient(90deg, rgba(13,17,15,0.95), rgba(13,17,15,0.25)),
            radial-gradient(ellipse at 80% 65%, #8b7655, transparent 55%),
            #302a21;
        }

        .hotel-content {
          padding: 38px 25px 10px;
        }

        .hotel-content .mini-button {
          color: #e4c99e;
        }

        .preview-fitness {
          position: absolute;
          inset: 27px 0 0;
          overflow: hidden;
          color: white;
          background: linear-gradient(125deg, #151515, #302a20 75%, #a25d2c);
        }

        .preview-fitness .mini-nav strong span {
          color: #f1a35c;
        }

        .fitness-content {
          position: relative;
          z-index: 2;
          padding: 34px 25px;
        }

        .fitness-content > span {
          color: #f1a35c;
        }

        .fitness-content h3 {
          margin-top: 12px;
          font-size: 34px;
          line-height: 0.95;
          font-weight: 900;
          letter-spacing: -0.06em;
        }

        .fitness-content .mini-button {
          color: #f1a35c;
        }

        .fitness-mark {
          position: absolute;
          right: 20px;
          bottom: -30px;
          font-size: 160px;
          font-weight: 900;
          line-height: 1;
          color: rgba(255,255,255,0.07);
        }

        .preview-health {
          position: absolute;
          inset: 27px 0 0;
          color: #153d37;
          background: linear-gradient(120deg, #e5f2ed, #c5ded3);
        }

        .preview-health .mini-nav strong {
          color: #1b6253;
        }

        .preview-health .mini-nav strong span {
          color: #36a987;
        }

        .health-content {
          padding: 35px 25px;
        }

        .health-content > span {
          color: #368a72;
        }

        .health-content h3 {
          font-size: 32px;
        }

        .health-content .mini-button {
          color: #246b59;
        }

        .health-symbol {
          position: absolute;
          right: 35px;
          bottom: 20px;
          width: 90px;
          height: 90px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          color: #55a98e;
          font-size: 70px;
          font-weight: 200;
        }

        .preview-fashion {
          position: absolute;
          inset: 27px 0 0;
          color: #f2e8d8;
          background: linear-gradient(120deg, #28201d, #514035 70%, #8b725d);
        }

        .preview-fashion .mini-nav strong {
          font-family: Georgia, serif;
          letter-spacing: 0.2em;
        }

        .fashion-content {
          padding: 36px 25px;
        }

        .fashion-content h3 {
          font-size: 34px;
        }

        .fashion-content .mini-button {
          color: #e5c9a6;
        }

        .fashion-mark {
          position: absolute;
          right: 20px;
          bottom: -12px;
          font-family: Georgia, serif;
          font-size: 125px;
          color: rgba(255,255,255,0.1);
        }

        @media (max-width: 640px) {
          .mini-nav {
            padding: 14px;
          }

          .mini-nav span {
            font-size: 6px;
          }

          .restaurant-content,
          .hotel-content {
            padding-top: 30px;
          }

          .store-content {
            padding: 22px 20px;
          }

          .phone-mockup {
            width: 65px;
            height: 115px;
          }

          .project-flip-back {
            padding: 15px;
          }

          .project-flip-back h3 {
            margin-top: 10px;
          }

          .project-flip-back p {
            margin-top: 8px;
            line-height: 1.5;
          }

          .project-flip-back .mt-6 {
            margin-top: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .project-flip-inner,
          .project-card,
          .project-card * {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="projects-hero overflow-hidden px-6 pb-20 pt-32 lg:px-10 lg:pb-28 lg:pt-44">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[#00C896]" />
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#00C896]">
              Selected work & experiments
            </p>
          </div>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[100px]">
            Ideas into
            <br />
            <span className="text-[#00C896]">digital experiences.</span>
          </h1>

          <div className="mt-14 grid gap-10 border-t border-white/10 pt-9 lg:grid-cols-[1fr_0.65fr] lg:gap-24">
            <p className="max-w-2xl text-xl leading-relaxed text-white/65 sm:text-2xl">
              A collection of projects, experiments and creative concepts
              reflecting my journey in web development and my interest in
              building useful digital experiences.
            </p>

            <div className="flex flex-col justify-between gap-6">
              <p className="leading-8 text-white/40">
                From business websites to e-commerce experiences, every
                project represents an opportunity to explore ideas, solve
                problems and improve my approach to development.
              </p>
              <div className="flex gap-8">
                <div>
                  <p className="text-3xl font-semibold text-[#A5FFE3]">06</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-white/35">
                    Projects
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-[#A5FFE3]">03</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-white/35">
                    Development projects
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-[#A5FFE3]">03</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-white/35">
                    Concepts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.08] bg-[#101714]/65 px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                The portfolio
              </p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                Work in focus.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/40">
              A mix of development work and visual concepts. Each project is
              labelled according to its current status.
            </p>
          </div>

          <div className="grid items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="project-card overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-3"
              >
                <ProjectPreview project={project} />

                <div className="project-card-content px-4 pb-5 pt-6">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium tracking-widest text-[#00C896]">
                      PROJECT {project.number}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] ${
                        project.type === "concept"
                          ? "border-[#c5a46d]/30 text-[#d7b987]"
                          : "border-[#00C896]/25 text-[#A5FFE3]"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="mb-2 text-xs uppercase tracking-widest text-white/35">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {project.name}
                  </h3>
                  <p className="project-card-description mt-4 min-h-[104px] text-sm leading-7 text-white/45">
                    {project.description}
                  </p>

                  <div className="project-card-bottom">
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[10px] text-white/55"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#A5FFE3] transition hover:text-[#00C896]"
                      >
                        View GitHub repository <span>↗</span>
                      </a>
                    )}

                    {!project.github && (
                      <div className="mt-6 border-t border-white/[0.07] pt-4 text-xs text-white/30">
                        {project.type === "concept"
                          ? "Visual concept · Not a completed client project"
                          : "Development project · Preview representation"}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#00C896]/20 bg-gradient-to-br from-[#14221E] via-[#101714] to-[#090D0C] px-8 py-20 sm:px-16 lg:py-28">
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#00C896]/10 blur-[120px]" />

          <div className="relative">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
              Have a project in mind?
            </p>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Let's turn your next idea into something real.
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">
              Whether you need a business website, an online store or a
              custom digital experience, I'm interested in hearing what
              you're planning to build.
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-flex items-center rounded-full bg-[#00C896] px-8 py-4 text-sm font-semibold text-[#090D0C] transition hover:bg-[#A5FFE3]"
            >
              Start a conversation <span className="ml-3">↗</span>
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
    </main>
  );
}
