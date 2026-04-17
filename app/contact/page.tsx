import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with River Bae — Instagram, email, and booking enquiries.",
};

/*
 * Contact page — Instagram and email CTAs with clean layout.
 */
export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-3xl mx-auto w-full min-h-screen flex flex-col justify-center">
      <SectionTitle
        title="Contact"
        subtitle="Ready to start your next piece? Reach out — River would love to hear from you."
        centered
      />

      {/* CTA cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">

        {/* Instagram */}
        <a
          href="https://instagram.com/riverbae.ink"
          target="_blank"
          rel="noopener noreferrer"
          className="group border border-border p-10 flex flex-col items-center gap-5 hover:border-pink transition-colors duration-300"
        >
          {/* Instagram icon (SVG) */}
          <svg
            className="w-8 h-8 text-muted group-hover:text-pink transition-colors duration-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
          </svg>
          <div className="text-center">
            <p className="text-xs tracking-widest uppercase text-foreground mb-1">
              Instagram
            </p>
            <p className="text-xs text-muted">@riverbae.ink</p>
          </div>
          <div className="w-8 h-px bg-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </a>

        {/* Email */}
        <a
          href="mailto:hello@riverbae.ink"
          className="group border border-border p-10 flex flex-col items-center gap-5 hover:border-pink transition-colors duration-300"
        >
          {/* Email icon (SVG) */}
          <svg
            className="w-8 h-8 text-muted group-hover:text-pink transition-colors duration-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 7 10-7" />
          </svg>
          <div className="text-center">
            <p className="text-xs tracking-widest uppercase text-foreground mb-1">
              Email
            </p>
            <p className="text-xs text-muted">hello@riverbae.ink</p>
          </div>
          <div className="w-8 h-px bg-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </a>
      </div>

      {/* Note */}
      <p className="text-center text-xs text-muted mt-12 leading-6">
        For booking enquiries, please include a reference image and your
        preferred placement. River typically responds within 48 hours.
      </p>
    </div>
  );
}
