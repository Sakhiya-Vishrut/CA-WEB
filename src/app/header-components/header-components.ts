import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-header-components',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header-components.html',
  styleUrl: './header-components.css',
})
export class HeaderComponents {
  closeMenu(navbarNav: HTMLElement) {
    if (navbarNav.classList.contains('show')) {
      navbarNav.classList.remove('show');
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const navbarCollapse = document.getElementById('navbarNav');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      navbarCollapse.classList.remove('show');
    }
  }
}
