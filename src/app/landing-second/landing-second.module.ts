import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LandingSecondPageRoutingModule } from './landing-second-routing.module';

import { LandingSecondPage } from './landing-second.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LandingSecondPageRoutingModule
  ],
  declarations: [LandingSecondPage]
})
export class LandingSecondPageModule {}
