import { Component, computed, input } from '@angular/core';
import { colors } from '../../../core/theme';

const RANK_COLORS = [colors.neonGreen, colors.neonPink, colors.neonBlue];

@Component({
  selector: 'app-ranked-row',
  styles: [':host { display: block; }'],
  template: `
    <div class="py-2.5 border-b border-zinc-800/70 last:border-0">
      <div class="flex items-baseline gap-3">
        <span
          class="w-6 shrink-0 text-center text-sm font-black tabular-nums"
          [style.color]="rankColor()"
        >
          {{ rank() }}
        </span>
        <span class="min-w-0 flex-1 truncate font-bold">{{ name() }}</span>
        <span
          class="shrink-0 min-w-[3.25rem] text-right font-black tabular-nums"
          [style.color]="pointsColor()"
        >
          {{ points() }}
          <span
            class="ml-1 text-[10px] font-bold uppercase tracking-widest text-gray-500"
          >
            pts
          </span>
        </span>
      </div>
      <div class="mt-1.5 ml-9 flex items-center gap-2">
        <div
          class="h-1.5 flex-1 rounded-full bg-zinc-800/80 overflow-hidden"
        >
          <div
            class="h-full rounded-full transition-all duration-500"
            [style.width.%]="width()"
            [style.backgroundColor]="barColor()"
          ></div>
        </div>
        <span
          class="shrink-0 text-[10px] font-black uppercase tracking-widest text-gray-500"
        >
          {{ meta() }}
        </span>
      </div>
    </div>
  `,
})
export class RankedRow {
  readonly rank = input.required<number>();
  readonly name = input.required<string>();
  readonly points = input.required<number>();
  readonly meta = input.required<string>();
  readonly leaderPoints = input.required<number>();

  readonly rankColor = computed(
    () => RANK_COLORS[this.rank() - 1] ?? '#71717a',
  );
  readonly pointsColor = computed(
    () => RANK_COLORS[this.rank() - 1] ?? '#e4e4e7',
  );
  readonly barColor = computed(
    () => RANK_COLORS[this.rank() - 1] ?? '#52525b',
  );
  readonly width = computed(() => {
    const leader = this.leaderPoints();
    const raw = leader > 0 ? (this.points() / leader) * 100 : 0;
    return Math.max(raw, 2);
  });
}
