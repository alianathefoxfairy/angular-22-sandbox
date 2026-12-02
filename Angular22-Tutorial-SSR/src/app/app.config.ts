import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration()
    // Hydration is configured automatically in SSR applications
  ]   
  // Hydration allows for HTML reuse, instead of recreating the page on change, 
  // helps get rid of page content flickering, 
  // and it also improves page loading and visual stability 
  // - but the app performance mainly depends on how it is built

  // Event Replay captures user interaction before hydration completes, 
  // and can repeat the interaction once hydration has loaded so it is not lost.
  // This is automatically enabled with Incremental Hydration

  // Incremental Hydration hydrates different parts of the page independently from each other,
  // and delays loading other sections until specific triggers happen (scrolling, interaction, etc). 
  // This helps loading performance by deferring work with the @defer trigger. 
  // This is automatically enabled with the provideClientHydration() provider, so 
  // there's no need to call the @defer (hydrate) trigger directly

  // If hydration is not possible for some components, use ngSkipHydration - only use when necessary!
};
