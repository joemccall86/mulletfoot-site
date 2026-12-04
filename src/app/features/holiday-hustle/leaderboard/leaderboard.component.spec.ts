import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Leaderboard } from './leaderboard.component';
import { SHEET_CSV_URL } from './leaderboard';

const HEADER = 'Timestamp,Name,Team,Activity,Label,Points\n';

function csvRow(
  name: string,
  team: string,
  points = 1,
  timestamp = '12/01/2026 8:00:00',
): string {
  return `${timestamp},${name},${team},Run,${points} point,${points}\n`;
}

describe('Leaderboard', () => {
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function expectRequest() {
    return httpMock.expectOne((request) => request.url === SHEET_CSV_URL);
  }

  it('moves from loading to ready', async () => {
    const fixture = TestBed.createComponent(Leaderboard);
    await fixture.whenStable();

    expect(fixture.componentInstance.status()).toBe('loading');

    expectRequest().flush(HEADER + csvRow('Alice', 'Team A'));

    await fixture.whenStable();
    expect(fixture.componentInstance.status()).toBe('ready');
    expect(fixture.componentInstance.data()?.individuals[0].name).toBe('Alice');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Alice',
    );
  });

  it('keeps stale data when a refresh fails', async () => {
    const fixture = TestBed.createComponent(Leaderboard);
    await fixture.whenStable();

    expectRequest().flush(HEADER + csvRow('Alice', 'Team A'));
    await fixture.whenStable();

    fixture.componentInstance.refresh();
    expectRequest().flush('', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    expect(fixture.componentInstance.status()).toBe('error');
    expect(fixture.componentInstance.data()).not.toBeNull();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      "Couldn't refresh — showing the last standings.",
    );
  });

  it('toggles between the top 10 and all individuals', async () => {
    const people = Array.from({ length: 12 }, (_, index) =>
      csvRow(`Person ${index + 1}`, 'Individual'),
    ).join('');

    const fixture = TestBed.createComponent(Leaderboard);
    await fixture.whenStable();

    expectRequest().flush(HEADER + people);
    await fixture.whenStable();

    expect(fixture.componentInstance.visibleIndividuals().length).toBe(10);

    fixture.componentInstance.toggleIndividuals();
    await fixture.whenStable();

    expect(fixture.componentInstance.visibleIndividuals().length).toBe(12);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Show top 10',
    );
  });
});
