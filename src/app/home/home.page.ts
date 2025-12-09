import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})

export class HomePage {
  miTitulo: string = 'Hola Data Binding';

  alumnos: string[] = ['Juan', 'María', 'Pedro'];

  num1: number = 0;
  num2: number = 0;
  resultado: number = 0;

  constructor() {}

  cambiarTexto() {
    this.miTitulo = 'Texto actualizado';
  }

  sumar() {
    this.resultado = this.num1 + this.num2;
  }
}
