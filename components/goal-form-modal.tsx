"use client";

import * as React from "react";
import { format } from "date-fns";

import type { GoalInput } from "@/lib/goal-types";
import { isPastDate } from "@/lib/date-utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type GoalFormModalProps = {
  onCreate: (goal: GoalInput) => void;
};

export function GoalFormModal({ onCreate }: GoalFormModalProps) {
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [endDate, setEndDate] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const titleId = React.useId();
  const dateId = React.useId();

  React.useEffect(() => {
    if (!open) {
      setTitle("");
      setEndDate("");
      setError(null);
    }
  }, [open]);

  const minDate = format(new Date(), "yyyy-MM-dd");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Add a short goal title before saving.");
      return;
    }

    if (!endDate) {
      setError("Pick an end date so we can track progress.");
      return;
    }

    if (isPastDate(endDate)) {
      setError("End date must be today or later.");
      return;
    }

    onCreate({ title: trimmedTitle, endDate });
    setOpen(false);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add goal</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Add a new goal</DialogTitle>
            <DialogDescription>
              Keep the title concise and choose a target date to stay on track.
            </DialogDescription>
          </DialogHeader>
          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor={titleId}>Goal title</Label>
              <Input
                id={titleId}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Finish the product landing page"
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={dateId}>Target end date</Label>
              <Input
                id={dateId}
                type="date"
                value={endDate}
                min={minDate}
                onChange={(event) => setEndDate(event.target.value)}
              />
            </div>
            {error && (
              <p className="rounded-xl border border-ember/40 bg-ember/10 px-3 py-2 text-sm font-medium text-ember">
                {error}
              </p>
            )}
            <DialogFooter>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save goal</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
