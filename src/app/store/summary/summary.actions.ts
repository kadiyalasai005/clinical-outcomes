import { createAction, props } from '@ngrx/store';
import { ClinicSummary } from '../models/clinic-outcomes.models';

export const updateSummary = createAction(
  '[Summary] Update Summary',
  props<{ summary: ClinicSummary }>()
);