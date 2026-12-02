import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  
  //Hybrid Rendering - choose best render mode for each route based on requirements
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  // Server Rendering - best for pages that dynamically change a lot or rely on request data regularly
  {
    path: 'products',
    renderMode: RenderMode.Server
  },
  // Client Rendering - best for pages that should be loaded entirely in the browser (like paywalled/authwalled things)
  {
    path: 'dashboard',
    renderMode: RenderMode.Client
  },
  // Prerendering - best for static pages that don't need to worry about changing for specific users
  {
    path: 'blog',
    renderMode: RenderMode.Prerender
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
