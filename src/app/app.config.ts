import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withHashLocation } from '@angular/router';
import { routes } from './app.routes';

const LEGACY_HASH = /^#(home|schedule|training|races|photos|flyer|hustle)$/;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Rewrite legacy `/#<tab>` links to the hash-router `/#/<tab>` shape before
    // the router performs its initial navigation.
    provideAppInitializer(() => {
      const legacy = LEGACY_HASH.exec(location.hash);
      if (legacy) {
        location.replace(`${location.pathname}${location.search}#/${legacy[1]}`);
      }
    }),
    provideRouter(routes, withHashLocation()),
    provideHttpClient(),
  ],
};
