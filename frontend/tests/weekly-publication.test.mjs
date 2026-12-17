import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  findFirstIncompleteWeek,
  findPlanningWeek,
  publishedPlanningWeeks,
} from "../src/app/lib/weekly-publication.mjs";

const release = JSON.parse(await readFile(new URL("../data/team-release.json", import.meta.url), "utf8"));

function planningFixture({ incompleteWeek = 12 } = {}) {
  const weeklyKickoffs = {
    12: { date: "2026-11-30", time: "20:15", weekday: "Monday" },
    13: { date: "2026-12-07", time: "20:15", weekday: "Monday" },
    14: { date: "2026-12-13", time: "13:00", weekday: "Sunday" },
  };
  const schedule = Array.from({ length: 18 }, (_, index) => {
    const week = index + 1;
    return {
      gameId: `fixture_${week}`,
      week,
      ...(weeklyKickoffs[week] ?? {
        date: `2026-12-${String(week).padStart(2, "0")}`,
        time: "13:00",
        weekday: "Sunday",
      }),
      result: week < incompleteWeek ? "W" : null,
    };
  });
  return { FTT: { schedule } };
}

test("planning content advances Monday morning even while the final game is still pending", () => {
  const teams = planningFixture();
  assert.equal(findFirstIncompleteWeek(teams), 12);
  assert.equal(findPlanningWeek(teams, "2026-11-30T10:59:00Z"), 12);
  assert.equal(findPlanningWeek(teams, "2026-11-30T11:00:00Z"), 13);
});

test("planning rollover catches up across more than one stale result week", () => {
  const teams = planningFixture();
  assert.equal(findFirstIncompleteWeek(teams), 12);
  assert.equal(findPlanningWeek(teams, "2026-12-08T14:00:00Z"), 14);
});

test("published planning weeks preserve archives through the active week", () => {
  const weeks = publishedPlanningWeeks(planningFixture(), "2026-11-30T17:00:00Z");
  assert.deepEqual(weeks, Array.from({ length: 13 }, (_, index) => index + 1));
});

test("published planning weeks advance without depending on mutable production results", () => {
  const teams = planningFixture({ incompleteWeek: 14 });
  assert.deepEqual(
    publishedPlanningWeeks(teams, "2026-12-08T14:00:00Z"),
    Array.from({ length: 14 }, (_, index) => index + 1),
  );
});

test("the production release resolves to the next lineup-planning week", () => {
  const firstIncomplete = findFirstIncompleteWeek(release.teams);
  const planningWeek = findPlanningWeek(release.teams, release.capturedAt);
  assert.ok(planningWeek >= firstIncomplete);
  assert.ok(planningWeek <= Math.min(18, firstIncomplete + 1));
});
