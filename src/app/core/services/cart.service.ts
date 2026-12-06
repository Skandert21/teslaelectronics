import { computed, Injectable, signal } from '@angular/core';
import { CartLine } from '../models/cart.model';
import { Pedal } from '../models/pedal.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly mutableLines = signal<CartLine[]>([]);
  private confirmationVersion = 0;
  private confirmationTimer: ReturnType<typeof setTimeout> | undefined;
  readonly lines = this.mutableLines.asReadonly();
  readonly addConfirmation = signal<{ pedalName: string; version: number } | null>(null);
  readonly itemCount = computed(() => this.mutableLines().reduce((sum, line) => sum + line.quantity, 0));
  readonly subtotal = computed(() => this.mutableLines().reduce((sum, line) => sum + line.pedal.price * line.quantity, 0));
  readonly total = computed(() => this.subtotal());

  add(pedal: Pedal): void {
    this.mutableLines.update((lines) => {
      const existing = lines.find((line) => line.pedal.id === pedal.id);
      return existing
        ? lines.map((line) => line.pedal.id === pedal.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...lines, { pedal, quantity: 1 }];
    });

    const confirmation = { pedalName: pedal.name, version: ++this.confirmationVersion };
    this.addConfirmation.set(confirmation);
    clearTimeout(this.confirmationTimer);
    this.confirmationTimer = setTimeout(() => {
      if (this.addConfirmation()?.version === confirmation.version) {
        this.addConfirmation.set(null);
      }
    }, 2600);
  }

  dismissAddConfirmation(): void {
    clearTimeout(this.confirmationTimer);
    this.addConfirmation.set(null);
  }

  remove(pedalId: string): void {
    this.mutableLines.update((lines) => lines.filter((line) => line.pedal.id !== pedalId));
  }

  setQuantity(pedalId: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(pedalId);
      return;
    }
    this.mutableLines.update((lines) => lines.map((line) =>
      line.pedal.id === pedalId ? { ...line, quantity: Math.floor(quantity) } : line
    ));
  }

  clear(): void {
    this.mutableLines.set([]);
  }
}
