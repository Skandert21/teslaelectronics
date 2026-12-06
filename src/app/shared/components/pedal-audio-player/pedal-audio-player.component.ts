import { Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PedalAudioSample } from '../../../core/models/pedal.model';

@Component({
  selector: 'app-pedal-audio-player',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pedal-audio-player.component.html',
  styleUrl: './pedal-audio-player.component.scss'
})
export class PedalAudioPlayerComponent {
  readonly samples = input<PedalAudioSample[]>([]);
  readonly selectedIndex = signal(0);
  readonly currentTime = signal(0);
  readonly duration = signal(0);
  readonly isPlaying = signal(false);
  readonly selectedSample = computed(() => this.samples().at(this.selectedIndex()));
  readonly canPlay = computed(() => Boolean(this.selectedSample()?.src));
  private readonly audio = viewChild<ElementRef<HTMLAudioElement>>('audioElement');

  selectSample(index: number): void {
    this.audio()?.nativeElement.pause();
    this.selectedIndex.set(index);
    this.currentTime.set(0);
    this.duration.set(0);
    this.isPlaying.set(false);
  }

  togglePlayback(): void {
    const audio = this.audio()?.nativeElement;
    if (!audio || !this.selectedSample()?.src) return;
    if (audio.paused) {
      void audio.play().catch(() => this.isPlaying.set(false));
    } else {
      audio.pause();
    }
  }

  updateProgress(): void {
    const audio = this.audio()?.nativeElement;
    if (!audio) return;
    this.currentTime.set(audio.currentTime);
    this.duration.set(Number.isFinite(audio.duration) ? audio.duration : 0);
  }

  seek(value: number): void {
    const audio = this.audio()?.nativeElement;
    if (!audio || !this.selectedSample()?.src) return;
    audio.currentTime = value;
    this.currentTime.set(value);
  }

  formatTime(seconds: number): string {
    const safeSeconds = Math.floor(seconds || 0);
    return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, '0')}`;
  }
}