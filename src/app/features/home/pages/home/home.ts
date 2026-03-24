import { ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Subject,
  Subscription,
  debounceTime,
  distinctUntilChanged,
  map
} from 'rxjs';
import { FlightCard } from '../../../flights/components/flight-card/flight-card';
import {
  FlightFilters,
  FlightSortOption
} from '../../../flights/models/flight-filters.model';
import { Flight } from '../../../flights/models/flight.model';
import { FlightService } from '../../../flights/services/flight';

@Component({
  selector: 'app-home',
  imports: [FormsModule, FlightCard],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnDestroy {
  pageTitle = 'Find your next trip';
  searchQuery = '';
  searchStatus = 'Canlı arama için bir destinasyon yaz.';
  searchCount = 0;
  lastSearchedDestination = 'Henüz arama yok';
  activeSearchQuery = '';
  hasSearched = false;

  selectedAirline = '';
  directOnly = false;
  sortBy: FlightSortOption = 'recommended';

  flights: Flight[] = [];
  filteredFlights: Flight[] = [];
  airlines: string[] = [];

  private subscriptions = new Subscription();
  private searchSubject = new Subject<string>();

  constructor(
    private cdr: ChangeDetectorRef,
    private flightService: FlightService
  ) {
    const flightsSub = this.flightService.getFlights().subscribe((flights) => {
      this.flights = flights;
      this.cdr.detectChanges();
    });

    const airlinesSub = this.flightService.getUniqueAirlines().subscribe((airlines) => {
      this.airlines = airlines;
      this.cdr.detectChanges();
    });

    const searchSub = this.searchSubject
      .pipe(
        map((query) => query.trim()),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe((query) => {
        this.runSearch(query);
      });

    this.subscriptions.add(flightsSub);
    this.subscriptions.add(airlinesSub);
    this.subscriptions.add(searchSub);
  }

  onSearchQueryChange(query: string) {
    this.searchStatus = query
      ? `"${query}" aranıyor...`
      : 'Canlı arama için bir destinasyon yaz.';
    this.searchSubject.next(query);
  }

  onFilterChange() {
    this.runSearch(this.searchQuery.trim());
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedAirline = '';
    this.directOnly = false;
    this.sortBy = 'recommended';
    this.activeSearchQuery = '';
    this.lastSearchedDestination = 'Henüz arama yok';
    this.hasSearched = false;
    this.filteredFlights = [];
    this.searchStatus = 'Canlı arama için bir destinasyon yaz.';
    this.cdr.detectChanges();
  }

  private runSearch(query: string) {
    this.activeSearchQuery = query;

    const filters: FlightFilters = {
      query,
      airline: this.selectedAirline,
      directOnly: this.directOnly,
      sortBy: this.sortBy
    };

    const hasAnyFilter =
      !!query ||
      !!this.selectedAirline ||
      this.directOnly ||
      this.sortBy !== 'recommended';

    if (!hasAnyFilter) {
      this.hasSearched = false;
      this.filteredFlights = [];
      this.searchStatus = 'Canlı arama için bir destinasyon yaz.';
      this.cdr.detectChanges();
      return;
    }

    const filterSub = this.flightService.filterFlights(filters).subscribe((flights) => {
      this.searchCount++;
      this.hasSearched = true;
      this.lastSearchedDestination = query || 'Metinsiz filtre kullanıldı';
      this.filteredFlights = flights;

      if (this.filteredFlights.length > 0) {
        this.searchStatus = `${this.filteredFlights.length} uçuş bulundu. Toplam filtreleme: ${this.searchCount}`;
      } else {
        this.searchStatus = 'Seçilen filtrelere uygun uçuş bulunamadı.';
      }

      this.cdr.detectChanges();
    });

    this.subscriptions.add(filterSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}