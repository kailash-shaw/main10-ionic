import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProviderRegistrationPage } from './provider-registration.page';

const routes: Routes = [
  {
    path: '',
    component: ProviderRegistrationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProviderRegistrationPageRoutingModule {}
