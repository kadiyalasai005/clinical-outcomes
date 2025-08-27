import { createAction, props } from '@ngrx/store';
import { TirData } from '../models/clinic-outcomes.models';

export const loadTirData = createAction('[TIR] Load TIR Data');

export const loadTirDataSuccess = createAction(
  '[TIR] Load TIR Data Success',
  props<{ data: TirData }>()
);

export const loadTirDataFailure = createAction(
  '[TIR] Load TIR Data Failure',
  props<{ error: any }>()
);