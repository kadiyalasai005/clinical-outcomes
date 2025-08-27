import { createReducer, on } from '@ngrx/store';
import { updateSummary } from './summary.actions';
import { ClinicSummary } from '../models/clinic-outcomes.models';

export interface SummaryState extends ClinicSummary {}

export const initialState: SummaryState = {
  activePatients: 0,
  dateRange: { start: '', end: '' },
  lastUpdated: ''
};

export const summaryReducer = createReducer(
  initialState,
  on(updateSummary, (state, { summary }) => ({ ...state, ...summary }))
);