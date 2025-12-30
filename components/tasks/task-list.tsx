"use client";

import * as React from "react";

import type { DragState } from "@/lib/ordering/drag-state";
import type { Task } from "@/lib/task-types";
import { beginDrag, clearDragState, createDragState, getInsertionIndex, updateOverIndex } from "@/lib/ordering/drag-state";
import { applyOrdering, getAdjustedIndex, moveItem, syncOrdering } from "@/lib/ordering/reorder";
import { loadOrdering, saveOrdering } from "@/lib/ordering/storage";
import { ListItem } from "@/components/list/item";
import styles from "@/components/list/drag-indicator.module.css";

const LIST_TYPE = "tasks";

function arraysMatch(left: string[] | null, right: string[] | null) {
  if (!left || !right) return false;
  if (left.length !== right.length) return false;
  return left.every((value, index) => value === right[index]);
}

type TaskListProps = {
  listId: string;
  tasks: Task[];
};

export function TaskList({ listId, tasks }: TaskListProps) {
  const [ordering, setOrdering] = React.useState<string[] | null>(null);
  const [dragState, setDragState] = React.useState<DragState>(() => createDragState());
  const [hasLoaded, setHasLoaded] = React.useState(false);

  React.useEffect(() => {
    setOrdering(loadOrdering(LIST_TYPE, listId));
    setHasLoaded(true);
  }, [listId]);

  React.useEffect(() => {
    if (!hasLoaded) return;
    const nextOrdering = syncOrdering(tasks, ordering);
    if (!arraysMatch(nextOrdering, ordering)) {
      setOrdering(nextOrdering);
      saveOrdering(LIST_TYPE, listId, nextOrdering);
    }
  }, [tasks, hasLoaded, listId, ordering]);

  const orderedTasks = React.useMemo(
    () => applyOrdering(tasks, ordering),
    [tasks, ordering],
  );

  const activeInList =
    dragState.listId === listId && dragState.listType === LIST_TYPE;

  const handleDragStart = (taskId: string, index: number) =>
    (event: React.DragEvent<HTMLDivElement>) => {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", taskId);
      setDragState(beginDrag({ listId, listType: LIST_TYPE, itemId: taskId, fromIndex: index }));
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
      setDragState((state) => updateOverIndex(state, orderedTasks.length));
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
      orderedTasks.map((task) => task.id),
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
      {orderedTasks.map((task, index) => (
        <React.Fragment key={task.id}>
          {activeInList && dragState.overIndex === index && (
            <div className={styles.indicator} />
          )}
          <ListItem
            itemId={task.id}
            index={index}
            isDragging={activeInList && dragState.activeId === task.id}
            className="cursor-grab active:cursor-grabbing"
            onDragStart={handleDragStart(task.id, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleItemDragOver(index)}
          >
            <article className="rounded-2xl border border-border bg-sand px-4 py-4">
              <h3 className="text-base font-semibold text-ink">{task.title}</h3>
              <p className="text-sm text-ink-muted">Task item</p>
            </article>
          </ListItem>
        </React.Fragment>
      ))}
      {activeInList && dragState.overIndex === orderedTasks.length && (
        <div className={styles.indicator} />
      )}
    </div>
  );
}
