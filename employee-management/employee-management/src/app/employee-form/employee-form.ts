   import { Component, OnInit } from '@angular/core';
    import { ActivatedRoute, Router } from '@angular/router'; // We need these to read the URL and navigate
    import { Employee, EmployeeService } from '../employee';
    import { FormsModule } from '@angular/forms';
    import { CommonModule } from '@angular/common';


    @Component({
      selector: 'app-employee-form',
      templateUrl: './employee-form.html',
      imports: [CommonModule, FormsModule]
    })
    export class EmployeeFormComponent implements OnInit {

      employee: Omit<Employee, 'id'> | Employee = { name: '', position: '', email: '' };
      isEditMode = false;


      constructor(
        private employeeService: EmployeeService,
        private router: Router,
        private route: ActivatedRoute
      ) { }

      ngOnInit(): void {
   
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
      
          this.isEditMode = true;
          const existingEmployee = this.employeeService.getEmployee(id);
          if (existingEmployee) {
            this.employee = { ...existingEmployee }; 
          }
        }
        
      }

      onSubmit(): void {
        if (this.isEditMode) {
          this.employeeService.updateEmployee(this.employee as Employee);
        } else {
          this.employeeService.addEmployee(this.employee);
        }
      
        this.router.navigate(['/employees']);
      }
    }