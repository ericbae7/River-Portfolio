import Button from "@/components/Button";
import Image from "next/image";

// Placeholder artwork for the featured preview grid on the homepage
const featuredWorks = [
  { id: 1, seed: "111", alt: "Fine line botanical tattoo" },
  { id: 2, seed: "222", alt: "Minimalist geometric tattoo" },
  { id: 3, seed: "333", alt: "Delicate floral tattoo" },
];

/*
 * Full-screen hero section for the homepage.
 * Includes: title, tagline, CTA button, and a featured artwork preview grid.
 */
export default function Hero() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">

        {/* Subtle radial glow in the background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(232,180,184,0.07) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto animate-fade-in-up">
          {/* Eyebrow */}
          <p className="text-xs tracking-[0.4em] uppercase text-pink mb-6">
            Tattoo Artist &middot; Custom Ink
          </p>

          {/* Main title */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-extralight tracking-[0.15em] uppercase text-foreground leading-none mb-6">
            River
            <br />
            <span className="text-pink">Bae</span>
          </h1>

          {/* Divider */}
          <div className="w-12 h-px bg-pink mx-auto mb-8" />

          {/* Tagline */}
          <p
            className="text-sm md:text-base text-muted tracking-widest leading-relaxed mb-12 animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            Ink as art. Skin as canvas.
            <br />
            Every piece tells a story worth wearing forever.
          </p>

          {/* CTA */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <Button href="/gallery" variant="primary">
              View Gallery
            </Button>
            <Button href="/booking" variant="outline">
              Book a Session
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-slow">
          <span className="text-xs tracking-widest uppercase text-muted">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-muted to-transparent" />
        </div>
      </section>

      {/* ── Featured Works Preview ─────────────────────────────── */}
      <section className="py-24 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.4em] uppercase text-pink mb-3">Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-light tracking-widest uppercase">
            Featured Works
          </h2>
          <div className="w-12 h-px bg-pink mx-auto mt-4" />
        </div>

        {/* Three-column preview grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {featuredWorks.map(({ id, seed, alt }) => (
            <div
              key={id}
              className="relative overflow-hidden group aspect-[3/4] bg-border"
            >
              <Image
                src={`https://picsum.photos/seed/${seed}/600/800`}
                alt={alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <p className="text-xs tracking-widest uppercase text-pink">{alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-12">
          <Button href="/gallery" variant="outline">
            Explore Full Gallery
          </Button>
        </div>
      </section>
    </>
  );
}
