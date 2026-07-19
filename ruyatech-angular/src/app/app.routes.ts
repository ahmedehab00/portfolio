import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminComponent } from './pages/admin/admin.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard.component';
import { ProjectFormComponent } from './pages/admin/project-form/project-form.component';
import { authGuard } from './guards/auth.guard';

// We need a wrapper component for the public home page 
// to separate it from the root AppComponent (which has the router-outlet)
// For now, we'll refactor AppComponent to just have a router-outlet, 
// and move the public project list to a new HomeComponent.
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'admin', 
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'projects/new', component: ProjectFormComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
