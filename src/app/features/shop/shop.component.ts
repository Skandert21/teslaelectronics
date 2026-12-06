import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { BypassType, EffectType, Instrument, Pedal, PedalFilters } from '../../core/models/pedal.model';
import { PedalService } from '../../core/services/pedal.service';
import { PedalCardComponent } from './components/pedal-card/pedal-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [FormsModule, PedalCardComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss'
})
export class ShopComponent implements OnInit {
  private readonly pedalService = inject(PedalService);
  readonly state = signal<'loading' | 'error' | 'ready'>('loading');
  readonly allPedals = signal<Pedal[]>([]);
  readonly notice = signal('');
  readonly filters = signal<PedalFilters>({ effect: 'All', instrument: 'All', voltage: 'All', bypass: 'All', query: '' });
  readonly effects: Array<{ value: EffectType | 'All'; label: string }> = [
    { value: 'All', label: 'TODOS LOS EFECTOS' },
    { value: 'Drive', label: 'OVERDRIVE / DISTORTION' },
    { value: 'Modulation', label: 'MODULATION' },
    { value: 'Delay / Reverb', label: 'DELAY / REVERB' },
    { value: 'Dynamics', label: 'DYNAMICS / FILTERS' },
    { value: 'Utility', label: 'CONMUTACIÓN / UTILIDAD' }
  ];
  readonly instruments: Array<{ value: Instrument | 'All'; label: string }> = [
    { value: 'All', label: 'GUITARRA + BAJO' },
    { value: 'Guitar', label: 'GUITARRA ELÉCTRICA' },
    { value: 'Bass', label: 'BAJO ELÉCTRICO' }
  ];
  readonly voltages: Array<{ value: number | 'All'; label: string }> = [
    { value: 'All', label: 'CUALQUIER VOLTAJE' },
    { value: 9, label: '9V DC' },
    { value: 18, label: '18V DC' }
  ];
  readonly bypassTypes: Array<{ value: BypassType | 'All'; label: string }> = [
    { value: 'All', label: 'CUALQUIER CIRCUITO' },
    { value: 'True Bypass', label: 'TRUE BYPASS' },
    { value: 'Buffered', label: 'BUFFERED' }
  ];
  readonly pedals = computed(() => {
    const filters = this.filters();
    const query = filters.query.trim().toLowerCase();
    return this.allPedals().filter((pedal) =>
      (filters.effect === 'All' || pedal.effect === filters.effect) &&
      (filters.instrument === 'All' || pedal.instruments.includes(filters.instrument)) &&
      (filters.voltage === 'All' || pedal.voltage.includes(filters.voltage)) &&
      (filters.bypass === 'All' || pedal.bypass === filters.bypass) &&
      (!query || `${pedal.name} ${pedal.maker} ${pedal.effect}`.toLowerCase().includes(query))
    );
  });

  async ngOnInit(): Promise<void> {
    try {
      this.allPedals.set(await firstValueFrom(this.pedalService.getAll()));
      this.state.set('ready');
    } catch {
      this.state.set('error');
    }
  }

  updateFilter<K extends keyof PedalFilters>(key: K, value: PedalFilters[K]): void {
    this.filters.update((filters) => ({ ...filters, [key]: value }));
  }

  announceAdded(name: string): void {
    this.notice.set(`${name} añadido a la bolsa`);
    setTimeout(() => this.notice.set(''), 2600);
  }

  clearFilters(): void {
    this.filters.set({ effect: 'All', instrument: 'All', voltage: 'All', bypass: 'All', query: '' });
  }
}
