import type { Metadata } from "next";

import { Container } from "@/shared/ui";
import { Header } from "@/widgets/header";

export const metadata: Metadata = {
  title: "Slavizza | Оформление заказа",
  description: "Учебный проект на тему Клон Додо",
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#F4F1EE]">
      <Container>
        <Header isCheckout={true} />
        {children}
      </Container>
    </main>
  );
}
