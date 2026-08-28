import { withResource } from '@angular-architects/ngrx-toolkit';
import { signalStore, withState, withProps } from '@ngrx/signals';
import { inject } from '@angular/core';
import { Endpoints } from './endpoints';
import { rxResource } from '@angular/core/rxjs-interop';

export const BasicStore = signalStore(
  { providedIn: 'root' },
  withProps(() => ({
    endpoints: inject(Endpoints),
  })),
  withResource(
    (store) => {
      return {
        basicResponse: rxResource({
          stream: () => store.endpoints.getBasicResponse(),
          defaultValue: '',
        }),
      };
    },
    { errorHandling: 'previous value' },
  ),
);
