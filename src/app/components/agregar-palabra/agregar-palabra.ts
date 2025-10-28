import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar-palabra',
  imports: [CommonModule, FormsModule],
  templateUrl: './agregar-palabra.html',
  styleUrl: './agregar-palabra.scss',
})
export class AgregarPalabra {

  nuevaPalabra: string = '';
  // comunicacion
  // envia informacion al componente padre
  @Output() palabraAgregada = new EventEmitter<string>();

  agregarPalabra() {
    if  (this.nuevaPalabra.trim() !=='' ) {
      this.palabraAgregada.emit(this.nuevaPalabra.trim());
      this.nuevaPalabra = '';
    }

  }
}
