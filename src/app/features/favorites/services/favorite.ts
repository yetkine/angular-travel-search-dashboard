import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private storageKey = 'favoriteFlightIds';

  getFavoriteIds(): number[] {
    const rawValue = localStorage.getItem(this.storageKey);

    if (!rawValue) {
      return [];
    }

    try {
      return JSON.parse(rawValue) as number[];
    } catch {
      return [];
    }
  }

  isFavorite(flightId: number): boolean {
    return this.getFavoriteIds().includes(flightId);
  }

  addFavorite(flightId: number): void {
    const favoriteIds = this.getFavoriteIds();

    if (!favoriteIds.includes(flightId)) {
      favoriteIds.push(flightId);
      this.saveFavoriteIds(favoriteIds);
    }
  }

  removeFavorite(flightId: number): void {
    const updatedFavoriteIds = this
      .getFavoriteIds()
      .filter((id) => id !== flightId);

    this.saveFavoriteIds(updatedFavoriteIds);
  }

  toggleFavorite(flightId: number): void {
    if (this.isFavorite(flightId)) {
      this.removeFavorite(flightId);
    } else {
      this.addFavorite(flightId);
    }
  }

  private saveFavoriteIds(favoriteIds: number[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(favoriteIds));
  }
}