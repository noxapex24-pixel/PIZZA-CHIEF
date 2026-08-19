import { Injectable, signal } from '@angular/core';

const SESSION_STORAGE_AUTH_KEY = 'pizza_chef_cms_auth_session';

@Injectable({
  providedIn: 'root'
})
export class CmsAuthService {
  private readonly VALID_USERNAME = 'pizza-chef';
  private readonly VALID_PASSWORD = 'pizzachef112';

  isAuthenticated = signal<boolean>(this.checkInitialAuth());
  loginError = signal<string | null>(null);
  isLoginModalOpen = signal<boolean>(false);

  private checkInitialAuth(): boolean {
    if (typeof window !== 'undefined') {
      try {
        return sessionStorage.getItem(SESSION_STORAGE_AUTH_KEY) === 'true';
      } catch {
        return false;
      }
    }
    return false;
  }

  login(username: string, pass: string): boolean {
    const cleanUser = (username || '').trim();
    const cleanPass = pass || '';

    if (cleanUser === this.VALID_USERNAME && cleanPass === this.VALID_PASSWORD) {
      this.isAuthenticated.set(true);
      this.loginError.set(null);
      this.isLoginModalOpen.set(false);

      if (typeof window !== 'undefined') {
        try {
          sessionStorage.setItem(SESSION_STORAGE_AUTH_KEY, 'true');
        } catch {
          // ignore
        }
      }
      return true;
    } else {
      this.loginError.set('Invalid username or password. Access restricted to authorized restaurant managers.');
      return false;
    }
  }

  logout(): void {
    this.isAuthenticated.set(false);
    this.loginError.set(null);
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(SESSION_STORAGE_AUTH_KEY);
      } catch {
        // ignore
      }
    }
  }

  openLoginModal(): void {
    this.loginError.set(null);
    this.isLoginModalOpen.set(true);
  }

  closeLoginModal(): void {
    this.loginError.set(null);
    this.isLoginModalOpen.set(false);
  }
}
