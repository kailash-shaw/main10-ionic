import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LandingSecondPage } from './landing-second.page';

const routes: Routes = [
  {
    path: '',
    component: LandingSecondPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LandingSecondPageRoutingModule {}
