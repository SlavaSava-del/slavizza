export function formatProductVariantDetails(
  size: number,
  sizeUnit: string,
  pizzaType: string | null,
  weight: number | null,
): string {
  const details = [`${size} ${sizeUnit}`];

  const doughType =
    pizzaType === "1"
      ? "традиционное тесто"
      : pizzaType === "2"
        ? "тонкое тесто"
        : null;

  if (doughType) {
    details.push(doughType);
  }

  if (weight !== null) {
    details.push(`${weight} г`);
  }

  return details.join(", ");
}
