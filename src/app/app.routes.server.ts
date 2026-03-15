import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'about',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'contact',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'skills',
    renderMode: RenderMode.Client
  },
  {
    path: 'projects',
    renderMode: RenderMode.Client
  },
  {
    path: 'experience',
    renderMode: RenderMode.Client
  },
  {
    path: 'blog',
    renderMode: RenderMode.Client
  },
  {
    path: 'photos',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
