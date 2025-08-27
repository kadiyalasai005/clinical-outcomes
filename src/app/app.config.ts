import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { uiReducer } from './store/ui/ui.reducer';
import { summaryReducer } from './store/summary/summary.reducer';
import { tirReducer } from './store/tir/tir.reducer';
import { gmiReducer } from './store/gmi/gmi.reducer';
import { ClinicOutcomesEffects } from './store/effects/clinic-outcomes.effects';
import { MockApiInterceptor } from './interceptors/mock-api.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    provideStore({
      ui: uiReducer,
      summary: summaryReducer,
      tir: tirReducer,
      gmi: gmiReducer
    }),
    provideEffects([ClinicOutcomesEffects]),
    provideStoreDevtools({ maxAge: 25 }),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MockApiInterceptor,
      multi: true
    }
  ]
};
