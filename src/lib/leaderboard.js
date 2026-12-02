export const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTHzPJ4KMbr7RhB_T9MGss4Rl88SfUQsarjcZfBMLzDn6moTbxzR8_wRIqOM-oVI0nbIcmUD7_5VP-x/pub?gid=2102981780&single=true&output=csv";

const MAX_POINTS_PER_DAY = 3;

const collapse = (value) => String(value ?? "").trim().replace(/\s+/g, " ");

// Capitalize the first letter of each word without touching the rest, so
// "Alain smets" becomes "Alain Smets" while "McCall" keeps its casing.
const toDisplayName = (value) =>
  collapse(value).replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

const toKey = (value) => collapse(value).toLowerCase();

// Timestamps look like "11/30/2026 7:51:26". Use a local YYYY-MM-DD key so a
// late-night workout stays on the day it was logged.
const toDateKey = (timestamp) => {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(collapse(timestamp));
  if (!match) return collapse(timestamp) || "unknown";
  const [, month, day, year] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const toPoints = (value, label) => {
  const numeric = Number(collapse(value));
  if (Number.isFinite(numeric) && numeric > 0) return numeric;
  const fromLabel = /(\d+)\s*point/i.exec(String(label ?? ""));
  return fromLabel ? Number(fromLabel[1]) : 0;
};

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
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
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

export function buildLeaderboard(rows) {
  const people = new Map();
  const dailyByPerson = new Map();
  const teams = new Map();
  const dailyByTeamMember = new Map();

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
    if (!teamKey || teamKey === "individual") continue;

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
    const person = people.get(key.slice(0, key.indexOf("\u0000")));
    if (person) person.points += Math.min(MAX_POINTS_PER_DAY, points);
  }

  for (const [key, points] of dailyByTeamMember) {
    const team = teams.get(key.slice(0, key.indexOf("\u0000")));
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

  const activeDays = new Set();
  for (const person of people.values()) {
    for (const day of person.days) activeDays.add(day);
  }

  return {
    individuals,
    teams: teamStandings,
    totals: {
      points: individuals.reduce((sum, person) => sum + person.points, 0),
      hustlers: individuals.length,
      teams: teamStandings.length,
      days: activeDays.size,
    },
  };
}

export async function fetchLeaderboard({ signal } = {}) {
  const response = await fetch(`${SHEET_CSV_URL}&cacheBust=${Date.now()}`, {
    signal,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Leaderboard request failed (${response.status})`);
  }

  const text = await response.text();
  const rows = parseCsv(text);
  return buildLeaderboard(rows.slice(1));
}
