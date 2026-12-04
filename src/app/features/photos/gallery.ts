import {
  Component,
  HostListener,
  OnDestroy,
  computed,
  input,
  linkedSignal,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery implements OnDestroy {
  readonly images = input.required<readonly string[]>();
  readonly album = input<string>('');

  readonly index = linkedSignal({
    source: () => this.album(),
    computation: () => 0,
  });
  readonly fullscreen = signal(false);

  readonly current = computed(() => {
    const images = this.images();
    if (images.length === 0) return '';
    return images[Math.min(this.index(), images.length - 1)];
  });

  readonly nextSrc = computed(() => {
    const images = this.images();
    if (images.length === 0) return '';
    return images[(this.index() + 1) % images.length];
  });

  prev(): void {
    const count = this.images().length;
    if (count === 0) return;
    this.index.update((value) => (value - 1 + count) % count);
  }

  next(): void {
    const count = this.images().length;
    if (count === 0) return;
    this.index.update((value) => (value + 1) % count);
  }

  go(index: number): void {
    this.index.set(index);
  }

  toggleFullscreen(): void {
    this.fullscreen.update((value) => {
      const next = !value;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      this.prev();
    } else if (event.key === 'ArrowRight') {
      this.next();
    } else if (event.key === 'Escape' && this.fullscreen()) {
      this.toggleFullscreen();
    }
  }
}
