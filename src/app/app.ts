import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header-component/header-component';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent,RouterOutlet,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Parlor_with_Angular');

  constructor(private http: HttpClient) {
    this.http.get('https://flask-crud-api-tnys.onrender.com/health')
      .subscribe({
        next: () => console.log('Server is Online'),
        error: () => console.log('Server is Waking Up...'),
      });
  }
}
