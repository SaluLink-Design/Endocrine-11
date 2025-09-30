// Core data types for the SaluLink application

export interface Condition {
  name: string;
  icdCodes: ICDCode[];
}

export interface ICDCode {
  code: string;
  description: string;
}

export interface TreatmentBasket {
  type: 'diagnostic' | 'ongoing_management';
  procedures: Procedure[];
}

export interface Procedure {
  description: string;
  code: string | string[];
  coveredCount: number;
  evidence?: File[];
}

export interface ClinicalNote {
  text: string;
  timestamp: Date;
}

export interface AnalysisResult {
  condition: string;
  confidence: number;
  icdCodes: ICDCode[];
  diagnosticBasket: TreatmentBasket;
  ongoingManagementBasket: TreatmentBasket;
}

export interface ClaimDocument {
  originalNote: ClinicalNote;
  confirmedCondition: string;
  selectedICDCodes: ICDCode[];
  selectedDiagnosticProcedures: Procedure[];
  selectedOngoingProcedures: Procedure[];
  timestamp: Date;
}

export interface AppState {
  currentStep: 'input' | 'analysis' | 'confirmation' | 'treatment_selection' | 'evidence_upload' | 'export';
  clinicalNote: string;
  analysisResult: AnalysisResult | null;
  selectedICDCodes: ICDCode[];
  selectedDiagnosticProcedures: Procedure[];
  selectedOngoingProcedures: Procedure[];
  isLoading: boolean;
  error: string | null;
}

// Constants for the five supported conditions
export const SUPPORTED_CONDITIONS = [
  "Addison's disease",
  "Diabetes insipidus", 
  "Diabetes mellitus type 1",
  "Diabetes mellitus type 2",
  "Hypothyroidism"
] as const;

export type SupportedCondition = typeof SUPPORTED_CONDITIONS[number];
