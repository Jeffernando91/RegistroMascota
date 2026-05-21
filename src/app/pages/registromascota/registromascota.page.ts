import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registromascota',
  templateUrl: './registromascota.page.html',
  styleUrls: ['./registromascota.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]

})

export class RegistromascotaPage implements OnInit {

  formMascota!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    this.formMascota = this.fb.group({
      nombre: ['', Validators.required],
      tipo: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(1)]],
      propietario: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  async mostrarToast(mensaje: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: color
    });

    await toast.present();
  }

  registrar() {
    if (this.formMascota.valid) {

      const nuevaMascota = this.formMascota.value;
      let mascotas = JSON.parse(localStorage.getItem('mascotas') || '[]');
      mascotas.push(nuevaMascota);
      localStorage.setItem('mascotas', JSON.stringify(mascotas));

      console.log('🐾 Guardado correctamente:', nuevaMascota);

      this.mostrarToast('Mascota registrada correctamente');
      this.formMascota.reset();

    } else {
      console.log('Formulario inválido');
      this.mostrarToast('Formulario inválido', 'danger');
    }
  }
}