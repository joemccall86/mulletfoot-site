import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  HostListener,
  OnDestroy,
  computed,
  input,
  linkedSignal,
  signal,
} from '@angular/core';

type Direction = 'next' | 'prev';

interface Transition {
  from: number;
  direction: Direction;
}

interface Slide {
  key: number;
  src: string;
  alt: string;
}

const SWIPE_THRESHOLD = 50;

@Component({
  selector: 'app-gallery',
  imports: [NgTemplateOutlet],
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
  readonly transition = linkedSignal({
    source: () => this.album(),
    computation: () => null as Transition | null,
  });

  readonly slides = computed<Slide[]>(() => {
    const images = this.images();
    if (images.length === 0) return [];

    const current = this.index();
    const toSlide = (index: number): Slide => ({
      key: index,
      src: images[index],
      alt: `Photo ${index + 1} of ${images.length}`,
    });

    const active = this.transition();
    if (!active) return [toSlide(current)];

    return active.direction === 'next'
      ? [toSlide(active.from), toSlide(current)]
      : [toSlide(current), toSlide(active.from)];
  });

  readonly nextSrc = computed(() => {
    const images = this.images();
    if (images.length === 0) return '';
    return images[(this.index() + 1) % images.length];
  });

  private touchStartX = 0;
  private touchStartY = 0;

  prev(): void {
    if (!this.canNavigate()) return;
    const count = this.images().length;
    const from = this.index();
    this.index.set((from - 1 + count) % count);
    this.transition.set({ from, direction: 'prev' });
  }

  next(): void {
    if (!this.canNavigate()) return;
    const count = this.images().length;
    const from = this.index();
    this.index.set((from + 1) % count);
    this.transition.set({ from, direction: 'next' });
  }

  go(index: number): void {
    const from = this.index();
    if (index === from || !this.canNavigate()) return;
    this.index.set(index);
    this.transition.set({
      from,
      direction: index > from ? 'next' : 'prev',
    });
  }

  finishTransition(): void {
    this.transition.set(null);
  }

  toggleFullscreen(): void {
    this.fullscreen.update((value) => {
      const next = !value;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  }

  onTouchStart(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - this.touchStartX;
    const deltaY = touch.clientY - this.touchStartY;
    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD ||
      Math.abs(deltaX) < Math.abs(deltaY)
    ) {
      return;
    }
    if (deltaX < 0) {
      this.next();
    } else {
      this.prev();
    }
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

  private canNavigate(): boolean {
    return this.images().length > 1 && this.transition() === null;
  }
}
