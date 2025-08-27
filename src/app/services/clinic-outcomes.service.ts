import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { PeriodType, TirApiResponse, GmiApiResponse } from '../store/models/clinic-outcomes.models';

@Injectable({
  providedIn: 'root'
})
export class ClinicOutcomesService {
  constructor(private http: HttpClient) {}

  getTirData(period: PeriodType): Observable<TirApiResponse> {
    return this.http.get<TirApiResponse>(`/api/tir?period=${period}`);
  }

  getGmiData(period: PeriodType): Observable<GmiApiResponse> {
    return this.http.get<GmiApiResponse>(`/api/gmi?period=${period}`);
  }
}