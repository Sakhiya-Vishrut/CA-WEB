import { Component, ElementRef, HostListener, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header-components',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header-components.html',
  styleUrl: './header-components.css',
})
export class HeaderComponents {
  private elRef = inject(ElementRef<HTMLElement>);
  private platformId = inject(PLATFORM_ID);
  private lastScrollY = 0;

  closeMenu(navbarNav: HTMLElement) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const bsCollapse = (window as unknown as { bootstrap?: { Collapse?: { getInstance: (el: Element) => { hide: () => void } | null } } })
      .bootstrap?.Collapse?.getInstance(navbarNav);

    if (bsCollapse) {
      bsCollapse.hide();
    } else {
      navbarNav.classList.remove('show');
    }

    const toggler = this.elRef.nativeElement.querySelector('.navbar-toggler');
    if (toggler) {
      toggler.setAttribute('aria-expanded', 'false');
    }

    const openDropdowns = this.elRef.nativeElement.querySelectorAll('.dropdown-menu.show');
    openDropdowns.forEach((menu: Element) => menu.classList.remove('show'));

    const dropdownToggles = this.elRef.nativeElement.querySelectorAll('.dropdown-toggle[aria-expanded="true"]');
    dropdownToggles.forEach((toggle: Element) => toggle.setAttribute('aria-expanded', 'false'));
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const currentY = window.scrollY;
    const navbarCollapse = this.elRef.nativeElement.querySelector('#navbarNav') as HTMLElement | null;
    if (navbarCollapse && navbarCollapse.classList.contains('show') && Math.abs(currentY - this.lastScrollY) > 24) {
      this.closeMenu(navbarCollapse);
    }
    this.lastScrollY = currentY;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = event.target as Node | null;
    const navbarCollapse = this.elRef.nativeElement.querySelector('#navbarNav') as HTMLElement | null;
    if (navbarCollapse && navbarCollapse.classList.contains('show') && target && !this.elRef.nativeElement.contains(target)) {
      this.closeMenu(navbarCollapse);
    }
  }

  @HostListener('window:resize', [])
  onWindowResize() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (window.innerWidth >= 992) {
      const navbarCollapse = this.elRef.nativeElement.querySelector('#navbarNav') as HTMLElement | null;
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        this.closeMenu(navbarCollapse);
      }
    }
  }
}
