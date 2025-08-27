export interface TirSegment {
  band: string;
  percent: number;
  style?: string;
  color?: string;
}

export interface TirData {
  segments: TirSegment[];
  legendBreakpointsMgDl: number[];
  tooltipText?: string;
}

export interface GmiBucket {
  range: string;
  percent: number;
  color: string;
}

export interface GmiData {
  average: number;
  buckets: GmiBucket[];
}

export interface DateRange {
  start: string;
  end: string;
}

export interface ClinicSummary {
  activePatients: number;
  dateRange: DateRange;
  lastUpdated: string;
}

export interface TirApiResponse {
  period: number;
  activePatients: number;
  dateRange: DateRange;
  lastUpdated: string;
  tir: TirData;
}

export interface GmiApiResponse {
  period: number;
  gmi: GmiData;
}

export type PeriodType = 30 | 60 | 90;