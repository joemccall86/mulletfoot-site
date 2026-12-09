import { Component, computed, inject, input, signal } from '@angular/core';
import {
  LucideCoffee,
  LucideRefreshCw,
  LucideTrophy,
} from '@lucide/angular';
import { colors } from '../../../core/theme';
import { getActiveWeek, getWeekStatus } from './leaderboard';
import { LeaderboardService } from './leaderboard.service';
import { Panel } from './panel';
import { RankedRow } from './ranked-row';
import { Skeleton } from './skeleton';
import { Stat } from './stat';
import { WeekCard } from './week-card';

const SHOW_LIMIT = 10;
const WEEK_ACCENTS = [colors.neonGreen, colors.neonPink, colors.neonBlue];

type IndividualView = 'overall' | 'weekly';

const formatUpdated = (date: Date | null): string | null =>
  date
    ? date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      })
    : null;

@Component({
  selector: 'app-leaderboard',
  imports: [
    LucideCoffee,
    LucideRefreshCw,
    LucideTrophy,
    Panel,
    RankedRow,
    Skeleton,
    Stat,
    WeekCard,
  ],
  providers: [LeaderboardService],
  templateUrl: './leaderboard.component.html',
})
export class Leaderboard {
  private readonly service = inject(LeaderboardService);

  readonly colors = colors;
  readonly showLimit = SHOW_LIMIT;
  readonly data = this.service.data;
  readonly status = this.service.status;
  readonly updatedAt = this.service.updatedAt;

  readonly todayKey = input<string | undefined>(undefined);
  readonly individualView = signal<IndividualView>('overall');
  readonly showAllIndividuals = signal(false);
  readonly showAllTeams = signal(false);

  readonly individuals = computed(() => this.data()?.individuals ?? []);
  readonly teams = computed(() => this.data()?.teams ?? []);
  readonly weeks = computed(() => this.data()?.weeks ?? []);

  readonly activeWeek = computed(() =>
    getActiveWeek(this.weeks(), this.todayKey()),
  );
  readonly weeklyIndividuals = computed(
    () => this.activeWeek()?.standings ?? [],
  );
  readonly displayedIndividuals = computed(() =>
    this.individualView() === 'weekly'
      ? this.weeklyIndividuals()
      : this.individuals(),
  );

  readonly visibleIndividuals = computed(() =>
    this.showAllIndividuals()
      ? this.displayedIndividuals()
      : this.displayedIndividuals().slice(0, SHOW_LIMIT),
  );
  readonly visibleTeams = computed(() =>
    this.showAllTeams()
      ? this.teams()
      : this.teams().slice(0, SHOW_LIMIT),
  );

  readonly updatedLabel = computed(() => formatUpdated(this.updatedAt()));
  readonly isLoading = computed(() => this.status() === 'loading');
  readonly isWeekly = computed(() => this.individualView() === 'weekly');
  readonly leaderPoints = computed(
    () => this.displayedIndividuals()[0]?.points ?? 0,
  );
  readonly teamLeaderPoints = computed(() => this.teams()[0]?.points ?? 0);
  readonly activeWeekLabel = computed(() => {
    const week = this.activeWeek();
    if (!week) return '';

    const status = getWeekStatus(week, this.todayKey());
    const suffix =
      status === 'upcoming'
        ? `Starts ${week.startLabel}`
        : status === 'in-progress'
          ? `Ends ${week.endLabel}`
          : 'Final';

    return `${week.label} · ${suffix}`;
  });

  refresh(): void {
    this.service.refresh();
  }

  setIndividualView(view: IndividualView): void {
    this.individualView.set(view);
  }

  toggleIndividuals(): void {
    this.showAllIndividuals.update((value) => !value);
  }

  toggleTeams(): void {
    this.showAllTeams.update((value) => !value);
  }

  weekAccent(index: number): string {
    return WEEK_ACCENTS[index % WEEK_ACCENTS.length];
  }
}
