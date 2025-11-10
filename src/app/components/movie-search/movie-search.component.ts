import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { MovieService } from '../../services/movie.service';
import { MovieResponse } from '../../models/movie.model';

@Component({
  selector: 'app-movie-search',
  templateUrl: './movie-search.component.html',
  styleUrls: ['./movie-search.component.scss']
})
export class MovieSearchComponent implements OnInit {
  @Output() searchResults = new EventEmitter<MovieResponse>();
  @Output() searchLoading = new EventEmitter<boolean>();

  searchControl = new FormControl('');
  isLoading = false;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(query => {
        if (query && query.length > 2) {
          this.isLoading = true;
          this.searchLoading.emit(true);
          return this.movieService.searchMovies({ query, page: 1 });
        } else {
          this.isLoading = false;
          this.searchLoading.emit(false);
          return [];
        }
      })
    ).subscribe({
      next: (results) => {
        if (results) {
          this.searchResults.emit(results);
        }
        this.isLoading = false;
        this.searchLoading.emit(false);
      },
      error: (error) => {
        console.error('Error en búsqueda:', error);
        this.isLoading = false;
        this.searchLoading.emit(false);
      }
    });
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }
}

