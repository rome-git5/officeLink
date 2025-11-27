import { Routes } from '@angular/router';
import { TabsPage } from './pages/tabs/tabs.page';

export const routes: Routes = [

  // DEFAULT REDIRECT → LOGIN
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  // LOGIN PAGE
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage),
  },

  // TABS LAYOUT
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home/home.page').then(m => m.HomePage),
      },
      {
        path: 'announcement',
        loadComponent: () =>
          import('./pages/announcement/announcement.page').then(m => m.AnnouncementPage),
      },
      {
        path: 'staff',
        loadComponent: () =>
          import('./pages/staff/staff.page').then(m => m.StaffPage),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.page').then(m => m.ProfilePage),
      },

      // DEFAULT TAB REDIRECT → HOME
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },

  // 404 → LOGIN
  {
    path: '**',
    redirectTo: 'login',
  },
];
