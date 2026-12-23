import { Minus, Plus } from "lucide-react";

import { Button } from "@/shared/ui";

interface CountIconButtonProps {
  disabled?: boolean;
  type: "plus" | "minus";
  onClick?: () => void;
}

export function CountIconButton({
  disabled = false,
  onClick,
  type,
}: CountIconButtonProps) {
  return (
    <Button
      aria-label={
        type === "plus" ? "Увеличить количество" : "Уменьшить количество"
      }
      variant="outline"
      disabled={disabled}
      onClick={onClick}
      type="button"
      className="p-0 rounded-[10px] transition-colors duration-200 hover:bg-primary hover:text-white disabled:bg-white disabled:border-gray-400 disabled:text-gray-400 w-8 h-8"
    >
      {type === "plus" ? <Plus className="h-4" /> : <Minus className="h-4" />}
    </Button>
  );
}
