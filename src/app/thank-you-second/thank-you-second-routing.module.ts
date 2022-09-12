import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThankYouSecondPage } from './thank-you-second.page';

const routes: Routes = [
  {
    path: '',
    component: ThankYouSecondPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThankYouSecondPageRoutingModule {}
