import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  token = '';
  newPassword = '';
  confirmPassword = '';
  message = '';
  success = false;
  loading = false;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.token = this.route.snapshot.queryParams['token'] || '';
    if (!this.token) {
      this.message = 'Token manquant ou invalide';
      this.success = false;
    }
  }

  resetPassword() {
    if (this.newPassword.length < 6) {
      this.message = 'Le mot de passe doit contenir au moins 6 caractères';
      this.success = false;
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.message = 'Les mots de passe ne correspondent pas';
      this.success = false;
      return;
    }

    this.loading = true;
    this.message = '';

    this.http.post('http://localhost:9104/api/auth/reset-password', {
      token: this.token,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        this.message = 'Mot de passe réinitialisé avec succès ! Redirection...';
        this.success = true;
        this.loading = false;
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.message = err.error?.error || 'Erreur lors de la réinitialisation';
        this.success = false;
        this.loading = false;
      }
    });
  }
}
