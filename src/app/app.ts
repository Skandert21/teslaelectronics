import { CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, HostBinding, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './core/services/cart.service';
import { STORE_CONTACTS, WHATSAPP_BUSINESS_PHONE } from './core/data/store-contact';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, NgTemplateOutlet, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly cart = inject(CartService);
  readonly contacts = STORE_CONTACTS;
  readonly whatsappHref = `https://wa.me/${WHATSAPP_BUSINESS_PHONE.replace(/\D/g, '')}`;
  readonly cartDrawerOpen = signal(false);
  readonly darkMode = signal(false);

  @HostBinding('class.theme-dark')
  get darkThemeClass(): boolean {
    return this.darkMode();
  }

  constructor() {
    afterNextRender(() => {
      this.darkMode.set(localStorage.getItem('neo-shop-theme') === 'dark');
    });
  }

  toggleTheme(): void {
    const nextTheme = !this.darkMode();
    this.darkMode.set(nextTheme);
    localStorage.setItem('neo-shop-theme', nextTheme ? 'dark' : 'light');
  }

  toggleCartDrawer(): void {
    this.cartDrawerOpen.update((isOpen) => !isOpen);
  }

  closeOverlays(): void {
    this.cartDrawerOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  closeOverlaysOnEscape(): void {
    this.closeOverlays();
  }
}
