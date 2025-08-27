import { createAction, props } from '@ngrx/store';
import { GmiData } from '../models/clinic-outcomes.models';

export const loadGmiData = createAction('[GMI] Load GMI Data');

export const loadGmiDataSuccess = createAction(
  '[GMI] Load GMI Data Success',
  props<{ data: GmiData }>()
);

export const loadGmiDataFailure = createAction(
  '[GMI] Load GMI Data Failure',
  props<{ error: any }>()
);