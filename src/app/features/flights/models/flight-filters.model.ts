export type FlightSortOption = 'recommended' | 'price-asc' | 'price-desc';

export interface FlightFilters {
  query: string;
  airline: string;
  directOnly: boolean;
  sortBy: FlightSortOption;
}