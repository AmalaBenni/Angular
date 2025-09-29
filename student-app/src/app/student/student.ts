import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.html',
  styleUrls: ['./student.css'] 
})
export class Student {
  name: string = "Amala";
  age: number = 22;

  updateStudent() {
    this.name = "Amala Benny";
    this.age = 22;
  }
}
