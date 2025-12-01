import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommandeService } from '../../services/commande.service';

@Component({
  selector: 'app-commande',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './commande.component.html',
  styleUrls: ['./commande.component.css']
})
export class CommandeComponent implements OnInit {

  commandes: any[] = [];
  message: string = '';

  constructor(private commandeService: CommandeService) { }

  ngOnInit(): void {
    console.log('📦 [Commande] Initialisation...');
    this.loadOrders();
  }

  /**
   * Charger toutes les commandes de l'utilisateur
   */
  loadOrders() {
    console.log('🔄 [Commande] Chargement des commandes...');
    this.commandeService.getOrders().subscribe({
      next: (data: any) => {
        console.log('✅ [Commande] Commandes reçues:', data);
        this.commandes = data;
      },
      error: err => {
        console.error('❌ [Commande] Erreur chargement:', err);
      }
    });
  }

  /**
   * Passer la commande (checkout)
   */
  checkout() {
    this.commandeService.checkout().subscribe({
      next: (commande: any) => {
        this.message = 'Commande passée avec succès !';
        this.commandes.push(commande);
      },
      error: err => {
        console.error(err);
        this.message = 'Erreur lors du passage de la commande.';
      }
    });
  }

  /**
   * Calculer le total d'une commande
   */
  getTotal(commande: any) {
    return commande.totalFinal || commande.total || 0;
  }
}
