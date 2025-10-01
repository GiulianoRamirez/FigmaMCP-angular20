import { Injectable, signal } from '@angular/core';
import { Observable, timer } from 'rxjs';
import { map, tap } from 'rxjs/operators';

export interface AuthUser {
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUserSignal = signal<AuthUser | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();

  login(email: string, password: string): Observable<void> {
    return timer(1000).pipe(
      tap(() => console.log(email, password)),
      map(() => undefined)
    );
  }

  setCurrentUser(user: AuthUser | null): void {
    this.currentUserSignal.set(user);
  }

  logout(): void {
    this.currentUserSignal.set(null);
  }
}


