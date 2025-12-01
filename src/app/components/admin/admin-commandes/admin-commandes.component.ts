import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Commande, StatutCommande } from '../../../models/interfaces';

@Component({
  selector: 'app-admin-commandes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-commandes.component.html',
  styleUrls: ['./admin-commandes.component.css']
})
export class AdminCommandesComponent implements OnInit {
  commandes: Commande[] = [];
  commandesEnAttente: Commande[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  
  filtreStatut: StatutCommande | 'TOUS' = 'EN_ATTENTE';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadCommandes();
  }

  private getHeaders(): { headers: HttpHeaders } {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      })
    };
  }

  loadCommandes() {
    this.loading = true;
    this.errorMessage = '';

    const url = this.filtreStatut === 'EN_ATTENTE' 
      ? `${environment.apiUrl}/api/admin/commandes/en-attente`
      : `${environment.apiUrl}/api/admin/commandes`;

    this.http.get<Commande[]>(url, this.getHeaders())
      .subscribe({
        next: (data) => {
          this.commandes = data;
          this.loading = false;
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors du chargement des commandes';
          this.loading = false;
          console.error(err);
        }
      });
  }

  accepterCommande(id: number) {
    if (!confirm('Accepter cette commande ?')) return;

    this.http.put(`${environment.apiUrl}/api/admin/commandes/${id}/accepter`, {}, this.getHeaders())
      .subscribe({
        next: () => {
          this.successMessage = 'Commande acceptée avec succès';
          this.loadCommandes();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de l\'acceptation';
          console.error(err);
        }
      });
  }

  refuserCommande(id: number) {
    const motif = prompt('Motif du refus :');
    if (!motif) return;

    this.http.put(`${environment.apiUrl}/api/admin/commandes/${id}/refuser`, 
      { motifRefus: motif }, 
      this.getHeaders())
      .subscribe({
        next: () => {
          this.successMessage = 'Commande refusée';
          this.loadCommandes();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors du refus';
          console.error(err);
        }
      });
  }

  livrerCommande(id: number) {
    if (!confirm('Marquer cette commande comme livrée ?')) return;

    this.http.put(`${environment.apiUrl}/api/admin/commandes/${id}/livrer`, {}, this.getHeaders())
      .subscribe({
        next: () => {
          this.successMessage = 'Commande marquée comme livrée';
          this.loadCommandes();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la mise à jour';
          console.error(err);
        }
      });
  }

  getStatutBadgeClass(statut: StatutCommande): string {
    switch (statut) {
      case 'EN_ATTENTE': return 'badge-warning';
      case 'ACCEPTEE': return 'badge-success';
      case 'REFUSEE': return 'badge-danger';
      case 'LIVREE': return 'badge-info';
      default: return '';
    }
  }

  getStatutLabel(statut: StatutCommande): string {
    switch (statut) {
      case 'EN_ATTENTE': return 'En attente';
      case 'ACCEPTEE': return 'Acceptée';
      case 'REFUSEE': return 'Refusée';
      case 'LIVREE': return 'Livrée';
      default: return statut;
    }
  }

  getModePaiementLabel(mode: string): string {
    return mode === 'EN_LIGNE' ? 'En ligne' : 'Sur place';
  }

  changeFiltreStatut(statut: StatutCommande | 'TOUS') {
    this.filtreStatut = statut;
    this.loadCommandes();
  }
}
