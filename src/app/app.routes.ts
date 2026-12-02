import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'auth/login', pathMatch: 'full' },


    {  path: 'auth',
    loadComponent: () =>
      import('./layouts/auth-page/auth-page.component').then(m => m.AuthPageComponent),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/login/login.component').then(m => m.LoginComponent),
        title:"Login Page"
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/register/register.component').then(m => m.RegisterComponent),
        title:"Register Page"
      },
      {
        path: 'emailConformation',
        loadComponent: () =>
          import('./features/confirm-email/confirm-email.component').then(m => m.ConfirmEmailComponent),
        title:"Confirmation Page"
      },
      {
        path: 'forgetpassword',
        loadComponent: () =>
          import('./features/forget/forget.component').then(m => m.ForgetComponent),    
        title:"Forget Page"
      },
      {
        path: 'resetpassword',
        loadComponent: () =>
          import('./features/reset-password/reset-password.component').then(m => m.ResetPasswordComponent),    
        title:"Reset Page"
      },
    ],
  },

  
 
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-pages/main-pages.component').then(m => m.MainPagesComponent),
    children: [
      {
        path: 'landing',
       
        loadComponent: () =>
          import('./features/landing-page/landing-page.component').then(m => m.LandingPageComponent),
        title:"Landing Pages"
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./features/home/home.component').then(m => m.HomeComponent),
        title:"Home Pages"
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./features/about/about.component').then(m => m.AboutComponent),
        title:"About Pages"
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./features/contact/contact.component').then(m => m.ContactComponent),
        title:"Contact Pages"
      },
      {
        path: 'shop',
        loadComponent: () =>
          import('./features/shop/shop.component').then(m => m.ShopComponent),
        title:"Shop Pages"
      },
      {
        path: 'category/:name',
        loadComponent: () =>
          import('./features/category/category.component').then(m => m.CategoryComponent),
        title:"Category Pages"
      },
      {
        path: 'product/:id',
        loadComponent: () =>
          import('./features/productdetail/productdetail.component').then(m => m.ProductdetailComponent),
        title:"Product Detail Pages"
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./features/cart/cart.component').then(m => m.CartComponent),
        title:"Cart Pages"
      },
      {
        path: 'wishlist',
        // canActivate: [authGuard],
        loadComponent: () =>
          import('./features/wishlist/wishlist.component').then(m => m.WishlistComponent),
        title:"Wishlist Pages"
      },
      {
        path: 'checkout',
        // canActivate: [authGuard],
        loadComponent: () =>
          import('./features/checkout/checkout.component').then(m => m.CheckoutComponent),
        title:"Checkout Pages"
      },
      {
        path: 'profile',
        // canActivate: [authGuard],
        loadComponent: () =>
          import('./features/profile/profile.component').then(m => m.ProfileComponent),
        title:"Profile Pages"
      },
    ],
  },


  {
    path: '**',
    loadComponent: () =>
      import('./features/notfound/notfound.component').then(m => m.NotfoundComponent),
    title:"Not Found Pages"
  }

];;
