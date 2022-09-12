import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThankYouSecondPageRoutingModule } from './thank-you-second-routing.module';

import { ThankYouSecondPage } from './thank-you-second.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ThankYouSecondPageRoutingModule
  ],
  declarations: [ThankYouSecondPage]
})
export class ThankYouSecondPageModule {}
