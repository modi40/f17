import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Student {
  rollNo: number;
  name: string;
  course: string;
  percentage: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {
  students: Student[] = [
    { rollNo: 1, name: 'Rohan Jadhav', course: 'M.Sc (CS)', percentage: 85 },
    { rollNo: 2, name: 'Ankita Deshmukh', course: 'M.Sc (CS)', percentage: 88 },
    { rollNo: 3, name: 'Rahul Sharma', course: 'M.Sc (CS)', percentage: 82 },
    { rollNo: 4, name: 'Priya Patil', course: 'M.Sc (CS)', percentage: 90 },
    { rollNo: 5, name: 'Amit Verma', course: 'M.Sc (CS)', percentage: 78 },
    { rollNo: 6, name: 'Sneha Kale', course: 'M.Sc (CS)', percentage: 84 },
    { rollNo: 7, name: 'Vikram Singh', course: 'M.Sc (CS)', percentage: 75 },
    { rollNo: 8, name: 'Neha Gupta', course: 'M.Sc (CS)', percentage: 89 },
    { rollNo: 9, name: 'Sagar More', course: 'M.Sc (CS)', percentage: 81 },
    { rollNo: 10, name: 'Pooja Shah', course: 'M.Sc (CS)', percentage: 87 }
  ];
}