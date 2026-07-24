import { Component, HostListener, OnInit, AfterViewInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-footer-components',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './footer-components.html',
  styleUrl: './footer-components.css',
})
export class FooterComponents implements OnInit, AfterViewInit {
  showScrollBtn = false;
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.checkScroll();
  }

  ngAfterViewInit() {
    setTimeout(() => this.checkScroll(), 50);
  }

  @HostListener('window:scroll', [])
  @HostListener('window:resize', [])
  onWindowScroll() {
    this.checkScroll();
  }

  private checkScroll() {
    if (typeof window !== 'undefined') {
      const scrollPosition = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const shouldShow = scrollPosition > 200;
      
      this.showScrollBtn = shouldShow;
      this.cdr.detectChanges();

      const btn = document.getElementById('topBtn');
      if (btn) {
        if (shouldShow) {
          btn.classList.add('show');
        } else {
          btn.classList.remove('show');
        }
      }
    }
  }

  scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}


