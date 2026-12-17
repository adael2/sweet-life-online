import { Component, signal } from '@angular/core';
import { ApiService } from './services/api/api';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('sweet-life-online');
  private readonly apiService = new ApiService();

  ngOnInit() {
    this.apiService.get('ping').subscribe({
      next: (response) => {
        console.log('API Response:', response);
      },
      error: (error) => {
        console.error('API Error:', error);
      }
    });
  }
}
