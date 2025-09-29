import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' 
})
export class StudentService {  


  private students: string[] = ['Amala', 'Ruksana', 'Jincy', 'Arjun'];



 
  getStudents(): string[] {
    return this.students;
  }
}
