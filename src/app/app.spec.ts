import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  it('renders six navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const links = fixture.nativeElement.querySelectorAll('nav a.nav-tab');
    expect(links.length).toBe(6);
  });

  it('tracks one page view per navigation with the existing payload', async () => {
    const gtag = vi.fn();
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag = gtag;

    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const httpMock = TestBed.inject(HttpTestingController);

    await router.navigateByUrl('/home');
    await fixture.whenStable();
    gtag.mockClear();

    await router.navigateByUrl('/schedule');
    for (const request of httpMock.match(() => true)) {
      request.flush('');
    }
    await fixture.whenStable();

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('event', 'page_view', {
      page_path: '/#schedule',
      page_title: 'schedule',
    });

    delete (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  }, 30000);

  it(
    'navigates to each route and mounts the expected component',
    async () => {
      const fixture = TestBed.createComponent(App);
      const router = TestBed.inject(Router);
      const httpMock = TestBed.inject(HttpTestingController);

      const cases = [
        ['/home', 'app-home'],
        ['/schedule', 'app-schedule'],
        ['/training', 'app-training'],
        ['/races', 'app-races'],
        ['/photos', 'app-photos'],
        ['/flyer', 'app-flyer'],
        ['/hustle', 'app-holiday-hustle'],
      ] as const;

      for (const [url, selector] of cases) {
        await router.navigateByUrl(url);
        // The leaderboard issues a request on mount; resolve it so the
        // zoneless scheduler has no pending work.
        for (const request of httpMock.match(() => true)) {
          request.flush('');
        }
        await fixture.whenStable();
        expect(fixture.nativeElement.querySelector(selector)).toBeTruthy();
      }
    },
    30000,
  );
});
