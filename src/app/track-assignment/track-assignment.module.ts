import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackAssignmentPageRoutingModule } from './track-assignment-routing.module';

import { TrackAssignmentPage } from './track-assignment.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackAssignmentPageRoutingModule
  ],
  declarations: [TrackAssignmentPage]
})
export class TrackAssignmentPageModule {}
