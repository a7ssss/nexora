import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from 'ngx-sonner';


@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-forget',
  styleUrl: './forget.component.css',
  templateUrl: './forget.component.html',
})
export class ForgetComponent {
  private readonly auth = inject(AuthService)
  private readonly fb = inject(FormBuilder);

  private readonly router = inject(Router)

  readonly isSent = signal<boolean>(false);
  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]]
  })

  submit(){
    if (this.form.valid) {
      this.isLoading.set(true)

      this.auth.forgetPassword(this.form.getRawValue()).subscribe({
        next: (res)=> {
          console.log(res);
          this.isSent.set(true)
          this.isLoading.set(false)
        },
        error: (err) => {
          console.log(err);
          this.isLoading.set(false)
          this.isSent.set(false)
          this.errorMessage.set(err.error.title)
        }
      })
    }
  }
}
