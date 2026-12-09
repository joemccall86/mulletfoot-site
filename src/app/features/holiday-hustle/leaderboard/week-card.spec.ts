import { TestBed } from '@angular/core/testing';
import { Week } from './leaderboard';
import { WeekCard } from './week-card';

const WEEK_TWO: Week = {
  label: 'Week 2',
  start: '2026-12-06',
  end: '2026-12-12',
  startLabel: 'Dec 6',
  endLabel: 'Dec 12',
  topPoints: 0,
  winners: [],
  standings: [],
};

function makeWeek(overrides: Partial<Week> = {}): Week {
  return { ...WEEK_TWO, ...overrides };
}

async function render(week: Week, todayKey: string) {
  const fixture = TestBed.createComponent(WeekCard);
  fixture.componentRef.setInput('week', week);
  fixture.componentRef.setInput('accent', '#39ff14');
  fixture.componentRef.setInput('todayKey', todayKey);
  await fixture.whenStable();
  return fixture;
}

describe('WeekCard', () => {
  it('shows the live top three while a week is in progress', async () => {
    const fixture = await render(
      makeWeek({
        standings: [
          { name: 'Alice', points: 9 },
          { name: 'Bob', points: 7 },
          { name: 'Carol', points: 5 },
          { name: 'Dave', points: 3 },
        ],
      }),
      '2026-12-09',
    );

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Alice');
    expect(text).toContain('Bob');
    expect(text).toContain('Carol');
    expect(text).toContain('Live standings');
    expect(text).toContain('+1 more');
    expect(text).not.toContain('Dave');
    expect(text).not.toContain('Mug winner');
  });

  it('shows an empty live week without inventing a leader', async () => {
    const fixture = await render(makeWeek(), '2026-12-09');

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('No workouts logged yet');
    expect(text).not.toContain('Live standings');
  });

  it('keeps the mug winner label for a finished week', async () => {
    const fixture = await render(
      makeWeek({
        topPoints: 9,
        winners: [{ name: 'Alice', points: 9 }],
        standings: [{ name: 'Alice', points: 9 }],
      }),
      '2026-12-14',
    );

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Alice');
    expect(text).toContain('Mug winner');
    expect(text).not.toContain('Live standings');
  });

  it('keeps upcoming weeks closed until they start', async () => {
    const fixture = await render(
      makeWeek({
        label: 'Week 3',
        start: '2026-12-13',
        end: '2026-12-19',
        startLabel: 'Dec 13',
        endLabel: 'Dec 19',
      }),
      '2026-12-09',
    );

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Up next');
    expect(text).toContain('Starts Dec 13');
    expect(text).not.toContain('Live standings');
  });
});
