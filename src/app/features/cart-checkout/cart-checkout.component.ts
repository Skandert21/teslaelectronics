import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WHATSAPP_BUSINESS_PHONE } from '../../core/data/store-contact';
import { CartService } from '../../core/services/cart.service';
import { PedalArtworkComponent } from '../../shared/components/pedal-artwork/pedal-artwork.component';

@Component({
  selector: 'app-cart-checkout',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, PedalArtworkComponent, RouterLink],
  templateUrl: './cart-checkout.component.html',
  styleUrl: './cart-checkout.component.scss'
})
export class CartCheckoutComponent {
  readonly cart = inject(CartService);
  readonly customerName = signal('');
  readonly orderNotes = signal('');
  readonly whatsappPhone = WHATSAPP_BUSINESS_PHONE.replace(/\D/g, '');
  readonly whatsappUrl = computed(() => {
    const name = this.customerName().trim();
    const lines = this.cart.lines();
    if (!name || lines.length === 0 || !/^\d{8,15}$/.test(this.whatsappPhone)) return null;

    const money = (amount: number) => `$${amount.toFixed(2)}`;
    const productLines = lines.map((line) =>
      `- ${line.quantity} x ${line.pedal.name} (${money(line.pedal.price)} c/u): ${money(line.pedal.price * line.quantity)}`
    );
    const message = [
      'PEDIDO TESLAELECTRONICS',
      `Nombre: ${name}`,
      '',
      'Productos:',
      ...productLines,
      '',
      `TOTAL: ${money(this.cart.total())}`,
      '',
      `Información importante: ${this.orderNotes().trim() || 'Sin notas adicionales'}`
    ].join('\n');

    return `https://wa.me/${this.whatsappPhone}?text=${encodeURIComponent(message)}`;
  });
}
