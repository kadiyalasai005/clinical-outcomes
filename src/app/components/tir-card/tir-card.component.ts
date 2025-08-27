import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { selectTirData } from '../../store/tir/tir.selectors';
import { TirData } from '../../store/models/clinic-outcomes.models';

@Component({
  selector: 'app-tir-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tir-card.component.html',
  styleUrls: ['./tir-card.component.scss']
})
export class TirCardComponent implements OnInit {
  tirData$: Observable<TirData | null>;
  chartData: any[] = [];
  showTooltip = false;

  colorScheme = {
    domain: ['#dc2626', '#dc2626', '#16a34a', '#eab308', '#eab308']
  };

  legendBoxes = [
    { startValue: 40, endValue: 54, color: '#dc2626', isDashed: false },
    { startValue: 54, endValue: 70, color: '#dc2626', isDashed: true },
    { startValue: 70, endValue: 180, color: '#16a34a', isDashed: false },
    { startValue: 180, endValue: 240, color: '#eab308', isDashed: true },
    { startValue: 240, endValue: 400, color: '#eab308', isDashed: false }
  ];

  constructor(private store: Store<AppState>) {
    this.tirData$ = this.store.select(selectTirData);
  }

  ngOnInit() {
    this.tirData$.subscribe(data => {
      console.log('TIR data received:', data);
      if (data) {
        this.prepareChartData(data);
      }
    });
  }

  prepareChartData(tirData: TirData) {
    const segments = tirData.segments;
    console.log('Preparing chart data from segments:', segments);
    console.log('Number of segments:', segments.length);
    
    const MIN_HEIGHT_PERCENTAGE = 3;
    let totalAdjustment = 0;
    
    this.chartData = segments.map((segment, index) => {
      let displayValue = segment.percent;
      
      if (segment.percent > 0 && segment.percent < MIN_HEIGHT_PERCENTAGE) {
        const adjustment = MIN_HEIGHT_PERCENTAGE - segment.percent;
        displayValue = MIN_HEIGHT_PERCENTAGE;
        totalAdjustment += adjustment;
        console.log(`Adjusting segment ${segment.band}: ${segment.percent}% -> ${displayValue}%`);
      }
      
      const result = {
        name: segment.band,
        value: displayValue,
        percent: segment.percent,
        color: segment.color || this.getDefaultColor(index),
        isDashed: segment.style === 'dashed',
        labelOffset: 0
      };
      return result;
    });
    
    if (totalAdjustment > 0) {
      const largestSegment = this.chartData.reduce((prev, current) => 
        (current.value > prev.value) ? current : prev
      );
      largestSegment.value = Math.max(0, largestSegment.value - totalAdjustment);
      console.log(`Reduced largest segment ${largestSegment.name} by ${totalAdjustment}% to ${largestSegment.value}%`);
    }
    
    this.adjustLabelPositions();
    
    console.log('Chart data prepared:', this.chartData);
    console.log('Total segments in chartData:', this.chartData.length);
  }
  
  adjustLabelPositions() {
    const minSpacing = 5;
    
    if (this.chartData.length >= 2) {
      const first = this.chartData[0];
      const second = this.chartData[1];
      
      if (first.value <= 2 && second.value <= 2) {
        first.labelOffset = 0;
        second.labelOffset = 12;
      }
    }
    
    for (let i = 2; i < this.chartData.length - 1; i++) {
      const current = this.chartData[i];
      const next = this.chartData[i + 1];
      
      if (current.value < minSpacing && next.value < minSpacing) {
        current.labelOffset = -8;
        next.labelOffset = 8;
      }
    }
  }
  
  getDefaultColor(index: number): string {
    const colors = ['#dc2626', '#dc2626', '#16a34a', '#eab308', '#eab308'];
    return colors[index] || '#gray';
  }

  toggleTooltip() {
    this.showTooltip = !this.showTooltip;
  }
}