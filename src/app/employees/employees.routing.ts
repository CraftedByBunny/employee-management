import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { EmployeeListComponent } from './employee-list/employee-list.component';
import { AddEmployeeComponent } from './add-employee/add-employee.component';

import { authGuard } from '../auth/auth.guard';
import { roleGuard } from '../role.guard';
import { EditEmployeeComponent } from './edit-employee/edit-employee.component';

const routes: Routes = [
  {
    path: '',
    component: EmployeeListComponent
  },
  {
    path: 'add',
    component: AddEmployeeComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['Admin', 'Manager'] }
  },
  {
    path: 'edit/:id',
    component: EditEmployeeComponent,
    canActivate: [authGuard,roleGuard],
    data: {roles: ['Admin', 'Manager']}
    
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeesRoutingModule { }