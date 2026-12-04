import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NflPoolWeekPage from "../../components/NflPoolWeekPage";
import { formatProbability, parsePredictionWeek, publishedPredictionWeeks, survivorWeekPath, topMoneylinePick } from "../../lib/nfl-predictions";
type Props = { params: Promise<{ weekSlug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return publishedPredictionWeeks.map((week) => ({ weekSlug: `week-${week}` })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const week = parsePredictionWeek((await params).weekSlug); if (!week) return {}; const top = topMoneylinePick(week); const description = top ? `${top.pick.team.name} lead the NFL Week ${week} survivor picks at ${formatProbability(top.pick.probability)} model win probability. Compare every game, projected score and pool-strategy option.` : `NFL Week ${week} survivor picks ranked by model win probability, with opponent, projected score, moneyline and pool-strategy context.`; return { title: `NFL Week ${week} Survivor Picks & Win Probabilities (2026)`, description, alternates: { canonical: survivorWeekPath(week) } }; }
export default async function Page({ params }: Props) { const week = parsePredictionWeek((await params).weekSlug); if (!week) notFound(); return <NflPoolWeekPage week={week} mode="survivor" />; }
