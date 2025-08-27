import { createReducer, on } from '@ngrx/store';
import { loadGmiDataSuccess } from './gmi.actions';
import { GmiData } from '../models/clinic-outcomes.models';

export interface GmiState {
  data: GmiData | null;
  loading: boolean;
  error: any;
}

export const initialState: GmiState = {
  data: null,
  loading: false,
  error: null
};

export const gmiReducer = createReducer(
  initialState,
  on(loadGmiDataSuccess, (state, { data }) => ({
    ...state,
    data,
    loading: false,
    error: null
  }))
);