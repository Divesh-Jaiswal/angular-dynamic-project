import { Routes } from '@angular/router';
import { AccountsComponent } from './accounts.component';
import {
  FORGOT_PASSWORD,
  LOGIN,
  RESET_PASSWORD,
} from 'src/app/constants/routes';
import { ONBOARDING_KEYS } from '../../constants/constant';

export const ACCOUNT_ROUTES: Routes = [
  {
    path: '',
    component: AccountsComponent,
    children: [
      { path: '', redirectTo: LOGIN.path, pathMatch: 'full' },
      {
        path: LOGIN.path,
        loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: FORGOT_PASSWORD.path,
        loadComponent: () => import('./pages/forgot-password/forgot-password.component').then((m) => m.ForgotPasswordComponent),
      },
      {
        path: `${RESET_PASSWORD.path}/:${ONBOARDING_KEYS.TOKEN}`,
        loadComponent: () => import('./pages/reset-password/reset-password.component').then((m) => m.ResetPasswordComponent),
      }
    ],
  },
];
