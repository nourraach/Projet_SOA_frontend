import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ModePaiement } from '../../models/interfaces';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  // Formulaire
  adresseLivraison = '';
  telephone = '';
  modePaiement: ModePaiement = 'SUR_PLACE';
  commentaire = '';
  
  // États
  loading = false;
  errorMessage = '';
  successMessage = '';
  
  // Panier
  panierTotal = 0;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loadPanierTotal();
  }

  loadPanierTotal() {
    this.cartService.getCart().subscribe({
      next: (panier) => {
        this.panierTotal = panier.totalFinal;
      },
      error: (err) => {
        console.error('Erreur chargement panier:', err);
        this.panierTotal = 0;
      }
    });
  }

  passerCommande() {
    if (!this.adresseLivraison || !this.telephone) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    const commandeData = {
      adresseLivraison: this.adresseLivraison,
      telephone: this.telephone,
      modePaiement: this.modePaiement,
      commentaire: this.commentaire
    };

    console.log('📤 [Checkout] Envoi de la commande:', commandeData);

    this.http.post(`${environment.apiUrl}/api/commandes/create`, commandeData, { headers })
      .subscribe({
        next: () => {
          console.log('✅ [Checkout] Commande créée avec succès');
          this.successMessage = 'Commande passée avec succès ! En attente de validation.';
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['/commande']);
          }, 2000);
        },
        error: (err) => {
          console.error('❌ [Checkout] Erreur:', err);
          this.errorMessage = err.error?.error || 'Fonctionnalité non disponible. Le backend doit être configuré.';
          this.loading = false;
        }
      });
  }
}
