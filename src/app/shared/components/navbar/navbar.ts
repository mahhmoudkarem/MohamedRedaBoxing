import { DOCUMENT } from '@angular/common';
import { Component, HostListener, effect, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBars, faXmark, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { JoinService } from '../../../core/services/JoinService/join-service';
import { SocialLinks } from '../social-links/social-links';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, FontAwesomeModule, SocialLinks],
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly join = inject(JoinService);
  private readonly document = inject(DOCUMENT);
  protected readonly site = SITE_CONFIG;

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  protected readonly faBars = faBars;
  protected readonly faXmark = faXmark;
  protected readonly faArrowRight = faArrowRight;

  protected readonly links = [
    { path: '/', label: 'Home', exact: true },
    { path: '/memberships', label: 'Memberships', exact: false },
    { path: '/private-training', label: 'Private Training', exact: false },
    { path: '/branches', label: 'Branches', exact: false },
    { path: '/contact', label: 'Contact', exact: false },
  ];

  constructor() {
    // منع سكرول الصفحة والمنيو مفتوحة
    effect(() => this.document.body.classList.toggle('menu-open', this.menuOpen()));
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  joinNow(): void {
    this.closeMenu();
    this.join.open();
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu();
  }
}
