import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'sleepiness',
        loadComponent: () => import('./sleepiness/sleepiness.page').then( m => m.SleepinessPage)
      },
      {
        path: 'view-data',
        loadComponent: () => import('./view-data/view-data.page').then( m => m.ViewDataPage)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      }
    ]
  },

  {
    path: '',
    redirectTo: 'tabs/home',
    pathMatch: 'full',
  },
];
