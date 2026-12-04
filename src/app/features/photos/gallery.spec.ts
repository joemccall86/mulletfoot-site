import { TestBed } from '@angular/core/testing';
import { Gallery } from './gallery';

const IMAGES = ['/a.jpg', '/b.jpg', '/c.jpg'];

function createGallery(
  album = 'A',
): ReturnType<typeof TestBed.createComponent<Gallery>> {
  const fixture = TestBed.createComponent(Gallery);
  fixture.componentRef.setInput('images', IMAGES);
  fixture.componentRef.setInput('album', album);
  return fixture;
}

describe('Gallery', () => {
  it('wraps next and previous around the ends', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    expect(gallery.index()).toBe(0);
    gallery.prev();
    expect(gallery.index()).toBe(2);
    gallery.finishTransition();

    gallery.next();
    expect(gallery.index()).toBe(0);
    gallery.finishTransition();

    gallery.next();
    gallery.finishTransition();
    gallery.next();
    expect(gallery.index()).toBe(2);
    gallery.finishTransition();

    gallery.next();
    expect(gallery.index()).toBe(0);
  });

  it('navigates with the keyboard arrow keys', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(gallery.index()).toBe(1);
    gallery.finishTransition();

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(gallery.index()).toBe(0);
  });

  it('renders the outgoing and incoming slides during a transition', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    expect(gallery.slides().map((slide) => slide.src)).toEqual(['/a.jpg']);

    gallery.next();
    expect(gallery.slides().map((slide) => slide.src)).toEqual([
      '/a.jpg',
      '/b.jpg',
    ]);

    gallery.finishTransition();
    expect(gallery.slides().map((slide) => slide.src)).toEqual(['/b.jpg']);
  });

  it('ignores navigation while a transition is running', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    gallery.next();
    expect(gallery.index()).toBe(1);
    expect(gallery.transition()).toEqual({ from: 0, direction: 'next' });

    gallery.next();
    expect(gallery.index()).toBe(1);

    gallery.finishTransition();
    expect(gallery.transition()).toBeNull();
    gallery.next();
    expect(gallery.index()).toBe(2);
  });

  it('toggles fullscreen and locks body scroll', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    gallery.toggleFullscreen();
    expect(gallery.fullscreen()).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');

    gallery.toggleFullscreen();
    expect(gallery.fullscreen()).toBe(false);
    expect(document.body.style.overflow).toBe('');
  });

  it('closes fullscreen when the close button is clicked', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    gallery.toggleFullscreen();
    await fixture.whenStable();

    const close = fixture.nativeElement.querySelector(
      '.gallery-close',
    ) as HTMLButtonElement;
    expect(close).toBeTruthy();

    close.click();
    await fixture.whenStable();

    expect(gallery.fullscreen()).toBe(false);
    expect(document.body.style.overflow).toBe('');
  });

  it('resets to the first image when the album changes', async () => {
    const fixture = createGallery('A');
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    gallery.next();
    gallery.finishTransition();
    gallery.next();
    expect(gallery.index()).toBe(2);

    fixture.componentRef.setInput('album', 'B');
    await fixture.whenStable();
    expect(gallery.index()).toBe(0);
  });
});
