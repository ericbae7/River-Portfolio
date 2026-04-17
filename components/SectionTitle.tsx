interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

/*
 * Reusable section heading with a pink accent underline.
 */
export default function SectionTitle({
  title,
  subtitle,
  centered = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2 className="text-3xl md:text-4xl font-light tracking-widest uppercase text-foreground">
        {title}
      </h2>
      {/* Pink accent line */}
      <div
        className={`mt-4 h-px w-16 bg-pink ${centered ? "mx-auto" : ""}`}
      />
      {subtitle && (
        <p className="mt-4 text-muted text-sm md:text-base tracking-wide max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
