import { createFeatureSelector, createSelector } from '@ngrx/store';
import { GmiState } from './gmi.reducer';

export const selectGmiState = createFeatureSelector<GmiState>('gmi');

export const selectGmiData = createSelector(
  selectGmiState,
  (state) => state.data
);