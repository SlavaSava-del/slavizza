export function parseSelectedIngredientIds(
  value: string | null,
  availableIds: ReadonlySet<number>,
): Set<number> {
  const selectedIds = new Set<number>();

  for (const part of value?.split(",") ?? []) {
    if (!/^\d+$/.test(part)) continue;

    const id = Number(part);

    if (availableIds.has(id)) {
      selectedIds.add(id);
    }
  }

  return selectedIds;
}
