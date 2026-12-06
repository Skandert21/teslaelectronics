import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { DEMO_PEDALS } from '../data/demo-pedals';
import { Pedal, PedalFilters } from '../models/pedal.model';

const PEDALS_API_URL = '';

@Injectable({ providedIn: 'root' })
export class PedalService {
  private readonly http = inject(HttpClient);

  getAll(filters?: Partial<PedalFilters>): Observable<Pedal[]> {
    if (PEDALS_API_URL) {
      return this.http.get<Pedal[]>(PEDALS_API_URL, { params: this.toParams(filters) });
    }

    return of(DEMO_PEDALS).pipe(map((pedals: Pedal[]) => this.applyFilters(pedals, filters)));
  }

  getBySlug(slug: string): Observable<Pedal | undefined> {
    if (PEDALS_API_URL) {
      return this.http.get<Pedal>(`${PEDALS_API_URL}/${encodeURIComponent(slug)}`);
    }
    return of(DEMO_PEDALS.find((pedal) => pedal.slug === slug));
  }

  filterBySpecs(filters: Partial<PedalFilters>): Observable<Pedal[]> {
    return this.getAll(filters);
  }

  private toParams(filters?: Partial<PedalFilters>): HttpParams {
    let params = new HttpParams();
    if (filters?.effect && filters.effect !== 'All') params = params.set('effect', filters.effect);
    if (filters?.instrument && filters.instrument !== 'All') params = params.set('instrument', filters.instrument);
    if (filters?.voltage && filters.voltage !== 'All') params = params.set('voltage', filters.voltage);
    if (filters?.bypass && filters.bypass !== 'All') params = params.set('bypass', filters.bypass);
    if (filters?.query?.trim()) params = params.set('q', filters.query.trim());
    return params;
  }

  private applyFilters(pedals: Pedal[], filters?: Partial<PedalFilters>): Pedal[] {
    const query = filters?.query?.trim().toLowerCase();
    return pedals.filter((pedal) =>
      (!filters?.effect || filters.effect === 'All' || pedal.effect === filters.effect) &&
      (!filters?.instrument || filters.instrument === 'All' || pedal.instruments.includes(filters.instrument)) &&
      (!filters?.voltage || filters.voltage === 'All' || pedal.voltage.includes(filters.voltage)) &&
      (!filters?.bypass || filters.bypass === 'All' || pedal.bypass === filters.bypass) &&
      (!query || `${pedal.name} ${pedal.maker} ${pedal.effect}`.toLowerCase().includes(query))
    );
  }
}
