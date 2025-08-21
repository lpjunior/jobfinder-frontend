import { Component } from '@angular/core';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'Job Finder';
  currentYear: number = new Date().getFullYear();

  constructor(public auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
