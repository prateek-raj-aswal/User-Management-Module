// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user$ = new BehaviorSubject<any>(null);
  constructor(private http: HttpClient) {
    const u = localStorage.getItem('currentUser');
    if (u) this.user$.next(JSON.parse(u));
  }

  login(username: string, password: string) {
    return this.http.post('/auth/login', { username, password }).pipe(
      tap((res: any) => {
        // expects { accessToken, refreshToken, user }
        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('refreshToken', res.refreshToken);
        localStorage.setItem('currentUser', JSON.stringify(res.user));
        this.user$.next(res.user);
      })
    );
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('currentUser');
    this.user$.next(null);
    return this.http.post('/auth/logout', {});
  }

  get currentUser() {
    return this.user$.value;
  }
  isLoggedIn() {
    return !!this.currentUser;
  }
  hasRole(role: string) {
    return this.currentUser?.roles?.includes(role);
  }
}
