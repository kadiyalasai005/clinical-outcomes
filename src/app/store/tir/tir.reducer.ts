import { createReducer, on } from '@ngrx/store';
import { loadTirDataSuccess } from './tir.actions';
import { TirData } from '../models/clinic-outcomes.models';

export interface TirState {
  data: TirData | null;
  loading: boolean;
  error: any;
}

export const initialState: TirState = {
  data: null,
  loading: false,
  error: null
};

export const tirReducer = createReducer(
  initialState,
  on(loadTirDataSuccess, (state, { data }) => ({
    ...state,
    data,
    loading: false,
    error: null
  }))
);