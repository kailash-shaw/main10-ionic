import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AgentRegisterPageRoutingModule } from './agent-register-routing.module';

import { AgentRegisterPage } from './agent-register.page';

@NgModule( {
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    IonicModule,
    AgentRegisterPageRoutingModule
  ],
  declarations: [AgentRegisterPage]
} )
export class AgentRegisterPageModule { }
