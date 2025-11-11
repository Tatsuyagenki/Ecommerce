import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { LoginComponent } from '../login/login.component';
import { ButtonModule } from 'primeng/button';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { MainService } from '../../service/main.service';
import { SidebarModule } from 'primeng/sidebar';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [
    InputTextModule,
    FormsModule,
    CommonModule,
    ToggleSwitchModule,
    RouterLink,
    LoginComponent,
    ButtonModule,
    OverlayBadgeModule,
    DatePipe,
    SidebarModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
  
export class HeaderComponent {
  public value: string | number = '';

  public currentDate: Date = new Date();

  public checked: boolean = false;

  public showSidebar: boolean = false;

  #mainService = inject(MainService);

  constructor() { }

  public totalCount = this.#mainService.totalQuantity;

  onToggleSwitch() {
   this.applyTheme();
  };


  private applyTheme() {
     if (this.checked) {
       document.body.classList.add('dark-theme');
     } else {
       document.body.classList.remove('dark-theme');
     }
  }

  public cartItems = this.#mainService.getCartItems();

  get totalPrice(): number {
    return this.cartItems().reduce((sum, i) => sum + i.price, 0);
  }

  public sidebarToggle() {
    this.showSidebar = !this.showSidebar;
  }
}
