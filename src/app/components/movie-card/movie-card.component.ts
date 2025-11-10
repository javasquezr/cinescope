import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  @Output() favoriteToggle = new EventEmitter<number>();
  @Output() movieClick = new EventEmitter<number>();

  constructor(private movieService: MovieService) {}

  /**
   * Obtener URL de imagen del poster
   */
  getPosterUrl(): string {
    return this.movieService.getImageUrl(this.movie.poster_path);
  }

  /**
   * Verificar si es favorito
   */
  isFavorite(): boolean {
    return this.movieService.isFavorite(this.movie.id);
  }

  /**
   * Toggle favorito
   */
  onFavoriteToggle(event: Event): void {
    event.stopPropagation();
    this.movieService.toggleFavorite(this.movie.id);
    this.favoriteToggle.emit(this.movie.id);
  }

  /**
   * Click en la película
   */
  onMovieClick(): void {
    this.movieClick.emit(this.movie.id);
  }

  /**
   * Formatear fecha
   */
  getReleaseYear(): string {
    if (this.movie.release_date) {
      return new Date(this.movie.release_date).getFullYear().toString();
    }
    return 'N/A';
  }

  /**
   * Obtener rating en porcentaje
   */
  getRatingPercent(): number {
    return (this.movie.vote_average / 10) * 100;
  }
}

