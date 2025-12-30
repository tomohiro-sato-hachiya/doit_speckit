"use client";

import * as React from "react";

import type { Goal, GoalInput } from "@/lib/goal-types";
import type { Task } from "@/lib/task-types";
import { loadGoals, saveGoals } from "@/lib/goals-storage";
import { loadTasks, saveTasks } from "@/lib/tasks-storage";
import { GoalColumn } from "@/components/goal-column";
import { GoalFormModal } from "@/components/goal-form-modal";
import { GoalList } from "@/components/goals/goal-list";
import { TaskList } from "@/components/tasks/task-list";

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `goal-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function GoalBoard() {
  const [goals, setGoals] = React.useState<Goal[]>([]);
  const [hydrated, setHydrated] = React.useState(false);
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [tasksHydrated, setTasksHydrated] = React.useState(false);

  React.useEffect(() => {
    setGoals(loadGoals());
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    saveGoals(goals);
  }, [goals, hydrated]);

  React.useEffect(() => {
    const storedTasks = loadTasks();
    if (storedTasks.length === 0) {
      const now = new Date().toISOString();
      const seededTasks: Task[] = [
        { id: createId(), title: "Review weekly priorities", createdAt: now },
        { id: createId(), title: "Refine the next goal milestone", createdAt: now },
        { id: createId(), title: "Schedule a progress check-in", createdAt: now },
      ];
      saveTasks(seededTasks);
      setTasks(seededTasks);
    } else {
      setTasks(storedTasks);
    }
    setTasksHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!tasksHydrated) return;
    saveTasks(tasks);
  }, [tasks, tasksHydrated]);

  const currentGoals = React.useMemo(
    () => goals.filter((goal) => goal.status === "current"),
    [goals],
  );

  const completedGoals = React.useMemo(
    () => goals.filter((goal) => goal.status === "completed"),
    [goals],
  );

  const handleCreateGoal = (input: GoalInput) => {
    const now = new Date().toISOString();
    const newGoal: Goal = {
      id: createId(),
      title: input.title,
      endDate: input.endDate,
      status: "current",
      createdAt: now,
      completedAt: null,
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const handleCompleteGoal = (goalId: string) => {
    const completedAt = new Date().toISOString();
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId
          ? { ...goal, status: "completed", completedAt }
          : goal,
      ),
    );
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== goalId));
  };

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full bg-clay/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] top-[-40px] h-72 w-72 rounded-full bg-moss/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-80px] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-ember/10 blur-3xl" />

      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-12 md:px-8">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Doit Goals
            </span>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold leading-tight text-ink md:text-5xl">
                Keep goals in motion.
              </h1>
              <p className="max-w-xl text-base text-ink-muted">
                Track what matters, surface what is urgent, and celebrate what you
                finish. Everything stays on this device, so you stay in control.
              </p>
            </div>
          </div>
          <GoalFormModal onCreate={handleCreateGoal} />
        </header>

        <div className="mt-10 grid flex-1 gap-6 lg:grid-cols-2">
          <GoalColumn
            title="Current Goals"
            description="Active goals with countdowns and urgency highlights."
            count={currentGoals.length}
            emptyTitle="No active goals yet"
            emptyDescription="Add a new goal to see it appear here with days remaining."
          >
            <GoalList
              listId="goals-current"
              goals={currentGoals}
              onComplete={handleCompleteGoal}
              onDelete={handleDeleteGoal}
            />
          </GoalColumn>

          <GoalColumn
            title="Completed Goals"
            description="Archive of everything you finished so far."
            count={completedGoals.length}
            emptyTitle="Nothing completed yet"
            emptyDescription="Check off a goal to see your wins stack up here."
            tone="completed"
          >
            <GoalList
              listId="goals-completed"
              goals={completedGoals}
              onDelete={handleDeleteGoal}
            />
          </GoalColumn>
        </div>

        <div className="mt-10">
          <GoalColumn
            title="Tasks"
            description="Quick tasks to keep momentum between milestones."
            count={tasks.length}
            emptyTitle="No tasks yet"
            emptyDescription="Add a few tasks to keep your goals moving."
          >
            <TaskList listId="tasks-default" tasks={tasks} />
          </GoalColumn>
        </div>
      </div>
    </main>
  );
}
