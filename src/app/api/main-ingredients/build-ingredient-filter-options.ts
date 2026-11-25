export function buildIngredientFilterOptions(
  rows: readonly { ingredients: string[] | null }[],
) {
  const names = new Set<string>();

  for (const { ingredients } of rows) {
    for (const ingredient of ingredients ?? []) {
      const name = ingredient.trim().toLowerCase();

      if (!name) {
        continue;
      }

      names.add(name.charAt(0).toUpperCase() + name.slice(1));
    }
  }

  return Array.from(names, (text, index) => ({
    text,
    value: String(index + 1),
  }));
}
