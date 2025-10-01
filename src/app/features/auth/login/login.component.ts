import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false]
  });

  isSubmitting = signal(false);
  private readonly submit$ = new Subject<void>();

  private readonly submitFlow = toSignal(
    this.submit$.pipe(
      tap(() => this.isSubmitting.set(true)),
      switchMap(() => {
        const { email, password } = this.form.getRawValue();
        return this.authService.login(email, password);
      }),
      tap(() => this.authService.setCurrentUser({ name: 'Juan Díaz', email: 'juan.diaz@example.com' })),
      tap(() => this.router.navigateByUrl('/app/dashboard')),
      tap(() => this.isSubmitting.set(false))
    ),
    { initialValue: undefined }
  );

  public onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submit$.next();
  }
}


