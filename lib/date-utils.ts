import {
  differenceInCalendarDays,
  format,
  isBefore,
  parseISO,
  startOfDay,
} from "date-fns";

export function daysRemaining(endDate: string, today = new Date()): number {
  const end = parseISO(endDate);
  return differenceInCalendarDays(end, startOfDay(today));
}

export function isUrgentGoal(daysLeft: number): boolean {
  return daysLeft <= 3;
}

export function isPastDate(dateString: string, today = new Date()): boolean {
  const value = parseISO(dateString);
  return isBefore(value, startOfDay(today));
}

export function formatEndDate(dateString: string): string {
  return format(parseISO(dateString), "MMM d, yyyy");
}
