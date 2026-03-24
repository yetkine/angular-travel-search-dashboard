import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FlightCard } from '../../../flights/components/flight-card/flight-card';
import { Flight } from '../../../flights/models/flight.model';
import { FlightService } from '../../../flights/services/flight';
import { FavoriteService } from '../../services/favorite';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink, FlightCard],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss'
})
export class Favorites {
  favoriteFlights: Flight[] = [];

  constructor(
    private favoriteService: FavoriteService,
    private flightService: FlightService
  ) {
    this.loadFavoriteFlights();
  }

  private loadFavoriteFlights(): void {
    const favoriteIds = this.favoriteService.getFavoriteIds();

    this.flightService.getFlightsByIds(favoriteIds).subscribe((flights) => {
      this.favoriteFlights = flights;
    });
  }
}