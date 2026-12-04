import { Component } from '@angular/core';
import { LucideExternalLink } from '@lucide/angular';
import { colors } from '../../core/theme';
import { C25K_PROGRAM, C25kWeek } from '../../data/c25k';

@Component({
  selector: 'app-training',
  imports: [LucideExternalLink],
  templateUrl: './training.html',
})
export class Training {
  readonly colors = colors;
  readonly program = C25K_PROGRAM;

  rowBackground(item: C25kWeek, index: number): string {
    if (item.week === 10) return '#39FF140D';
    return index % 2 === 0 ? '' : '#ffffff05';
  }

  weekColor(item: C25kWeek, index: number): string {
    if (item.week === 10 || index < 3) return colors.neonGreen;
    if (index < 6) return colors.neonBlue;
    return colors.neonPink;
  }

  saturdayColor(item: C25kWeek): string {
    return item.week === 10 ? colors.neonGreen : '#D1D5DB';
  }
}
