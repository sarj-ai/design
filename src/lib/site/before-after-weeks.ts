import { BEFORE_AFTER, type Change } from "@/lib/site/before-after";

export interface Week {
  slug: string;
  number: number;
  range: string;
  changes: readonly Change[];
}

const DAY_MS = 86_400_000 as const;

const RANGE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const WEEKS: readonly Week[] = buildWeeks(BEFORE_AFTER);

export function weekBySlug(slug: string) {
  return WEEKS.find((week) => week.slug === slug);
}

function buildWeeks(changes: readonly Change[]) {
  const byMonday = new Map<string, Change[]>();
  for (const change of changes) {
    const monday = mondayOf(change.shipped);
    byMonday.set(monday, [...(byMonday.get(monday) ?? []), change]);
  }
  return byMonday
    .entries()
    .toArray()
    .toSorted(([a], [b]) => a.localeCompare(b))
    .map(([slug, weekChanges], index) => ({
      slug,
      number: index + 1,
      range: RANGE.formatRange(
        new Date(slug),
        new Date(new Date(slug).getTime() + 6 * DAY_MS),
      ),
      changes: weekChanges,
    }))
    .toReversed();
}

function mondayOf(date: string) {
  const day = new Date(date);
  const offset = (day.getUTCDay() + 6) % 7;
  return new Date(day.getTime() - offset * DAY_MS).toISOString().slice(0, 10);
}
