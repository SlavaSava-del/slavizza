import Image from "next/image";

import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui";

interface CheckoutCartSkeletonProps {
  isCheckout?: boolean;
  className?: string;
}

export function CartItemSkeleton({
  isCheckout = false,
  className,
}: CheckoutCartSkeletonProps) {
  return (
    <div
      className={cn(
        "relative flex gap-6 p-4 border-b last:border-none",
        !isCheckout && "p-5 bg-white rounded-3xl border-none",
        className,
      )}
    >
      <Image
        width={450}
        height={450}
        className="w-22 h-22"
        src={"/stub.webp"}
        alt=""
      />

      <div
        className={cn("flex flex-col flex-1", isCheckout && "justify-between")}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <Skeleton className="rounded-[8px] h-6 w-2/5" />
          </div>

          <div className="flex flex-col gap-1 w-[90%]">
            <Skeleton className="rounded-[8px] h-4 w-3/5" />
            <Skeleton className="rounded-[8px] h-4 w-2/5" />
          </div>
        </div>

        {!isCheckout && <hr className="my-3" />}

        <div
          className={cn(
            "flex items-center justify-between",
            isCheckout && "justify-end gap-8 mr-1 mb-1",
          )}
        >
          <div className="flex justify-between gap-9">
            <Skeleton className="rounded-[10px] h-8 w-8" />
            <Skeleton className="rounded-[10px] h-8 w-8" />
          </div>

          <div className="flex items-center justify-end w-18 gap-2">
            <Skeleton className="rounded-[10px] h-7 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
