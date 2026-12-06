export type EffectType = 'Drive' | 'Modulation' | 'Delay / Reverb' | 'Dynamics' | 'Utility';
export type Instrument = 'Guitar' | 'Bass';
export type BypassType = 'True Bypass' | 'Buffered';

export interface PedalAudioSample {
  label: string;
  src: string;
}

export interface Pedal {
  id: string;
  slug: string;
  name: string;
  maker: string;
  effect: EffectType;
  instruments: Instrument[];
  voltage: number[];
  bypass: BypassType;
  currentDrawMa: number;
  dimensions: string;
  polarity?: string;
  price: number;
  color: string;
  label: string;
  description: string;
  featured?: boolean;
  audioSamples?: PedalAudioSample[];
  imageUrl?: string;
}

export interface PedalFilters {
  effect: EffectType | 'All';
  instrument: Instrument | 'All';
  voltage: number | 'All';
  bypass: BypassType | 'All';
  query: string;
}
