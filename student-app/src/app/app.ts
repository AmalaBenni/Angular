import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
// import { Student } from './student/student';
// import { Teacher } from './teacher/teacher';




@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('student-app');
}
