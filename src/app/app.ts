import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { siFacebook, siInstagram, siX } from 'simple-icons';
import { AnalyticsService } from './core/analytics';
import { colors } from './core/theme';

const TABS = ['home', 'schedule', 'training', 'races', 'photos', 'hustle'] as const;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly colors = colors;
  readonly tabs = TABS;
  readonly activeTab = signal<string>('home');
  readonly socials = [
    { icon: siInstagram, href: 'https://www.instagram.com/mulletfoot' },
    {
      icon: siFacebook,
      href: 'https://www.facebook.com/profile.php?id=61589190376385',
    },
    { icon: siX, href: '#' },
  ];

  private readonly router = inject(Router);
  private readonly analytics = inject(AnalyticsService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        const tab = this.tabFromUrl(event.urlAfterRedirects);
        this.activeTab.set(tab);
        this.analytics.trackPageView(tab);
      });
  }

  private tabFromUrl(url: string): string {
    const segment = url.split('?')[0].split('/').filter(Boolean)[0];
    return segment || 'home';
  }
}
