import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { MessagesComponent } from './messages/messages.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PublicationComponent } from './publication/addpublications/publication.component';
import { ListPublicationsComponent } from './publication/list-publications/list-publications/list-publications.component';

@NgModule({
  declarations: [
    DashboardComponent,
    ProfileComponent,
    MessagesComponent,
    PublicationComponent,
    ListPublicationsComponent
  ],
  imports: [
    
    FormsModule, // 👈 Obligatoire pour ngModel
ReactiveFormsModule,
    CommonModule,
    PagesRoutingModule
  ]
})
export class PagesModule { }
