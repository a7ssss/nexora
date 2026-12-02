import { AuthService } from './../../core/auth/services/auth.service';

import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';

type ConfirmStatus = 'loading' | 'success' | 'error';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);

  private readonly activRoute = inject(ActivatedRoute)
  private readonly router = inject(Router)

  readonly status = signal<ConfirmStatus>('loading');
  readonly errorMessage = signal<string>('');

  step = signal<1 | 2>(1);

  showPassword = false;
  showConfirmPassword = false;

  registerSub = new Subscription();

  PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{9,}$/;

  passwordMatch(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPass = group.get('confirmPassword')?.value;

    if (password && confirmPass !== password) {
      return { passMisMatch: true };
    } else {
      return null;
    }
  }

  registerForm = this.fb.nonNullable.group(
    {
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern(this.PASSWORD_PATTERN)]],
      confirmPassword: ['', [Validators.required]]
    },
    { validators: [this.passwordMatch] }
  );

  onSubmit() {
    if (this.registerForm.valid) {
      this.registerSub.unsubscribe();

      this.registerSub = this.auth.signUp(this.registerForm.getRawValue()).subscribe({
        next: () => {this.step.set(2)
      },
        error: (err)=> {
          console.log(err);
                  this.status.set("error"),
                  this.errorMessage.set(err.error.title)
              }
      });
    }
  }
}