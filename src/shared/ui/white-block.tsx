import { cn } from "@/shared/lib/utils";

import { Title } from "./title";

interface WhiteBlockProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function WhiteBlock({ title, children, className }: WhiteBlockProps) {
  return (
    <div
      className={cn("relative flex flex-col bg-white rounded-3xl", className)}
    >
      {title && (
        <Title
          text={title}
          size="sm"
          className="font-bold border-b px-8 py-6"
        />
      )}

      <div className={title ? "px-8 py-6" : ""}>{children}</div>
    </div>
  );
}
