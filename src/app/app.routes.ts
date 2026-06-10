import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login';
import { RegisterComponent } from './features/auth/register/register';

import { MainLayoutComponent } from './layout/main-layout/main-layout';

import { DashboardComponent } from './features/dashboard/dashboard';

import { AssetListComponent } from './features/assets/asset-list/asset-list';
import { AssetFormComponent } from './features/assets/asset-form/asset-form';

import { CategoryListComponent } from './features/categories/category-list/category-list';
import { CategoryFormComponent } from './features/categories/category-form/category-form';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'categories',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: CategoryListComponent
      },
      {
        path: 'new',
        component: CategoryFormComponent
      }
    ]
  },

  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.DashboardComponent)
      },
      {
        path: 'asset',
        loadComponent: () =>
          import('./features/assets/asset-form/asset-form')
            .then(m => m.AssetFormComponent)
      }
    ]
  }

];