import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Flight } from '../../models/flight.model';

@Component({
  selector: 'app-flight-card',
  imports: [RouterLink],
  templateUrl: './flight-card.html',
  styleUrl: './flight-card.scss'
})
export class FlightCard {
  @Input({ required: true }) flight!: Flight;
}