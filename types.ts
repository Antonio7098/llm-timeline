
export type AccessType = 'Proprietary' | 'Open Weights' | 'Research';
export type ModelOrigin = 'Western' | 'Chinese';

export interface ModelData {
  id: string;
  name: string;
  family: string;
  origin: ModelOrigin;
  releaseDate: string; // ISO format
  parametersB: number | null; // Billions (null if unknown/proprietary)
  contextWindow: number; // Tokens
  accessType: AccessType;
  usp: string;
  description: string;
  performanceScore: number; // 0-100 metric
  isEstimated?: boolean; // True if parameter counts are industry estimates
}
