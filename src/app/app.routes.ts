import { Routes } from '@angular/router';
import { Home } from './features/home/pages/home/home';
import { FlightDetail } from './features/flights/pages/flight-detail/flight-detail';
import { Favorites } from './features/favorites/pages/favorites/favorites';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'flights/:id',
    component: FlightDetail
  },
  {
    path: 'favorites',
    component: Favorites
  }
];