import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RegistromascotaPage } from './registromascota.page';

const routes: Routes = [
  {
    path: '',
    component: RegistromascotaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistromascotaPageRoutingModule {}
