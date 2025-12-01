import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent {
  isOpen = false;
  messages: Message[] = [];
  userInput = '';
  isTyping = false;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {
    this.addBotMessage('Bonjour ! 👋 Je suis votre assistant virtuel. Comment puis-je vous aider ?');
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  sendMessage(): void {
    if (!this.userInput.trim()) return;

    const userMessage = this.userInput.trim();
    this.addUserMessage(userMessage);
    this.userInput = '';

    this.isTyping = true;
    setTimeout(() => {
      this.processMessage(userMessage);
      this.isTyping = false;
    }, 800);
  }

  private addUserMessage(text: string): void {
    this.messages.push({
      text,
      isBot: false,
      timestamp: new Date()
    });
  }

  private addBotMessage(text: string): void {
    this.messages.push({
      text,
      isBot: true,
      timestamp: new Date()
    });
  }

  private processMessage(message: string): void {
    const lowerMessage = message.toLowerCase();

    // Salutations
    if (lowerMessage.match(/bonjour|salut|hello|hi|hey/)) {
      this.addBotMessage('Bonjour ! Comment puis-je vous aider aujourd\'hui ? 😊');
      return;
    }

    // Recherche de produits
    if (lowerMessage.match(/produit|cherche|recherche|trouve/)) {
      this.addBotMessage('Je peux vous aider à trouver des produits ! Quel type de produit recherchez-vous ?');
      this.searchProducts(lowerMessage);
      return;
    }

    // Catégories
    if (lowerMessage.match(/catégorie|categories|type/)) {
      this.showCategories();
      return;
    }

    // Panier
    if (lowerMessage.match(/panier|cart|commande/)) {
      this.addBotMessage('Pour voir votre panier, cliquez sur l\'icône panier en haut à droite ou je peux vous y emmener ! 🛒');
      setTimeout(() => this.router.navigate(['/cart']), 2000);
      return;
    }

    // Prix
    if (lowerMessage.match(/prix|coût|combien/)) {
      this.addBotMessage('Les prix varient selon les produits. Voulez-vous voir nos produits ? Je peux vous montrer notre catalogue !');
      return;
    }

    // Aide
    if (lowerMessage.match(/aide|help|comment/)) {
      this.showHelp();
      return;
    }

    // Merci
    if (lowerMessage.match(/merci|thanks/)) {
      this.addBotMessage('De rien ! N\'hésitez pas si vous avez d\'autres questions ! 😊');
      return;
    }

    // Message par défaut
    this.addBotMessage('Je ne suis pas sûr de comprendre. Voici ce que je peux faire :\n\n' +
      '🔍 Rechercher des produits\n' +
      '📦 Voir les catégories\n' +
      '🛒 Accéder au panier\n' +
      '❓ Obtenir de l\'aide\n\n' +
      'Que souhaitez-vous faire ?');
  }

  private searchProducts(query: string): void {
    this.productService.getAllProduits().subscribe({
      next: (products) => {
        const filtered = products.filter(p => 
          p.libelle.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length > 0) {
          const productList = filtered.slice(0, 3).map(p => 
            `• ${p.libelle} - ${p.prix_unitaires} DT`
          ).join('\n');
          
          this.addBotMessage(`J'ai trouvé ${filtered.length} produit(s) :\n\n${productList}\n\nVoulez-vous voir tous les produits ?`);
        } else {
          this.addBotMessage('Désolé, je n\'ai pas trouvé de produits correspondants. Voulez-vous voir notre catalogue complet ?');
        }
      },
      error: () => {
        this.addBotMessage('Désolé, je ne peux pas accéder aux produits pour le moment. Réessayez plus tard.');
      }
    });
  }

  private showCategories(): void {
    this.productService.getAllCategories().subscribe({
      next: (categories) => {
        const catList = categories.map(c => `• ${c.nom_Cat}`).join('\n');
        this.addBotMessage(`Voici nos catégories :\n\n${catList}\n\nQuelle catégorie vous intéresse ?`);
      },
      error: () => {
        this.addBotMessage('Désolé, je ne peux pas charger les catégories pour le moment.');
      }
    });
  }

  private showHelp(): void {
    this.addBotMessage(
      'Voici comment je peux vous aider :\n\n' +
      '🔍 **Recherche** : "Je cherche un produit"\n' +
      '📦 **Catégories** : "Montre-moi les catégories"\n' +
      '🛒 **Panier** : "Voir mon panier"\n' +
      '💰 **Prix** : "Quel est le prix ?"\n\n' +
      'Posez-moi simplement votre question !'
    );
  }
}
