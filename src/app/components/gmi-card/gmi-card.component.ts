import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { selectGmiData } from '../../store/gmi/gmi.selectors';
import { GmiData } from '../../store/models/clinic-outcomes.models';

@Component({
  selector: 'app-gmi-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gmi-card.component.html',
  styleUrls: ['./gmi-card.component.scss']
})
export class GmiCardComponent implements OnInit {
  gmiData$: Observable<GmiData | null>;
  chartData: any[] = [];
  averageGmi: number = 0;
  
  customColors = [
    { name: '≤7%', value: '#16a34a' },
    { name: '7–8%', value: '#eab308' },
    { name: '≥8%', value: '#dc2626' }
  ];

  constructor(private store: Store<AppState>) {
    this.gmiData$ = this.store.select(selectGmiData);
  }

  ngOnInit() {
    this.gmiData$.subscribe(data => {
      if (data) {
        this.prepareChartData(data);
      }
    });
  }

  prepareChartData(gmiData: GmiData) {
    this.averageGmi = gmiData.average;
    let cumulativePercent = 0;
    
    this.chartData = gmiData.buckets.map(bucket => {
      const midAngle = this.getMidAngle(cumulativePercent, bucket.percent);
      const labelPos = this.getLabelPosition(midAngle);
      const result = {
        name: bucket.range,
        value: bucket.percent,
        color: bucket.color,
        labelX: labelPos.x,
        labelY: labelPos.y,
        lineStartX: labelPos.lineStartX,
        lineStartY: labelPos.lineStartY,
        lineEndX: labelPos.lineEndX,
        lineEndY: labelPos.lineEndY
      };
      cumulativePercent += bucket.percent;
      return result;
    });
  }

  getPieSegment(startPercent: number, sizePercent: number): string {
    const radius = 95;
    const startAngle = (startPercent / 100) * 2 * Math.PI;
    const endAngle = ((startPercent + sizePercent) / 100) * 2 * Math.PI;
    
    const x1 = Math.cos(startAngle) * radius;
    const y1 = Math.sin(startAngle) * radius;
    const x2 = Math.cos(endAngle) * radius;
    const y2 = Math.sin(endAngle) * radius;
    
    const largeArcFlag = sizePercent > 50 ? 1 : 0;
    
    return `M 0 0 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  }

  getMidAngle(startPercent: number, sizePercent: number): number {
    const startAngle = (startPercent / 100) * 2 * Math.PI;
    const endAngle = ((startPercent + sizePercent) / 100) * 2 * Math.PI;
    return (startAngle + endAngle) / 2;
  }

  getLabelPosition(angle: number): any {
    const radius = 95;
    const lineRadius = 115;
    const labelRadius = 130;
    
    const lineStartX = Math.cos(angle) * radius;
    const lineStartY = Math.sin(angle) * radius;
    
    const lineEndX = Math.cos(angle) * lineRadius;
    const lineEndY = Math.sin(angle) * lineRadius;
    
    const x = Math.cos(angle) * labelRadius;
    const y = Math.sin(angle) * labelRadius;
    
    return {
      x: x + 140,
      y: y + 140,
      lineStartX: lineStartX + 140,
      lineStartY: lineStartY + 140,
      lineEndX: lineEndX + 140,
      lineEndY: lineEndY + 140
    };
  }
}