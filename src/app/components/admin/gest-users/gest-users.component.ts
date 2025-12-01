import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user.service';
import { User } from '../../../models/interfaces';

@Component({
  selector: 'app-gest-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gest-users.component.html',
  styleUrl: './gest-users.component.css'
})
export class GestUsersComponent implements OnInit {
  users: User[] = [];
  loading = true;
  errorMessage = '';
  successMessage = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Vérifier l'utilisateur connecté
    const currentUser = localStorage.getItem('currentUser');
    const token = localStorage.getItem('token');
    
    console.log('👤 [GestUsers] Utilisateur connecté:', currentUser);
    console.log('🔑 [GestUsers] Token présent:', !!token);
    
    if (currentUser) {
      const user = JSON.parse(currentUser);
      console.log('👤 [GestUsers] Rôle:', user.role);
      console.log('👤 [GestUsers] Est admin?', user.role === 'ADMIN');
    }
    
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    console.log('🔄 [GestUsers] Chargement des utilisateurs...');
    
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        console.log('✅ [GestUsers] Utilisateurs chargés:', data);
        this.users = data;
        this.loading = false;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('❌ [GestUsers] Erreur chargement:', err);
        console.error('Status:', err.status);
        console.error('Message:', err.message);
        this.errorMessage = `Impossible de charger les utilisateurs (${err.status || 'Erreur réseau'})`;
        this.loading = false;
      }
    });
  }

  deleteUser(userId: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      return;
    }

    console.log('🗑️ [GestUsers] Suppression utilisateur:', userId);
    
    this.userService.deleteUser(userId).subscribe({
      next: () => {
        console.log('✅ [GestUsers] Utilisateur supprimé');
        this.successMessage = 'Utilisateur supprimé avec succès';
        this.errorMessage = '';
        this.loadUsers();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('❌ [GestUsers] Erreur suppression:', err);
        this.errorMessage = 'Impossible de supprimer l\'utilisateur';
        this.successMessage = '';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  getRoleBadgeClass(role: string): string {
    return role === 'ADMIN' ? 'badge-admin' : 'badge-user';
  }
}
