import { cn } from "@/shared/lib/utils";
import { Input, Textarea } from "@/shared/ui";
import { X } from "lucide-react";
import type { HTMLInputTypeAttribute, Ref } from "react";
import { useFormContext } from "react-hook-form";
import type { CheckoutFormValues } from "../model/checkout-schema";

interface CheckoutInputProps {
  title: string;
  name: keyof CheckoutFormValues;
  placeholder: string;
  type?: HTMLInputTypeAttribute;
  isTextarea?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  className?: string;
}

export function CheckoutInput({
  title,
  name,
  placeholder,
  type = "text",
  inputRef,
  isTextarea = false,
  className,
  ...props
}: CheckoutInputProps) {
  const {
    register,
    watch,
    formState: { errors },
    setValue,
  } = useFormContext<CheckoutFormValues>();

  const value = watch(name);
  const errorText = errors[name]?.message as string;

  return (
    <div
      className={cn(
        "flex flex-col items-start h-26",
        isTextarea && "h-full",
        className,
      )}
    >
      <label htmlFor={name} className="font-bold text-base ml-2 mb-1">
        {title}
      </label>

      <div className="relative w-full">
        {!isTextarea ? (
          <Input
            id={name}
            type={type}
            className="text-base h-12"
            placeholder={placeholder}
            {...register(name)}
            {...props}
          />
        ) : (
          <Textarea
            id={name}
            className="text-base"
            placeholder={placeholder}
            rows={5}
            {...register(name)}
            {...props}
          />
        )}

        {!isTextarea && value && (
          <button
            type="button"
            aria-label={`Очистить содержимое формы ${title}`}
            onClick={() => setValue(name, "", { shouldValidate: true })}
            className="group absolute top-1/2 -translate-y-1/2 right-3"
          >
            <X
              aria-hidden="true"
              className="text-gray-300 transition-colors duration-300 group-hover:text-gray-400"
              size={24}
            />
          </button>
        )}
      </div>

      {errorText && <p className="mt-1 ml-2 text-red-500">{errorText}</p>}
    </div>
  );
}
