import { toast } from 'ngx-sonner';
import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

type ConfirmStatus = 'loading' | 'success' | 'error';

@Component({
  imports: [RouterLink],
  selector: 'app-confirm-email',
  styleUrl: './confirm-email.component.css',
  templateUrl: './confirm-email.component.html',
})


export class ConfirmEmailComponent implements OnInit {
  
  private readonly auth = inject(AuthService)
  private readonly activRoute = inject(ActivatedRoute)
  private readonly router = inject(Router)

  readonly status = signal<ConfirmStatus>('loading');
  readonly errorMessage = signal<string>('');

  
  ngOnInit(): void {
    const userId = this.activRoute.snapshot.queryParamMap.get("userId")
    const code = this.activRoute.snapshot.queryParamMap.get("code")

    if (!userId || !code) {
      this.errorMessage.set("Something went wrong on our end. Please try again in a moment.")
      return
    }

    this.auth.confirmEmail({userId, code}).subscribe({
      next: ()=>{this.router.navigate(['/auth/login']), toast.success('Email Accepted Successfuly'),
        this.status.set("success")
      },
      error: (err)=> {
          this.status.set("error"),
          this.errorMessage.set(err.error.title)
      }
    })
  }
}
