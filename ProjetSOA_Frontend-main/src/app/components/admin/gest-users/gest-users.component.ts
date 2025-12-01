import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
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

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des utilisateurs', err);
        this.errorMessage = 'Impossible de charger les utilisateurs';
        this.loading = false;
      }
    });
  }

  deleteUser(userId: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      return;
    }

    this.http.delete(`${environment.apiUrl}/users/${userId}`).subscribe({
      next: () => {
        this.successMessage = 'Utilisateur supprimé avec succès';
        this.loadUsers();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression', err);
        this.errorMessage = 'Impossible de supprimer l\'utilisateur';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  getRoleBadgeClass(role: string): string {
    return role === 'ADMIN' ? 'badge-admin' : 'badge-user';
  }
}
