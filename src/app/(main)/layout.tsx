import type { Metadata } from "next";

import { CartButton } from "@/widgets/cart";
import { Catalog } from "@/widgets/catalog";
import { Header } from "@/widgets/header";

export const metadata: Metadata = {
  title: { default: "Slavizza | Главная", template: "Slavizza | %s" },
  description: "Учебный проект на тему Клон Додо",
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen">
      <Header cartAction={<CartButton />} />
      <Catalog />
      {children}
    </main>
  );
}
