import { CurrencyPipe } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEMO_PEDALS } from '../../core/data/demo-pedals';
import { CartService } from '../../core/services/cart.service';
import { Pedal } from '../../core/models/pedal.model';
import { PedalArtworkComponent } from '../../shared/components/pedal-artwork/pedal-artwork.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CurrencyPipe, PedalArtworkComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly featured = DEMO_PEDALS.slice(0, 3);
  readonly heroPedals: Pedal[] = ['p-001', 'p-002', 'p-003']
    .map((pedalId) => DEMO_PEDALS.find((pedal) => pedal.id === pedalId))
    .filter((pedal): pedal is Pedal => pedal !== undefined);
  readonly activeHeroIndex = signal(0);
  readonly heroPedal = computed(() => this.heroPedals[this.activeHeroIndex()]);
  readonly heroCounter = computed(() => `${String(this.activeHeroIndex() + 1).padStart(2, '0')} / ${String(this.heroPedals.length).padStart(2, '0')}`);
  readonly prefersReducedMotion = signal(false);
  private readonly cart = inject(CartService);
  private readonly destroyRef = inject(DestroyRef);
  private rotationTimer: number | undefined;
  private pointerPaused = false;
  private focusPaused = false;

  constructor() {
    this.destroyRef.onDestroy(() => this.stopHeroRotation());
    afterNextRender(() => {
      this.prefersReducedMotion.set(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.startHeroRotation();
    });
  }

  showHeroPedal(index: number): void {
    const cardCount = this.heroPedals.length;
    if (cardCount === 0) return;
    this.activeHeroIndex.set((index + cardCount) % cardCount);
  }

  pauseHeroForPointer(): void {
    this.pointerPaused = true;
    this.startHeroRotation();
  }

  resumeHeroForPointer(): void {
    this.pointerPaused = false;
    this.startHeroRotation();
  }

  pauseHeroForFocus(): void {
    this.focusPaused = true;
    this.startHeroRotation();
  }

  resumeHeroAfterFocus(event: FocusEvent): void {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && (event.currentTarget as HTMLElement).contains(nextTarget)) return;
    this.focusPaused = false;
    this.startHeroRotation();
  }

  heroInstrumentLabel(): string {
    return this.heroPedal().instruments
      .map((instrument) => instrument === 'Guitar' ? 'GUITARRA' : 'BAJO')
      .join(' / ');
  }

  addFeatured(pedal: Pedal): void {
    this.cart.add(pedal);
  }

  private startHeroRotation(): void {
    this.stopHeroRotation();
    if (this.prefersReducedMotion() || this.pointerPaused || this.focusPaused) return;
    this.rotationTimer = window.setInterval(() => {
      this.showHeroPedal(this.activeHeroIndex() + 1);
    }, 6000);
  }

  private stopHeroRotation(): void {
    if (this.rotationTimer === undefined) return;
    window.clearInterval(this.rotationTimer);
    this.rotationTimer = undefined;
  }
}
