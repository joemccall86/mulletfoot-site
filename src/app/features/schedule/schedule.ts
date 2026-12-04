import { Component } from '@angular/core';
import { LucideCalendar } from '@lucide/angular';
import { colors } from '../../core/theme';
import { SCHEDULE } from '../../data/schedule';
import { ScheduleCard } from '../../shared/schedule-card/schedule-card';

@Component({
  selector: 'app-schedule',
  imports: [ScheduleCard, LucideCalendar],
  templateUrl: './schedule.html',
})
export class Schedule {
  readonly colors = colors;
  readonly schedule = SCHEDULE;
}
