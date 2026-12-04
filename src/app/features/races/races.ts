import { Component } from '@angular/core';
import { LucideExternalLink } from '@lucide/angular';
import { colors } from '../../core/theme';
import { RACES } from '../../data/races';

@Component({
  selector: 'app-races',
  imports: [LucideExternalLink],
  templateUrl: './races.html',
})
export class Races {
  readonly colors = colors;
  readonly races = RACES;
}
