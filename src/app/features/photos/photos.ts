import { Component, computed, signal } from '@angular/core';
import { ALBUMS, Album } from '../../data/photos';
import { Gallery } from './gallery';

@Component({
  selector: 'app-photos',
  imports: [Gallery],
  templateUrl: './photos.html',
})
export class Photos {
  readonly albums = ALBUMS;
  readonly album = signal<Album>(ALBUMS[0]);

  readonly images = computed(() =>
    this.album().photos.map(
      (file) => `/assets/photos/${this.album().folder}/${encodeURIComponent(file)}`,
    ),
  );

  select(album: Album): void {
    this.album.set(album);
  }
}
