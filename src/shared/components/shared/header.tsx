import { ArrowRight, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SearchInput } from "@/features/product-search";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui";

import { Container } from "./container";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn("border border-b", className)}>
      <Container className="flex items-center justify-between py-5">
        <Link href={"/"}>
          <Image
            className="pb-3"
            src="/slavizza-logo.webp"
            alt="logo"
            width={240}
            height={75}
            loading="eager"
          />
        </Link>

        <div className="mx-10 flex-1">
          <SearchInput />
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" className={"flex items-center gap-1"}>
            <User size={16} />
            Войти
          </Button>

          <Button className={cn("group relative", className)}>
            <b>520 ₽</b>
            <span className="h-full w-px bg-white/30 mx-3" />
            <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
              <ShoppingCart size={16} className="relative" strokeWidth={2} />
              <b>3</b>
            </div>
            <ArrowRight
              size={20}
              className="absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
            />
          </Button>
        </div>
      </Container>
    </header>
  );
}
