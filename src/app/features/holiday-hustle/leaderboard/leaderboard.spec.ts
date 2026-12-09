import {
  WEEKLY_PERIODS,
  buildLeaderboard,
  getWeekStatus,
  parseCsv,
} from './leaderboard';

describe('parseCsv', () => {
  it('parses quoted fields, escaped quotes, and CRLF line endings', () => {
    const text =
      'Timestamp,Name,Team\r\n"12/01/2026 8:00","Smith, Jane","He said ""go"""\r\n';

    expect(parseCsv(text)).toEqual([
      ['Timestamp', 'Name', 'Team'],
      ['12/01/2026 8:00', 'Smith, Jane', 'He said "go"'],
    ]);
  });
});

describe('buildLeaderboard', () => {
  const rows: string[][] = [
    ['11/30/2026 7:51:26', 'Alice', 'Team A', 'Run', '3 point', '3'],
    ['11/30/2026 18:00:00', 'Alice', 'Team A', 'Run', '3 point', '3'],
    ['12/01/2026 8:00:00', 'Bob', 'Team A', 'Run', '1 point', '1'],
    ['12/01/2026 9:00:00', 'Carol', 'Individual', 'Run', '2 point', '2'],
  ];

  it('caps each person at 3 points per day', () => {
    const result = buildLeaderboard(rows);
    const alice = result.individuals.find((person) => person.name === 'Alice');

    expect(alice).toEqual({ name: 'Alice', points: 3, activeDays: 1 });
  });

  it('tracks team membership and excludes individuals', () => {
    const result = buildLeaderboard(rows);

    expect(result.teams).toEqual([
      { name: 'Team A', points: 4, memberCount: 2 },
    ]);
  });

  it('computes weekly winners and totals', () => {
    const result = buildLeaderboard(rows);
    const weekOne = result.weeks[0];

    expect(weekOne.topPoints).toBe(3);
    expect(weekOne.winners).toEqual([{ name: 'Alice', points: 3 }]);
    expect(result.totals).toEqual({
      points: 6,
      hustlers: 3,
      teams: 1,
      days: 2,
    });
  });

  it('exposes each week sorted by points, then name', () => {
    const result = buildLeaderboard(rows);

    expect(result.weeks[0].standings).toEqual([
      { name: 'Alice', points: 3 },
      { name: 'Carol', points: 2 },
      { name: 'Bob', points: 1 },
    ]);
  });

  it('keeps weekly standings separate and ties ordered by name', () => {
    const multiWeek: string[][] = [
      ['12/06/2026 8:00:00', 'Zoe', 'Team A', 'Run', '1 point', '1'],
      ['12/07/2026 8:00:00', 'Amy', 'Team A', 'Run', '2 point', '2'],
      ['12/08/2026 8:00:00', 'Mia', 'Team A', 'Run', '3 point', '3'],
      ['12/09/2026 8:00:00', 'Bob', 'Individual', 'Run', '3 point', '3'],
    ];

    const weekTwo = buildLeaderboard(multiWeek).weeks[1];

    expect(weekTwo.standings.map((entry) => entry.name)).toEqual([
      'Bob',
      'Mia',
      'Amy',
      'Zoe',
    ]);
    expect(weekTwo.winners).toEqual([
      { name: 'Bob', points: 3 },
      { name: 'Mia', points: 3 },
    ]);
  });
});

describe('getWeekStatus', () => {
  const weekOne = WEEKLY_PERIODS[0];

  it('reports upcoming before the period starts', () => {
    expect(getWeekStatus(weekOne, '2026-11-01')).toBe('upcoming');
  });

  it('reports in-progress inside the period', () => {
    expect(getWeekStatus(weekOne, '2026-12-01')).toBe('in-progress');
  });

  it('reports final after the period ends', () => {
    expect(getWeekStatus(weekOne, '2026-12-06')).toBe('final');
  });
});
