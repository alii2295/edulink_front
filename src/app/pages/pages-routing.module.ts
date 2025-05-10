import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthGuard } from '../guard/auth.guard.guard';
import { MessagesComponent } from './messages/messages.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] }, 
  { path: 'messages', component: MessagesComponent, canActivate: [AuthGuard] }, // ✅ protéger ici

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
