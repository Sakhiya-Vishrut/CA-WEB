import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-home-components',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './home-components.html',
  styleUrl: './home-components.css',
})
export class HomeComponents implements AfterViewInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      // 1. Existing cards stagger animation
      const cards = document.querySelectorAll('.service-box, .stat-box, .why-item');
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

      // 2. Scroll-triggered statistics count-up animation
      const statNumbers = document.querySelectorAll('.stat-number');
      const observerOptions = {
        root: null,
        threshold: 0.1,
      };

      const countUp = (el: HTMLElement) => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds animation duration
        const startTime = performance.now();

        const updateCount = (currentTime: number) => {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          
          // Easing: easeOutQuad animation curve
          const easeProgress = progress * (2 - progress);
          const currentValue = Math.floor(easeProgress * (target - 1) + 1);

          el.innerText = `${currentValue}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            el.innerText = `${target}${suffix}`;
          }
        };

        requestAnimationFrame(updateCount);
      };

      const observer = new IntersectionObserver((entries, self) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            countUp(entry.target as HTMLElement);
            self.unobserve(entry.target); // Trigger count-up only once
          }
        });
      }, observerOptions);

      statNumbers.forEach(stat => observer.observe(stat));

      // 3. Stagger/Slide animations for side-by-side column layouts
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
