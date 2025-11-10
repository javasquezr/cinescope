import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Movie, MovieDetail, MovieResponse, MovieSearchParams } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiKey = 'demo_key'; // Reemplazar con tu API key
  private apiUrl = 'https://api.themoviedb.org/3';
  private imageUrl = 'https://image.tmdb.org/t/p/w500';
  private favoritesSubject = new BehaviorSubject<number[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadFavorites();
  }

  /**
   * Obtener películas populares
   */
  getPopularMovies(page: number = 1): Observable<MovieResponse> {
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', 'es-ES')
      .set('page', page.toString());

    return this.http.get<MovieResponse>(`${this.apiUrl}/movie/popular`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtener películas más valoradas
   */
  getTopRatedMovies(page: number = 1): Observable<MovieResponse> {
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', 'es-ES')
      .set('page', page.toString());

    return this.http.get<MovieResponse>(`${this.apiUrl}/movie/top_rated`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Buscar películas
   */
  searchMovies(params: MovieSearchParams): Observable<MovieResponse> {
    const httpParams = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', 'es-ES')
      .set('query', params.query)
      .set('page', (params.page || 1).toString());

    return this.http.get<MovieResponse>(`${this.apiUrl}/search/movie`, { params: httpParams }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtener detalle de película
   */
  getMovieDetail(id: number): Observable<MovieDetail> {
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', 'es-ES');

    return this.http.get<MovieDetail>(`${this.apiUrl}/movie/${id}`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtener URL de imagen
   */
  getImageUrl(path: string | null, size: string = 'w500'): string {
    if (!path) {
      return 'https://via.placeholder.com/500x750?text=No+Image';
    }
    return `https://image.tmdb.org/t/p/${size}${path}`;
  }

  /**
   * Agregar a favoritos
   */
  addToFavorites(movieId: number): void {
    const favorites = this.favoritesSubject.value;
    if (!favorites.includes(movieId)) {
      const updated = [...favorites, movieId];
      this.favoritesSubject.next(updated);
      this.saveFavorites(updated);
    }
  }

  /**
   * Eliminar de favoritos
   */
  removeFromFavorites(movieId: number): void {
    const favorites = this.favoritesSubject.value;
    const updated = favorites.filter(id => id !== movieId);
    this.favoritesSubject.next(updated);
    this.saveFavorites(updated);
  }

  /**
   * Verificar si es favorito
   */
  isFavorite(movieId: number): boolean {
    return this.favoritesSubject.value.includes(movieId);
  }

  /**
   * Toggle favorito
   */
  toggleFavorite(movieId: number): void {
    if (this.isFavorite(movieId)) {
      this.removeFromFavorites(movieId);
    } else {
      this.addToFavorites(movieId);
    }
  }

  /**
   * Cargar favoritos desde LocalStorage
   */
  private loadFavorites(): void {
    const stored = localStorage.getItem('cinescope_favorites');
    if (stored) {
      try {
        const favorites = JSON.parse(stored);
        this.favoritesSubject.next(favorites);
      } catch (error) {
        console.error('Error al cargar favoritos:', error);
      }
    }
  }

  /**
   * Guardar favoritos en LocalStorage
   */
  private saveFavorites(favorites: number[]): void {
    try {
      localStorage.setItem('cinescope_favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Error al guardar favoritos:', error);
    }
  }

  /**
   * Manejo de errores
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocurrió un error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      switch (error.status) {
        case 404:
          errorMessage = 'Recurso no encontrado';
          break;
        case 401:
          errorMessage = 'API key inválida';
          break;
        case 429:
          errorMessage = 'Demasiadas solicitudes. Intenta más tarde';
          break;
        default:
          errorMessage = `Error: ${error.status} - ${error.message}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}

