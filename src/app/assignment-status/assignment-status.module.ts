import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AssignmentStatusPageRoutingModule } from './assignment-status-routing.module';

import { AssignmentStatusPage } from './assignment-status.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AssignmentStatusPageRoutingModule
  ],
  declarations: [AssignmentStatusPage]
})
export class AssignmentStatusPageModule {}
