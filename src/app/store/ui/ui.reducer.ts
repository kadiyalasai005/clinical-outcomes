import { createReducer, on } from '@ngrx/store';
import { setPeriod } from './ui.actions';
import { PeriodType } from '../models/clinic-outcomes.models';

export interface UiState {
  period: PeriodType;
}

export const initialState: UiState = {
  period: 30
};

export const uiReducer = createReducer(
  initialState,
  on(setPeriod, (state, { period }) => ({ ...state, period }))
);