import { Component, AfterViewInit, Inject, PLATFORM_ID, ElementRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-contact-us-components',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact-us-components.html',
  styleUrl: './contact-us-components.css',
})
export class ContactUsComponents implements AfterViewInit {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private elRef: ElementRef<HTMLElement>
  ) { }

  form = {
    from_name: '',
    from_email: '',
    phone: '',
    subject: '',
    message: '',
    compliance: false
  };

  isSubmitting = false;
  isSubmitted = false;

  sendEmail(contactForm: NgForm) {
    this.isSubmitted = true;
    if (contactForm.invalid) {
      contactForm.control.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    emailjs.send(
      'service_yt0kmno',
      'template_fnp5o85',
      {
        from_name: this.form.from_name,
        from_email: this.form.from_email,
        phone: this.form.phone,
        subject: this.form.subject,
        message: this.form.message
      },
      'oE_9KPaRMaSfxlM5o'
    )
      .then((response) => {
        this.isSubmitting = false;
        this.isSubmitted = false;
        contactForm.resetForm({
          compliance: false
        });

        Swal.fire({
          icon: 'success',
          title: 'Message Sent!',
          text: 'Thank you for contacting us. We will get back to you soon.',
          confirmButtonText: 'OK',
          confirmButtonColor: '#d4af37'
        });

      })
      .catch((error) => {
        this.isSubmitting = false;
        console.error('EmailJS ERROR:', error);

        Swal.fire({
          icon: 'error',
          title: 'Failed to Send',
          text: error?.text || 'An error occurred while sending your message. Please try again.',
          confirmButtonColor: '#d4af37'
        });

      });
  }
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const host = this.elRef.nativeElement;

      const cards = host.querySelectorAll('.contact-card, .desk-card, .contact-form');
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

      const rows = host.querySelectorAll('.row');
      const isDesktop = window.innerWidth >= 992;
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
          const leftOffset = isDesktop ? 'translateX(-24px)' : 'translateY(20px)';
          const rightOffset = isDesktop ? 'translateX(24px)' : 'translateY(20px)';

          leftCol.style.opacity = '0';
          leftCol.style.transform = leftOffset;
          rightCol.style.opacity = '0';
          rightCol.style.transform = rightOffset;

          setTimeout(() => {
            leftCol.animate([
              { opacity: 0, transform: leftOffset },
              { opacity: 1, transform: 'translate(0, 0)' }
            ], {
              duration: 900,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'forwards'
            });
          }, 100);

          setTimeout(() => {
            rightCol.animate([
              { opacity: 0, transform: rightOffset },
              { opacity: 1, transform: 'translate(0, 0)' }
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
