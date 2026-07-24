import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-footer-components',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './footer-components.html',
  styleUrl: './footer-components.css',
})
export class FooterComponents implements OnInit {
  showScrollBtn = false;

  ngOnInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  private checkScroll() {
    if (typeof window !== 'undefined') {
      this.showScrollBtn = window.scrollY > 300;
    }
  }

  scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

