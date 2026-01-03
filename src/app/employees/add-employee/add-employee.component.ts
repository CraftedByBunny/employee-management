import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent {
  isSaving:boolean = false;

  employeeForm = this.fb.group({
    name: ['', Validators.required],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.pattern('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
      ]
    ],
    role: ['', Validators.required],
    department: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private router: Router
  ) {}

  save() {
    if (this.employeeForm.invalid) {
      return;
    }

    this.service.addEmployee(this.employeeForm.value).subscribe(() => {
      this.router.navigate(['/employees']);
    });
  }

  onCancel(){
    this.router.navigate(['/employees'])
  }
}