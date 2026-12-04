import { Component } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  styles: [':host { display: block; }'],
  template: `
    <div class="animate-pulse">
      <div class="grid grid-cols-3 gap-3 mb-6">
        @for (stat of stats; track stat) {
          <div class="h-20 rounded-2xl bg-zinc-800/60"></div>
        }
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        @for (panel of panels; track panel) {
          <div
            class="p-5 rounded-2xl bg-black/20 border border-zinc-800"
          >
            <div class="h-3 w-28 rounded bg-zinc-800 mb-5"></div>
            @for (row of rows; track row) {
              <div class="mb-4">
                <div
                  class="h-3 rounded bg-zinc-800 mb-2"
                  [style.width.%]="85 - row * 8"
                ></div>
                <div class="h-1.5 rounded bg-zinc-800/70"></div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class Skeleton {
  readonly stats = [0, 1, 2];
  readonly panels = [0, 1];
  readonly rows = [0, 1, 2, 3, 4];
}
