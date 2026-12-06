import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../core/services/cart.service';
import { EffectType, Instrument, Pedal } from '../../../../core/models/pedal.model';
import { PedalArtworkComponent } from '../../../../shared/components/pedal-artwork/pedal-artwork.component';

@Component({
  selector: 'app-pedal-card',
  standalone: true,
  imports: [CurrencyPipe, PedalArtworkComponent, RouterLink],
  templateUrl: './pedal-card.component.html',
  styleUrl: './pedal-card.component.scss'
})
export class PedalCardComponent {
  readonly pedal = input.required<Pedal>();
  readonly added = output<string>();
  private readonly cart = inject(CartService);

  effectLabel(effect: EffectType): string {
    const labels: Record<EffectType, string> = {
      Drive: 'OVERDRIVE / DISTORSIÓN',
      Modulation: 'MODULACIÓN',
      'Delay / Reverb': 'DELAY / REVERB',
      Dynamics: 'DINÁMICA / FILTROS',
      Utility: 'UTILITY / CONMUTACIÓN'
    };
    return labels[effect];
  }

  instrumentLabels(instruments: Instrument[]): string {
    return instruments.map((instrument) => instrument === 'Guitar' ? 'GUITARRA' : 'BAJO').join(' + ');
  }

  addToCart(): void {
    this.cart.add(this.pedal());
    this.added.emit(this.pedal().name);
  }
}
