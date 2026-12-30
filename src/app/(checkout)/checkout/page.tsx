import { Suspense } from "react";

import { CheckoutContent } from "@/widgets/checkout";

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutContent />
    </Suspense>
  );
}
