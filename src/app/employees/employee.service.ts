import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private api = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) {}

  getEmployees() {
    return this.http.get<any[]>(this.api);
  }

  addEmployee(emp: any) {
    return this.http.post(this.api, emp);
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
  getEmployeeById(id: number) {
  return this.http.get<any>('${this.api}/${id}');
}

updateEmployee(id: number, emp: any) {
  return this.http.put(`${this.api}/${id}`, emp);
}
}