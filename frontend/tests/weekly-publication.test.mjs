import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  findFirstIncompleteWeek,
  findPlanningWeek,
  publishedPlanningWeeks,
} from "../src/app/lib/weekly-publication.mjs";

const release = JSON.parse(await readFile(new URL("../data/team-release.json", import.meta.url), "utf8"));

test("planning content advances Monday morning even while the final game is still pending", () => {
  const teams = structuredClone(release.teams);
  for (const team of Object.values(teams)) {
    for (const game of team.schedule.filter((candidate) => candidate.gameId === "2026_12_CAR_TB")) {
      game.result = null;
      game.teamScore = null;
      game.opponentScore = null;
    }
  }
  assert.equal(findFirstIncompleteWeek(teams), 12);
  assert.equal(findPlanningWeek(teams, "2026-11-30T10:59:00Z"), 12);
  assert.equal(findPlanningWeek(teams, "2026-11-30T11:00:00Z"), 13);
});

test("planning rollover catches up across more than one stale result week", () => {
  assert.equal(findPlanningWeek(release.teams, "2026-12-08T14:00:00Z"), 14);
});

test("published planning weeks preserve archives through the active week", () => {
  const weeks = publishedPlanningWeeks(release.teams, "2026-11-30T17:00:00Z");
  assert.deepEqual(weeks, Array.from({ length: 13 }, (_, index) => index + 1));
});

test("the production release resolves to the next lineup-planning week", () => {
  const firstIncomplete = findFirstIncompleteWeek(release.teams);
  const planningWeek = findPlanningWeek(release.teams, release.capturedAt);
  assert.ok(planningWeek >= firstIncomplete);
  assert.ok(planningWeek <= Math.min(18, firstIncomplete + 1));
});
