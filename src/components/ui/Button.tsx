import { Link } from "@/i18n/navigation";
import cn from "@/lib/cn";
import type { AnchorHTMLAttributes } from "react";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "dark" | "outline";
  href: string;
}

function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-accent text-ink",
    dark: "bg-ink text-paper",
    outline: "bg-transparent ring-2 ring-current ring-inset",
  };

  const classes = cn(
    "min-h-11 py-2 px-4 font-semibold rounded-md inline-flex items-center justify-center text-center",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    variants[variant],
    className,
  );

  if (href.startsWith("http"))
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

export default Button;
