export const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTHzPJ4KMbr7RhB_T9MGss4Rl88SfUQsarjcZfBMLzDn6moTbxzR8_wRIqOM-oVI0nbIcmUD7_5VP-x/pub?gid=2102981780&single=true&output=csv';

export const MAX_POINTS_PER_DAY = 3;

export interface WeeklyPeriod {
  label: string;
  start: string;
  end: string;
  startLabel: string;
  endLabel: string;
}

export interface Winner {
  name: string;
  points: number;
}

export interface Individual {
  name: string;
  points: number;
  activeDays: number;
}

export interface Team {
  name: string;
  points: number;
  memberCount: number;
}

export interface Week extends WeeklyPeriod {
  topPoints: number;
  winners: Winner[];
  standings: Individual[];
}

export interface Totals {
  points: number;
  hustlers: number;
  teams: number;
  days: number;
}

export interface LeaderboardData {
  individuals: Individual[];
  teams: Team[];
  weeks: Week[];
  totals: Totals;
}

export type WeekStatus = 'upcoming' | 'in-progress' | 'final';

export const WEEKLY_PERIODS: readonly WeeklyPeriod[] = [
  {
    label: 'Week 1',
    start: '2026-11-30',
    end: '2026-12-05',
    startLabel: 'Nov 30',
    endLabel: 'Dec 5',
  },
  {
    label: 'Week 2',
    start: '2026-12-06',
    end: '2026-12-12',
    startLabel: 'Dec 6',
    endLabel: 'Dec 12',
  },
  {
    label: 'Week 3',
    start: '2026-12-13',
    end: '2026-12-19',
    startLabel: 'Dec 13',
    endLabel: 'Dec 19',
  },
  {
    label: 'Week 4',
    start: '2026-12-20',
    end: '2026-12-26',
    startLabel: 'Dec 20',
    endLabel: 'Dec 26',
  },
  {
    label: 'Week 5',
    start: '2026-12-27',
    end: '2026-12-31',
    startLabel: 'Dec 27',
    endLabel: 'Dec 31',
  },
];

interface PersonAccumulator {
  name: string;
  points: number;
  days: Set<string>;
}

interface TeamAccumulator {
  name: string;
  points: number;
  members: Set<string>;
}

const collapse = (value: unknown): string =>
  String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ');

// Capitalize the first letter of each word without touching the rest, so
// "Alain smets" becomes "Alain Smets" while "McCall" keeps its casing.
const toDisplayName = (value: unknown): string =>
  collapse(value).replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

const toKey = (value: unknown): string => collapse(value).toLowerCase();

// Timestamps look like "11/30/2026 7:51:26". Use a local YYYY-MM-DD key so a
// late-night workout stays on the day it was logged.
const toDateKey = (timestamp: unknown): string => {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(collapse(timestamp));
  if (!match) return collapse(timestamp) || 'unknown';
  const [, month, day, year] = match;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

const toLocalDateKey = (date: Date = new Date()): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;

export const getWeekStatus = (
  period: WeeklyPeriod,
  todayKey: string = toLocalDateKey(),
): WeekStatus => {
  if (todayKey < period.start) return 'upcoming';
  if (todayKey > period.end) return 'final';
  return 'in-progress';
};

export const getActiveWeek = (
  weeks: readonly Week[],
  todayKey: string = toLocalDateKey(),
): Week | undefined => {
  if (weeks.length === 0) return undefined;

  const live = weeks.find(
    (week) => getWeekStatus(week, todayKey) === 'in-progress',
  );
  if (live) return live;

  return weeks.find((week) => todayKey < week.start) ?? weeks[weeks.length - 1];
};

const toPoints = (value: unknown, label: unknown): number => {
  const numeric = Number(collapse(value));
  if (Number.isFinite(numeric) && numeric > 0) return numeric;
  const fromLabel = /(\d+)\s*point/i.exec(String(label ?? ''));
  return fromLabel ? Number(fromLabel[1]) : 0;
};

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

export function buildLeaderboard(rows: readonly string[][]): LeaderboardData {
  const people = new Map<string, PersonAccumulator>();
  const dailyByPerson = new Map<string, number>();
  const weeklyByPerson = new Map<string, number>();
  const weeklyDaysByPerson = new Map<string, Set<string>>();
  const teams = new Map<string, TeamAccumulator>();
  const dailyByTeamMember = new Map<string, number>();

  for (const row of rows) {
    if (!row || row.length < 2) continue;

    const name = collapse(row[1]);
    if (!name) continue;

    const personKey = toKey(name);
    if (!personKey) continue;

    const dateKey = toDateKey(row[0]);
    const points = toPoints(row[5], row[3]);
    if (points <= 0) continue;

    const personDailyKey = `${personKey}\u0000${dateKey}`;
    dailyByPerson.set(
      personDailyKey,
      (dailyByPerson.get(personDailyKey) ?? 0) + points,
    );

    const person = people.get(personKey);
    if (person) {
      person.days.add(dateKey);
    } else {
      people.set(personKey, {
        name: toDisplayName(name),
        points: 0,
        days: new Set([dateKey]),
      });
    }

    const teamName = collapse(row[2]);
    const teamKey = toKey(teamName);
    if (!teamKey || teamKey === 'individual') continue;

    const team = teams.get(teamKey);
    if (team) {
      team.members.add(personKey);
    } else {
      teams.set(teamKey, {
        name: toDisplayName(teamName),
        points: 0,
        members: new Set([personKey]),
      });
    }

    const teamDailyKey = `${teamKey}\u0000${personKey}\u0000${dateKey}`;
    dailyByTeamMember.set(
      teamDailyKey,
      (dailyByTeamMember.get(teamDailyKey) ?? 0) + points,
    );
  }

  for (const [key, points] of dailyByPerson) {
    const separator = key.indexOf('\u0000');
    const personKey = key.slice(0, separator);
    const dateKey = key.slice(separator + 1);
    const person = people.get(personKey);
    if (!person) continue;

    const capped = Math.min(MAX_POINTS_PER_DAY, points);
    person.points += capped;

    const weekIndex = WEEKLY_PERIODS.findIndex(
      (period) => dateKey >= period.start && dateKey <= period.end,
    );
    if (weekIndex === -1) continue;

    const weeklyKey = `${weekIndex}\u0000${personKey}`;
    weeklyByPerson.set(
      weeklyKey,
      (weeklyByPerson.get(weeklyKey) ?? 0) + capped,
    );

    const weeklyDays = weeklyDaysByPerson.get(weeklyKey);
    if (weeklyDays) {
      weeklyDays.add(dateKey);
    } else {
      weeklyDaysByPerson.set(weeklyKey, new Set([dateKey]));
    }
  }

  for (const [key, points] of dailyByTeamMember) {
    const team = teams.get(key.slice(0, key.indexOf('\u0000')));
    if (team) team.points += Math.min(MAX_POINTS_PER_DAY, points);
  }

  const individuals = [...people.values()]
    .map(({ name, points, days }) => ({
      name,
      points,
      activeDays: days.size,
    }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));

  const teamStandings = [...teams.values()]
    .map(({ name, points, members }) => ({
      name,
      points,
      memberCount: members.size,
    }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));

  const activeDays = new Set<string>();
  for (const person of people.values()) {
    for (const day of person.days) activeDays.add(day);
  }

  const weeks: Week[] = WEEKLY_PERIODS.map((period, index) => {
    const prefix = `${index}\u0000`;
    const standings: Individual[] = [];

    for (const [key, points] of weeklyByPerson) {
      if (!key.startsWith(prefix)) continue;
      const person = people.get(key.slice(prefix.length));
      if (person) {
        standings.push({
          name: person.name,
          points,
          activeDays: weeklyDaysByPerson.get(key)?.size ?? 0,
        });
      }
    }

    standings.sort(
      (a, b) => b.points - a.points || a.name.localeCompare(b.name),
    );

    const topPoints = standings[0]?.points ?? 0;
    const winners = standings
      .filter((entry) => entry.points === topPoints)
      .map(({ name, points }) => ({ name, points }));

    return { ...period, topPoints, winners, standings };
  });

  return {
    individuals,
    teams: teamStandings,
    weeks,
    totals: {
      points: individuals.reduce((sum, person) => sum + person.points, 0),
      hustlers: individuals.length,
      teams: teamStandings.length,
      days: activeDays.size,
    },
  };
}
