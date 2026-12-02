import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { logInForm } from '../../core/interface/auth.Interface';
import { AuthService } from '../../core/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { toast } from 'ngx-sonner';

type ConfirmStatus = 'loading' | 'success' | 'error';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  
  private readonly auth = inject(AuthService)
  private readonly fb = new FormBuilder();

  private readonly activRoute = inject(ActivatedRoute)
  private readonly router = inject(Router)

  readonly status = signal<ConfirmStatus>('loading');
    readonly errorMessage = signal<string>('');

  showPassword = false;
  isSubmit = false;
  registerSub = new Subscription();
  // emailReguired!: string
  // passReguired!: string


  loginForm = this.fb.nonNullable.group({
    email:["",[Validators.required]],
    password:["",[Validators.required]] 
  });


  // check(){
  //   if(this.loginForm.controls.email.touched && this.loginForm.controls.email.invalid){

  //   }
  // }


emailError = signal("");
passError = signal("");
formError = signal("");



onSubmit(): void {
  const { email, password } = this.loginForm.controls;

  this.emailError.set( email.errors?.['required']
    ? 'Email is required'
      : '');

  this.passError.set( password.errors?.['required'] ? 'Password is required' : '');

  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  if (this.loginForm.valid) {

   this.registerSub.unsubscribe();

   this.registerSub = this.auth.signIn(this.loginForm.getRawValue()).subscribe({
    
    next: (res) => {
      console.log(res);
      localStorage.setItem('accessToken',res.data.accessToken)
      localStorage.setItem('refreshToken',res.data.refreshToken)
      this.router.navigate(['/home']),
      toast.success(`Welcome Home`),
      this.status.set("success")
          },
    error: (err) =>{
          this.status.set("error"),
          this.errorMessage.set(err.error.title)          
                    }
  });
}
}

}












// if (this.loginForm.invalid) {
//   this.loginForm.markAllAsTouched();
//   return;
// }

// const userData: logInForm = this.loginForm.getRawValue();

// console.log('Login Data:', userData);

// // Connect your login API here.