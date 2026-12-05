import { Routes } from '@angular/router';
import { adminAuthGuard } from './guards/admin-auth.guard';
import { HomeComponent } from './pages/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Upstack Limited — Innovative Technology Solutions',
  },
  {
    path: 'services/:slug',
    loadComponent: () =>
      import('./pages/service-detail.component').then((m) => m.ServiceDetailComponent),
    title: 'Service — Upstack Kenya Limited',
  },
  {
    path: 'salon-hub',
    loadComponent: () => import('./pages/salon-hub.component').then((m) => m.SalonHubComponent),
    title: 'Salon Hub — salon management app by Upstack Kenya',
  },
  {
    path: 'smartstock-pos',
    loadComponent: () => import('./pages/smartstock.component').then((m) => m.SmartStockComponent),
    title: 'SmartStock POS — run your shop from your phone | Upstack Kenya',
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy.component').then((m) => m.PrivacyComponent),
    title: 'Privacy Policy — Upstack Kenya Limited',
  },
  {
    path: 'terms',
    loadComponent: () => import('./pages/terms.component').then((m) => m.TermsComponent),
    title: 'Terms of Service — Upstack Kenya Limited',
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin-login.component').then((m) => m.AdminLoginComponent),
    title: 'Admin — Upstack Kenya Limited',
  },
  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./pages/admin-dashboard.component').then((m) => m.AdminDashboardComponent),
    canActivate: [adminAuthGuard],
    title: 'Dashboard — Upstack Admin',
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page Not Found — Upstack Kenya Limited',
  },
  { path: '**', loadComponent: () => import('./pages/not-found.component').then((m) => m.NotFoundComponent) },
];
