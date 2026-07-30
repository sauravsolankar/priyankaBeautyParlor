import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BeautyServices } from './beauty-services/beauty-services';
import { Home } from './home/home';
import { TailoringServices } from './tailoring-services/tailoring-services';
import { ContactUs } from './contact-us/contact-us';
import { Showcases } from './showcases/showcases';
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
