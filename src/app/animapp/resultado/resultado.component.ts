import { Component } from '@angular/core';
import { AnimappService } from '../animapp.service';

@Component({
  selector: 'app-resultado',
  templateUrl: './resultado.component.html',
  styleUrl: './resultado.component.css'
})
export class ResultadoComponent {

  constructor(private animappService:AnimappService){}

  get resultados(){
    return this.animappService.resultados;
  }

}
