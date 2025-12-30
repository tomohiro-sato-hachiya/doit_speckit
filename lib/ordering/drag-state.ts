import type { ListType } from "@/lib/ordering/types";

export type DragState = {
  activeId: string | null;
  fromIndex: number | null;
  overIndex: number | null;
  listId: string | null;
  listType: ListType | null;
};

export function createDragState(): DragState {
  return {
    activeId: null,
    fromIndex: null,
    overIndex: null,
    listId: null,
    listType: null,
  };
}

export function beginDrag(params: {
  listId: string;
  listType: ListType;
  itemId: string;
  fromIndex: number;
}): DragState {
  return {
    activeId: params.itemId,
    fromIndex: params.fromIndex,
    overIndex: params.fromIndex,
    listId: params.listId,
    listType: params.listType,
  };
}

export function updateOverIndex(state: DragState, overIndex: number | null) {
  return { ...state, overIndex };
}

export function clearDragState(): DragState {
  return createDragState();
}

export function getInsertionIndex(
  pointerY: number,
  itemRect: DOMRect,
  itemIndex: number,
) {
  const midpoint = itemRect.top + itemRect.height / 2;
  return pointerY < midpoint ? itemIndex : itemIndex + 1;
}
