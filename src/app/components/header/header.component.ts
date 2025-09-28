import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { LoginComponent } from '../login/login.component';
import { ButtonModule } from 'primeng/button';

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
    DatePipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
  
export class HeaderComponent {
  public value: string | number = '';

  public currentDate: Date = new Date();

  public checked: boolean = false;

  constructor() { }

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
}
