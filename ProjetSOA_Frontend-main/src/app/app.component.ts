import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, NavbarComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'E_commerceSOA';
  isAuthenticated = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // S'abonner aux changements d'authentification
    this.authService.currentUser.subscribe(user => {
      this.isAuthenticated = !!user;
    });
  }
}
