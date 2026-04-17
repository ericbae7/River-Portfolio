import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit" | "reset";
}

/*
 * Reusable Button component.
 * - primary: pink background, dark text
 * - outline: transparent with pink border
 * - ghost: no border, pink text on hover
 */
export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-pink text-background hover:bg-pink-light hover:scale-105 active:scale-95",
    outline:
      "border border-pink text-pink hover:bg-pink hover:text-background hover:scale-105 active:scale-95",
    ghost:
      "text-pink hover:text-pink-light underline-offset-4 hover:underline",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
