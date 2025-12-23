import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  demoEmail = 'admin@example.com';
  demoPassword = '123456';

  error = '';

  form = this.fb.group({
    email: [this.demoEmail, [Validators.required, Validators.email]],
    password: [this.demoPassword, [Validators.required, Validators.minLength(6)]],
  });

  submit(): void {
    this.error = '';
    if (this.form.invalid) return;

    const { email, password } = this.form.value;

    if (!this.auth.login(email!, password!)) {
      this.error = 'Sai email hoặc mật khẩu.';
      return;
    }

    this.router.navigateByUrl('/');
  }
}
