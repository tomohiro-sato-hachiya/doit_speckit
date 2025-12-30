import * as React from "react";

import { cn } from "@/lib/utils";

type GoalColumnProps = {
  title: string;
  description: string;
  count: number;
  emptyTitle: string;
  emptyDescription: string;
  children?: React.ReactNode;
  tone?: "current" | "completed";
};

export function GoalColumn({
  title,
  description,
  count,
  emptyTitle,
  emptyDescription,
  children,
  tone = "current",
}: GoalColumnProps) {
  return (
    <section
      className={cn(
        "flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm",
        tone === "completed" && "bg-sand/70",
      )}
    >
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{title}</h2>
          <span className="rounded-full bg-sand-deep px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
            {count}
          </span>
        </div>
        <p className="text-sm text-ink-muted">{description}</p>
      </header>

      <div className="mt-6 flex-1">
        {count === 0 ? (
          <div className="flex h-full flex-col items-start justify-center gap-2 rounded-2xl border border-dashed border-border/70 bg-sand px-4 py-8 text-sm text-ink-muted">
            <p className="text-base font-semibold text-ink">{emptyTitle}</p>
            <p>{emptyDescription}</p>
          </div>
        ) : (
          <div className="space-y-4">{children}</div>
        )}
      </div>
    </section>
  );
}
