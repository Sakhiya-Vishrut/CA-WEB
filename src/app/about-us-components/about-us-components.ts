import { Component, AfterViewInit, Inject, PLATFORM_ID, ElementRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-about-us-components',
  imports: [],
  templateUrl: './about-us-components.html',
  styleUrl: './about-us-components.css',
})
export class AboutUsComponents implements AfterViewInit {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private elRef: ElementRef<HTMLElement>
  ) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const host = this.elRef.nativeElement;

      const cards = host.querySelectorAll('.pillar-card, .stat-box, .why-item, .purpose-card');
      cards.forEach((card, index) => {
        const htmlCard = card as HTMLElement;
        htmlCard.style.opacity = '0';
        htmlCard.style.transform = 'translateY(24px)';

        setTimeout(() => {
          htmlCard.animate(
            [
              { opacity: 0, transform: 'translateY(24px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 800,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards',
            }
          );
        }, index * 120);
      });

      const rows = host.querySelectorAll('.row');
      const isDesktop = window.innerWidth >= 992;
      rows.forEach((row) => {
        const cols = Array.from(row.children).filter((child) => {
          const className = child.className;
          return (
            className.includes('col-lg-6') ||
            className.includes('col-md-6') ||
            className.includes('col-lg-5') ||
            className.includes('col-lg-7') ||
            className.includes('col-lg-4') ||
            className.includes('col-lg-8')
          );
        });

        if (cols.length === 2) {
          const leftCol = cols[0] as HTMLElement;
          const rightCol = cols[1] as HTMLElement;
          const leftOffset = isDesktop ? 'translateX(-24px)' : 'translateY(20px)';
          const rightOffset = isDesktop ? 'translateX(24px)' : 'translateY(20px)';

          leftCol.style.opacity = '0';
          leftCol.style.transform = leftOffset;
          rightCol.style.opacity = '0';
          rightCol.style.transform = rightOffset;

          setTimeout(() => {
            leftCol.animate(
              [
                { opacity: 0, transform: leftOffset },
                { opacity: 1, transform: 'translate(0, 0)' },
              ],
              {
                duration: 900,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                fill: 'forwards',
              }
            );
          }, 100);

          setTimeout(() => {
            rightCol.animate(
              [
                { opacity: 0, transform: rightOffset },
                { opacity: 1, transform: 'translate(0, 0)' },
              ],
              {
                duration: 900,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                fill: 'forwards',
              }
            );
          }, 100);
        }
      });
    }
  }
}
