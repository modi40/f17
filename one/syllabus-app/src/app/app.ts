import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {
  selectedSubject: string = 'OS'; // Default subject

  showSyllabus(subject: string) {
    this.selectedSubject = subject;
  }
}