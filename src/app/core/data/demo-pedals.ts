import { Pedal } from '../models/pedal.model';

export const DEMO_PEDALS: Pedal[] = [
  {
    id: 'p-001', slug: 'dual-loop-switcher', name: 'Dual Loop Switcher', maker: 'TeslaElectronics',
    effect: 'Utility', instruments: ['Guitar', 'Bass'], voltage: [9, 18], bypass: 'True Bypass',
    currentDrawMa: 24, dimensions: '60 × 112 × 50 mm', price: 129,
    color: '#171717', label: 'LOOP / 01', description: 'Conmutador de dos loops para organizar la cadena de pedales.', featured: true,
    imageUrl: '/img/catalog/1.jpg'
  },
  {
    id: 'p-002', slug: 'ocean-chorus', name: 'Ocean Chorus', maker: 'TeslaElectronics',
    effect: 'Modulation', instruments: ['Guitar', 'Bass'], voltage: [9], bypass: 'Buffered',
    currentDrawMa: 82, dimensions: '66 × 120 × 53 mm', price: 189,
    color: '#1859a8', label: 'OCEAN / 02', description: 'Chorus con controles de profundidad y velocidad.',
    imageUrl: '/img/catalog/2.jpg'
  },
  {
    id: 'p-003', slug: 'clown-muffin', name: 'Clown Muffin', maker: 'TeslaElectronics',
    effect: 'Drive', instruments: ['Bass'], voltage: [9, 18], bypass: 'True Bypass',
    currentDrawMa: 31, dimensions: '60 × 112 × 50 mm', price: 149,
    color: '#239548', label: 'CLOWN / 03', description: 'Fuzz con controles de volumen, tono y ganancia.',
    imageUrl: '/img/catalog/3.jpg'
  },
  {
    id: 'p-004', slug: 'astro-delay-v2', name: 'Astro Delay V2', maker: 'TeslaElectronics',
    effect: 'Delay / Reverb', instruments: ['Guitar', 'Bass'], voltage: [9], bypass: 'True Bypass',
    currentDrawMa: 18, dimensions: '60 × 112 × 50 mm', price: 119,
    color: '#24202a', label: 'ASTRO / 04', description: 'Delay con controles de nivel, repeticiones y tiempo.',
    imageUrl: '/img/catalog/4.jpg'
  },
  {
    id: 'p-005', slug: 'cato-noise-gate', name: 'Cato Noise Gate', maker: 'TeslaElectronics',
    effect: 'Dynamics', instruments: ['Guitar'], voltage: [9], bypass: 'True Bypass',
    currentDrawMa: 12, dimensions: '60 × 112 × 50 mm', price: 99,
    color: '#f0d51a', label: 'CATO / 05', description: 'Noise gate con controles de sensibilidad y umbral.',
    imageUrl: '/img/catalog/5.jpg'
  },
  {
    id: 'p-006', slug: 'monster-compressor-v2', name: 'Monster Compressor V2', maker: 'TeslaElectronics',
    effect: 'Dynamics', instruments: ['Guitar'], voltage: [9, 18], bypass: 'Buffered',
    currentDrawMa: 95, dimensions: '70 × 122 × 55 mm', price: 219,
    color: '#ece6d8', label: 'MONSTER / 06', description: 'Compresor con controles de nivel y sustain.',
    imageUrl: '/img/catalog/6.jpg'
  }
];