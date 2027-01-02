"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import {
  fetchCartItems,
  useCartLoading,
  useGetCartItems,
} from "@/entities/cart";
import { cn } from "@/shared/lib/utils";
import { Title } from "@/shared/ui";

import { CheckoutFormValues, checkoutSchema } from "../model/checkout-schema";
import { CheckoutAddressForm } from "./checkout-address-form";
import { CheckoutCart } from "./checkout-cart";
import { CheckoutDetails } from "./checkout-details";
import { CheckoutPersonalForm } from "./checkout-personal-form";

interface CheckoutContentProps {
  className?: string;
}

export function CheckoutContent({ className }: CheckoutContentProps) {
  const cartItems = useGetCartItems();
  const isFetchingCartItems = useCartLoading("fetch");
  const router = useRouter();
  const [loadStatus, setLoadStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      comment: "",
    },
  });

  useEffect(() => {
    let canceled = false;

    async function loadCart() {
      const success = await fetchCartItems();

      if (!canceled) {
        setLoadStatus(success ? "ready" : "error");
      }
    }

    void loadCart();

    return () => {
      canceled = true;
    };
  }, []);

  useEffect(() => {
    if (
      loadStatus === "ready" &&
      !isFetchingCartItems &&
      cartItems.length === 0
    ) {
      router.replace("/");
    }
  }, [loadStatus, isFetchingCartItems, cartItems.length, router]);

  const isCartLoading = loadStatus === "loading" || isFetchingCartItems;

  const onSubmit = (data: CheckoutFormValues) => {
    console.log(data);
  };

  if (loadStatus === "ready" && cartItems.length === 0) {
    return null;
  }

  return (
    <div className={cn("mt-8", className)}>
      <Title
        text="Оформление заказа"
        size="lg"
        className="font-extrabold mb-5 ml-2"
      />

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex gap-10 pb-20"
        >
          <div className="flex flex-1 flex-col gap-10">
            <CheckoutCart isLoading={isCartLoading} cartItems={cartItems} />

            <fieldset disabled={isCartLoading} className="flex flex-col gap-10">
              <CheckoutPersonalForm />
              <CheckoutAddressForm />
            </fieldset>
          </div>

          <CheckoutDetails isLoading={isCartLoading} />
        </form>
      </FormProvider>
    </div>
  );
}
