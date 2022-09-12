import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LandingFirstPageRoutingModule } from './landing-first-routing.module';

import { LandingFirstPage } from './landing-first.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LandingFirstPageRoutingModule
  ],
  declarations: [LandingFirstPage]
})
export class LandingFirstPageModule {}
