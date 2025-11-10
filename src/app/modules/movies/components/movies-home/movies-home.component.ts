import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../../../services/movie.service';
import { Movie, MovieResponse } from '../../../models/movie.model';

@Component({
  selector: 'app-movies-home',
  templateUrl: './movies-home.component.html',
  styleUrls: ['./movies-home.component.scss']
})
export class MoviesHomeComponent implements OnInit {
  popularMovies: Movie[] = [];
  topRatedMovies: Movie[] = [];
  searchResults: Movie[] = [];
  currentPage = 1;
  totalPages = 1;
  isLoading = false;
  searchMode = false;
  currentSection = 'popular';

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPopularMovies();
  }

  /**
   * Cargar películas populares
   */
  loadPopularMovies(page: number = 1): void {
    this.isLoading = true;
    this.currentSection = 'popular';
    this.searchMode = false;

    this.movieService.getPopularMovies(page).subscribe({
      next: (response) => {
        this.popularMovies = response.results;
        this.currentPage = response.page;
        this.totalPages = response.total_pages;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar películas:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Cargar películas más valoradas
   */
  loadTopRatedMovies(page: number = 1): void {
    this.isLoading = true;
    this.currentSection = 'top-rated';
    this.searchMode = false;

    this.movieService.getTopRatedMovies(page).subscribe({
      next: (response) => {
        this.topRatedMovies = response.results;
        this.currentPage = response.page;
        this.totalPages = response.total_pages;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar películas:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Manejar resultados de búsqueda
   */
  onSearchResults(results: MovieResponse): void {
    this.searchResults = results.results;
    this.currentPage = results.page;
    this.totalPages = results.total_pages;
    this.searchMode = true;
    this.currentSection = 'search';
  }

  /**
   * Manejar cambio de página
   */
  onPageChange(page: number): void {
    if (this.currentSection === 'popular') {
      this.loadPopularMovies(page);
    } else if (this.currentSection === 'top-rated') {
      this.loadTopRatedMovies(page);
    }
  }

  /**
   * Obtener películas actuales
   */
  getCurrentMovies(): Movie[] {
    if (this.searchMode) {
      return this.searchResults;
    } else if (this.currentSection === 'popular') {
      return this.popularMovies;
    } else {
      return this.topRatedMovies;
    }
  }

  /**
   * Navegar a detalle
   */
  onMovieClick(movieId: number): void {
    this.router.navigate(['/movie', movieId]);
  }
}

