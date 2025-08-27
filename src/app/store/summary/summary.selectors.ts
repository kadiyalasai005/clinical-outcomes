import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SummaryState } from './summary.reducer';

export const selectSummaryState = createFeatureSelector<SummaryState>('summary');

export const selectActivePatients = createSelector(
  selectSummaryState,
  (state) => state.activePatients
);

export const selectDateRange = createSelector(
  selectSummaryState,
  (state) => state.dateRange
);

export const selectLastUpdated = createSelector(
  selectSummaryState,
  (state) => state.lastUpdated
);