import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeriodType } from '../../store/models/clinic-outcomes.models';

@Component({
  selector: 'app-period-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './period-selector.component.html',
  styleUrls: ['./period-selector.component.scss']
})
export class PeriodSelectorComponent {
  @Input() selectedPeriod: PeriodType | null = 30;
  @Output() periodChange = new EventEmitter<PeriodType>();

  periods: { value: PeriodType; label: string }[] = [
    { value: 30, label: '30 days' },
    { value: 60, label: '60 days' },
    { value: 90, label: '90 days' }
  ];

  onPeriodSelect(period: PeriodType) {
    this.periodChange.emit(period);
  }
}