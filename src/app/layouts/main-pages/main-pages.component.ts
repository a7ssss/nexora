import { Component } from '@angular/core';
import { RouterOutlet } from '../../../../node_modules/@angular/router/types/_router_module-chunk';
import { NavbarComponent } from '../../features/navbar/navbar.component';
import { FooterComponent } from '../../features/footer/footer.component';

@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  selector: 'app-main-pages',
  styleUrl: './main-pages.component.css',
  templateUrl: './main-pages.component.html',
})
export class MainPagesComponent {}
