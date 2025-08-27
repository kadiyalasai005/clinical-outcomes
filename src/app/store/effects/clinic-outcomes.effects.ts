import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of, forkJoin } from 'rxjs';
import { ClinicOutcomesService } from '../../services/clinic-outcomes.service';
import { setPeriod } from '../ui/ui.actions';
import { loadTirDataSuccess, loadTirDataFailure } from '../tir/tir.actions';
import { loadGmiDataSuccess, loadGmiDataFailure } from '../gmi/gmi.actions';
import { updateSummary } from '../summary/summary.actions';
import { AppState } from '../app.state';

@Injectable()
export class ClinicOutcomesEffects {
  private actions$ = inject(Actions);
  private store = inject(Store<AppState>);
  private clinicService = inject(ClinicOutcomesService);

  loadData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(setPeriod),
      switchMap((action) =>
        forkJoin({
          tir: this.clinicService.getTirData(action.period),
          gmi: this.clinicService.getGmiData(action.period)
        }).pipe(
          switchMap(({ tir, gmi }) => [
            loadTirDataSuccess({ data: tir.tir }),
            loadGmiDataSuccess({ data: gmi.gmi }),
            updateSummary({
              summary: {
                activePatients: tir.activePatients,
                dateRange: tir.dateRange,
                lastUpdated: tir.lastUpdated
              }
            })
          ]),
          catchError((error) =>
            of(
              loadTirDataFailure({ error }),
              loadGmiDataFailure({ error })
            )
          )
        )
      )
    )
  );
}