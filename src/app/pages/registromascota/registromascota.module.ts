import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistromascotaPageRoutingModule } from './registromascota-routing.module';
import { RegistromascotaPage } from './registromascota.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RegistromascotaPageRoutingModule,
    RegistromascotaPage
  ],
})
export class RegistromascotaPageModule {}