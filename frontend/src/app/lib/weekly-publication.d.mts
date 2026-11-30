import type { TeamProfile } from "../types/Team";

export function findFirstIncompleteWeek(teams: Record<string, TeamProfile>): number;
export function findPlanningWeek(teams: Record<string, TeamProfile>, capturedAt: string): number;
export function publishedPlanningWeeks(teams: Record<string, TeamProfile>, capturedAt: string): number[];
