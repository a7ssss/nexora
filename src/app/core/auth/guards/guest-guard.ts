import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const guestGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const accsToken = localStorage.getItem('accessToken')

  if (!accsToken) {
    return true;
  }else{
    return router.createUrlTree(['/home'])
  }
};
