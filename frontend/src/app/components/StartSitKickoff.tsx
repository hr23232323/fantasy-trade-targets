"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { lineupComparisonLabel, lineupStatus, lineupStatusLabel, type LineupKickoff } from "../lib/start-sit-kickoff.mjs";

// Read the browser clock after hydration so cached HTML never asserts a live start.
export function useStartSitClock(games: readonly LineupKickoff[]) {
  const [now, setNow] = useState<number | null>(null);
  const cutoffs = useMemo(() => [...new Set(games.flatMap(({ kickoff, final }) =>
    !final && kickoff !== null ? [kickoff] : [],
  ))].sort((a, b) => a - b), [games]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function sync() {
      clearTimeout(timer);
      const current = Date.now();
      setNow(current);
      const next = cutoffs.find((cutoff) => cutoff > current);
      if (next !== undefined) timer = setTimeout(sync, Math.min(next - current, 2_147_483_647));
    }
    sync();
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [cutoffs]);
  return now;
}

export function StartSitVerdict({ left, right, verdict }: {
  left: LineupKickoff & { name: string };
  right: LineupKickoff & { name: string };
  verdict: string;
}) {
  const games = useMemo(() => [left, right], [left, right]);
  const now = useStartSitClock(games);
  const states = games.map((game) => ({ name: game.name, status: lineupStatus(game, now) }));
  if (states.every(({ status }) => status === "open")) return <span>{verdict}</span>;
  const locked = states.filter(({ status }) => status === "locked" || status === "final");
  if (locked.length) return <span>No active start/sit call. {locked.map(({ name }) => name).join(" and ")} {locked.length === 1 ? "is" : "are"} locked.</span>;
  if (states.some(({ status }) => status === "unknown")) return <span>No active start/sit call. At least one kickoff is unconfirmed.</span>;
  return <span>Check kickoff before setting your lineup.</span>;
}

export function StartSitGameStatus({ game }: { game: LineupKickoff }) {
  const games = useMemo(() => [game], [game]);
  const now = useStartSitClock(games);
  return <>{lineupStatusLabel(lineupStatus(game, now))}</>;
}

// A single shared timer for the overview, rather than one listener per card.
const BoardClock = createContext<number | null>(null);
export function StartSitBoardClock({ games, children }: { games: readonly LineupKickoff[]; children: ReactNode }) {
  const now = useStartSitClock(games);
  return <BoardClock.Provider value={now}>{children}</BoardClock.Provider>;
}

export function StartSitBoardStatus({ left, right, close, gap }: {
  left: LineupKickoff; right: LineupKickoff; close: boolean; gap: number;
}) {
  const now = useContext(BoardClock);
  return <>{lineupComparisonLabel(left, right, now, close, gap)}</>;
}
