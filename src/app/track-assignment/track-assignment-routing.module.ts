import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackAssignmentPage } from './track-assignment.page';

const routes: Routes = [
  {
    path: '',
    component: TrackAssignmentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackAssignmentPageRoutingModule {}
