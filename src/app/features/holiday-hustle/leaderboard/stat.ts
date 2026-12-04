import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat',
  styles: [':host { display: block; }'],
  template: `
    <div class="p-3 text-center rounded-2xl bg-black/30 border border-zinc-800">
      <div class="text-2xl font-black tabular-nums" [style.color]="color()">
        {{ value() }}
      </div>
      <div class="text-[10px] font-black uppercase tracking-widest text-gray-500">
        {{ label() }}
      </div>
    </div>
  `,
})
export class Stat {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly color = input.required<string>();
}
