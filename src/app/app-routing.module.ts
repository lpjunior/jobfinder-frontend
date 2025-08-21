import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JobList } from './jobs/job-list/job-list';
import { JobDetail } from './jobs/job-detail/job-detail';
import { JobForm } from './jobs/job-form/job-form';
import { Login } from './auth/login/login';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '', component: JobList },
  { path: 'job/new', component: JobForm, canActivate: [AuthGuard] },
  { path: 'job/:id', component: JobDetail },
  { path: 'job/:id/edit', component: JobForm, canActivate: [AuthGuard] },
  { path: 'login', component: Login }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
