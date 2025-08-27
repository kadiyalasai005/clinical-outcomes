import { UiState } from './ui/ui.reducer';
import { SummaryState } from './summary/summary.reducer';
import { TirState } from './tir/tir.reducer';
import { GmiState } from './gmi/gmi.reducer';

export interface AppState {
  ui: UiState;
  summary: SummaryState;
  tir: TirState;
  gmi: GmiState;
}