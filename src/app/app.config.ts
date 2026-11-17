import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing: true}),
    
    provideHttpClient(
      withInterceptors([])
    ),
    provideRouter(routes,
      withInMemoryScrolling({scrollPositionRestoration: "enabled"}),
      withViewTransitions(),
      withHashLocation()
    )


  ]
};
