import Image from "next/image";

export function NotFoundProducts() {
  return (
    <div className="flex justify-center items-end gap-2">
      <p className="text-2xl font-bold mb-2">Товары не найдены</p>
      <Image
        width={1254}
        height={1254}
        src="/not-found-products.webp"
        alt=""
        className="w-23 h-23"
      />
    </div>
  );
}
