import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NflPoolWeekPage from "../../components/NflPoolWeekPage";
import { confidenceWeekPath, formatProbability, parsePredictionWeek, publishedPredictionWeeks, topMoneylinePick } from "../../lib/nfl-predictions";
type Props = { params: Promise<{ weekSlug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return publishedPredictionWeeks.map((week) => ({ weekSlug: `week-${week}` })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const week = parsePredictionWeek((await params).weekSlug); if (!week) return {}; const top = topMoneylinePick(week); const description = top ? `${top.pick.team.name} rank first in the NFL Week ${week} confidence pool at ${formatProbability(top.pick.probability)} model win probability. See every pick, point assignment and predicted score.` : `NFL Week ${week} confidence pool picks ranked by win probability with descending point assignments, predicted scores and matchup evidence.`; return { title: `NFL Week ${week} Confidence Pool Picks & Rankings (2026)`, description, alternates: { canonical: confidenceWeekPath(week) } }; }
export default async function Page({ params }: Props) { const week = parsePredictionWeek((await params).weekSlug); if (!week) notFound(); return <NflPoolWeekPage week={week} mode="confidence" />; }
