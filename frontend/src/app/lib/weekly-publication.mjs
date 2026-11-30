const REGULAR_SEASON_WEEKS = Array.from({ length: 18 }, (_, index) => index + 1);

export function findFirstIncompleteWeek(teams) {
  return REGULAR_SEASON_WEEKS.find((week) =>
    Object.values(teams).some((team) =>
      team.schedule.some((game) => game.week === week && game.result === null),
    ),
  ) ?? 18;
}

export function findPlanningWeek(teams, capturedAt) {
  const clock = easternClock(capturedAt);
  let week = findFirstIncompleteWeek(teams);

  while (week < 18) {
    const games = uniqueWeekGames(teams, week);
    const finalGame = games.toSorted((left, right) =>
      `${left.date}T${left.time ?? "23:59"}`.localeCompare(`${right.date}T${right.time ?? "23:59"}`),
    ).at(-1);
    if (!finalGame || !planningWindowHasRolled(finalGame, clock)) break;
    week += 1;
  }

  return week;
}

export function publishedPlanningWeeks(teams, capturedAt) {
  const activeWeek = findPlanningWeek(teams, capturedAt);
  return REGULAR_SEASON_WEEKS.filter((week) => week <= activeWeek);
}

function planningWindowHasRolled(finalGame, clock) {
  if (clock.date > finalGame.date) return true;
  if (clock.date < finalGame.date) return false;
  return /^Monday$/i.test(finalGame.weekday ?? "") && clock.time >= "06:00";
}

function uniqueWeekGames(teams, week) {
  const games = new Map();
  for (const team of Object.values(teams)) {
    for (const game of team.schedule.filter((candidate) => candidate.week === week)) {
      if (!games.has(game.gameId)) games.set(game.gameId, game);
    }
  }
  return [...games.values()];
}

function easternClock(value) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(value));
  const part = (type) => parts.find((candidate) => candidate.type === type)?.value ?? "";
  return {
    date: `${part("year")}-${part("month")}-${part("day")}`,
    time: `${part("hour")}:${part("minute")}`,
  };
}
