import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LandingFirstPage } from './landing-first.page';

const routes: Routes = [
  {
    path: '',
    component: LandingFirstPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LandingFirstPageRoutingModule {}
