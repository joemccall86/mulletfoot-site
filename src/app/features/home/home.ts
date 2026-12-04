import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideBaby, LucideDog, LucideFootprints, LucideUsers } from '@lucide/angular';
import { colors } from '../../core/theme';

@Component({
  selector: 'app-home',
  imports: [RouterLink, LucideUsers, LucideBaby, LucideDog, LucideFootprints],
  templateUrl: './home.html',
})
export class Home {
  readonly colors = colors;
  readonly vibe = [
    {
      title: 'Approachable',
      desc: 'First-time runners are our favorites. We stay together.',
      icon: 'users',
    },
    {
      title: 'Stroller Friendly',
      desc: 'Bring the kiddos. Smooth paths for all wheels.',
      icon: 'baby',
    },
    {
      title: 'Dog Friendly',
      desc: 'Four-legged runners are always welcome on leash.',
      icon: 'dog',
    },
    {
      title: 'All Paces',
      desc: 'Runners, walkers, and ruckers. No one finishes alone.',
      icon: 'footprints',
    },
  ] as const;
}
