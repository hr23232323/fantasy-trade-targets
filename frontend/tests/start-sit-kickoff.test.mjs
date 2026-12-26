import assert from "node:assert/strict";
import test from "node:test";
import { lineupComparisonLabel, lineupKickoff, lineupStatus } from "../src/app/lib/start-sit-kickoff.mjs";

test("scheduled NFL times resolve in Eastern time, including daylight time and UTC rollover", () => {
  assert.equal(lineupKickoff({ date: "2026-09-03", time: "20:15" }), Date.parse("2026-09-04T00:15:00Z"));
  assert.equal(lineupKickoff({ date: "2026-12-19", time: "20:15" }), Date.parse("2026-12-20T01:15:00Z"));
  assert.equal(lineupKickoff({ date: "2026-12-20", time: null }), null);
  assert.equal(lineupKickoff({ date: "2026-11-01", time: "01:30" }), null);
  assert.equal(lineupKickoff({ date: "2026-02-31", time: "20:15" }), null);
});

test("unchanged cached kickoff data stops being actionable at kickoff on the reader's clock", () => {
  const kickoff = Date.parse("2026-12-20T01:15:00Z");
  const early = { kickoff, final: false };
  const late = { kickoff: kickoff + 36 * 3600000, final: false };
  assert.equal(lineupStatus(early, null), "unchecked");
  assert.deepEqual([early, late].map((game) => lineupStatus(game, kickoff - 1)), ["open", "open"]);
  assert.deepEqual([early, late].map((game) => lineupStatus(game, kickoff)), ["locked", "open"]);
  assert.deepEqual([early, late].map((game) => lineupStatus(game, late.kickoff)), ["locked", "locked"]);
  assert.equal(lineupStatus({ kickoff: null, final: true }, null), "final");
  assert.equal(lineupStatus({ kickoff: null, final: false }, kickoff), "unknown");
});

test("overview card never implies an active lean for a locked, unknown or unchecked game", () => {
  const thursday = lineupKickoff({ date: "2026-12-31", time: "20:15" });
  const saturday = lineupKickoff({ date: "2027-01-02", time: "16:30" });
  const early = { kickoff: thursday, final: false };
  const late = { kickoff: saturday, final: false };
  assert.equal(thursday, Date.parse("2027-01-01T01:15:00Z"));
  assert.equal(saturday, Date.parse("2027-01-02T21:30:00Z"));
  assert.equal(lineupComparisonLabel(early, late, null, true, 0.1), "Projection only");
  assert.equal(lineupComparisonLabel(early, late, thursday - 1, true, 0.1), "Close projection");
  assert.equal(lineupComparisonLabel(early, late, thursday - 1, false, 2.3), "2.3-point projection gap");
  assert.equal(lineupComparisonLabel(early, late, thursday, true, 0.1), "Locked · projection only");
  assert.equal(lineupComparisonLabel(early, late, saturday, false, 2.3), "Locked · projection only");
  assert.equal(lineupComparisonLabel({ ...early, final: true }, late, null, true, 0.1), "Locked · projection only");
  assert.equal(lineupComparisonLabel({ kickoff: null, final: false }, late, thursday - 1, true, 0.1), "Kickoff unconfirmed");
});
