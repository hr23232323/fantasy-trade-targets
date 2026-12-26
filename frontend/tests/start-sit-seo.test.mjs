import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fantasyPoints, projectPlayerWeek } from "../src/app/lib/start-sit-model.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [manifest, release, teams, hub, detail, builder, shortlist, library, sitemap, indexNow, playbook] = await Promise.all([
  read("../data/start-sit-comparisons.json").then(JSON.parse),
  read("../data/nflverse-player-release.json").then(JSON.parse),
  read("../data/team-release.json").then(JSON.parse),
  read("../src/app/who-should-i-start/page.tsx"),
  read("../src/app/who-should-i-start/[slug]/page.tsx"),
  read("../src/app/components/StartSitBuilder.tsx"),
  read("../src/app/components/StartSitShortlist.tsx"),
  read("../src/app/lib/start-sit.ts"),
  read("../src/app/sitemap.ts"),
  read("../scripts/submit-indexnow.mjs"),
  read("../../docs/SEO_EXPERIMENT_PLAYBOOK.md"),
]);

test("start/sit publishes a substantial reviewed cohort with current weekly evidence", () => {
  assert.ok(manifest.length >= 350);
  assert.equal(new Set(manifest.map(({ slug }) => slug)).size, manifest.length);
  assert.equal(new Set(manifest.map(({ leftSlug, rightSlug }) => [leftSlug, rightSlug].sort().join("|"))).size, manifest.length);
  for (const comparison of manifest) {
    assert.match(comparison.slug, /^[a-z0-9-]+-vs-[a-z0-9-]+$/);
    assert.ok(release.players[comparison.leftSlug]);
    assert.ok(release.players[comparison.rightSlug]);
    assert.ok(release.players[comparison.leftSlug].games.length > 0);
    assert.ok(release.players[comparison.rightSlug].games.length > 0);
    const leftPosition = release.players[comparison.leftSlug].roster.position;
    const rightPosition = release.players[comparison.rightSlug].roster.position;
    if (comparison.position === "FLEX") {
      assert.ok(["RB", "WR", "TE"].includes(leftPosition));
      assert.ok(["RB", "WR", "TE"].includes(rightPosition));
      assert.notEqual(leftPosition, rightPosition);
    } else {
      assert.equal(leftPosition, comparison.position);
      assert.equal(rightPosition, comparison.position);
    }
    assert.ok(comparison.selectionReason.length >= 60);
  }
});

test("projection ranges are finite, ordered, and ignore stale injury rows", () => {
  const player = structuredClone(release.players[manifest[0].leftSlug]);
  player.roster.week = 3;
  player.roster.status = "ACT";
  const base = projectPlayerWeek({ player, week: 3, season: release.season, opponentAllowed: 18, leagueMedianAllowed: 18, receptionPoints: 0.5 });
  assert.ok(base);
  assert.ok(base.floor <= base.median && base.median <= base.ceiling);
  assert.ok([base.floor, base.median, base.ceiling].every(Number.isFinite));
  player.injury = { week: 2, reportStatus: "Out", reportPrimaryInjury: "Test", reportSecondaryInjury: null, practicePrimaryInjury: null, practiceSecondaryInjury: null, practiceStatus: null };
  const stale = projectPlayerWeek({ player, week: 3, season: release.season, opponentAllowed: 18, leagueMedianAllowed: 18, receptionPoints: 0.5 });
  assert.equal(stale.median, base.median);
  assert.equal(stale.availabilityApplied, false);
  player.injury.week = 3;
  const current = projectPlayerWeek({ player, week: 3, season: release.season, opponentAllowed: 18, leagueMedianAllowed: 18, receptionPoints: 0.5 });
  assert.equal(current.median, 0);
  assert.equal(current.availabilityApplied, true);
  player.injury = null;
  player.roster.status = "RES";
  const reserve = projectPlayerWeek({ player, week: 3, season: release.season, opponentAllowed: 18, leagueMedianAllowed: 18, receptionPoints: 0.5 });
  assert.equal(reserve.median, 0);
  assert.equal(reserve.availability, "Reserve list");
  player.roster.week = 4;
  const staleRosterStatus = projectPlayerWeek({ player, week: 3, season: release.season, opponentAllowed: 18, leagueMedianAllowed: 18, receptionPoints: 0.5 });
  assert.ok(staleRosterStatus.median > 0);
  assert.equal(staleRosterStatus.availabilityApplied, false);
  const breakingUpdate = projectPlayerWeek({ player, week: 3, season: release.season, opponentAllowed: 18, leagueMedianAllowed: 18, receptionPoints: 0.5, availabilityOverride: { week: 3, factor: 0, label: "Injured reserve" } });
  assert.equal(breakingUpdate.median, 0);
  assert.equal(breakingUpdate.availability, "Injured reserve");
});

test("the guarded model beats recent-points and prior-season baselines across completed holdouts", () => {
  let observations = 0;
  let modelError = 0;
  let recentError = 0;
  let priorError = 0;
  const completedWeeks = [...new Set(Object.values(release.players).flatMap((player) =>
    player.games.filter((game) => game.season === release.season && game.week >= 2).map((game) => game.week),
  ))].sort((left, right) => left - right);
  for (const week of completedWeeks) {
    for (const player of Object.values(release.players)) {
      const position = player.roster?.position;
      if (!["QB", "RB", "WR", "TE"].includes(position)) continue;
      const actual = player.games.find((game) => game.season === release.season && game.week === week);
      const recent = player.games
        .filter((game) => game.season === release.season && game.week < week)
        .sort((left, right) => right.week - left.week)[0];
      const prior = player.seasons.find((season) => season.season === release.season - 1);
      const team = teams.teams[player.roster.team];
      const game = team?.schedule.find((candidate) => candidate.week === week);
      const opponent = teams.teams[game?.opponentAbbr];
      if (!actual || !recent || !prior || !opponent) continue;
      const allowed = release.positionDefense.teams[opponent.abbr][position].pointsPerGame.halfPpr;
      const league = Object.values(release.positionDefense.teams).map((positions) => positions[position].pointsPerGame.halfPpr).sort((left, right) => left - right);
      const projectionPlayer = structuredClone(player);
      projectionPlayer.roster.status = "ACT";
      projectionPlayer.roster.week = week;
      projectionPlayer.injury = null;
      const projection = projectPlayerWeek({ player: projectionPlayer, week, season: release.season, opponentAllowed: allowed, leagueMedianAllowed: (league[15] + league[16]) / 2, receptionPoints: 0.5 });
      const actualPoints = fantasyPoints(actual, 0.5, 4);
      const recentPoints = fantasyPoints(recent, 0.5, 4);
      if (!projection || actualPoints === null || recentPoints === null) continue;
      observations += 1;
      modelError += Math.abs(projection.median - actualPoints);
      recentError += Math.abs(recentPoints - actualPoints);
      priorError += Math.abs(prior.halfPprPointsPerGame - actualPoints);
    }
  }
  assert.ok(completedWeeks.length >= 5);
  assert.ok(observations >= 700);
  assert.ok(modelError / observations < recentError / observations);
  assert.ok(modelError / observations < priorError / observations);
});

test("start/sit pages answer the query, grade results, and stay connected", () => {
  assert.match(hub, /Who should I/);
  assert.match(hub, /Standard · Half PPR · PPR/);
  assert.match(hub, /leftUnavailable - rightUnavailable \|\| left\.decision\.winner\.gap - right\.decision\.winner\.gap/);
  assert.match(hub, /StartSitBoardClock games=/);
  assert.match(hub, /StartSitBoardStatus left=\{decision.left.lineup\} right=\{decision.right.lineup\}/);
  assert.doesNotMatch(hub, /Close call|point lean|>over<|Open decision/);
  assert.match(detail, /StartSitVerdict/);
  assert.match(detail, /Higher projection/);
  assert.match(detail, /ProjectionCard/);
  assert.match(detail, /Floor/);
  assert.match(detail, /Projection/);
  assert.match(detail, /Ceiling/);
  assert.match(detail, /ResultSection/);
  assert.match(detail, /same-week listed availability/i);
  assert.match(detail, /official inactive list/i);
  assert.match(detail, /dynamicParams = true/);
  assert.match(builder, /start_sit_custom_comparison_submitted/);
  assert.match(builder, /start_sit_ranked_player_selected/);
  assert.match(builder, /Week rankings/);
  assert.match(builder, /scoringFormats/);
  assert.match(builder, /imageSrc/);
  assert.match(builder, /Choose any two quarterbacks/);
  assert.match(hub, /StartSitShortlist/);
  assert.match(shortlist, /Build your lineup shortlist/);
  assert.match(shortlist, /selectedSlugs\.length >= 4/);
  assert.match(shortlist, /start_sit_shortlist_player_selected/);
  assert.match(shortlist, /start_sit_shortlist_comparison_opened/);
  assert.match(shortlist, /Best current projection/);
  assert.match(library, /activeStartSitWeek/);
  assert.match(library, /startSitPlayerOptions/);
  assert.match(library, /comparisonPosition/);
  assert.match(library, /getRelatedStartSitComparisons/);
  assert.match(detail, /More Week \{activeStartSitWeek\} comparisons/);
  assert.match(detail, /Math\.min\(decision\.left\.projection\.median, decision\.right\.projection\.median\) > 0/);
  assert.match(sitemap, /startSitComparisons/);
  assert.match(indexNow, /startSitComparisons/);
  assert.match(playbook, /start\/sit/i);
});

test("start/sit metadata preserves the question title and describes projections without live instructions", () => {
  assert.doesNotMatch(library, /startSitAnswerTitleSlugs/);
  assert.doesNotMatch(detail, /startSitAnswerTitleSlugs/);
  assert.match(detail, /Who Should I Start Week \$\{activeStartSitWeek\}/);
  assert.doesNotMatch(detail, /const description = `Start /);
  assert.match(detail, /Half PPR: \$\{leader\.projection\.median/);
  assert.match(detail, /Matchups: \$\{decision\.left\.name\} vs\./);
  assert.match(detail, /filter\(\(side\) => side\.projection\.availabilityApplied\)/);
});
