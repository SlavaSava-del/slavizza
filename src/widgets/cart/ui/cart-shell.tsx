"use client";

import { X } from "lucide-react";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { useClickAway } from "react-use";

import { cn } from "@/shared/lib/utils";

interface ProductCartShellProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  children: ReactNode;
}

export function CartShell({
  isOpen,
  setIsOpen,
  children,
}: ProductCartShellProps) {
  const drawer = useRef<HTMLDivElement>(null);

  useClickAway(drawer, () => isOpen && setIsOpen(false));

  useLayoutEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    const body = document.body;

    const previousGutter = root.style.scrollbarGutter;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.padding;

    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const currentPadding = Number.parseFloat(
      getComputedStyle(body).paddingRight,
    );

    root.style.scrollbarGutter = "auto";
    body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      root.style.scrollbarGutter = previousGutter;
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  return (
    <div inert={!isOpen}>
      <div
        aria-hidden={true}
        className={cn(
          "fixed inset-0 bg-black/50 z-30 transition-opacity duration-500 opacity-0",
          isOpen && "opacity-100",
        )}
      />

      <div
        ref={drawer}
        className={cn(
          "fixed right-0 inset-y-0 h-full max-w-full w-114 bg-[#F4F1EE] z-30 duration-500 transition-transform",
          isOpen ? "translate-x-0" : "translate-x-[calc(100%+5rem)]",
        )}
      >
        {children}

        <button
          type="button"
          aria-label="Закрыть окно корзины"
          onClick={() => setIsOpen(false)}
          className="absolute top-1/2 -left-19 -translate-y-1/2 transition-transform duration-300 hover:rotate-180"
        >
          <X aria-hidden="true" color="#FFFFFF" size={60} strokeWidth={1.2} />
        </button>
      </div>
    </div>
  );
}
