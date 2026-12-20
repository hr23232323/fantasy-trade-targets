import assert from "node:assert/strict";
import test from "node:test";
import { lineupKickoff, lineupStatus } from "../src/app/lib/start-sit-kickoff.mjs";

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
