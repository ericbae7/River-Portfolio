import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Booking",
  description: "Book a tattoo session with River Bae — coming soon.",
};

/*
 * Booking page — placeholder for future booking form.
 *
 * TODO (future):
 *  - Add a booking form with fields: name, email, design description,
 *    reference images, placement, size, preferred date
 *  - Integrate with a scheduling or CMS API (e.g. Cal.com, Calendly, Supabase)
 *  - Add form validation with react-hook-form + zod
 */
export default function BookingPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-2xl mx-auto w-full min-h-screen flex flex-col justify-center">

      {/* Centered "coming soon" layout */}
      <div className="text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-pink mb-6">
          Available Soon
        </p>

        <SectionTitle title="Book a Session" centered />

        {/* Decorative element */}
        <div className="w-px h-20 bg-gradient-to-b from-pink to-transparent mx-auto mb-10" />

        <p className="text-muted text-sm leading-8 mb-4">
          The online booking system is currently being set up.
          <br />
          In the meantime, please reach out directly to enquire about
          availability and to start the design process.
        </p>
        <p className="text-muted text-sm leading-8 mb-12">
          River accepts a limited number of new clients each month, so
          don&rsquo;t hesitate to get in touch early.
        </p>

        {/* CTA to Contact */}
        <Button href="/contact" variant="primary">
          Contact River
        </Button>
      </div>

      {/* Placeholder card — shows what the form will look like */}
      <div className="mt-20 border border-border p-10 opacity-40 pointer-events-none select-none">
        <p className="text-xs tracking-widest uppercase text-muted mb-8 text-center">
          Booking Form — Coming Soon
        </p>
        <div className="space-y-4">
          {["Your Name", "Email Address", "Design Description", "Preferred Placement", "Preferred Date"].map(
            (placeholder) => (
              <div key={placeholder} className="border-b border-border py-3">
                <p className="text-xs text-muted tracking-wide">{placeholder}</p>
              </div>
            )
          )}
          <div className="pt-4">
            <div className="h-10 w-40 border border-border flex items-center justify-center">
              <p className="text-xs tracking-widest uppercase text-muted">Submit</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
