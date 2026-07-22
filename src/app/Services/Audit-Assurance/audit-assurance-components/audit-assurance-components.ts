import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-audit-assurance-components',
  imports: [RouterLink],
  templateUrl: './audit-assurance-components.html',
  styleUrl: './audit-assurance-components.css',
})
export class AuditAssuranceComponents implements AfterViewInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      // Stagger animate cards
      const cards = document.querySelectorAll('.service-box, .info-service-card, .diagnostic-card, .stat-box, .highlight-card, .phase-card, .asymmetric-card, .why-item');
      cards.forEach((card, index) => {
        const htmlCard = card as HTMLElement;
        htmlCard.style.opacity = '0';
        htmlCard.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
          htmlCard.animate([
            { opacity: 0, transform: 'translateY(30px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], {
            duration: 800,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'forwards'
          });
        }, index * 150);
      });

      // Stagger/Slide animations for side-by-side column layouts
      const rows = document.querySelectorAll('.row');
      rows.forEach(row => {
        const cols = Array.from(row.children).filter(child => {
          const className = child.className;
          return className.includes('col-lg-6') || className.includes('col-md-6') || 
                 className.includes('col-lg-5') || className.includes('col-lg-7') ||
                 className.includes('col-lg-4') || className.includes('col-lg-8');
        });

        if (cols.length === 2) {
          const leftCol = cols[0] as HTMLElement;
          const rightCol = cols[1] as HTMLElement;

          leftCol.style.opacity = '0';
          leftCol.style.transform = 'translateX(-30px)';
          rightCol.style.opacity = '0';
          rightCol.style.transform = 'translateX(30px)';

          setTimeout(() => {
            leftCol.animate([
              { opacity: 0, transform: 'translateX(-30px)' },
              { opacity: 1, transform: 'translateX(0)' }
            ], {
              duration: 900,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards'
            });
          }, 100);

          setTimeout(() => {
            rightCol.animate([
              { opacity: 0, transform: 'translateX(30px)' },
              { opacity: 1, transform: 'translateX(0)' }
            ], {
              duration: 900,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards'
            });
          }, 100);
        }
      });
    }
  }
}
