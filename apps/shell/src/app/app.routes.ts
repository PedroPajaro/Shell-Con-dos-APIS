import { Route } from '@angular/router';
import { loadRemote } from '@module-federation/enhanced/runtime';

export const appRoutes: Route[] = [
  { path: '', redirectTo: 'pokemon', pathMatch: 'full' },
  {
    path: 'pokemon',
    loadChildren: () =>
      loadRemote<typeof import('pokemon/Routes')>('pokemon/Routes')
        .then((m) => m!.remoteRoutes),
  },
  {
    path: 'weather',
    loadChildren: () =>
      loadRemote<typeof import('weather/Routes')>('weather/Routes')
        .then((m) => m!.remoteRoutes),
  },
];