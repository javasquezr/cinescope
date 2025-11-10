import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Movie, MovieResponse } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit {
  @Input() movies: Movie[] = [];
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 1;
  @Input() isLoading: boolean = false;

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  /**
   * Navegar a detalle de película
   */
  onMovieClick(movieId: number): void {
    this.router.navigate(['/movie', movieId]);
  }

  /**
   * Toggle favorito
   */
  onFavoriteToggle(movieId: number): void {
    // El servicio ya maneja el toggle
  }

  /**
   * Cambiar página
   */
  onPageChange(page: number): void {
    // Esto se manejará desde el componente padre
  }
}

