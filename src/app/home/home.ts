import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private apiUrl = 'https://hypnotic-maturity-coastline.ngrok-free.dev/api/users';

  // 2. Inject Angular's HttpClient into the constructor
  constructor(private http: HttpClient) {}

  // 3. This runs automatically when the user clicks the BOOK button
  onBook(formData: { name: string, email: string }) {
    console.log('Sending salon data to Flask...', formData);

    // Send the POST request across the internet to your local machine
    this.http.post(this.apiUrl, formData).subscribe({
      next: (response) => {
        console.log('Saved to Oracle DB successfully!', response);
        alert(`Thank you ${formData.name}! Your appointment has been registered.`);
      },
      error: (err) => {
        console.error('API Error:', err);
        alert('Could not connect to the backend database server.');
      }
    });
  }
}
