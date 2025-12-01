import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { CommandeService } from '../../../services/commande.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: any;
  promoCode = '';
  delivery = 7; // frais de livraison fixe

  constructor(private cartService: CartService, private router: Router,  private commandeService: CommandeService,) {}

  ngOnInit(): void {
    console.log('🛒 [Cart Component] Initialisation...');
    this.loadCart();
  }

  loadCart() {
    console.log('🔄 [Cart Component] Chargement du panier...');
    this.cartService.getCart().subscribe({
      next: (cart) => {
        console.log('✅ [Cart Component] Panier chargé:', cart);
        console.log('📦 [Cart Component] Nombre de lignes:', cart.lignes?.length || 0);
        this.cart = cart;
      },
      error: (error) => {
        console.error('❌ [Cart Component] Erreur chargement:', error);
      }
    });
  }

  addQty(productId: number) {
    this.cartService.addProduct(productId, 1).subscribe(() => this.loadCart());
  }

  removeQty(productId: number) {
    this.cartService.addProduct(productId, -1).subscribe(() => this.loadCart());
  }

  remove(productId: number) {
    this.cartService.removeProduct(productId).subscribe(() => this.loadCart());
  }

  clear() {
    this.cartService.clearCart().subscribe(() => this.loadCart());
  }

  applyPromo() {
    if (!this.promoCode.trim()) return alert("Veuillez entrer un code promo");
    this.cartService.applyPromo(this.promoCode).subscribe({
      next: () => {
        this.loadCart();
        alert("Code promo appliqué !");
      },
      error: () => alert("Code promo invalide")
    });
  }
  checkout() {
  this.commandeService.checkout().subscribe({
    next: (cmd) => {
      alert("Commande passée avec succès !");
      console.log("Commande :", cmd);

      // Rediriger vers page commande ou confirmation
      this.router.navigate(['/orders', cmd.idCommande]);
    },
    error: () => alert("Impossible de passer la commande.")
  });
}


  removePromo() {
    this.cartService.removePromo().subscribe(() => this.loadCart());
  }

  getTotal() {
    return this.cart?.total || 0;
  }

  getTotalWithPromo() {
    return this.cart?.totalFinal || this.getTotal();
  }

  getTotalWithDelivery() {
    return this.getTotalWithPromo() + this.delivery;
  }
}
