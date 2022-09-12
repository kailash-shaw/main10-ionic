import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AssignmentStatusPage } from './assignment-status.page';

const routes: Routes = [
  {
    path: '',
    component: AssignmentStatusPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AssignmentStatusPageRoutingModule {}
