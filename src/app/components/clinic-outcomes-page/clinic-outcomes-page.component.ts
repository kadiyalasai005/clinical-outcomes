import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { setPeriod } from '../../store/ui/ui.actions';
import { selectPeriod } from '../../store/ui/ui.selectors';
import { selectActivePatients, selectDateRange, selectLastUpdated } from '../../store/summary/summary.selectors';
import { PeriodSelectorComponent } from '../period-selector/period-selector.component';
import { TirCardComponent } from '../tir-card/tir-card.component';
import { GmiCardComponent } from '../gmi-card/gmi-card.component';
import { PeriodType } from '../../store/models/clinic-outcomes.models';

@Component({
  selector: 'app-clinic-outcomes-page',
  standalone: true,
  imports: [CommonModule, PeriodSelectorComponent, TirCardComponent, GmiCardComponent],
  templateUrl: './clinic-outcomes-page.component.html',
  styleUrls: ['./clinic-outcomes-page.component.scss']
})
export class ClinicOutcomesPageComponent implements OnInit {
  period$: Observable<PeriodType>;
  activePatients$: Observable<number>;
  dateRange$: Observable<{ start: string; end: string }>;
  lastUpdated$: Observable<string>;

  constructor(private store: Store<AppState>) {
    this.period$ = this.store.select(selectPeriod);
    this.activePatients$ = this.store.select(selectActivePatients);
    this.dateRange$ = this.store.select(selectDateRange);
    this.lastUpdated$ = this.store.select(selectLastUpdated);
  }

  ngOnInit() {
    this.store.dispatch(setPeriod({ period: 30 }));
  }

  onPeriodChange(period: PeriodType) {
    this.store.dispatch(setPeriod({ period }));
  }

  onPrint() {
    window.print();
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric'
    });
  }

  formatDateTime(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric'
    }) + ', ' + date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }
}