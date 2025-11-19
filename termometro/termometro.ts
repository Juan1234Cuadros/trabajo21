import { Component } from '@angular/core';

@Component({
  selector: 'app-termometro',
  standalone: false,
  templateUrl: './termometro.html',
  styleUrl: './termometro.css',
})
export class Termometro {
  temperatura: any;
  temp:string='';

  dia(valor: any) {
    this.temperatura = parseFloat(valor);
    console.log(this.temperatura);
    if (isNaN(this.temperatura)) return 'default';
    if (this.temperatura > 30) {
      {this.temp='caliente'};
    }
    if (this.temperatura >= 15 && this.temperatura <= 30)
      { this.temp='templado';}
    if (this.temperatura < 15) 
      {this.temp='frio';}
    return 'default';
  }

}