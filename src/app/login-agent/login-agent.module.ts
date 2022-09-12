import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LoginAgentPageRoutingModule } from './login-agent-routing.module';

import { LoginAgentPage } from './login-agent.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginAgentPageRoutingModule
  ],
  declarations: [LoginAgentPage]
})
export class LoginAgentPageModule {}
