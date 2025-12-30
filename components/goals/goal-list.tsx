"use client";

import * as React from "react";

import type { Goal } from "@/lib/goal-types";
import type { DragState } from "@/lib/ordering/drag-state";
import { clearDragState, beginDrag, createDragState, getInsertionIndex, updateOverIndex } from "@/lib/ordering/drag-state";
import { applyOrdering, getAdjustedIndex, moveItem, syncOrdering } from "@/lib/ordering/reorder";
import { loadOrdering, saveOrdering } from "@/lib/ordering/storage";
import { ListItem } from "@/components/list/item";
import { GoalItem } from "@/components/goal-item";
import styles from "@/components/list/drag-indicator.module.css";

const LIST_TYPE = "goals";

function arraysMatch(left: string[] | null, right: string[] | null) {
  if (!left || !right) return false;
  if (left.length !== right.length) return false;
  return left.every((value, index) => value === right[index]);
}

type GoalListProps = {
  listId: string;
  goals: Goal[];
  onComplete?: (goalId: string) => void;
  onDelete: (goalId: string) => void;
};

export function GoalList({ listId, goals, onComplete, onDelete }: GoalListProps) {
  const [ordering, setOrdering] = React.useState<string[] | null>(null);
  const [dragState, setDragState] = React.useState<DragState>(() => createDragState());
  const [hasLoaded, setHasLoaded] = React.useState(false);

  React.useEffect(() => {
    setOrdering(loadOrdering(LIST_TYPE, listId));
    setHasLoaded(true);
  }, [listId]);

  React.useEffect(() => {
    if (!hasLoaded) return;
    const nextOrdering = syncOrdering(goals, ordering);
    if (!arraysMatch(nextOrdering, ordering)) {
      setOrdering(nextOrdering);
      saveOrdering(LIST_TYPE, listId, nextOrdering);
    }
  }, [goals, hasLoaded, listId, ordering]);

  const orderedGoals = React.useMemo(
    () => applyOrdering(goals, ordering),
    [goals, ordering],
  );

  const activeInList =
    dragState.listId === listId && dragState.listType === LIST_TYPE;

  const handleDragStart = (goalId: string, index: number) =>
    (event: React.DragEvent<HTMLDivElement>) => {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", goalId);
      setDragState(beginDrag({ listId, listType: LIST_TYPE, itemId: goalId, fromIndex: index }));
    };

  const handleDragEnd = () => {
    setDragState(clearDragState());
  };

  const handleItemDragOver = (index: number) =>
    (event: React.DragEvent<HTMLDivElement>) => {
      if (!activeInList) return;
      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();
      const nextIndex = getInsertionIndex(event.clientY, rect, index);
      setDragState((state) => updateOverIndex(state, nextIndex));
    };

  const handleListDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    if (!activeInList) return;
    event.preventDefault();
    if (event.target === event.currentTarget) {
      setDragState((state) => updateOverIndex(state, orderedGoals.length));
    }
  };

  const handleListDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    if (!activeInList) return;
    const related = event.relatedTarget as Node | null;
    if (related && event.currentTarget.contains(related)) return;
    setDragState((state) => updateOverIndex(state, null));
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    if (!activeInList) return;
    event.preventDefault();
    if (
      dragState.activeId == null ||
      dragState.fromIndex == null ||
      dragState.overIndex == null
    ) {
      setDragState(clearDragState());
      return;
    }

    const adjustedIndex = getAdjustedIndex(dragState.fromIndex, dragState.overIndex);
    if (adjustedIndex === dragState.fromIndex) {
      setDragState(clearDragState());
      return;
    }

    const orderedIds = moveItem(
      orderedGoals.map((goal) => goal.id),
      dragState.fromIndex,
      adjustedIndex,
    );

    setOrdering(orderedIds);
    saveOrdering(LIST_TYPE, listId, orderedIds);
    setDragState(clearDragState());
  };

  return (
    <div
      role="list"
      className="flex flex-col gap-4"
      onDragOver={handleListDragOver}
      onDragLeave={handleListDragLeave}
      onDrop={handleDrop}
    >
      {orderedGoals.map((goal, index) => (
        <React.Fragment key={goal.id}>
          {activeInList && dragState.overIndex === index && (
            <div className={styles.indicator} />
          )}
          <ListItem
            itemId={goal.id}
            index={index}
            isDragging={activeInList && dragState.activeId === goal.id}
            className="cursor-grab active:cursor-grabbing"
            onDragStart={handleDragStart(goal.id, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleItemDragOver(index)}
          >
            <GoalItem
              goal={goal}
              variant={goal.status === "completed" ? "completed" : "current"}
              onComplete={onComplete}
              onDelete={onDelete}
            />
          </ListItem>
        </React.Fragment>
      ))}
      {activeInList && dragState.overIndex === orderedGoals.length && (
        <div className={styles.indicator} />
      )}
    </div>
  );
}
