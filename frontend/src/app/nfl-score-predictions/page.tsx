import type { Metadata } from "next";
import NflPoolWeekPage from "../components/NflPoolWeekPage";
import { currentPredictionWeek, scorePredictionsHubPath } from "../lib/nfl-predictions";

const PATH = scorePredictionsHubPath();

export const metadata: Metadata = {
  title: `NFL Score Predictions This Week: Week ${currentPredictionWeek} (2026)`,
  description: `Projected final scores for every NFL Week ${currentPredictionWeek} game, with expected margins, totals, win picks and timestamped context.`,
  alternates: { canonical: PATH },
};

export default function NflScorePredictionsPage() {
  return <NflPoolWeekPage week={currentPredictionWeek} mode="scores" pathOverride={PATH} />;
}
