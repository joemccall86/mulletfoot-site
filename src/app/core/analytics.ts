import { Injectable } from '@angular/core';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  trackPageView(tab: string): void {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'page_view', {
      page_path: tab === 'home' ? '/' : `/#${tab}`,
      page_title: tab,
    });
  }
}
