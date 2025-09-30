import { useState, useCallback } from 'react';
import { AppState, AnalysisResult, ICDCode, Procedure, ClaimDocument } from '../types';
import { clinicalBERTService } from '../services/clinicalBERT';
import { authiService } from '../services/authi';

export const useAppState = () => {
  const [state, setState] = useState<AppState>({
    currentStep: 'input',
    clinicalNote: '',
    analysisResult: null,
    selectedICDCodes: [],
    selectedDiagnosticProcedures: [],
    selectedOngoingProcedures: [],
    isLoading: false,
    error: null
  });

  const analyzeNote = useCallback(async () => {
    if (!state.clinicalNote.trim()) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Step 1: ClinicalBERT analysis
      const bertResult = await clinicalBERTService.analyzeClinicalNote(state.clinicalNote);
      
      if (!bertResult.condition) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: 'No supported condition detected in the clinical note. Please ensure the note contains information about one of the five supported conditions.'
        }));
        return;
      }

      // Step 2: Authi 1.0 analysis
      const authiResult = await authiService.matchConditionToICDAndTreatment(bertResult.condition);

      const analysisResult: AnalysisResult = {
        condition: bertResult.condition,
        confidence: bertResult.confidence,
        icdCodes: authiResult.condition.icdCodes,
        diagnosticBasket: authiResult.diagnosticBasket,
        ongoingManagementBasket: authiResult.ongoingManagementBasket
      };

      setState(prev => ({
        ...prev,
        analysisResult,
        currentStep: 'confirmation',
        isLoading: false
      }));

    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'An error occurred during analysis'
      }));
    }
  }, [state.clinicalNote]);

  const confirmICDCodes = useCallback(async () => {
    if (!state.analysisResult || state.selectedICDCodes.length === 0) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const validation = await authiService.validateICDCodes(
        state.analysisResult.condition,
        state.selectedICDCodes
      );

      if (!validation.isValid) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: validation.issues.join('; ')
        }));
        return;
      }

      setState(prev => ({
        ...prev,
        currentStep: 'treatment_selection',
        isLoading: false
      }));

    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'An error occurred during validation'
      }));
    }
  }, [state.analysisResult, state.selectedICDCodes]);

  const confirmTreatmentSelection = useCallback(async () => {
    if (!state.analysisResult) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const validation = await authiService.validateTreatmentSelection(
        state.analysisResult.condition,
        state.selectedDiagnosticProcedures,
        state.selectedOngoingProcedures
      );

      if (!validation.isCompliant) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: validation.issues.join('; ')
        }));
        return;
      }

      setState(prev => ({
        ...prev,
        currentStep: 'evidence_upload',
        isLoading: false
      }));

    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'An error occurred during validation'
      }));
    }
  }, [state.analysisResult, state.selectedDiagnosticProcedures, state.selectedOngoingProcedures]);

  const generateClaimDocument = useCallback((): ClaimDocument => {
    if (!state.analysisResult) {
      throw new Error('No analysis result available');
    }

    return {
      originalNote: {
        text: state.clinicalNote,
        timestamp: new Date()
      },
      confirmedCondition: state.analysisResult.condition,
      selectedICDCodes: state.selectedICDCodes,
      selectedDiagnosticProcedures: state.selectedDiagnosticProcedures,
      selectedOngoingProcedures: state.selectedOngoingProcedures,
      timestamp: new Date()
    };
  }, [state.clinicalNote, state.analysisResult, state.selectedICDCodes, state.selectedDiagnosticProcedures, state.selectedOngoingProcedures]);

  const resetApp = useCallback(() => {
    setState({
      currentStep: 'input',
      clinicalNote: '',
      analysisResult: null,
      selectedICDCodes: [],
      selectedDiagnosticProcedures: [],
      selectedOngoingProcedures: [],
      isLoading: false,
      error: null
    });
  }, []);

  const updateClinicalNote = useCallback((note: string) => {
    setState(prev => ({ ...prev, clinicalNote: note }));
  }, []);

  const updateSelectedICDCodes = useCallback((codes: ICDCode[]) => {
    setState(prev => ({ ...prev, selectedICDCodes: codes }));
  }, []);

  const updateSelectedDiagnosticProcedures = useCallback((procedures: Procedure[]) => {
    setState(prev => ({ ...prev, selectedDiagnosticProcedures: procedures }));
  }, []);

  const updateSelectedOngoingProcedures = useCallback((procedures: Procedure[]) => {
    setState(prev => ({ ...prev, selectedOngoingProcedures: procedures }));
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    state,
    analyzeNote,
    confirmICDCodes,
    confirmTreatmentSelection,
    generateClaimDocument,
    resetApp,
    updateClinicalNote,
    updateSelectedICDCodes,
    updateSelectedDiagnosticProcedures,
    updateSelectedOngoingProcedures,
    clearError
  };
};
