import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userRole: string | null = null;

  constructor() { }

  login(username: string, password: string):boolean {
    if (username === 'admin' && password === 'admin') {
      this.userRole = 'admin';
      return true;
    } else if (username === 'employee' && password === 'employee') {
      this.userRole = 'employee';
      return true;
    } else if (username === 'store' && password === 'store') {
      this.userRole = 'store-manager';
      return true;
    }
    return false;
  }

  logout() {
    this.userRole = null;
  }

  getUserRole(): string | null {
    return this.userRole;
  }

  isLoggedIn(): boolean {
    return this.userRole !== null;
  }
}
