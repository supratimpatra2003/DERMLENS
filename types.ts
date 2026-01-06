
export interface AnalysisStep {
  role: 'user' | 'assistant';
  content: string;
}

export interface PredictionResult {
  condition: string;
  confidence: number;
  description: string;
  recommendations: string[];
  severity: 'low' | 'medium' | 'high';
}

export interface UserProfile {
  name: string;
  age: string;
  phone: string;
  weight: string;
  bloodGroup: string;
}

export interface MedicalHistory {
  pastIssues: string;
  treatments: string;
  allergies: string;
}

export interface Specialist {
  name: string;
  uri: string;
  address?: string;
}

export type AppStage = 'home' | 'login' | 'history' | 'upload' | 'chat' | 'result';
