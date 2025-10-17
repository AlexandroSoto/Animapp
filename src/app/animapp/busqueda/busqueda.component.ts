import { Component } from '@angular/core';
import { AnimappService } from '../animapp.service';

@Component({
  selector: 'app-busqueda',
  templateUrl: './busqueda.component.html',
  styleUrl: './busqueda.component.css'
})
export class BusquedaComponent {

  constructor(private animappService:AnimappService){}

  buscar:string = "";

  busqueda(){
    this.animappService.buscarGifs(this.buscar);
    this.buscar="";
  }
}
