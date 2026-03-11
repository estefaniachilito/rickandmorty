import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CharacterApiResponse, CharacterStatus } from '../models/character.model';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private readonly baseUrl = 'https://rickandmortyapi.com/api/character';

  constructor(private readonly http: HttpClient) {}

  getCharacters(options?: {
    name?: string;
    status?: CharacterStatus | '';
    page?: number;
  }): Observable<CharacterApiResponse> {
    let params = new HttpParams();

    const name = options?.name?.trim();
    if (name) params = params.set('name', name);

    const status = options?.status?.trim();
    if (status) params = params.set('status', status);

    if (options?.page) params = params.set('page', options.page);

    return this.http.get<CharacterApiResponse>(this.baseUrl, { params });
  }
}

