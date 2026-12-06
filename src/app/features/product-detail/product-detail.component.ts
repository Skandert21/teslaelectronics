import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Pedal } from '../../core/models/pedal.model';
import { CartService } from '../../core/services/cart.service';
import { PedalService } from '../../core/services/pedal.service';
import { PedalAudioPlayerComponent } from '../../shared/components/pedal-audio-player/pedal-audio-player.component';
import { PedalArtworkComponent } from '../../shared/components/pedal-artwork/pedal-artwork.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, PedalArtworkComponent, PedalAudioPlayerComponent, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly pedalService = inject(PedalService);
  private readonly cart = inject(CartService);
  readonly pedal = signal<Pedal | undefined>(undefined);
  readonly state = signal<'loading' | 'error' | 'ready'>('loading');
  readonly added = signal(false);

  async ngOnInit(): Promise<void> {
    try {
      const slug = this.route.snapshot.paramMap.get('slug') ?? '';
      const pedal = await firstValueFrom(this.pedalService.getBySlug(slug));
      if (!pedal) throw new Error('Pedal not found');
      this.pedal.set(pedal);
      this.state.set('ready');
    } catch {
      this.state.set('error');
    }
  }

  addToCart(): void {
    const pedal = this.pedal();
    if (!pedal) return;
    this.cart.add(pedal);
    this.added.set(true);
  }
}
