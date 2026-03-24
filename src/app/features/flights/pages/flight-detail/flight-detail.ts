import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FavoriteService } from '../../../favorites/services/favorite';
import { Flight } from '../../models/flight.model';
import { FlightService } from '../../services/flight';

@Component({
  selector: 'app-flight-detail',
  imports: [RouterLink],
  templateUrl: './flight-detail.html',
  styleUrl: './flight-detail.scss'
})
export class FlightDetail {
  flight?: Flight;
  flightId = 0;
  isFavorite = false;

  constructor(
    private route: ActivatedRoute,
    private flightService: FlightService,
    private favoriteService: FavoriteService
  ) {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.flightId = Number(idParam);

    if (!Number.isNaN(this.flightId)) {
      this.flightService.getFlightById(this.flightId).subscribe((flight) => {
        this.flight = flight;
      });

      this.isFavorite = this.favoriteService.isFavorite(this.flightId);
    }
  }

  toggleFavorite(): void {
    if (!this.flight) {
      return;
    }

    this.favoriteService.toggleFavorite(this.flight.id);
    this.isFavorite = this.favoriteService.isFavorite(this.flight.id);
  }
}