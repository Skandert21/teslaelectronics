import { Component, input } from '@angular/core';
import { Pedal } from '../../../core/models/pedal.model';

@Component({
  selector: 'app-pedal-artwork',
  standalone: true,
  template: `
    @if (pedal().imageUrl) {
      <img class="pedal-photo" [src]="pedal().imageUrl" [alt]="pedal().name + ' pedal de efectos'" />
    } @else {
      <div class="pedal-art" [style.--pedal-color]="pedal().color" role="img" [attr.aria-label]="pedal().name + ' ilustración de pedal'">
        <span class="pedal-code">{{ pedal().label }}</span>
        <span class="pedal-brand">{{ pedal().maker }}</span>
        <div class="pedal-controls" aria-hidden="true"><i></i><i></i><i></i></div>
        <span class="pedal-led" aria-hidden="true"></span>
        <span class="pedal-switch" aria-hidden="true"></span>
        <span class="pedal-edge" aria-hidden="true"></span>
      </div>
    }
  `,
  styleUrl: './pedal-artwork.component.scss'
})
export class PedalArtworkComponent {
  readonly pedal = input.required<Pedal>();
}
