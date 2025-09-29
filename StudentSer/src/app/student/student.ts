import { Component } from '@angular/core';
import { StudentService } from '../student-service'; 
import { NgFor } from '@angular/common'

@Component({
  selector: 'app-student',
  imports: [NgFor],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})


export class StudentComponent {
  students: string[] = []; 

  constructor(private studentService: StudentService) { // dependency injection
    this.students = this.studentService.getStudents(); 
  }
}
