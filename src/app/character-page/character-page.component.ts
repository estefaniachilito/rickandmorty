import { Component, ChangeDetectionStrategy, DestroyRef } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { BehaviorSubject, combineLatest, of } from 'rxjs';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  startWith,
  switchMap,
} from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Character, CharacterStatus } from '../models/character.model';
import { CharacterService } from '../services/character.service';

type UiState =
  | { kind: 'loading' }
  | { kind: 'empty' }
  | { kind: 'error'; message: string }
  | {
      kind: 'success';
      characters: Character[];
      count: number;
      page: number;
      pages: number;
    };

@Component({
  selector: 'app-character-page',
  imports: [ReactiveFormsModule, AsyncPipe, NgIf, NgFor],
  templateUrl: './character-page.component.html',
  styleUrl: './character-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterPageComponent {
  readonly nameControl = new FormControl('', { nonNullable: true });
  readonly statusControl = new FormControl<CharacterStatus | ''>('', {
    nonNullable: true,
  });

  private readonly page$ = new BehaviorSubject<number>(1);

  private readonly filters$ = combineLatest([
    this.nameControl.valueChanges.pipe(
      startWith(this.nameControl.value),
      debounceTime(300),
      distinctUntilChanged(),
    ),
    this.statusControl.valueChanges.pipe(
      startWith(this.statusControl.value),
      distinctUntilChanged(),
    ),
  ]).pipe(map(([name, status]) => ({ name, status })));

  readonly state$ = combineLatest([this.filters$, this.page$]).pipe(
    switchMap(([filters, page]) =>
      this.characterService
        .getCharacters({ ...filters, page })
        .pipe(
        map(
          (res): UiState => ({
            kind: 'success',
            characters: res.results,
            count: res.info.count,
            page,
            pages: res.info.pages,
          }),
        ),
        startWith({ kind: 'loading' } as const),
        catchError((err) => {
          if (err?.status === 404) return of({ kind: 'empty' } as const);
          return of({
            kind: 'error',
            message: 'No se pudieron cargar los personajes. Intenta nuevamente.',
          } as const);
        }),
      ),
    ),
  );

  readonly statusOptions: Array<{ value: CharacterStatus | ''; label: string }> =
    [
      { value: '', label: 'Todos' },
      { value: 'Alive', label: 'Alive' },
      { value: 'Dead', label: 'Dead' },
      { value: 'unknown', label: 'unknown' },
    ];

  constructor(
    private readonly characterService: CharacterService,
    destroyRef: DestroyRef,
  ) {
    this.filters$
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe(() => this.page$.next(1));
  }

  goToPage(page: number, totalPages: number) {
    const next = Math.min(Math.max(1, Math.trunc(page)), totalPages);
    this.page$.next(next);
  }

  trackById(_: number, c: Character) {
    return c.id;
  }

  trackByValue(_: number, opt: { value: CharacterStatus | ''; label: string }) {
    return opt.value;
  }
}

