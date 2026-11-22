import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatFormField, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import type { Level } from '@features/questions/question';

export interface FilterCounts {
  all: number;
  prepared: number;
  starred: number;
  unprepared: number;
}

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatFormField,
    MatInput,
    MatPrefix,
    MatSuffix,
  ],
  template: `
    <div class="hdr">
      <!-- Row 1: Search -->
      <mat-form-field class="search-box">
        <i matPrefix class="ti ti-search search-icon"></i>
        <input
          #search
          matInput
          type="search"
          class="search-input"
          placeholder="Search questions…"
          aria-label="Search questions"
          [value]="query()"
          (input)="searchChange.emit(search.value)"
        />
        <kbd matSuffix class="search-kbd" aria-hidden="true">/</kbd>
      </mat-form-field>

      <!-- Row 2: all filters in one place, then Mock Me -->
      <div class="flex-wrap-gap">
        <!-- Level -->
        <mat-button-toggle-group
          class="filter-strip"
          aria-label="Question level"
          [class.filter-strip--applied]="level() !== 'all'"
          [value]="level()"
          (change)="levelChange.emit($event.value)"
        >
          @for (l of levels; track l.id) {
            <mat-button-toggle [value]="l.id" [title]="l.hint">{{ l.label }}</mat-button-toggle>
          }
        </mat-button-toggle-group>

        <!-- Status -->
        <mat-button-toggle-group
          class="filter-strip"
          aria-label="Question status"
          [class.filter-strip--applied]="activeFilter() !== 'all'"
          [value]="activeFilter()"
          (change)="filterChange.emit($event.value)"
        >
          @for (f of filters; track f.id) {
            <mat-button-toggle [value]="f.id">
              @if (f.icon) {
                <i [class]="'ti filter-icon ' + f.icon" [style.color]="f.color"></i>
              }
              {{ f.label }}
              <span class="filter-count">{{ counts()[f.id] }}</span>
            </mat-button-toggle>
          }
        </mat-button-toggle-group>

        <!-- Mock Me -->
        <button matButton="filled" type="button" class="btn-mock" (click)="randomChallenge.emit()">
          <i matButtonIcon class="ti ti-dice-5"></i>
          Mock Me
        </button>
      </div>
    </div>
  `,
  styleUrl: './header.css',
})
export class Header {
  activeFilter = input<string>('all');
  counts = input<FilterCounts>({ all: 0, prepared: 0, starred: 0, unprepared: 0 });
  level = input<'all' | Level>('all');
  /** Current search text, so clearing it elsewhere (the filter bar) empties the box too. */
  query = input('');

  /** Core = fundamentals; Senior = internals, trade-offs, design and production scenarios. */
  readonly levels: { id: 'all' | Level; label: string; hint: string }[] = [
    { id: 'all', label: 'All levels', hint: 'Show every question' },
    { id: 'core', label: 'Core', hint: 'Fundamentals every candidate is expected to know' },
    {
      id: 'senior',
      label: 'Senior',
      hint: 'Internals, trade-offs, design and production scenarios',
    },
  ];

  readonly filters: { id: keyof FilterCounts; label: string; icon: string; color: string }[] = [
    { id: 'all', label: 'All', icon: '', color: '' },
    {
      id: 'prepared',
      label: 'Mastered',
      icon: 'ti-circle-check',
      color: 'var(--color-success-light)',
    },
    { id: 'starred', label: 'Starred', icon: 'ti-star', color: 'var(--color-warning-light)' },
    {
      id: 'unprepared',
      label: 'Unprepared',
      icon: 'ti-circle',
      color: 'var(--color-text-subtle)',
    },
  ];

  searchChange = output<string>();
  filterChange = output<string>();
  randomChallenge = output<void>();
  levelChange = output<'all' | Level>();
}
