import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
} from '@angular/router';
import { MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS } from '@angular/material/button-toggle';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';

import { routes } from './app.routes';
import { migrateProgressToIds } from '@core/progress/progress-migration';
import { reloadOnChunkError } from '@core/router/chunk-reload';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Angular Material is the component library; theme and compact sizes live in material-theme.scss.
    // Segmented controls: the selected segment is shown by its fill, not a checkmark
    {
      provide: MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS,
      useValue: { hideSingleSelectionIndicator: true, hideMultipleSelectionIndicator: true },
    },
    // Outlined fields without reserved hint/error space below them
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'outline', subscriptSizing: 'dynamic' },
    },
    // Saved progress used to be keyed by question text; convert it to ids before any screen reads it
    provideAppInitializer(() => migrateProgressToIds()),
    provideRouter(
      routes,
      // Route params / query params (e.g. :systemId, ?section=) bind to component inputs
      withComponentInputBinding(),
      // Scroll to top on navigation, restore position on browser back/forward
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      // A page chunk from an older build can't load (tab open across a deploy): load it fresh
      withNavigationErrorHandler(reloadOnChunkError),
    ),
  ],
};
