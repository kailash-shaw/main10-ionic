import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProviderRegistrationPageRoutingModule } from './provider-registration-routing.module';

import { ProviderRegistrationPage } from './provider-registration.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProviderRegistrationPageRoutingModule
  ],
  declarations: [ProviderRegistrationPage]
})
export class ProviderRegistrationPageModule {}
