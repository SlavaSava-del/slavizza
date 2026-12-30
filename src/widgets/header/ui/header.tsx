import { User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SearchInput } from "@/features/product-search";
import { cn } from "@/shared/lib/utils";
import { Button, Container } from "@/shared/ui";

interface HeaderProps {
  isCheckout?: boolean;
  cartAction?: ReactNode;
  className?: string;
}

export function Header({
  isCheckout = false,
  cartAction,
  className,
}: HeaderProps) {
  return (
    <header className={cn("border-b", className)}>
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

        {!isCheckout && (
          <div className="mx-10 flex-1">
            <SearchInput />
          </div>
        )}

        <div className="flex items-center gap-3">
          <Button variant="outline" className={"flex items-center gap-1"}>
            <User size={16} />
            Войти
          </Button>

          {!isCheckout && cartAction}
        </div>
      </Container>
    </header>
  );
}
