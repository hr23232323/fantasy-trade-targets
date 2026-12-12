import type { Metadata } from "next";
import NflPoolWeekPage from "../components/NflPoolWeekPage";
import { currentPredictionWeek, formatProbability, survivorHubPath, topMoneylinePick } from "../lib/nfl-predictions";

const PATH = survivorHubPath();
const top = topMoneylinePick(currentPredictionWeek);

export const metadata: Metadata = {
  title: `NFL Survivor Picks This Week: Week ${currentPredictionWeek} (2026)`,
  description: top
    ? `${top.pick.team.name} lead the NFL Week ${currentPredictionWeek} survivor picks at ${formatProbability(top.pick.probability)} model win probability. Compare every team and projected score.`
    : `NFL Week ${currentPredictionWeek} survivor picks ranked by model win probability, with opponents, projected scores and pool-strategy context.`,
  alternates: { canonical: PATH },
};

export default function NflSurvivorPicksPage() {
  return <NflPoolWeekPage week={currentPredictionWeek} mode="survivor" pathOverride={PATH} />;
}
