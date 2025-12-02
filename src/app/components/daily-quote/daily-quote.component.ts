import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Quote {
  text: string;
  author: string;
  category: 'beauty' | 'wellness' | 'confidence' | 'selfcare';
}

@Component({
  selector: 'app-daily-quote',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './daily-quote.component.html',
  styleUrl: './daily-quote.component.css',

})
export class DailyQuoteComponent implements OnInit {
  currentQuote: Quote | null = null;
  showNotification = false;

  private quotes: Quote[] = [
    {
      text: "La beauté commence au moment où vous décidez d'être vous-même.",
      author: "Coco Chanel",
      category: 'beauty'
    },
    {
      text: "Prenez soin de votre corps, c'est le seul endroit où vous devez vivre.",
      author: "Jim Rohn",
      category: 'selfcare'
    },
    {
      text: "La confiance en soi est le plus beau maquillage qu'une femme puisse porter.",
      author: "Blake Lively",
      category: 'confidence'
    },
    {
      text: "Investir en vous-même est le meilleur investissement que vous puissiez faire.",
      author: "Warren Buffett",
      category: 'wellness'
    },
    {
      text: "Votre peau n'est pas du papier, ne la coupez pas. Votre visage n'est pas un masque, ne le cachez pas.",
      author: "Anonyme",
      category: 'beauty'
    },
    {
      text: "Chaque jour est une nouvelle opportunité de prendre soin de vous.",
      author: "Anonyme",
      category: 'selfcare'
    },
    {
      text: "La beauté n'est pas dans le visage, la beauté est une lumière dans le cœur.",
      author: "Khalil Gibran",
      category: 'beauty'
    },
    {
      text: "Vous êtes plus forte que vous ne le pensez et plus belle que vous ne l'imaginez.",
      author: "Anonyme",
      category: 'confidence'
    },
    {
      text: "Prenez du temps pour vous, vous le méritez.",
      author: "Anonyme",
      category: 'wellness'
    },
    {
      text: "La vraie beauté rayonne de l'intérieur vers l'extérieur.",
      author: "Anonyme",
      category: 'beauty'
    }
  ];

  ngOnInit(): void {
    this.showDailyQuote();
    // Afficher une nouvelle citation toutes les 30 secondes
    setInterval(() => {
      this.showDailyQuote();
    }, 30000);
  }

  showDailyQuote(): void {
    // Sélectionner une citation aléatoire
    const randomIndex = Math.floor(Math.random() * this.quotes.length);
    this.currentQuote = this.quotes[randomIndex];
    
    // Afficher la notification
    this.showNotification = true;
    
    // Masquer automatiquement après 8 secondes
    setTimeout(() => {
      this.hideNotification();
    }, 8000);
  }

  hideNotification(): void {
    this.showNotification = false;
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'beauty': return '💄';
      case 'wellness': return '🌸';
      case 'confidence': return '✨';
      case 'selfcare': return '🌺';
      default: return '💖';
    }
  }

  getCategoryColor(category: string): string {
    switch (category) {
      case 'beauty': return '#ff6b9d';
      case 'wellness': return '#95e1d3';
      case 'confidence': return '#ffd93d';
      case 'selfcare': return '#ff8fab';
      default: return '#ff6b9d';
    }
  }
}