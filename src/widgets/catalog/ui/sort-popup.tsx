import { ArrowUpDown } from "lucide-react";

import { cn } from "@/shared/lib/utils";

interface SortPopupProps {
  className?: string;
}

export function SortPopup({ className }: SortPopupProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 bg-gray-50 px-5 h-13 rounded-2xl cursor-pointer",
        className,
      )}
    >
      <ArrowUpDown size={16} />
      <b>Сортировка:</b>
      <b className="text-primary">популярное</b>
    </div>
  );
}
