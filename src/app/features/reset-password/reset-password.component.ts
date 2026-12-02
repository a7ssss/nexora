import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { email } from '@angular/forms/signals';
import { toast } from 'ngx-sonner';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-reset-password',
  styleUrl: './reset-password.component.css',
  templateUrl: './reset-password.component.html',
})
export class ResetPasswordComponent implements OnInit {

  private readonly auth = inject(AuthService)
  private readonly fb = inject(FormBuilder)
  private readonly activRouter = inject(ActivatedRoute)
  private readonly router = inject(Router)


  readonly linkIsInvalid = signal<boolean>(false)
  readonly isReset = signal<boolean>(false)
  readonly errorMessage = signal<string>('');
  readonly isLoading = signal<boolean>(false);

  showPassword = false;
  showConfirmPassword = false;

  email = signal<string>('');
  code = signal<string>('');

  

  passwordsMatch(group: AbstractControl): ValidationErrors | null {
    const newPassword = group.get('newPassword')?.value
    const confirmPassword = group.get('confirmPassword')?.value

    if (confirmPassword && newPassword !== confirmPassword) {
      return { passwordsMismatch: true };
    } else {
      return null;
    }
  }

  PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{9,}$/;

  form = this.fb.nonNullable.group({
    newPassword: ['',[Validators.required, Validators.pattern(this.PASSWORD_PATTERN)]],
    confirmPassword: ['',[Validators.required]]
  },{validators: [this.passwordsMatch]})

  ngOnInit(): void {
    this.email.set(this.activRouter.snapshot.queryParamMap.get('email')!)
    this.code.set(this.activRouter.snapshot.queryParamMap.get('code')!)
    

    if (!this.email() || !this.code()) {
      this.linkIsInvalid.set(true)
      this.errorMessage.set("This link is invalid or has expired.")
      return
    }
  }

  submit(){
    if (this.form.valid) {
      this.isLoading.set(true)

      this.auth.resetPassword({
        email:this.email()
        , code: this.code()
        , newPassword: this.form.controls.newPassword.value
      }).subscribe({
        next:(res)=> {
          this.router.navigate(['/auth/login'])
          console.log(res);
          this.isLoading.set(false)
          toast.success('Password Reseted Successfuly')
        }, error:(err) => {
          console.log(err);
          this.isLoading.set(false)
          
        }
      })
    }
  }
}
