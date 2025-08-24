import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule }from '@angular/forms'
@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 choose:string='';
 details:any={};
 constructor(public hc:HttpClient){}
 getcharacter(){
  this.hc.get(
    `https://pokeapi.co/api/v2/pokemon/${this.choose}`

  )
  .subscribe((res:any)=>{
          this.details = res;
          this.choose = '';
  });

  }
 }
