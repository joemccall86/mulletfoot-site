import { Component, computed, inject, signal } from '@angular/core';
import {
  LucideCoffee,
  LucideRefreshCw,
  LucideTrophy,
} from '@lucide/angular';
import { colors } from '../../../core/theme';
import { LeaderboardService } from './leaderboard.service';
import { Panel } from './panel';
import { RankedRow } from './ranked-row';
import { Skeleton } from './skeleton';
import { Stat } from './stat';
import { WeekCard } from './week-card';

const SHOW_LIMIT = 10;
const WEEK_ACCENTS = [colors.neonGreen, colors.neonPink, colors.neonBlue];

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

  readonly showAllIndividuals = signal(false);
  readonly showAllTeams = signal(false);

  readonly individuals = computed(() => this.data()?.individuals ?? []);
  readonly teams = computed(() => this.data()?.teams ?? []);
  readonly weeks = computed(() => this.data()?.weeks ?? []);

  readonly visibleIndividuals = computed(() =>
    this.showAllIndividuals()
      ? this.individuals()
      : this.individuals().slice(0, SHOW_LIMIT),
  );
  readonly visibleTeams = computed(() =>
    this.showAllTeams()
      ? this.teams()
      : this.teams().slice(0, SHOW_LIMIT),
  );

  readonly updatedLabel = computed(() => formatUpdated(this.updatedAt()));
  readonly isLoading = computed(() => this.status() === 'loading');
  readonly leaderPoints = computed(() => this.individuals()[0]?.points ?? 0);
  readonly teamLeaderPoints = computed(() => this.teams()[0]?.points ?? 0);

  refresh(): void {
    this.service.refresh();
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
