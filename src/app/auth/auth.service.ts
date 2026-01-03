import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  api = 'http://localhost:3000/users';

constructor( private http: HttpClient) { }

login(data: any) {
    return this.http.get<any[]>(this.api).pipe(
      map(users => {
        const user = users.find(
          u => u.email === data.email && u.password === data.password
        );
        if (!user) throw 'Invalid login';

        localStorage.setItem('token', 'fake-jwt');
        localStorage.setItem('role', user.role);
        return user;
      })
    );
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  getRole() {
    return localStorage.getItem('role');
  }

  logout() {
    localStorage.clear();
  }

}
