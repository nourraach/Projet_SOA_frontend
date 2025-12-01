import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { LoginRequest } from '../../../models/interfaces';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginData: LoginRequest = {
    email: '',
    password: ''
  };
  
  errorMessage = '';
  successMessage = '';
  loading = false;
  showPassword = false;
  returnUrl = '/home';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Vérifier si l'utilisateur vient de s'inscrire
    if (this.route.snapshot.queryParams['registered'] === 'true') {
      this.successMessage = 'Inscription réussie ! Connectez-vous maintenant.';
    }
    
    // Récupérer l'URL de retour si elle existe
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/home';
  }

  onSubmit(): void {
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    // Nettoyer les espaces
    this.loginData.email = this.loginData.email.trim();
    this.loginData.password = this.loginData.password.trim();

    this.loading = true;
    this.errorMessage = '';

    console.log('Tentative de connexion avec:', { email: this.loginData.email });

    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        console.log('✅ Connexion réussie', response);
        
        // Récupérer l'utilisateur depuis le service (déjà sauvegardé)
        const currentUser = this.authService.currentUserValue;
        
        // Redirection selon le rôle de l'utilisateur
        if (currentUser?.role === 'ADMIN') {
          this.router.navigate(['/admin/users']);
        } else {
          this.router.navigate(['/home']);
        }
      },
      error: (err) => {
        console.error('❌ Erreur lors de la connexion', err);
        
        // Message d'erreur plus détaillé
        if (err.status === 401) {
          this.errorMessage = 'Email ou mot de passe incorrect. Vérifiez vos identifiants ou créez un compte.';
        } else if (err.status === 0) {
          this.errorMessage = 'Impossible de contacter le serveur. Vérifiez que le backend est démarré sur le port 9104.';
        } else {
          this.errorMessage = err.error?.message || err.error || 'Une erreur est survenue lors de la connexion';
        }
        
        this.loading = false;
      }
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
