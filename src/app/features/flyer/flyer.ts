import { Component, OnDestroy } from '@angular/core';
import { colors } from '../../core/theme';
import { SCHEDULE } from '../../data/schedule';
import { ScheduleCard } from '../../shared/schedule-card/schedule-card';

@Component({
  selector: 'app-flyer',
  imports: [ScheduleCard],
  templateUrl: './flyer.html',
  styleUrl: './flyer.css',
})
export class Flyer implements OnDestroy {
  readonly colors = colors;
  readonly schedule = SCHEDULE;

  constructor() {
    document.body.classList.add('flyer-active');
  }

  ngOnDestroy(): void {
    document.body.classList.remove('flyer-active');
  }
}
