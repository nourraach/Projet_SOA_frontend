import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  email = '';
  message = '';
  success = false;
  loading = false;

  constructor(private http: HttpClient) {}

  sendResetEmail() {
    if (!this.email) {
      this.message = 'Veuillez entrer votre email';
      this.success = false;
      return;
    }

    this.loading = true;
    this.message = '';

    this.http.post('http://localhost:9104/api/auth/forgot-password', { email: this.email })
      .subscribe({
        next: () => {
          this.message = 'Email envoyé ! Vérifiez votre boîte de réception.';
          this.success = true;
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur complète:', err);
          // Extraire le message d'erreur du backend
          let errorMsg = 'Erreur lors de l\'envoi de l\'email.';
          if (err.error?.error) {
            errorMsg = err.error.error;
          } else if (err.error?.message) {
            errorMsg = err.error.message;
          } else if (typeof err.error === 'string') {
            errorMsg = err.error;
          }
          this.message = errorMsg;
          this.success = false;
          this.loading = false;
        }
      });
  }
}
