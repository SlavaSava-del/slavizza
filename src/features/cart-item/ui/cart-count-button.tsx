import { cn } from "@/shared/lib/utils";

import { CountIconButton } from "./count-icon-button";

interface CartCountButtonProps {
  value: number;
  onClick: (type: "plus" | "minus") => void;
  disabled: boolean;
  className?: string;
}

export function CartCountButton({
  value,
  onClick,
  disabled,
  className,
}: CartCountButtonProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-between gap-3",
        className,
      )}
    >
      <CountIconButton
        onClick={() => onClick("minus")}
        disabled={disabled || value === 1}
        type="minus"
      />

      <b className="text-md">{value}</b>

      <CountIconButton
        onClick={() => onClick("plus")}
        type="plus"
        disabled={disabled || value >= 99}
      />
    </div>
  );
}
