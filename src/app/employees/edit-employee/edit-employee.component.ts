import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-edit-employee',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css']
})
export class EditEmployeeComponent implements OnInit {

  empId!: number;
  submitted = false;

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
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.empId = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getEmployeeById(this.empId).subscribe(emp => {
      this.employeeForm.patchValue(emp);
    });
  }

  update() {
    this.submitted = true;
    if (this.employeeForm.invalid) return;

    this.service.updateEmployee(this.empId, this.employeeForm.value)
      .subscribe(() => {
        this.router.navigate(['/employees']);
      });
  }

  onCancel(){
    this.router.navigate(['/employees'])
  }
  
}