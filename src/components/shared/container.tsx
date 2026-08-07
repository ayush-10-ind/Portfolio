import React from "react";
import { cn } from "@/lib/utils";

interface IContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: React.ElementType;
}

export function Container({
  children,
  className,
  as: Component = "div",
  ...props
}: IContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-(--container-width-xl) px-4 sm:px-6 md:px-8",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
