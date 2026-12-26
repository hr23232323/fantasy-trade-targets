export type LineupKickoff = { kickoff: number | null; final: boolean };
export type LineupStatus = "final" | "locked" | "unknown" | "unchecked" | "open";
export function lineupKickoff(game: { date: string; time: string | null } | undefined | null): number | null;
export function lineupStatus(game: LineupKickoff, now: number | null): LineupStatus;
export function lineupStatusLabel(status: LineupStatus): string;
export function lineupComparisonLabel(left: LineupKickoff, right: LineupKickoff, now: number | null, close: boolean, gap: number): string;
