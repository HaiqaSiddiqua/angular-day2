import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  name: string = 'Haiqa';       // your name here
  role: string = 'Developer';
  currentHour: number = new Date().getHours();

  getGreeting(): string {
    if (this.currentHour < 12) {
      return 'Good morning';
    } else if (this.currentHour < 18) {
      return 'Good afternoon';
    } else {
      return 'Good evening';
    }
  }
}