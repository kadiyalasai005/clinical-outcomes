import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { TirApiResponse, GmiApiResponse } from '../store/models/clinic-outcomes.models';

@Injectable()
export class MockApiInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const urlParts = req.url.split('?');
    const endpoint = urlParts[0];
    const params = new URLSearchParams(urlParts[1]);
    const period = Number(params.get('period')) || 30;

    if (endpoint === '/api/tir') {
      return of(new HttpResponse({
        status: 200,
        body: this.getTirMockData(period)
      })).pipe(delay(300));
    }

    if (endpoint === '/api/gmi') {
      return of(new HttpResponse({
        status: 200,
        body: this.getGmiMockData(period)
      })).pipe(delay(300));
    }

    return next.handle(req);
  }

  private getTirMockData(period: number): TirApiResponse {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - period);
    
    const lastUpdated = new Date();
    lastUpdated.setMinutes(lastUpdated.getMinutes() - 15);

    let segments;
    if (period === 30) {
      segments = [
        { band: '<54', percent: 2, color: '#dc2626' },
        { band: '54-70', percent: 1, color: '#dc2626', style: 'dashed' },
        { band: '70-180', percent: 72, color: '#16a34a' },
        { band: '180-240', percent: 15, color: '#eab308', style: 'dashed' },
        { band: '>240', percent: 10, color: '#eab308' }
      ];
    } else if (period === 60) {
      segments = [
        { band: '<54', percent: 3, color: '#dc2626' },
        { band: '54-70', percent: 2, color: '#dc2626', style: 'dashed' },
        { band: '70-180', percent: 70, color: '#16a34a' },
        { band: '180-240', percent: 18, color: '#eab308', style: 'dashed' },
        { band: '>240', percent: 7, color: '#eab308' }
      ];
    } else {
      segments = [
        { band: '<54', percent: 1, color: '#dc2626' },
        { band: '54-70', percent: 2, color: '#dc2626', style: 'dashed' },
        { band: '70-180', percent: 75, color: '#16a34a' },
        { band: '180-240', percent: 14, color: '#eab308', style: 'dashed' },
        { band: '>240', percent: 8, color: '#eab308' }
      ];
    }

    return {
      period,
      activePatients: period === 30 ? 120 : period === 60 ? 218 : 342,
      dateRange: {
        start: startDate.toISOString(),
        end: endDate.toISOString()
      },
      lastUpdated: lastUpdated.toISOString(),
      tir: {
        segments,
        legendBreakpointsMgDl: [40, 54, 70, 180, 240, 400],
        tooltipText: 'Based on standard of care ranges for Time in range.'
      }
    };
  }

  private getGmiMockData(period: number): GmiApiResponse {
    let average: number;
    let buckets: any[];
    
    if (period === 30) {
      average = 6.7;
      buckets = [
        { range: '≤7%', percent: 72, color: '#16a34a' },
        { range: '7–8%', percent: 23, color: '#eab308' },
        { range: '≥8%', percent: 5, color: '#dc2626' }
      ];
    } else if (period === 60) {
      average = 6.9;
      buckets = [
        { range: '≤7%', percent: 65, color: '#16a34a' },
        { range: '7–8%', percent: 27, color: '#eab308' },
        { range: '≥8%', percent: 8, color: '#dc2626' }
      ];
    } else {
      average = 7.1;
      buckets = [
        { range: '≤7%', percent: 58, color: '#16a34a' },
        { range: '7–8%', percent: 30, color: '#eab308' },
        { range: '≥8%', percent: 12, color: '#dc2626' }
      ];
    }
    
    return {
      period,
      gmi: {
        average,
        buckets
      }
    };
  }
}