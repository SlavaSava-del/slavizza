import z from "zod";

export const checkoutSchema = z.object({
  firstName: z
    .string()
    .min(1, { error: "Имя обязательно" })
    .min(2, { error: "Минимальная длина имени 2 символа" }),
  lastName: z
    .string()
    .min(1, { error: "Фамилия обязательна" })
    .min(2, { error: "Минимальная длина фамилии 2 символа" }),
  email: z.email({ error: "Неправильно введен email" }),
  phone: z.string().min(10, { error: "Введите корректный номер телефона" }),
  address: z
    .string()
    .regex(/^7\d{10}$/, { error: "Введите полный номер телефона" }),
  comment: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
