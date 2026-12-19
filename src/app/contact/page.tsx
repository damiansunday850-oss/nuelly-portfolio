
import ContactForm from "@/components/ContactForm";
import Link from "next/link";
import type { Metadata } from "next";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact | NUELLY — Let's Build Something Meaningful",
  description:
    "Get in touch with Sunday Emmanuel Emmanuel (NUELLY) for website development, business websites, digital projects and collaboration opportunities.",
  alternates: {
    canonical: "/contact",
  },
};

const socials = [
  {
    name: "Instagram",
    handle: "@nuelly.vibes",
    href: "https://www.instagram.com/nuelly.vibes/",
  },
  {
    name: "Facebook",
    handle: "Connect on Facebook",
    href: "https://www.facebook.com/profile.php?id=61591611628238",
  },
  {
    name: "X",
    handle: "@Nuelly6rr",
    href: "https://x.com/Nuelly6rr",
  },
];

const contactDetails = [
  {
    number: "01",
    title: "Email",
    description:
      "Have a project in mind, need a website, or want to discuss a possible collaboration? Send me an email with the details.",
    value: "damiansunday850@gmail.com",
    href: "mailto:damiansunday850@gmail.com",
    action: "Send an email",
  },
  {
    number: "02",
    title: "WhatsApp",
    description:
      "Prefer a direct conversation? Reach out on WhatsApp to discuss your ideas, ask questions, or make an enquiry.",
    value: "+234 802 447 9687",
    href: "https://wa.me/2348024479687",
    action: "Chat on WhatsApp",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <p className="contact-eyebrow">
            <span className="eyebrow-line" />
            CONTACT / 2026
          </p>

          <h1>
            Let&apos;s make
            <br />
            something <span>meaningful.</span>
          </h1>

          <p className="contact-hero-description">
            Every great digital experience begins with a conversation. Whether
            you have a clear vision, a business idea that needs a digital
            presence, or simply want to explore what is possible, I would be
            glad to hear from you.
          </p>

          <div className="contact-hero-actions">
            <a
              href="mailto:damiansunday850@gmail.com"
              className="contact-primary-btn"
            >
              Start a conversation <span>↗</span>
            </a>

            <Link href="/projects" className="contact-secondary-btn">
              Explore my work <span>→</span>
            </Link>
          </div>
        </div>

        <div className="contact-hero-side">
          <div className="hero-side-number">01 / 04</div>

          <div className="hero-side-content">
            <span className="hero-side-label">THE NEXT STEP</span>
            <h2>
              Good ideas
              <br />
              deserve to
              <br />
              be built well.
            </h2>
            <p>
              Tell me what you are working on. We can start with an idea and
              work towards a digital experience that serves a real purpose.
            </p>
          </div>

          <div className="hero-side-bottom">
            <span>WEB DEVELOPMENT</span>
            <span>CREATIVE THINKING</span>
          </div>
        </div>
      </section>

      <section className="contact-intro">
        <div className="contact-section-label">
          <span>01</span>
          <span>BEHIND THE MESSAGE</span>
        </div>

        <div className="contact-intro-content">
          <h2>
            A good project
            <br />
            starts with <span>clarity.</span>
          </h2>

          <div className="contact-intro-copy">
            <p>
              I believe a website should do more than simply look attractive.
              It should communicate clearly, represent the identity of a
              business, and make it easier for people to understand what that
              business offers.
            </p>

            <p>
              That is the thinking I bring to every project. I am interested in
              working with individuals, brands, and businesses that want to
              establish or improve their online presence through thoughtful
              web design and development.
            </p>

            <p>
              You do not need to have every detail figured out before reaching
              out. Share what you have in mind, the problem you want to solve,
              or the opportunity you want to explore. We can take it from
              there.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-conversation" id="conversation">
        <div className="contact-section-label">
          <span>02</span>
          <span>START A CONVERSATION</span>
        </div>

        <div className="conversation-heading">
          <div>
            <p className="contact-small-label">HAVE SOMETHING IN MIND?</p>
            <h2>
              Open to thoughtful,
              <br />
              meaningful <span>projects.</span>
            </h2>
          </div>

          <p className="conversation-heading-copy">
            Whether it is a new website, an existing project that needs
            attention, or a potential collaboration, I am open to hearing
            about it.
          </p>
        </div>

        <div className="contact-details-grid">
          {contactDetails.map((item) => (
            <article className="contact-detail-card" key={item.number}>
              <div className="detail-card-top">
                <span>{item.number}</span>
                <span className="detail-arrow">↗</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <a href={item.href} className="detail-link">
                <span>{item.value}</span>
                <span>↗</span>
              </a>

              <a href={item.href} className="detail-action">
                {item.action} <span>→</span>
              </a>
            </article>
          ))}
        </div>

        <ContactForm />
      </section>

      <section className="contact-process">
        <div className="contact-section-label">
          <span>03</span>
          <span>HOW WE CAN BEGIN</span>
        </div>

        <div className="process-heading">
          <h2>
            Simple steps.
            <br />
            <span>Clear direction.</span>
          </h2>

          <p>
            Starting a project should not feel complicated. The first
            conversation helps us understand the goal and determine the right
            direction.
          </p>
        </div>

        <div className="process-list">
          <article className="process-item">
            <span className="process-number">01</span>
            <div>
              <h3>Tell me about your idea</h3>
              <p>
                Share what you want to build, what your business does, and what
                you hope your website will achieve.
              </p>
            </div>
            <span className="process-symbol">↗</span>
          </article>

          <article className="process-item">
            <span className="process-number">02</span>
            <div>
              <h3>We discuss the direction</h3>
              <p>
                We can talk through the project requirements, the important
                features, the expected outcome, and the possible approach.
              </p>
            </div>
            <span className="process-symbol">↗</span>
          </article>

          <article className="process-item">
            <span className="process-number">03</span>
            <div>
              <h3>Plan the next steps</h3>
              <p>
                Once the details are clear, we can establish a suitable scope
                and discuss how to move the project forward.
              </p>
            </div>
            <span className="process-symbol">↗</span>
          </article>
        </div>
      </section>

      <section className="contact-socials">
        <div className="contact-section-label">
          <span>04</span>
          <span>ELSEWHERE ONLINE</span>
        </div>

        <div className="socials-content">
          <div>
            <p className="contact-small-label">LET&apos;S CONNECT</p>
            <h2>
              Find me
              <br />
              <span>online.</span>
            </h2>
            <p className="socials-description">
              You can also connect with me on social platforms. Follow along
              for updates, ideas, creative interests, and more of what I am
              working on.
            </p>
          </div>

          <div className="socials-list">
            {socials.map((social, index) => (
              <a
                href={social.href}
                key={social.name}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-index">0{index + 1}</span>
                <span className="social-name">{social.name}</span>
                <span className="social-handle">{social.handle}</span>
                <span className="social-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-final">
        <p className="contact-small-label">
          YOUR IDEA COULD BE THE NEXT PROJECT
        </p>

        <h2>
          Have something
          <br />
          worth <span>building?</span>
        </h2>

        <p>
          Do not let a good idea remain just an idea. Let&apos;s talk about what
          you have in mind and explore how we can bring it to life.
        </p>

        <a
          href="mailto:damiansunday850@gmail.com"
          className="contact-primary-btn"
        >
          Let&apos;s talk about your project <span>↗</span>
        </a>
      </section>

      <footer className="contact-footer">
        <Link href="/" className="contact-logo">
          NUELLY<span>.</span>
        </Link>

        <p>Thoughtful ideas. Meaningful digital experiences.</p>

        <span>© 2026 NUELLY. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}
