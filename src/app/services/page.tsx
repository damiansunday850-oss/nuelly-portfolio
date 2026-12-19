import Link from "next/link";

const services = [
  {
    number: "01",
    eyebrow: "Establish your digital presence",
    title: "Website Design & Development",
    subtitle: "A website that represents your business properly.",
    description:
      "Your website is often one of the first places potential customers encounter your business. It should communicate what you do, establish credibility and make it easy for visitors to take the next step.",
    details:
      "I build modern, responsive websites with a focus on clear structure, purposeful layouts and practical functionality. From business websites to personal portfolios and service-based platforms, the goal is to create a digital experience that reflects the identity and objectives of the brand.",
    problems: [
      "Your business has no professional online presence.",
      "Potential customers struggle to understand your services.",
      "Your existing website does not represent your brand effectively.",
      "Visitors cannot easily find important information or contact you.",
    ],
    features: [
      {
        title: "Responsive design",
        description:
          "Layouts that adapt to desktop, tablet and mobile screens.",
      },
      {
        title: "Structured pages",
        description:
          "Well-organised pages that make information easier to navigate.",
      },
      {
        title: "Brand presentation",
        description:
          "A consistent visual direction that supports your business identity.",
      },
      {
        title: "Contact functionality",
        description:
          "Clear contact options and enquiry pathways for potential customers.",
      },
      {
        title: "Performance-conscious development",
        description:
          "Thoughtful implementation that avoids unnecessary complexity.",
      },
      {
        title: "Search-friendly structure",
        description:
          "Meaningful page titles, descriptions and organised content.",
      },
    ],
    deliverables: [
      "A professionally structured website",
      "Responsive page layouts",
      "Navigation and content organisation",
      "Contact and enquiry sections",
      "Basic on-page SEO setup",
      "Testing and deployment preparation",
    ],
    ideal:
      "Small businesses, startups, professionals, entrepreneurs, personal brands and organisations that need a professional website.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    eyebrow: "Build beyond static pages",
    title: "Full-Stack Web Application Development",
    subtitle: "Functional applications built around real needs.",
    description:
      "Some projects require more than displaying information. They need systems that process information, manage users, store records and support business operations.",
    details:
      "Full-stack development connects the user-facing interface with the underlying application logic and database. The result is a web application in which different parts work together to support a defined purpose, from managing records to handling user accounts and structured workflows.",
    problems: [
      "Your business relies on manual processes that could be organised digitally.",
      "You need a website that stores and manages information.",
      "Users need to register, sign in or access protected features.",
      "You need an application that connects an interface to a database.",
    ],
    features: [
      {
        title: "Frontend development",
        description:
          "Interactive interfaces that allow users to work with the application.",
      },
      {
        title: "Backend integration",
        description:
          "Application logic and services that support the user experience.",
      },
      {
        title: "Database integration",
        description:
          "Structured storage and retrieval of application information.",
      },
      {
        title: "Authentication",
        description:
          "User registration, sign-in and protected access where required.",
      },
      {
        title: "Data management",
        description:
          "Create, read, update and manage records through application workflows.",
      },
      {
        title: "Application workflows",
        description:
          "Functional processes designed around the needs of the project.",
      },
    ],
    deliverables: [
      "A structured web application",
      "Frontend and backend integration",
      "Database-connected functionality",
      "Authentication where required",
      "Application-specific features",
      "Testing and deployment preparation",
    ],
    ideal:
      "Businesses, startups and individuals who need more than a traditional website, such as booking systems, management tools, portals or data-driven applications.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    number: "03",
    eyebrow: "Improve what already exists",
    title: "Website Redesign & Improvement",
    subtitle: "Give your existing website a better direction.",
    description:
      "An existing website can become outdated, difficult to navigate or inconsistent with the direction of a business. A redesign creates an opportunity to improve how the website looks, feels and works.",
    details:
      "I approach website improvement by looking at the existing structure, identifying areas that need attention and refining the experience. Depending on the project, this may involve reorganising pages, improving layouts, making the website responsive or refining existing functionality.",
    problems: [
      "Your website looks outdated or inconsistent.",
      "The mobile experience is difficult to use.",
      "Important information is poorly organised.",
      "Visitors struggle to navigate between pages.",
      "The website no longer reflects your current business identity.",
    ],
    features: [
      {
        title: "Visual refinement",
        description:
          "Improve spacing, typography, layout and visual consistency.",
      },
      {
        title: "Mobile responsiveness",
        description:
          "Make the website easier to use across different screen sizes.",
      },
      {
        title: "Navigation improvements",
        description:
          "Create a clearer structure and make important pages easier to find.",
      },
      {
        title: "Content organisation",
        description:
          "Present information in a more understandable and useful way.",
      },
      {
        title: "Interface improvements",
        description:
          "Refine buttons, forms, menus and other interactive elements.",
      },
      {
        title: "Technical corrections",
        description:
          "Address agreed layout and functionality issues in the existing website.",
      },
    ],
    deliverables: [
      "Review of the existing website",
      "Identified improvement areas",
      "Updated page layouts",
      "Responsive design refinements",
      "Agreed interface and functionality corrections",
      "Final review and testing",
    ],
    ideal:
      "Businesses and website owners who already have a website but need a more modern, organised and user-friendly experience.",
    technologies: ["React", "Next.js", "CSS", "Tailwind CSS", "TypeScript"],
  },
  {
    number: "04",
    eyebrow: "Keep your website in good shape",
    title: "Website Maintenance & Technical Support",
    subtitle: "A website needs attention beyond its launch.",
    description:
      "Launching a website is an important milestone, but websites may need updates, corrections and technical attention as their content, requirements and supporting technologies change.",
    details:
      "Maintenance and technical support focus on keeping an existing website organised and addressing agreed issues. This may include content changes, troubleshooting, layout corrections and practical improvements to existing functionality.",
    problems: [
      "Your website contains outdated information.",
      "Some pages or interface elements are not working correctly.",
      "You need help making agreed content changes.",
      "You have encountered a technical issue that needs investigation.",
      "Your website needs periodic review and improvement.",
    ],
    features: [
      {
        title: "Content updates",
        description:
          "Make agreed changes to text, images and website information.",
      },
      {
        title: "Bug investigation",
        description:
          "Investigate reported issues and identify possible causes.",
      },
      {
        title: "Layout corrections",
        description:
          "Address visual problems and inconsistent page layouts.",
      },
      {
        title: "Functionality checks",
        description:
          "Review agreed features and check whether they work as expected.",
      },
      {
        title: "Technical improvements",
        description:
          "Make practical improvements to existing website components.",
      },
      {
        title: "Ongoing support",
        description:
          "Provide support according to an agreed maintenance arrangement.",
      },
    ],
    deliverables: [
      "Review of reported website issues",
      "Agreed content and layout updates",
      "Troubleshooting and corrections",
      "Testing of affected functionality",
      "A summary of completed work",
    ],
    ideal:
      "Businesses, professionals and organisations that already have a website and need occasional or scheduled technical assistance.",
    technologies: ["Next.js", "React", "CSS", "JavaScript", "TypeScript"],
  },
];

const process = [
  {
    number: "01",
    title: "Discovery & Understanding",
    description:
      "Every project begins with a conversation. I learn about your business, your audience, the problem you want to solve and what you expect the finished website or application to achieve.",
    points: [
      "Understand the project objectives.",
      "Identify the intended audience.",
      "Discuss required features and functionality.",
      "Establish the project scope.",
    ],
  },
  {
    number: "02",
    title: "Planning & Structure",
    description:
      "Before development begins, the project needs a clear direction. I organise the required pages, features and workflows so that implementation follows an agreed structure.",
    points: [
      "Define the website or application structure.",
      "Plan important user journeys.",
      "Identify the technical requirements.",
      "Agree on the project deliverables.",
    ],
  },
  {
    number: "03",
    title: "Design & Development",
    description:
      "The planned structure is translated into a working digital experience. Attention is given to the interface, responsiveness, functionality and the relationship between different parts of the project.",
    points: [
      "Develop the user interface.",
      "Implement agreed functionality.",
      "Connect required services and databases.",
      "Review progress against the project scope.",
    ],
  },
  {
    number: "04",
    title: "Testing & Refinement",
    description:
      "A project should be reviewed before delivery. I check the agreed functionality, inspect layouts across screen sizes and address issues identified during testing.",
    points: [
      "Check page layouts and navigation.",
      "Test agreed forms and interactions.",
      "Review mobile and desktop presentation.",
      "Correct identified issues.",
    ],
  },
  {
    number: "05",
    title: "Delivery & Handover",
    description:
      "Once the agreed work has been reviewed, the project is prepared for delivery. The final handover covers the completed work and any agreed instructions or support arrangements.",
    points: [
      "Prepare the finished project for launch.",
      "Complete the agreed delivery requirements.",
      "Provide relevant handover information.",
      "Discuss any ongoing support requirements.",
    ],
  },
];

const technologies = [
  {
    name: "HTML",
    category: "Structure",
    description:
      "Provides the semantic structure and content of web pages.",
  },
  {
    name: "CSS",
    category: "Presentation",
    description:
      "Controls layouts, visual presentation, spacing and responsive styling.",
  },
  {
    name: "JavaScript",
    category: "Interactivity",
    description:
      "Adds behaviour and interactive functionality to web experiences.",
  },
  {
    name: "React",
    category: "Frontend",
    description:
      "Supports the development of reusable and interactive user interfaces.",
  },
  {
    name: "Next.js",
    category: "Web framework",
    description:
      "Provides application routing and additional tools for building web experiences.",
  },
  {
    name: "TypeScript",
    category: "Development",
    description:
      "Adds static type checking to help make application code more predictable.",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description:
      "Provides utility classes for building consistent and responsive interfaces.",
  },
  {
    name: "Supabase",
    category: "Backend services",
    description:
      "Provides services such as authentication, database access and storage.",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    description:
      "A relational database system for organising and managing application data.",
  },
];

const principles = [
  {
    number: "01",
    title: "Purpose before appearance",
    description:
      "A website should do more than look attractive. Its structure and functionality should support the reason it exists.",
  },
  {
    number: "02",
    title: "Clarity in every detail",
    description:
      "Good digital experiences make information easier to understand and important actions easier to find.",
  },
  {
    number: "03",
    title: "Responsive by design",
    description:
      "A website should provide a considered experience across mobile devices, tablets and desktop screens.",
  },
  {
    number: "04",
    title: "Continuous improvement",
    description:
      "Development involves reviewing decisions, solving problems and improving the quality of the final result.",
  },
];

const faqs = [
  {
    question: "What information do you need before starting a project?",
    answer:
      "I need to understand what you want to build, the purpose of the project, who it is for and the functionality you expect. Any existing website, brand assets, content or reference examples can also help establish the direction.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "The cost depends on the project scope, number of pages, required functionality, integrations and overall complexity. After understanding your requirements, I can discuss a suitable project scope and provide a quotation.",
  },
  {
    question: "How long does website development take?",
    answer:
      "Timelines depend on the size and complexity of the project, the availability of content and how quickly decisions and feedback are provided. A realistic timeline is discussed after the requirements have been established.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Responsive design is part of the development approach. The website layout is planned to adapt to mobile phones, tablets and desktop screens, with testing across relevant screen sizes.",
  },
  {
    question: "Can you build a website with a database?",
    answer:
      "Yes, projects that require data storage and management can be developed with appropriate backend and database services. The specific architecture depends on the features and security requirements of the application.",
  },
  {
    question: "Can you improve a website that has already been built?",
    answer:
      "Yes. Existing websites can be reviewed for agreed visual, structural and functional improvements. The first step is understanding the current technology, the problems involved and the changes required.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Maintenance and technical support can be discussed according to the website's needs. The work, frequency, responsibilities and support arrangement should be agreed before the engagement begins.",
  },
  {
    question: "How do I get started?",
    answer:
      "Use the contact page to send a project enquiry. Explain what you want to build, what problem it should solve and any important requirements. We can then discuss the next steps.",
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page relative min-h-screen overflow-hidden bg-[#090D0C] text-[#F4F7F4]">
      <style>{`
        .services-ambience {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .services-content {
          position: relative;
          z-index: 1;
        }

        .service-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(105px);
          opacity: 0.15;
          will-change: transform;
        }

        .service-orb-one {
          width: 380px;
          height: 380px;
          top: 5%;
          left: -180px;
          background: #00C896;
          animation: service-drift-one 20s ease-in-out infinite alternate;
        }

        .service-orb-two {
          width: 350px;
          height: 350px;
          top: 40%;
          right: -170px;
          background: #00C896;
          opacity: 0.11;
          animation: service-drift-two 24s ease-in-out infinite alternate;
        }

        .service-orb-three {
          width: 420px;
          height: 420px;
          bottom: -100px;
          left: 25%;
          background: #14221E;
          opacity: 0.4;
          animation: service-drift-three 22s ease-in-out infinite alternate;
        }

        .service-grid {
          position: absolute;
          inset: 0;
          opacity: 0.1;
          background-image:
            linear-gradient(rgba(165,255,227,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(165,255,227,0.035) 1px, transparent 1px);
          background-size: 65px 65px;
          animation: service-grid-move 35s linear infinite;
        }

        .service-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #A5FFE3;
          box-shadow: 0 0 12px #00C896;
          animation: service-particle-float 13s ease-in-out infinite;
          opacity: 0;
        }

        .sp-one { left: 14%; top: 20%; }
        .sp-two { left: 80%; top: 32%; animation-delay: 3s; }
        .sp-three { left: 60%; top: 65%; animation-delay: 6s; }
        .sp-four { left: 25%; top: 85%; animation-delay: 2s; }
        .sp-five { left: 92%; top: 78%; animation-delay: 8s; }

        .service-orbit {
          position: absolute;
          right: -65px;
          top: 50%;
          width: 340px;
          height: 340px;
          border: 1px solid rgba(165,255,227,0.13);
          border-radius: 50%;
          transform: translateY(-50%);
          animation: service-orbit-pulse 8s ease-in-out infinite;
        }

        .service-orbit::before {
          content: "";
          position: absolute;
          inset: 25px;
          border: 1px dashed rgba(0,200,150,0.3);
          border-radius: 50%;
          animation: service-spin 35s linear infinite;
        }

        .service-orbit::after {
          content: "";
          position: absolute;
          top: 45px;
          left: 55px;
          width: 9px;
          height: 9px;
          background: #00C896;
          border-radius: 50%;
          box-shadow: 0 0 20px #00C896;
        }

        .service-card {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.09);
          background: rgba(255,255,255,0.025);
          transition: transform 0.45s ease, border-color 0.45s ease,
            background 0.45s ease;
        }

        .service-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #00C896, transparent);
          transition: left 0.7s ease;
        }

        .service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(0,200,150,0.45);
          background: rgba(20,34,30,0.55);
        }

        .service-card:hover::before {
          left: 140%;
        }

        .service-number {
          transition: color 0.35s ease, text-shadow 0.35s ease;
        }

        .service-card:hover .service-number {
          color: #A5FFE3;
          text-shadow: 0 0 18px rgba(0,200,150,0.45);
        }

        .service-tag {
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        .service-tag:hover {
          background: rgba(0,200,150,0.12);
          border-color: rgba(0,200,150,0.5);
        }

        .process-line {
          position: relative;
        }

        .process-line::after {
          content: "";
          position: absolute;
          left: 16px;
          top: 40px;
          bottom: -45px;
          width: 1px;
          background: linear-gradient(to bottom, rgba(0,200,150,0.5), transparent);
        }

        .process-line:last-child::after {
          display: none;
        }

        .service-detail {
          border-left: 1px solid rgba(0,200,150,0.35);
          padding-left: 1.25rem;
        }

        .service-feature {
          border-top: 1px solid rgba(255,255,255,0.09);
          padding-top: 1.25rem;
        }

        .service-faq {
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding: 1.5rem 0;
        }

        .service-faq summary {
          cursor: pointer;
          list-style: none;
        }

        .service-faq summary::-webkit-details-marker {
          display: none;
        }

        .service-faq summary::after {
          content: "+";
          color: #00C896;
          font-size: 1.5rem;
          line-height: 1;
          transition: transform 0.25s ease;
        }

        .service-faq[open] summary::after {
          transform: rotate(45deg);
        }

        .service-faq[open] {
          border-bottom-color: rgba(0,200,150,0.35);
        }

        @keyframes service-drift-one {
          to { transform: translate(170px, 190px) scale(1.3); }
        }

        @keyframes service-drift-two {
          to { transform: translate(-170px, 130px) scale(1.25); }
        }

        @keyframes service-drift-three {
          to { transform: translate(120px, -130px) scale(1.2); }
        }

        @keyframes service-grid-move {
          to { background-position: 65px 65px; }
        }

        @keyframes service-particle-float {
          0% { transform: translateY(30px) scale(0.5); opacity: 0; }
          25% { opacity: 0.7; }
          75% { opacity: 0.4; }
          100% { transform: translateY(-100px) scale(1.2); opacity: 0; }
        }

        @keyframes service-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes service-orbit-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        @media (max-width: 767px) {
          .service-orbit {
            width: 190px;
            height: 190px;
            right: -110px;
            opacity: 0.4;
          }

          .service-orbit::before {
            inset: 15px;
          }

          .service-orbit::after {
            top: 20px;
            left: 30px;
          }

          .service-orb {
            filter: blur(75px);
            opacity: 0.1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .services-page *,
          .services-page *::before,
          .services-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="services-ambience" aria-hidden="true">
        <div className="service-grid" />
        <div className="service-orb service-orb-one" />
        <div className="service-orb service-orb-two" />
        <div className="service-orb service-orb-three" />
        <div className="service-particle sp-one" />
        <div className="service-particle sp-two" />
        <div className="service-particle sp-three" />
        <div className="service-particle sp-four" />
        <div className="service-particle sp-five" />
      </div>

      <div className="services-content">
        {/* HERO */}
        <section className="relative overflow-hidden px-6 pb-24 pt-28 lg:px-10 lg:pb-36 lg:pt-40">
          <div className="service-orbit pointer-events-none" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-10 flex items-center gap-4">
              <span className="h-px w-12 bg-[#00C896]" />
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#00C896]">
                Web development services
              </p>
            </div>

            <h1 className="max-w-6xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[100px]">
              Ideas into
              <br />
              <span className="text-[#00C896]">digital reality.</span>
            </h1>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-[1fr_0.7fr] lg:gap-24">
              <p className="max-w-2xl text-2xl leading-relaxed text-white/80 sm:text-3xl">
                Thoughtful development. Purposeful functionality.
                Digital experiences designed around real needs.
              </p>

              <div className="flex flex-col justify-between gap-8">
                <p className="leading-8 text-white/50">
                  I focus on building and improving websites and web
                  applications that help businesses and individuals
                  establish their online presence, communicate clearly
                  and support their digital operations.
                </p>

                <div className="flex items-center gap-3 text-sm text-[#A5FFE3]">
                  <span className="h-2 w-2 rounded-full bg-[#00C896] shadow-[0_0_12px_#00C896]" />
                  Design. Develop. Improve.
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap gap-4">
              <Link
                href="#services"
                className="rounded-full bg-[#00C896] px-7 py-4 text-sm font-semibold text-[#090D0C] transition hover:bg-[#A5FFE3]"
              >
                Explore services ↓
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white/75 transition hover:border-[#00C896]/60 hover:text-[#A5FFE3]"
              >
                Discuss a project ↗
              </Link>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="border-y border-white/[0.08] bg-[#101714]/75 px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                A practical approach
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Technology should solve problems, not create them.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-white/55">
              <p>
                A successful website is not simply a collection of
                attractive pages. It should have a clear purpose, an
                understandable structure and functionality that supports
                the people using it.
              </p>
              <p>
                That is the thinking behind my approach to web development.
                I focus on understanding what a project needs before
                deciding how it should be built. The objective is to
                create a digital solution that is useful, accessible
                across devices and appropriate for its intended purpose.
              </p>
              <p>
                Whether the requirement is a business website, a
                database-connected application or improvements to an
                existing platform, the process begins with clarity,
                planning and an agreed project scope.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                What I can help build
              </p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                Development services built around your goals.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-white/45">
                Explore the areas of web development I focus on, the
                problems each service addresses and the kind of work
                involved in delivering a solution.
              </p>
            </div>

            <div className="space-y-8">
              {services.map((service, index) => (
                <article
                  key={service.number}
                  className="service-card rounded-3xl p-7 sm:p-10 lg:p-14"
                >
                  <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="service-number text-5xl font-light text-[#00C896]/60">
                          {service.number}
                        </span>
                        <span className="text-xs uppercase tracking-[0.25em] text-white/30">
                          0{index + 1} / 04
                        </span>
                      </div>

                      <p className="mt-14 text-xs font-semibold uppercase tracking-[0.25em] text-[#00C896]">
                        {service.eyebrow}
                      </p>

                      <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                        {service.title}
                      </h3>

                      <p className="mt-5 text-lg leading-8 text-[#A5FFE3]/75">
                        {service.subtitle}
                      </p>

                      <div className="mt-8 space-y-5 leading-8 text-white/50">
                        <p>{service.description}</p>
                        <p>{service.details}</p>
                      </div>

                      <div className="mt-9 flex flex-wrap gap-2">
                        {service.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="service-tag rounded-full border border-[#A5FFE3]/15 px-3 py-2 text-xs text-[#A5FFE3]/75"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-10">
                      <div>
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
                          Problems this service addresses
                        </p>
                        <ul className="space-y-4">
                          {service.problems.map((problem) => (
                            <li key={problem} className="flex items-start gap-3 text-sm leading-7 text-white/60">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C896]" />
                              {problem}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
                          What the work can involve
                        </p>
                        <div className="grid gap-x-7 gap-y-7 sm:grid-cols-2">
                          {service.features.map((feature) => (
                            <div key={feature.title} className="service-feature">
                              <h4 className="font-semibold text-white/85">
                                {feature.title}
                              </h4>
                              <p className="mt-2 text-sm leading-7 text-white/45">
                                {feature.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00C896]">
                          Typical deliverables
                        </p>
                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                          {service.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex items-start gap-3 text-sm leading-6 text-white/60">
                              <span className="text-[#00C896]">↗</span>
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="service-detail">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
                          Who this is for
                        </p>
                        <p className="mt-3 leading-7 text-white/65">
                          {service.ideal}
                        </p>
                      </div>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 text-sm font-semibold text-[#A5FFE3] transition hover:gap-5"
                      >
                        Discuss this service <span>↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY STACK */}
        <section className="border-y border-white/[0.08] bg-[#101714]/75 px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                  Technology & tools
                </p>
                <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                  The technologies behind the work.
                </h2>
                <p className="mt-7 leading-8 text-white/45">
                  Different projects require different tools. My
                  development direction focuses on modern web
                  technologies that support structured interfaces,
                  application functionality and data-driven experiences.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {technologies.map((technology, index) => (
                  <article
                    key={technology.name}
                    className="service-card rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xl font-semibold text-white/90">
                        {technology.name}
                      </h3>
                      <span className="text-xs text-[#00C896]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#A5FFE3]/55">
                      {technology.category}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/45">
                      {technology.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <p className="mt-12 border-t border-white/10 pt-7 text-sm leading-7 text-white/35">
              The technology selected for a project depends on its
              requirements. Not every project needs every tool listed here.
            </p>
          </div>
        </section>

        {/* PROCESS */}
        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                How I work
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                A clear process from idea to delivery.
              </h2>
              <p className="mt-6 leading-8 text-white/45">
                Every project is different, but a structured process
                helps keep expectations clear and decisions organised.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              {process.map((step) => (
                <article
                  key={step.number}
                  className="process-line relative pl-14"
                >
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#00C896]/50 bg-[#14221E] text-xs text-[#A5FFE3]">
                    {step.number}
                  </span>

                  <h3 className="text-2xl font-semibold sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-4 max-w-xl leading-8 text-white/50">
                    {step.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-6 text-white/45">
                        <span className="text-[#00C896]">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORKING PRINCIPLES */}
        <section className="border-y border-white/[0.08] bg-[#101714]/75 px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                My approach
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                The thinking behind every project.
              </h2>
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              {principles.map((principle) => (
                <article
                  key={principle.number}
                  className="border-t border-white/10 py-9 md:px-8 md:odd:pl-0 md:even:border-l md:even:border-l-white/10 md:even:pr-0"
                >
                  <p className="text-sm font-medium tracking-[0.2em] text-[#00C896]">
                    {principle.number}
                  </p>
                  <h3 className="mt-5 text-2xl font-semibold">
                    {principle.title}
                  </h3>
                  <p className="mt-4 max-w-lg leading-8 text-white/45">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                Frequently asked questions
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Before we get started.
              </h2>
              <p className="mt-7 leading-8 text-white/45">
                Here are answers to some common questions about
                website development, project requirements and working
                together.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-[#A5FFE3] transition hover:gap-5"
              >
                Have another question? Contact me <span>↗</span>
              </Link>
            </div>

            <div>
              {faqs.map((faq) => (
                <details key={faq.question} className="service-faq group">
                  <summary className="flex items-center justify-between gap-6 text-base font-medium text-white/85 sm:text-lg">
                    {faq.question}
                  </summary>
                  <p className="max-w-2xl pb-2 pt-5 text-sm leading-8 text-white/50">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-6 pb-28 lg:px-10">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#00C896]/20 bg-gradient-to-br from-[#14221E] via-[#101714] to-[#090D0C] px-8 py-20 sm:px-16 lg:py-28">
            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#00C896]/10 blur-[120px]" />

            <div className="relative">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em] text-[#00C896]">
                Have a project in mind?
              </p>

              <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Let's build something meaningful.
              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">
                Whether you need a new website, a functional web
                application or improvements to an existing platform,
                the first step is a conversation about your goals.
              </p>

              <Link
                href="/contact"
                className="mt-10 inline-flex items-center rounded-full bg-[#00C896] px-8 py-4 text-sm font-semibold text-[#090D0C] transition hover:bg-[#A5FFE3]"
              >
                Start a project enquiry <span className="ml-3">↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER */}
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