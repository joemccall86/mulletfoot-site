import { Component, computed, input } from '@angular/core';
import { LucideCoffee } from '@lucide/angular';
import { Week, getWeekStatus } from './leaderboard';

const LIVE_LIMIT = 3;

@Component({
  selector: 'app-week-card',
  styles: [':host { display: block; }'],
  imports: [LucideCoffee],
  template: `
    <div
      class="p-4 rounded-2xl bg-black/20 border"
      [class.border-zinc-600]="isLive()"
      [class.border-zinc-800]="!isLive()"
    >
      <div class="flex items-baseline justify-between gap-2 mb-3">
        <span
          class="text-[10px] font-black uppercase tracking-widest"
          [style.color]="accent()"
        >
          {{ week().label }}
        </span>
        <span
          class="text-[10px] font-black uppercase tracking-widest text-gray-600"
        >
          Ends {{ week().endLabel }}
        </span>
      </div>

      @if (isFinal() && winners().length > 0) {
        <div class="space-y-1.5">
          @for (winner of winners(); track winner.name) {
            <div class="flex items-baseline justify-between gap-2">
              <span class="min-w-0 truncate text-sm font-bold">{{
                winner.name
              }}</span>
              <span
                class="shrink-0 text-xs font-black tabular-nums"
                [style.color]="accent()"
              >
                {{ winner.points }} pts
              </span>
            </div>
          }
          <div
            class="flex items-center gap-1.5 pt-1 text-[10px] font-black uppercase tracking-widest text-gray-500"
          >
            <svg lucideCoffee [class]="'w-3 h-3'" [color]="accent()"></svg>
            {{ winners().length === 1 ? 'Mug winner' : 'Mug winners' }}
          </div>
        </div>
      } @else if (isLive()) {
        @if (liveTop().length > 0) {
          <div class="space-y-1.5">
            @for (leader of liveTop(); track leader.name; let i = $index) {
              <div class="flex items-baseline justify-between gap-2">
                <span class="flex min-w-0 items-baseline gap-1.5">
                  <span class="shrink-0 text-[10px] font-black text-gray-600">{{
                    i + 1
                  }}</span>
                  <span class="min-w-0 truncate text-sm font-bold">{{
                    leader.name
                  }}</span>
                </span>
                <span
                  class="shrink-0 text-xs font-black tabular-nums"
                  [style.color]="accent()"
                >
                  {{ leader.points }} pts
                </span>
              </div>
            }
            @if (week().standings.length > liveTop().length) {
              <p class="text-[10px] font-bold text-gray-600">
                +{{ week().standings.length - liveTop().length }} more
              </p>
            }
            <div
              class="flex items-center gap-1.5 pt-1 text-[10px] font-black uppercase tracking-widest text-gray-500"
            >
              <span
                class="h-1.5 w-1.5 rounded-full"
                [style.backgroundColor]="accent()"
              ></span>
              Live standings
            </div>
          </div>
        } @else {
          <p class="text-sm font-bold">No workouts logged yet</p>
          <p
            class="mt-1 text-[10px] font-black uppercase tracking-widest text-gray-600"
          >
            Be the first to score this week
          </p>
        }
      } @else {
        <p class="text-sm font-bold">Up next</p>
        <p
          class="mt-1 text-[10px] font-black uppercase tracking-widest text-gray-600"
        >
          Starts {{ week().startLabel }}
        </p>
      }
    </div>
  `,
})
export class WeekCard {
  readonly week = input.required<Week>();
  readonly accent = input.required<string>();
  readonly todayKey = input<string | undefined>(undefined);

  readonly status = computed(() =>
    getWeekStatus(this.week(), this.todayKey()),
  );
  readonly isFinal = computed(() => this.status() === 'final');
  readonly isLive = computed(() => this.status() === 'in-progress');
  readonly winners = computed(() => this.week().winners ?? []);
  readonly liveTop = computed(() =>
    (this.week().standings ?? []).slice(0, LIVE_LIMIT),
  );
}
