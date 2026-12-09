import { Component, computed, input } from '@angular/core';
import { LucideCoffee } from '@lucide/angular';
import { Week, getWeekStatus } from './leaderboard';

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
      } @else {
        <p class="text-sm font-bold">
          {{ isFinal() ? 'No winner' : isLive() ? 'In progress' : 'Up next' }}
        </p>
        <p
          class="mt-1 text-[10px] font-black uppercase tracking-widest text-gray-600"
        >
          {{
            isFinal()
              ? 'No workouts logged'
              : isLive()
                ? 'Winner after ' + week().endLabel
                : 'Starts ' + week().startLabel
          }}
        </p>
      }
    </div>
  `,
})
export class WeekCard {
  readonly week = input.required<Week>();
  readonly accent = input.required<string>();

  readonly status = computed(() => getWeekStatus(this.week()));
  readonly isFinal = computed(() => this.status() === 'final');
  readonly isLive = computed(() => this.status() === 'in-progress');
  readonly winners = computed(() => this.week().winners ?? []);
}
