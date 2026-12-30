import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Character, CreateCharacterRequest } from '../models/character.model';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/characters`;

  /** Actual character in memory (null = does not exist or not yet loaded) */
  readonly character = signal<Character | null>(null);

  /** Requests my character. If the API responds with 404, it returns null instead of an error. */
  loadMine(): Observable<Character | null> {
    return this.http.get<Character>(`${this.url}/me`).pipe(
      catchError((err: HttpErrorResponse) =>
        err.status === 404 ? of(null) : throwError(() => err)
      ),
      tap(c => this.character.set(c))
    );
  }

  create(req: CreateCharacterRequest): Observable<Character> {
    return this.http.post<Character>(this.url, req).pipe(
      tap(c => this.character.set(c))
    );
  }
}