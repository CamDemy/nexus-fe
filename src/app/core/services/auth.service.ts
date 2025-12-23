import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export interface AuthUser {
  email: string;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'auth_user';

  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private userSubject = new BehaviorSubject<AuthUser | null>(null);
  user$ = this.userSubject.asObservable();

  constructor() {
    // ✅ chỉ load localStorage ở browser
    if (this.isBrowser) {
      this.userSubject.next(this.loadUser());
    }
  }

  login(email: string, password: string): boolean {
    if (email === 'admin@example.com' && password === '123456') {
      const user: AuthUser = { email, name: 'Admin' };

      if (this.isBrowser) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      }

      this.userSubject.next(user);
      return true;
    }
    return false;
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
    this.userSubject.next(null);
  }

  private loadUser(): AuthUser | null {
    if (!this.isBrowser) return null;

    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  }
}
