export type GoalStatus = "current" | "completed";

export type Goal = {
  id: string;
  title: string;
  endDate: string;
  status: GoalStatus;
  createdAt: string;
  completedAt?: string | null;
};

export type GoalInput = {
  title: string;
  endDate: string;
};
