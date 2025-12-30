export type ListType = "goals" | "tasks";

export type ReorderRequest = {
  listId: string;
  listType: ListType;
  itemId: string;
  toIndex: number;
};

export type ReorderResult = {
  listId: string;
  listType: ListType;
  orderedItemIds: string[];
};

export type OrderableItem = {
  id: string;
};
