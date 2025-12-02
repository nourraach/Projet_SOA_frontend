import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { DailyQuoteComponent } from './components/daily-quote/daily-quote.component';
import { AuthService } from './services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, NavbarComponent, ChatbotComponent, DailyQuoteComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'E_commerceSOA';
  isAuthenticated = false;
  isAdminRoute = false;
  isAuthRoute = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // S'abonner aux changements d'authentification
    this.authService.currentUser.subscribe(user => {
      this.isAuthenticated = !!user;
    });

    // Détecter les routes admin et auth
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isAdminRoute = event.url.startsWith('/admin');
      this.isAuthRoute = this.checkIfAuthRoute(event.url);
    });

    // Vérifier la route initiale
    this.isAdminRoute = this.router.url.startsWith('/admin');
    this.isAuthRoute = this.checkIfAuthRoute(this.router.url);
  }

  private checkIfAuthRoute(url: string): boolean {
    const authRoutes = ['/login', '/register', '/forgot-password', '/reset-password'];
    return authRoutes.some(route => url.startsWith(route));
  }
}
