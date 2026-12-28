"use client";

import { ArrowUpDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useClickAway } from "react-use";

import { cn } from "@/shared/lib/utils";

interface SortPopupProps {
  className?: string;
}

type SortValue = "asc" | "desc" | "default";

const sortValues: { value: SortValue; name: string }[] = [
  { value: "asc", name: "Сначала дешевле" },
  { value: "desc", name: "Сначала дороже" },
  { value: "default", name: "По умолчанию" },
];

export function SortPopup({ className }: SortPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const sortPanel = useRef<HTMLDivElement>(null);

  useClickAway(sortPanel, () => setIsOpen(false));

  const sortParam = searchParams.get("sort") ?? "default";
  const { name } = sortValues.find(({ value }) => sortParam === value) ?? {
    value: "default",
    name: "По умолчанию",
  };

  function onClickSort(value: SortValue) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "asc") {
      params.set("sort", "asc");
    } else if (value === "desc") {
      params.set("sort", "desc");
    } else {
      params.delete("sort");
    }

    const query = params.toString();

    setIsOpen(false);
    router.push(query ? `/?${query}` : "/", { scroll: false });
  }

  return (
    <div ref={sortPanel} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="inline-flex items-center w-75 gap-1 bg-gray-50 px-5 h-13 rounded-2xl cursor-pointer"
      >
        <ArrowUpDown size={16} />
        <b>Сортировка:</b>
        <b className="text-primary">{name.toLowerCase()}</b>
      </button>

      <div
        inert={!isOpen}
        className={cn(
          "flex flex-col gap-1 absolute p-2 rounded-2xl opacity-0 top-14 right-0 left-0 bg-gray-50 duration-200 transition-opacity",
          isOpen && "opacity-100",
        )}
      >
        {sortValues.map((item) => (
          <button
            type="button"
            key={item.value}
            onClick={() => onClickSort(item.value)}
            className="font-bold text-left px-3 py-2 rounded-xl transition-[background] duration-200 hover:bg-primary/90 hover:text-white"
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
