import React from "react";
import { cn } from "@/lib/utils";

interface ISectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: React.ElementType;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

export function SectionWrapper({
  children,
  className,
  as: Component = "section",
  padding = "lg",
  ...props
}: ISectionWrapperProps) {
  const paddingMap = {
    none: "py-0",
    sm: "py-8 md:py-12",
    md: "py-12 md:py-18",
    lg: "py-18 md:py-24",
    xl: "py-24 md:py-32",
  };

  return (
    <Component
      className={cn(
        "relative w-full overflow-hidden bg-background text-foreground",
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
