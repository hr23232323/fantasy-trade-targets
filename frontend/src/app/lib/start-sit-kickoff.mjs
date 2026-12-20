// Published schedule dates and times are Eastern wall time, not browser-local time.
const eastern = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function lineupKickoff(game) {
  if (!game || !/^\d{4}-\d{2}-\d{2}$/.test(game.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(game.time ?? "")) return null;
  const wall = `${game.date} ${game.time}`;
  // NFL schedule times are Eastern. Verify the offset against the timezone rules.
  const wallUtc = Date.parse(`${game.date}T${game.time}:00Z`);
  const matches = [4, 5].map((offset) => wallUtc + offset * 3600000)
    .filter((candidate) => Number.isFinite(candidate) && eastern.format(candidate) === wall);
  return matches.length === 1 ? matches[0] : null;
}

export function lineupStatus({ kickoff, final }, now) {
  if (final) return "final";
  if (!Number.isFinite(kickoff)) return "unknown";
  if (!Number.isFinite(now)) return "unchecked";
  return now >= kickoff ? "locked" : "open";
}

export function lineupStatusLabel(status) {
  switch (status) {
    case "final": return "Final · locked";
    case "locked": return "Kickoff passed · locked";
    case "unknown": return "Kickoff unconfirmed";
    case "open": return "Before scheduled kickoff";
    default: return "Check kickoff before setting your lineup";
  }
}
