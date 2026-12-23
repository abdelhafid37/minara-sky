import cn from "@/lib/cn";
import type { HTMLAttributes } from "react";

function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto max-w-7xl px-5 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}

export default Container;
