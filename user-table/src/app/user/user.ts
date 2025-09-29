import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './user.html',
  styleUrls: ['./user.css']
})
export class UserComponent implements OnInit {
  users: any[] = [];

  constructor(private http: HttpClient) {} //inj

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({ //callback function to handle async 
        next: (data) => this.users = data, //success
        error: (error) => console.error('Error fetching users:', error)
      });
  }
}
