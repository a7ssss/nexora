import { EmailConfirm, forgetPass, logInForm, refreshToken, registerForm, resetPassword } from './../../interface/auth.Interface';
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';


@Service()
export class AuthService {
    private readonly http = inject(HttpClient)

    signUp(register: registerForm): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/Register`, register)
    }
    signIn(login: logInForm): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/login`, login)
    }
    confirmEmail(confirmation: EmailConfirm): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/ConfirmEmail`, confirmation)
    }
    forgetPassword(forgetPass: forgetPass): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/ForgetPassword`, forgetPass)
    }
    resetPassword(resetPass: resetPassword): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/reset-paasword`, resetPass)
    }
    refreshToken(refToken: refreshToken): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/RefreshToken`, refToken)
    }
    revokeSessions(): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/revoke-all-sessions`, {})
    }
    // لسا قدام شوية
    logOut(): Observable<any>{
        return this.http.post(`${environment.baseURL}auth/logout`, {})
    }
}
