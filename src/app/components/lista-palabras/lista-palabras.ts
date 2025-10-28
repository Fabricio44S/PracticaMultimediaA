import { CommonModule } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AgregarPalabra } from '../agregar-palabra/agregar-palabra';

@Component({
  selector: 'app-lista-palabras',
  imports: [CommonModule, FormsModule,],
  templateUrl: './lista-palabras.html',
  styleUrl: './lista-palabras.scss',
})

export class ListaPalabra{

  @Input() palabras: string[] = [];


  editarPalabra(index: number, nuevaPalabra: string) {
    if (nuevaPalabra.trim() !== '') {
      this.palabras[index] = nuevaPalabra.trim();
    } }
 

}
