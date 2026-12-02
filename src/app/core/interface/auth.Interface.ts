export interface Auth {
}

export interface registerForm {
firstName: string;
lastName: string;
email: string;
password: string;
confirmPassword: string;
}

export interface logInForm {
  email: string;
  password: string;
}

export interface EmailConfirm {
  userId: string;
  code: string;
}

export interface forgetPass {
  email: string;
}

export interface resetPassword {
  email: string;
  code: string;
  newPassword: string;
}

export interface refreshToken {
  expiredAccessToken: string;
  refreshtoken: string;
} // error 401