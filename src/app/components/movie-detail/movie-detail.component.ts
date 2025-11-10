import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { MovieDetail } from '../../models/movie.model';

@Component({
  selector: 'app-movie-detail',
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent implements OnInit {
  movie: MovieDetail | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    const movieId = this.route.snapshot.paramMap.get('id');
    if (movieId) {
      this.loadMovieDetail(+movieId);
    }
  }

  /**
   * Cargar detalle de película
   */
  private loadMovieDetail(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.movieService.getMovieDetail(id).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Error al cargar la película';
        this.isLoading = false;
      }
    });
  }

  /**
   * Toggle favorito
   */
  toggleFavorite(): void {
    if (this.movie) {
      this.movieService.toggleFavorite(this.movie.id);
    }
  }

  /**
   * Verificar si es favorito
   */
  isFavorite(): boolean {
    return this.movie ? this.movieService.isFavorite(this.movie.id) : false;
  }

  /**
   * Obtener URL de imagen
   */
  getImageUrl(path: string | null): string {
    return this.movieService.getImageUrl(path, 'w1280');
  }

  /**
   * Volver atrás
   */
  goBack(): void {
    this.router.navigate(['/']);
  }

  /**
   * Formatear duración
   */
  formatRuntime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }

  /**
   * Formatear fecha
   */
  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Formatear moneda
   */
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  }
}

