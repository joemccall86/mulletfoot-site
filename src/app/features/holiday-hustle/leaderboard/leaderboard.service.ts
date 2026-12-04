import { HttpClient } from '@angular/common/http';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Subject, catchError, map, startWith, switchMap } from 'rxjs';
import {
  LeaderboardData,
  SHEET_CSV_URL,
  buildLeaderboard,
  parseCsv,
} from './leaderboard';

export type LeaderboardStatus = 'loading' | 'ready' | 'error';

@Injectable()
export class LeaderboardService {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly refresh$ = new Subject<void>();

  private readonly dataSignal = signal<LeaderboardData | null>(null);
  private readonly statusSignal = signal<LeaderboardStatus>('loading');
  private readonly updatedAtSignal = signal<Date | null>(null);

  readonly data = this.dataSignal.asReadonly();
  readonly status = this.statusSignal.asReadonly();
  readonly updatedAt = this.updatedAtSignal.asReadonly();

  constructor() {
    this.refresh$
      .pipe(
        startWith(undefined),
        switchMap(() =>
          this.http
            .get(SHEET_CSV_URL, {
              responseType: 'text',
              params: { cacheBust: Date.now().toString() },
            })
            .pipe(
              map((text) => buildLeaderboard(parseCsv(text).slice(1))),
              catchError(() => {
                this.statusSignal.set('error');
                return EMPTY;
              }),
            ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((next) => {
        this.dataSignal.set(next);
        this.updatedAtSignal.set(new Date());
        this.statusSignal.set('ready');
      });
  }

  refresh(): void {
    this.statusSignal.set('loading');
    this.refresh$.next();
  }
}
