import { Component, computed, input } from '@angular/core';
import { LucideBeer, LucideCoffee, LucideMapPin } from '@lucide/angular';
import { colors } from '../../core/theme';
import { ScheduleItem } from '../../data/schedule';

@Component({
  selector: 'app-schedule-card',
  imports: [LucideBeer, LucideCoffee, LucideMapPin],
  templateUrl: './schedule-card.html',
  styleUrl: './schedule-card.css',
})
export class ScheduleCard {
  readonly item = input.required<ScheduleItem>();
  readonly variant = input<'web' | 'flyer'>('web');
  readonly colors = colors;
  readonly isGreen = computed(() => this.item().type === 'green');
  readonly iconColor = computed(() =>
    this.isGreen() ? colors.neonGreen : colors.neonBlue,
  );

  directions(): void {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        this.item().address,
      )}`,
      '_blank',
    );
  }
}
