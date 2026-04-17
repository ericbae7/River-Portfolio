import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about River Bae, a tattoo artist dedicated to fine line and botanical ink.",
};

/*
 * About page — artist biography, artistic philosophy, and a call to action.
 */
export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto w-full">

      {/* ── Biography ─────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-28">

        {/* Portrait placeholder */}
        <div className="relative aspect-[3/4] overflow-hidden bg-border order-last md:order-first">
          <Image
            src="https://picsum.photos/seed/portrait99/600/800"
            alt="River Bae — tattoo artist portrait"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Soft pink overlay tint */}
          <div className="absolute inset-0 bg-pink/5 pointer-events-none" />
        </div>

        {/* Bio text */}
        <div>
          <SectionTitle
            title="About River"
            subtitle="The artist behind the ink"
          />
          <div className="space-y-5 text-muted text-sm leading-8">
            <p>
              River Bae is a tattoo artist based in [City], with a passion for
              transforming personal stories into wearable art. Specializing in
              fine line work, botanical illustrations, and minimalist designs,
              River brings a delicate touch and meticulous attention to detail
              to every piece.
            </p>
            <p>
              With over [X] years of experience, River has developed a
              signature style that blends elegance with intimacy — artwork
              that feels both timeless and deeply personal to each client.
            </p>
            <p>
              Every session begins with a conversation. River believes that the
              best tattoos are collaborative — born from listening, sketching,
              and refining until the design feels unmistakably <em>you</em>.
            </p>
          </div>
          <div className="mt-10">
            <Button href="/contact" variant="outline">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* ── Artistic Philosophy ───────────────────────────────── */}
      <section className="border-t border-border pt-20">
        <div className="max-w-2xl mx-auto text-center">
          <SectionTitle title="Philosophy" centered />

          {/* Decorative quote */}
          <blockquote className="text-2xl md:text-3xl font-extralight tracking-wide text-foreground leading-relaxed mb-10 italic">
            &ldquo;Skin is the most intimate canvas there is — every mark
            should feel like it was always meant to be there.&rdquo;
          </blockquote>
          <p className="text-muted text-sm leading-8 mb-6">
            River approaches each tattoo as a collaboration between artist and
            client. No flash sheets, no rush. Every design is custom-drawn,
            refined until it resonates, then placed with surgical precision.
          </p>
          <p className="text-muted text-sm leading-8">
            The studio is a calm, inclusive space where everyone is welcome —
            first-timers and collectors alike. River prioritises your comfort,
            clarity, and confidence at every step of the process.
          </p>
        </div>
      </section>

      {/* ── Specialties ──────────────────────────────────────── */}
      <section className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {[
          {
            title: "Fine Line",
            body: "Delicate, precise linework that ages beautifully and looks stunning at any scale.",
          },
          {
            title: "Botanical",
            body: "Botanically inspired florals, leaves, and organic forms drawn with scientific care.",
          },
          {
            title: "Minimalist",
            body: "Clean shapes, negative space, and elegant simplicity — less truly is more.",
          },
        ].map(({ title, body }) => (
          <div key={title} className="border border-border p-8">
            <div className="w-8 h-px bg-pink mx-auto mb-6" />
            <h3 className="text-sm tracking-widest uppercase text-foreground mb-4">
              {title}
            </h3>
            <p className="text-xs text-muted leading-6">{body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
