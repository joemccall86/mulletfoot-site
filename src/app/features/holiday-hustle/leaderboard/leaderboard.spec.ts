import {
  WEEKLY_PERIODS,
  Week,
  buildLeaderboard,
  getActiveWeek,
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

  it('exposes weekly standings sorted by points, then name', () => {
    const result = buildLeaderboard(rows);

    expect(result.weeks[0].standings).toEqual([
      { name: 'Alice', points: 3, activeDays: 1 },
      { name: 'Carol', points: 2, activeDays: 1 },
      { name: 'Bob', points: 1, activeDays: 1 },
    ]);
  });

  it('keeps weekly standings separate across weeks', () => {
    const multiWeek: string[][] = [
      ['12/06/2026 8:00:00', 'Zoe', 'Team A', 'Run', '1 point', '1'],
      ['12/07/2026 8:00:00', 'Amy', 'Team A', 'Run', '2 point', '2'],
      ['12/08/2026 8:00:00', 'Mia', 'Team A', 'Run', '3 point', '3'],
      ['12/09/2026 8:00:00', 'Bob', 'Individual', 'Run', '3 point', '3'],
    ];

    const result = buildLeaderboard(multiWeek);

    expect(result.weeks[0].standings).toEqual([]);
    expect(result.weeks[1].standings).toEqual([
      { name: 'Bob', points: 3, activeDays: 1 },
      { name: 'Mia', points: 3, activeDays: 1 },
      { name: 'Amy', points: 2, activeDays: 1 },
      { name: 'Zoe', points: 1, activeDays: 1 },
    ]);
    expect(result.weeks[1].winners).toEqual([
      { name: 'Bob', points: 3 },
      { name: 'Mia', points: 3 },
    ]);
  });
});

describe('getActiveWeek', () => {
  const weeks: Week[] = WEEKLY_PERIODS.map((period) => ({
    ...period,
    topPoints: 0,
    winners: [],
    standings: [],
  }));

  it('picks the in-progress week', () => {
    expect(getActiveWeek(weeks, '2026-12-09')?.label).toBe('Week 2');
  });

  it('picks the next upcoming week before the event starts', () => {
    expect(getActiveWeek(weeks, '2026-11-01')?.label).toBe('Week 1');
  });

  it('picks the next upcoming week when no week is active', () => {
    expect(getActiveWeek(weeks, '2026-12-05T23:59:59')?.label).toBe('Week 2');
  });

  it('picks the final week after the event ends', () => {
    expect(getActiveWeek(weeks, '2027-01-01')?.label).toBe('Week 5');
  });

  it('returns undefined when there are no weeks', () => {
    expect(getActiveWeek([], '2026-12-09')).toBeUndefined();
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
