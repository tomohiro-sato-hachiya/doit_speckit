"use client";

import * as React from "react";

import type { Goal } from "@/lib/goal-types";
import { daysRemaining, formatEndDate, isUrgentGoal } from "@/lib/date-utils";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type GoalItemProps = {
  goal: Goal;
  variant: "current" | "completed";
  onComplete?: (goalId: string) => void;
  onDelete: (goalId: string) => void;
};

export function GoalItem({ goal, variant, onComplete, onDelete }: GoalItemProps) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const daysLeft = daysRemaining(goal.endDate);
  const urgent = variant === "current" && isUrgentGoal(daysLeft);
  const overdue = daysLeft < 0;
  const daysLabel = overdue
    ? `${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? "" : "s"} overdue`
    : daysLeft === 0
      ? "Due today"
      : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`;

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-border bg-sand px-4 py-4",
        urgent && "border-ember/50 bg-ember/10",
        overdue && "border-ember/60 bg-ember/15",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-ink">{goal.title}</h3>
          <p className="text-sm text-ink-muted">
            {variant === "current" ? (
              <>
                <span className="font-semibold text-ink">{daysLabel}</span>
                <span className="ml-2 text-ink-muted">
                  Ends {formatEndDate(goal.endDate)}
                </span>
              </>
            ) : (
              <>
                Completed {goal.completedAt ? formatEndDate(goal.completedAt) : ""}
              </>
            )}
          </p>
        </div>

        {variant === "current" && (
          <div className="flex flex-col items-end gap-2">
            <Checkbox
              aria-label={`Mark ${goal.title} complete`}
              onChange={() => onComplete?.(goal.id)}
            />
            {urgent && (
              <span className="rounded-full bg-ember px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-sand">
                Urgent
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm">
        {variant === "current" ? (
          <span className="font-medium text-ink-muted">Stay focused</span>
        ) : (
          <span className="font-medium text-ink-muted">Completed goal</span>
        )}
        <Button
          variant="ghost"
          className="text-ember hover:bg-ember/10"
          onClick={() => setConfirmOpen(true)}
          aria-label={`Delete ${goal.title}`}
        >
          Delete
        </Button>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this goal?</DialogTitle>
            <DialogDescription>
              This removes "{goal.title}" permanently. You cannot undo this action.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onDelete(goal.id);
                setConfirmOpen(false);
              }}
            >
              Delete goal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}
