import { refreshToken } from './../interface/auth.Interface';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { toast } from 'ngx-sonner';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../auth/services/auth.service';

const FALLBACK = 'Something went wrong on our end. Please try again in a moment.';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err) => {
      const accessToken = localStorage.getItem('accessToken');
      const refToken = localStorage.getItem('refreshToken');

      // 401 → حاول تجدد التوكن وأعد الريكوست
      if (err.status === 401 && accessToken && refToken) {
        return auth
          .refreshToken({ expiredAccessToken: accessToken, refreshtoken: refToken })
          .pipe(
            switchMap((res: any) => {
              localStorage.setItem('accessToken', res.accessToken);
              localStorage.setItem('refreshToken', res.refreshToken);

              return next(
                req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${res.accessToken}`
                  }
                })
              );
            }),
            catchError((refreshErr) => {
              localStorage.removeItem('accessToken');
              localStorage.removeItem('refreshToken');
              router.navigate(['/auth/login']);
              return throwError(() => refreshErr);
            })
          );
      }

      // باقي الأخطاء
      toast.warning(err.error?.title || FALLBACK);
      return throwError(() => err);
    })
  );
};