import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface UserAppointment {
  id?: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class Appointments implements OnInit {
  appointments = signal<UserAppointment[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');

  private apiUrl = 'https://flask-crud-api-tnys.onrender.com/api/users';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchAppointments();
  }

  fetchAppointments(): void {
    this.isLoading.set(true);
    this.http.get<UserAppointment[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.appointments.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error fetching appointments:', err);
        this.errorMessage.set('Failed to load appointments. Please try again.');
        this.isLoading.set(false);
      }
    });
  }
}