import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'registromascota',
    pathMatch: 'full'
  },
  {
    path: 'registromascota',
    loadChildren: () => import('./pages/registromascota/registromascota.module').then( m => m.RegistromascotaPageModule)
  },
  
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
