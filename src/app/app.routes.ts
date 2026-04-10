import { Routes } from '@angular/router';
import { VehiclesPage } from './features/vehicles/page/vehicles-page/vehicles-page.component';

export const routes: Routes = [
    { path: '', redirectTo: 'veiculos', pathMatch: 'full' },
    { path: 'veiculos', component: VehiclesPage },
    { path: '**', redirectTo: 'veiculos' }
];
