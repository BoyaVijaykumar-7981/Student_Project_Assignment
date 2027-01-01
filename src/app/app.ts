import { Component, signal, OnInit } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit{
  protected readonly title = signal('frontprojectassignment');
  is_prod = environment.PRODUCTION;
  ngOnInit(): void {
    if(this.is_prod){
      console.log('Running in production mode');
    } else {
      console.log('Running in development mode');
    }
  }
}
