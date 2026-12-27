"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import { useClickAway } from "react-use";

interface ProductModalShellProps {
  children: ReactNode;
}

gsap.registerPlugin(useGSAP);

export function ProductModalShell({ children }: ProductModalShellProps) {
  const modal = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const background = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  useClickAway(modal, closeModal);

  useGSAP(
    () => {
      gsap.fromTo(
        background.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: "power1.inOut" },
      );

      gsap.from(modal.current, {
        y: () => window.innerHeight,
        duration: 0.5,
        ease: "none",
      });
    },
    { scope: container, revertOnUpdate: true },
  );

  useEffect(() => {
    const mainOverflow = document.body.style.overflow;
    const html = document.documentElement;

    document.body.style.overflow = "hidden";
    html.classList.add("modal-open");

    return () => {
      html.classList.remove("modal-open");
      document.body.style.overflow = mainOverflow;
    };
  }, []);

  function closeModal() {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("size");
    params.delete("type");
    params.delete("ingredients");

    const query = params.toString();

    router.push(query ? `/?${query}` : "/", { scroll: false });
  }

  return (
    <div ref={container}>
      <div ref={background} className="fixed inset-0 bg-black/50 z-30" />

      <div
        ref={modal}
        role="dialog"
        aria-modal="true"
        aria-label="Настройки товара"
        className="fixed rounded-3xl w-235 h-150 bg-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
      >
        {children}

        <button
          type="button"
          aria-label="Закрыть окно настройки товара"
          onClick={closeModal}
          className="absolute top-0.5 p-2 -right-17 bg-white transition-all duration-200 rounded-full hover:bg-[#F9FAFB] hover:-translate-y-0.5"
        >
          <X aria-hidden="true" color="#D1D5DB" size={35} strokeWidth={1.2} />
        </button>
      </div>
    </div>
  );
}
