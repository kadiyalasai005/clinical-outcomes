import { createAction, props } from '@ngrx/store';
import { PeriodType } from '../models/clinic-outcomes.models';

export const setPeriod = createAction(
  '[UI] Set Period',
  props<{ period: PeriodType }>()
);