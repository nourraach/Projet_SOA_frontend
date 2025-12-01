import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Produit } from '../../models/interfaces';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit {
  featuredProducts: Produit[] = [];
  loading = true;
  Math = Math; // Pour utiliser Math dans le template

  categories = [
    { name: 'Soins Visage', image: 'assets/images/face-care.jpg', description: 'Révélez votre éclat naturel' },
    { name: 'Maquillage', image: 'assets/images/makeup.jpg', description: 'Sublimez votre beauté' },
    { name: 'Soins Corps', image: 'assets/images/body-care.jpg', description: 'Prenez soin de vous' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
    this.initVideos();
  }

  ngAfterViewInit(): void {
    this.initVideos();
  }

  initVideos(): void {
    setTimeout(() => {
      const videos = document.querySelectorAll('.category-video-bg') as NodeListOf<HTMLVideoElement>;
      videos.forEach((video, index) => {
        console.log(`Video ${index}:`, video);
        
        // Force le chargement
        video.load();
        
        // Essayer de jouer la vidéo
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log(`Video ${index} playing successfully!`);
            })
            .catch(error => {
              console.error(`Video ${index} play error:`, error);
            });
        }
        
        video.addEventListener('error', (e) => {
          console.error(`Video ${index} error:`, video.error);
        });
      });
    }, 500);
  }

  loadFeaturedProducts(): void {
    this.productService.getAllProduits().subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 5);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits', err);
        this.loading = false;
      }
    });
  }
}
