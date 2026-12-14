import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { InvestimentiComponent } from './pagine/Investimenti/Investimenti.component';
import { PolizzeComponent } from './pagine/Polizze/Polizze.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'investimenti',
    component: InvestimentiComponent,
  },
  {
    path: 'polizze',
    component: PolizzeComponent,
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];

