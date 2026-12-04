import { Component } from '@angular/core';
import {
  LucideDumbbell,
  LucideExternalLink,
  LucideHeartHandshake,
} from '@lucide/angular';
import { colors } from '../../core/theme';
import { Leaderboard } from './leaderboard/leaderboard.component';

const FORM_URL = 'https://forms.gle/MUa1B6t4BFdV3Ra7A';

@Component({
  selector: 'app-holiday-hustle',
  imports: [Leaderboard, LucideDumbbell, LucideExternalLink, LucideHeartHandshake],
  templateUrl: './holiday-hustle.html',
})
export class HolidayHustle {
  readonly colors = colors;
  readonly formUrl = FORM_URL;
  readonly steps = [
    {
      title: 'Log Your Workouts',
      desc: 'Throughout December, every 30 minutes of activity earns a point, up to 3 points per day. Gym classes, yoga, personal training, running, walking, and cycling all count.',
      icon: 'dumbbell',
      color: colors.neonGreen,
    },
    {
      title: 'Backers Pledge',
      desc: 'Local downtown restaurants, breweries, businesses, and shops pledge donations based on the total points our coalition racks up.',
      icon: 'handshake',
      color: colors.neonPink,
    },
  ] as const;
  readonly thingsToKnow = [
    {
      title: '3 Points Max Per Day',
      desc: 'Points are capped at 3 per person, per day — one point for every 30 minutes of activity.',
      color: colors.neonGreen,
    },
    {
      title: 'Not on the Team List?',
      desc: 'No problem. In the Google Form, select "Other" and type in your team\'s name to log your points for your team.',
      color: colors.neonPink,
    },
    {
      title: 'Flying Solo?',
      desc: 'You don\'t need a team to join the Hustle. Select "Individual" in the Google Form to log your points as an individual.',
      color: colors.neonBlue,
    },
  ] as const;
}
