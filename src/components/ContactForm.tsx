
"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "sending" | "success" | "error";

const fieldClassName =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] transition focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue-glow)]";

const labelClassName =
  "mb-2 block text-sm font-medium text-[var(--foreground)]";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://formspree.io/f/xzegalbb", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok && result.ok !== false) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");

        setErrorMessage(
          result.errors
            ?.map((error: { message: string }) => error.message)
            .join(", ") ||
            result.error ||
            "Your enquiry could not be submitted. Please try again."
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);

      setStatus("error");
      setErrorMessage(
        "Unable to connect to the submission service. Check your internet connection and try again."
      );
    }
  }

  return (
    <section className="my-20 border-t border-[var(--border)] pt-16">
      <div className="mb-10">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[var(--blue)]">
          PROJECT ENQUIRY
        </p>

        <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-5xl">
          Tell me about your{" "}
          <span className="text-[var(--blue)]">project.</span>
        </h2>

        <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
          Have a website idea or a business that needs a stronger online
          presence? Share a few details below, and I&apos;ll get back to you.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        action="https://formspree.io/f/xzegalbb"
        method="POST"
        className="space-y-6"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClassName}>
              Full name *
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Your full name"
              className={fieldClassName}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClassName}>
              Email address *
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={fieldClassName}
            />
          </div>

          <div>
            <label htmlFor="contact-company" className={labelClassName}>
              Business or company name
            </label>
            <input
              id="contact-company"
              type="text"
              name="company"
              placeholder="Your business name (optional)"
              className={fieldClassName}
            />
          </div>

          <div>
            <label htmlFor="contact-project-type" className={labelClassName}>
              Type of project *
            </label>
            <select
              id="contact-project-type"
              name="project_type"
              required
              defaultValue=""
              className={fieldClassName}
            >
              <option value="" disabled>
                Select a project type
              </option>
              <option value="Business website">Business website</option>
              <option value="E-commerce website">E-commerce website</option>
              <option value="Portfolio website">Portfolio website</option>
              <option value="Restaurant or hotel website">
                Restaurant or hotel website
              </option>
              <option value="Website redesign">Website redesign</option>
              <option value="Web application">Web application</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="contact-budget" className={labelClassName}>
              Estimated budget
            </label>
            <select
              id="contact-budget"
              name="budget"
              defaultValue=""
              className={fieldClassName}
            >
              <option value="" disabled>
                Select your estimated budget
              </option>
              <option value="Below ₦100,000">Below ₦100,000</option>
              <option value="₦100,000 – ₦200,000">
                ₦100,000 – ₦200,000
              </option>
              <option value="₦200,000 – ₦500,000">
                ₦200,000 – ₦500,000
              </option>
              <option value="₦500,000 – ₦1,000,000">
                ₦500,000 – ₦1,000,000
              </option>
              <option value="Above ₦1,000,000">Above ₦1,000,000</option>
              <option value="Not yet decided">Not yet decided</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="contact-message" className={labelClassName}>
              Tell me about your project *
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              placeholder="What do you want to build? What should the website achieve?"
              className={`${fieldClassName} resize-y`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-[var(--blue)] px-8 py-4 font-semibold text-[var(--background)] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending"
            ? "Sending enquiry..."
            : status === "success"
              ? "Send another enquiry ↗"
              : "Send project enquiry ↗"}
        </button>

        {status === "sending" && (
          <p role="status" className="text-sm text-[var(--muted)]">
            Sending your enquiry. Please wait...
          </p>
        )}

        {status === "success" && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg border border-[var(--blue)]/30 bg-[var(--blue-glow)] p-5 text-[var(--foreground)]"
          >
            <p className="font-semibold">Enquiry submitted successfully!</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Thank you for reaching out. I&apos;ll review your message and get
              back to you.
            </p>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            aria-live="assertive"
            className="rounded-lg border border-red-500/30 bg-red-500/10 p-5 text-red-500"
          >
            <p className="font-semibold">
              Your enquiry could not be sent.
            </p>
            <p className="mt-1 text-sm">{errorMessage}</p>
          </div>
        )}
      </form>
    </section>
  );
}
