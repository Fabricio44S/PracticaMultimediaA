import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { AgregarPalabra } from './components/agregar-palabra/agregar-palabra';
import { ListaPalabra } from './components/lista-palabras/lista-palabras';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule,  AgregarPalabra, ListaPalabra],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {


  listaPalabra: string[] = [ ];
  

  agregarPalabrasALista(palabra: string){
    this.listaPalabra.push(palabra);
  }
}
