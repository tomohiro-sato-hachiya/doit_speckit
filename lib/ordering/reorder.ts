import type { OrderableItem } from "@/lib/ordering/types";

export function moveItem<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  if (fromIndex === toIndex) return items;
  if (fromIndex < 0 || fromIndex >= items.length) return items;
  if (toIndex < 0 || toIndex > items.length) return items;
  const next = items.slice();
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function applyOrdering<T extends OrderableItem>(
  items: T[],
  ordering: string[] | null,
): T[] {
  if (!ordering || ordering.length === 0) return items;
  const indexById = new Map(ordering.map((id, index) => [id, index]));
  return items.slice().sort((a, b) => {
    const indexA = indexById.get(a.id);
    const indexB = indexById.get(b.id);
    if (indexA == null && indexB == null) return 0;
    if (indexA == null) return 1;
    if (indexB == null) return -1;
    return indexA - indexB;
  });
}

export function syncOrdering<T extends OrderableItem>(
  items: T[],
  ordering: string[] | null,
): string[] {
  const existingIds = new Set(items.map((item) => item.id));
  const next = (ordering ?? []).filter((id) => existingIds.has(id));
  const nextSet = new Set(next);
  items.forEach((item) => {
    if (!nextSet.has(item.id)) {
      next.push(item.id);
      nextSet.add(item.id);
    }
  });
  return next;
}

export function getAdjustedIndex(fromIndex: number, overIndex: number) {
  if (fromIndex < overIndex) return Math.max(0, overIndex - 1);
  return overIndex;
}
