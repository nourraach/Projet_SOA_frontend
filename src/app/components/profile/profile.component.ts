import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ProfileService } from '../../services/profile.service';
import { User } from '../../models/interfaces';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  editMode = false;
  changePasswordMode = false;
  
  // Formulaire d'édition
  editForm = {
    nom: '',
    email: ''
  };
  
  // Formulaire changement de mot de passe
  passwordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
  
  // Messages
  successMessage = '';
  errorMessage = '';
  loading = false;
  
  // Visibilité des mots de passe
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  constructor(
    private authService: AuthService,
    private profileService: ProfileService
  ) {}

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    this.user = this.authService.currentUserValue;
    if (this.user) {
      this.editForm.nom = this.user.nom;
      this.editForm.email = this.user.email;
    }
  }

  toggleEditMode() {
    this.editMode = !this.editMode;
    this.successMessage = '';
    this.errorMessage = '';
    if (!this.editMode) {
      // Réinitialiser le formulaire si on annule
      this.loadUserData();
    }
  }

  togglePasswordMode() {
    this.changePasswordMode = !this.changePasswordMode;
    this.successMessage = '';
    this.errorMessage = '';
    this.passwordForm = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
  }

  updateProfile() {
    if (!this.user) {
      console.error('❌ [Profile] Aucun utilisateur connecté');
      return;
    }

    console.log('🔄 [Profile] Début de la mise à jour du profil');
    console.log('👤 [Profile] User ID:', this.user.id);
    console.log('📝 [Profile] Données:', this.editForm);

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const updateData = {
      nom: this.editForm.nom,
      email: this.editForm.email
    };

    this.profileService.updateProfile(this.user.id, updateData)
      .subscribe({
        next: (response: any) => {
          console.log('✅ [Profile] Profil mis à jour avec succès:', response);
          this.successMessage = 'Profil mis à jour avec succès !';
          this.loading = false;
          this.editMode = false;
          
          // Mettre à jour les données locales
          if (this.user) {
            this.user.nom = this.editForm.nom;
            this.user.email = this.editForm.email;
            localStorage.setItem('currentUser', JSON.stringify(this.user));
          }
          
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          console.error('❌ [Profile] Erreur lors de la mise à jour:', err);
          console.error('❌ [Profile] Status:', err.status);
          console.error('❌ [Profile] Message:', err.error);
          
          let errorMsg = 'Erreur lors de la mise à jour du profil';
          if (err.status === 403) {
            errorMsg = 'Fonctionnalité non disponible. Le backend doit être configuré.';
          } else if (err.status === 404) {
            errorMsg = 'Endpoint non trouvé. Veuillez configurer le backend.';
          } else if (err.error?.message) {
            errorMsg = err.error.message;
          } else if (err.message) {
            errorMsg = err.message;
          }
          
          this.errorMessage = errorMsg;
          this.loading = false;
        }
      });
  }

  changePassword() {
    if (!this.user) {
      console.error('❌ [Profile] Aucun utilisateur connecté');
      return;
    }

    // Validation
    if (this.passwordForm.newPassword.length < 6) {
      this.errorMessage = 'Le nouveau mot de passe doit contenir au moins 6 caractères';
      return;
    }

    if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas';
      return;
    }

    console.log('🔄 [Profile] Début du changement de mot de passe');
    console.log('👤 [Profile] User ID:', this.user.id);

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const passwordData = {
      currentPassword: this.passwordForm.currentPassword,
      newPassword: this.passwordForm.newPassword
    };

    this.profileService.changePassword(this.user.id, passwordData)
      .subscribe({
        next: () => {
          console.log('✅ [Profile] Mot de passe modifié avec succès');
          this.successMessage = 'Mot de passe modifié avec succès !';
          this.loading = false;
          this.changePasswordMode = false;
          this.passwordForm = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          };
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          console.error('❌ [Profile] Erreur lors du changement de mot de passe:', err);
          console.error('❌ [Profile] Status:', err.status);
          console.error('❌ [Profile] Message:', err.error);
          
          let errorMsg = 'Erreur lors du changement de mot de passe';
          if (err.status === 403) {
            errorMsg = 'Fonctionnalité non disponible. Le backend doit être configuré.';
          } else if (err.status === 404) {
            errorMsg = 'Endpoint non trouvé. Veuillez configurer le backend.';
          } else if (err.error?.message) {
            errorMsg = err.error.message;
          } else if (err.message) {
            errorMsg = err.message;
          }
          
          this.errorMessage = errorMsg;
          this.loading = false;
        }
      });
  }

  getRoleLabel(): string {
    return this.user?.role === 'ADMIN' ? 'Administrateur' : 'Utilisateur';
  }

  getRoleBadgeClass(): string {
    return this.user?.role === 'ADMIN' ? 'badge-admin' : 'badge-user';
  }
}
