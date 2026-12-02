import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  findActiveWeek,
  selectPublishableInjuryWeek,
  validateInjuryNewsRelease,
} from "../src/app/lib/injury-publication.mjs";

const [nflverse, teams, playerPages, publicRelease, previousRelease] = await Promise.all([
  readJson("../data/nflverse-player-release.json"),
  readJson("../data/team-release.json"),
  readJson("../data/player-pages.json"),
  readJson("../data/public-release.json"),
  readJson("../data/injury-news.json"),
]);
const activeWeek = findActiveWeek(teams.teams);
const selection = selectPublishableInjuryWeek({
  players: nflverse.players,
  playerPages,
  marketPlayers: publicRelease.playerMarkets["redraft:1:0"].data,
  activeWeek,
});
if (!selection) {
  validateInjuryNewsRelease(previousRelease, nflverse.players);
  console.log(`Preserved Week ${previousRelease.week} injury highlights; Week ${activeWeek} does not have a complete report yet.`);
  process.exit(0);
}
const { week, updates } = selection;
const unchanged = previousRelease.week === week && JSON.stringify(previousRelease.updates) === JSON.stringify(updates);
if (unchanged) {
  validateInjuryNewsRelease(previousRelease, nflverse.players);
  console.log(`Preserved Week ${week} injury highlights; Week ${activeWeek} is still awaiting a complete new report.`);
  process.exit(0);
}
const release = {
  schemaVersion: 2,
  updatedAt: nflverse.capturedAt,
  week,
  source: {
    name: "nflverse weekly injury reports",
    url: nflverse.sources.injuries.url,
    publishedAt: nflverse.capturedAt,
  },
  updates,
};

validateInjuryNewsRelease(release, nflverse.players);
const outputPath = path.resolve("data/injury-news.json");
const temporaryPath = `${outputPath}.tmp`;
await writeFile(temporaryPath, `${JSON.stringify(release, null, 2)}\n`);
await rename(temporaryPath, outputPath);
console.log(`Published ${updates.length} priority Week ${week} injury updates from ${nflverse.releaseId}.`);

async function readJson(relativePath) {
  return JSON.parse(await readFile(new URL(relativePath, import.meta.url), "utf8"));
}
