import { Component, input } from '@angular/core';

@Component({
  selector: 'app-panel',
  styles: [':host { display: block; }'],
  template: `
    <div class="p-5 rounded-2xl bg-black/20 border border-zinc-800">
      <div class="mb-3 flex items-center justify-between gap-3">
        <h4
          class="text-xs font-black uppercase tracking-widest"
          [style.color]="accent()"
        >
          {{ title() }}
        </h4>
        <ng-content select="[panel-actions]" />
      </div>
      <ng-content />
    </div>
  `,
})
export class Panel {
  readonly title = input.required<string>();
  readonly accent = input.required<string>();
}
