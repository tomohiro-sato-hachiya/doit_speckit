import type { ListType } from "@/lib/ordering/types";

const STORAGE_KEY = "doit-list-ordering";

type StoredOrdering = Record<string, string[]>;

function getStorageKey(listType: ListType, listId: string) {
  return `${listType}:${listId}`;
}

export function loadOrdering(listType: ListType, listId: string): string[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredOrdering;
    const stored = parsed?.[getStorageKey(listType, listId)];
    return Array.isArray(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function saveOrdering(
  listType: ListType,
  listId: string,
  orderedItemIds: string[],
) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as StoredOrdering) : {};
    parsed[getStorageKey(listType, listId)] = orderedItemIds;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage failures (private mode, quota exceeded).
  }
}
