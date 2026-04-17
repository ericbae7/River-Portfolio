import Link from "next/link";

/*
 * Site-wide footer with nav links and copyright.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Brand */}
        <p className="text-sm tracking-widest uppercase text-muted">
          River Bae &mdash; Tattoo Artist
        </p>

        {/* Nav links */}
        <nav className="flex flex-wrap gap-6 text-xs tracking-widest uppercase text-muted">
          {[
            { label: "Gallery", href: "/gallery" },
            { label: "About",   href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Booking", href: "/booking" },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="hover:text-pink transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs text-muted">
          &copy; {year} River Bae. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
