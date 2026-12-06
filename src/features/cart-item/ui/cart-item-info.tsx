import { cn } from "@/shared/lib/utils";
import { Title } from "@/shared/ui";

interface CartItemInfoProps {
  name: string;
  details: string;
  className?: string;
}

export function CartItemInfo({ name, details, className }: CartItemInfoProps) {
  return (
    <div className={cn("", className)}>
      <div className="flex items-center justify-between mb-1">
        <Title size="base" text={name} className="font-bold flex-1 leading-6" />
      </div>

      {details && <p className="text-xs text-gray-400 w-[90%]">{details}</p>}
    </div>
  );
}
