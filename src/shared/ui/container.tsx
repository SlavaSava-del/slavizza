import { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export function Container({ className, children }: ContainerProps) {
  return <div className={cn("mx-auto max-w-7xl", className)}>{children}</div>;
}
