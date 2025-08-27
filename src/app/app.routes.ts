import { Routes } from '@angular/router';
import { ClinicOutcomesPageComponent } from './components/clinic-outcomes-page/clinic-outcomes-page.component';

export const routes: Routes = [
  { path: '', redirectTo: '/clinic-outcomes', pathMatch: 'full' },
  { path: 'clinic-outcomes', component: ClinicOutcomesPageComponent }
];
