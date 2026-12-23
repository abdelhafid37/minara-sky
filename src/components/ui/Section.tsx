import cn from "@/lib/cn";
import type { HTMLAttributes } from "react";
import Container from "./Container";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: "paper" | "sand" | "ink";
}

function Section({
  id,
  className,
  tone = "paper",
  children,
  ...props
}: SectionProps) {
  const variants = {
    paper: "bg-paper text-ink",
    sand: "bg-sand text-ink",
    ink: "bg-ink text-paper",
  };

  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", variants[tone], className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}

export default Section;
