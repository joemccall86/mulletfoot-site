import { TestBed } from '@angular/core/testing';
import { Gallery } from './gallery';

const IMAGES = ['/a.jpg', '/b.jpg', '/c.jpg'];

function createGallery(album = 'A'): ReturnType<typeof TestBed.createComponent<Gallery>> {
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
    gallery.next();
    expect(gallery.index()).toBe(0);
    gallery.next();
    gallery.next();
    expect(gallery.index()).toBe(2);
    gallery.next();
    expect(gallery.index()).toBe(0);
  });

  it('navigates with the keyboard arrow keys', async () => {
    const fixture = createGallery();
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(gallery.index()).toBe(1);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(gallery.index()).toBe(0);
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

  it('resets to the first image when the album changes', async () => {
    const fixture = createGallery('A');
    await fixture.whenStable();
    const gallery = fixture.componentInstance;

    gallery.next();
    gallery.next();
    expect(gallery.index()).toBe(2);

    fixture.componentRef.setInput('album', 'B');
    await fixture.whenStable();
    expect(gallery.index()).toBe(0);
  });
});
