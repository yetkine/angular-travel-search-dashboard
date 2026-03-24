import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { FlightFilters } from '../models/flight-filters.model';
import { Flight } from '../models/flight.model';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private flights$: Observable<Flight[]>;

  constructor(private http: HttpClient) {
    this.flights$ = this.http
      .get<Flight[]>('/flights.json')
      .pipe(shareReplay(1));
  }

  getFlights(): Observable<Flight[]> {
    return this.flights$;
  }

  getUniqueAirlines(): Observable<string[]> {
    return this.flights$.pipe(
      map((flights) => [...new Set(flights.map((flight) => flight.airline))].sort())
    );
  }

  filterFlights(filters: FlightFilters): Observable<Flight[]> {
    return this.flights$.pipe(
      map((flights) => {
        const normalizedQuery = filters.query.trim().toLowerCase();

        let results = [...flights];

        if (normalizedQuery) {
          results = results.filter((flight) =>
            flight.to.toLowerCase().includes(normalizedQuery) ||
            flight.airline.toLowerCase().includes(normalizedQuery)
          );
        }

        if (filters.airline) {
          results = results.filter((flight) => flight.airline === filters.airline);
        }

        if (filters.directOnly) {
          results = results.filter((flight) => flight.stops === 0);
        }

        if (filters.sortBy === 'price-asc') {
          results.sort((a, b) => a.price - b.price);
        }

        if (filters.sortBy === 'price-desc') {
          results.sort((a, b) => b.price - a.price);
        }

        return results;
      })
    );
  }

  getDirectFlights(): Observable<Flight[]> {
    return this.flights$.pipe(
      map((flights) => flights.filter((flight) => flight.stops === 0))
    );
  }

  getFlightById(id: number): Observable<Flight | undefined> {
    return this.flights$.pipe(
      map((flights) => flights.find((flight) => flight.id === id))
    );
  }

  getFlightsByIds(ids: number[]): Observable<Flight[]> {
    return this.flights$.pipe(
      map((flights) => flights.filter((flight) => ids.includes(flight.id)))
    );
  }
}