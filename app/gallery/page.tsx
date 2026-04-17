import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse River Bae's tattoo portfolio — fine line, botanical, and minimalist artwork.",
};

/*
 * Gallery page — full responsive image grid.
 */
export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto w-full">
      <SectionTitle
        title="Gallery"
        subtitle="A collection of custom artwork — each piece crafted with intention and care."
        centered
      />
      <GalleryGrid />
    </div>
  );
}
