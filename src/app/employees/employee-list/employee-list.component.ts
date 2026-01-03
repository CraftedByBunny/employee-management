import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: any[] = [];
  role: string | null = '';

  constructor(
    private service: EmployeeService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.role = this.auth.getRole();
    this.service.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }
  

  deleteEmployee(id:number){
    if(confirm('Are you sure to delete this employee?')){
      this.service.deleteEmployee(id).subscribe(() => {
        this.employees = this.employees.filter(emp => emp.id !== id);
      });
    }
  }
}