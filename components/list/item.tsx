"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type ListItemProps = {
  itemId: string;
  index: number;
  isDragging?: boolean;
  className?: string;
  onDragStart: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave?: (event: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;
  children: React.ReactNode;
};

export function ListItem({
  itemId,
  index,
  isDragging,
  className,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDragLeave,
  onDrop,
  children,
}: ListItemProps) {
  return (
    <div
      role="listitem"
      data-item-id={itemId}
      data-item-index={index}
      draggable
      aria-grabbed={isDragging}
      className={cn(isDragging && "opacity-60", className)}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {children}
    </div>
  );
}
