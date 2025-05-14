import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { MessagesComponent } from './messages/messages.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PublicationComponent } from './publication/publication.component';

@NgModule({
  declarations: [
    DashboardComponent,
    ProfileComponent,
    MessagesComponent,
    PublicationComponent
  ],
  imports: [
    FormsModule, // 👈 Obligatoire pour ngModel
ReactiveFormsModule,
    CommonModule,
    PagesRoutingModule
  ]
})
export class PagesModule { }
