import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TirState } from './tir.reducer';

export const selectTirState = createFeatureSelector<TirState>('tir');

export const selectTirData = createSelector(
  selectTirState,
  (state) => state.data
);