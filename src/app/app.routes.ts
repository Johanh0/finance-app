import { Routes } from '@angular/router';
import { Auth } from './pages/auth/auth';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
    {
        path: '', component: Dashboard
    },
    {
        path: 'auth', component: Auth
    }
];
