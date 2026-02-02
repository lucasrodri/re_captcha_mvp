import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

declare const grecaptcha: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  username = '';
  password = '';

  result: any = null;
  error: any = null;

  constructor(private http: HttpClient) {}

  login() {
    this.result = null;
    this.error = null;

    // pega o token do checkbox
    const token = grecaptcha.getResponse();

    if (!token) {
      this.error = { message: 'Marque o reCAPTCHA antes de entrar.' };
      return;
    }

    this.http.post('http://localhost:8000/api/login', {
      username: this.username,
      password: this.password,
      recaptchaToken: token
    }).subscribe({
      next: (res) => {
        this.result = res;
        grecaptcha.reset(); // token é de uso único, resetar é boa prática
      },
      error: (err) => {
        this.error = err?.error ?? err;
        grecaptcha.reset();
      }
    });
  }
}
