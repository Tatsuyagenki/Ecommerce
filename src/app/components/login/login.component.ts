import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { AvatarModule } from 'primeng/avatar';


@Component({
  standalone: true,
  selector: 'app-login',
  imports: [ButtonModule, DialogModule, InputTextModule, FormsModule, IconFieldModule, InputIconModule, AvatarModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  visible: boolean = false;
  public showPassword: boolean = false;

  showDialog() {
    this.visible = true;
  }

  toggleVisiblePassword() {
    this.showPassword = !this.showPassword;
    if(this.showPassword) {
      (document.getElementById("password") as HTMLInputElement).type = "text";
    } else {
      (document.getElementById("password") as HTMLInputElement).type = "password";
    }
  }
}
