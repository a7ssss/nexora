import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../features/navbar/navbar.component';
import { FooterComponent } from '../../features/footer/footer.component';

@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  selector: 'app-main-pages',
  styleUrl: './main-pages.component.css',
  templateUrl: './main-pages.component.html',
})
export class MainPagesComponent {}
