import Image from "next/image";

// Placeholder gallery items — swap these with real artwork later
const galleryItems = [
  { id: 1,  seed: "ink01", alt: "Fine line rose", size: "tall" },
  { id: 2,  seed: "ink02", alt: "Geometric mandala", size: "normal" },
  { id: 3,  seed: "ink03", alt: "Botanical sleeve detail", size: "normal" },
  { id: 4,  seed: "ink04", alt: "Minimalist moon phases", size: "normal" },
  { id: 5,  seed: "ink05", alt: "Delicate butterfly", size: "tall" },
  { id: 6,  seed: "ink06", alt: "Abstract watercolor splash", size: "normal" },
  { id: 7,  seed: "ink07", alt: "Ornamental chest piece", size: "normal" },
  { id: 8,  seed: "ink08", alt: "Fine line portrait", size: "tall" },
  { id: 9,  seed: "ink09", alt: "Japanese floral motif", size: "normal" },
  { id: 10, seed: "ink10", alt: "Micro realism bird", size: "normal" },
  { id: 11, seed: "ink11", alt: "Script lettering", size: "normal" },
  { id: 12, seed: "ink12", alt: "Serpent and flowers", size: "tall" },
];

/*
 * Responsive gallery grid with hover overlay effects.
 * Images are loaded from picsum.photos as placeholders.
 */
export default function GalleryGrid() {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {galleryItems.map(({ id, seed, alt, size }) => (
        <div
          key={id}
          className="relative overflow-hidden group break-inside-avoid bg-border"
        >
          {/* Image with conditional portrait vs landscape ratio */}
          <div className={size === "tall" ? "aspect-[3/4]" : "aspect-square"}>
            <Image
              src={`https://picsum.photos/seed/${seed}/600/800`}
              alt={alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
            <div>
              <div className="w-8 h-px bg-pink mb-3" />
              <p className="text-xs tracking-widest uppercase text-foreground">{alt}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
