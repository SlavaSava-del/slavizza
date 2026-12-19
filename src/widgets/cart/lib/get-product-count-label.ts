const pluralRules = new Intl.PluralRules("ru");

export function getProductCountLabel(quantity: number): string {
  const form = pluralRules.select(quantity);

  if (form === "one") return `${quantity} товар`;
  if (form === "few") return `${quantity} товара`;

  return `${quantity} товаров`;
}
