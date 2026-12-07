import { RenderMode, ServerRoute } from '@angular/ssr';
  
export const serverRoutes: ServerRoute[] = [
  {
    path: 'pedal/:slug',
    renderMode: RenderMode.Server, // o RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];