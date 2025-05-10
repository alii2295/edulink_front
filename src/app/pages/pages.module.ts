import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { MessagesComponent } from './messages/messages.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    ProfileComponent,
    MessagesComponent
  ],
  imports: [
    FormsModule, // 👈 Obligatoire pour ngModel

    CommonModule,
    PagesRoutingModule
  ]
})
export class PagesModule { }
