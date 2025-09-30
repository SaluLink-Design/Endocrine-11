import React from 'react';
import { useAppState } from './hooks/useAppState';
import Sidebar from './components/Sidebar';
import ClinicalNoteInput from './components/ClinicalNoteInput';
import ICDCodeSelector from './components/ICDCodeSelector';
import TreatmentBasketSelector from './components/TreatmentBasketSelector';
import AuthiLogo from './components/AuthiLogo';
import Disclaimer from './components/Disclaimer';
import { pdfExportService } from './services/pdfExport';

function App() {
  const {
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
  } = useAppState();

  const handleExport = async () => {
    try {
      const claimDocument = generateClaimDocument();
      await pdfExportService.generateClaimPDF(claimDocument);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleNewConversation = () => {
    resetApp();
  };

  const handleClearConversations = () => {
    resetApp();
  };

  const handleToggleTheme = () => {
    // Theme toggle functionality can be implemented here
    console.log('Theme toggle clicked');
  };

  const handleAccount = () => {
    console.log('Account clicked');
  };

  const handleUpdates = () => {
    console.log('Updates clicked');
  };

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 'input':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
            <AuthiLogo />
            <ClinicalNoteInput
              value={state.clinicalNote}
              onChange={updateClinicalNote}
              onAnalyze={analyzeNote}
              isLoading={state.isLoading}
            />
            <div className="mt-8">
              <Disclaimer />
            </div>
          </div>
        );

      case 'confirmation':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
            <div className="mb-8 text-center">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                Condition Detected: {state.analysisResult?.condition}
              </h2>
              <p className="text-gray-600">
                Confidence: {state.analysisResult?.confidence.toFixed(1)}%
              </p>
            </div>
            
            {state.analysisResult && (
              <ICDCodeSelector
                icdCodes={state.analysisResult.icdCodes}
                selectedCodes={state.selectedICDCodes}
                onSelectionChange={updateSelectedICDCodes}
                onConfirm={confirmICDCodes}
              />
            )}
          </div>
        );

      case 'treatment_selection':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
            <div className="mb-8 text-center">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                Treatment Selection
              </h2>
              <p className="text-gray-600">
                Select procedures for {state.analysisResult?.condition}
              </p>
            </div>
            
            {state.analysisResult && (
              <TreatmentBasketSelector
                diagnosticBasket={state.analysisResult.diagnosticBasket}
                ongoingBasket={state.analysisResult.ongoingManagementBasket}
                selectedDiagnosticProcedures={state.selectedDiagnosticProcedures}
                selectedOngoingProcedures={state.selectedOngoingProcedures}
                onDiagnosticSelectionChange={updateSelectedDiagnosticProcedures}
                onOngoingSelectionChange={updateSelectedOngoingProcedures}
                onExport={handleExport}
              />
            )}
          </div>
        );

      case 'evidence_upload':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
            <div className="mb-8 text-center">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                Evidence Upload Complete
              </h2>
              <p className="text-gray-600">
                Your PMB claim document is ready for export
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-4 md:p-8 shadow-lg max-w-2xl w-full mx-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Claim Document Ready
                </h3>
                <p className="text-gray-600 mb-6">
                  All required information has been collected and validated. 
                  Your PMB-compliant claim document is ready for export.
                </p>
                <button
                  onClick={handleExport}
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-medium"
                >
                  Export to PDF
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button className="bg-white p-2 rounded-lg shadow-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          onNewConversation={handleNewConversation}
          onClearConversations={handleClearConversations}
          onToggleTheme={handleToggleTheme}
          onAccount={handleAccount}
          onUpdates={handleUpdates}
          onLogout={handleLogout}
        />
      </div>
      
      <div className="flex-1 overflow-y-auto lg:ml-0">
        {state.error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 m-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{state.error}</p>
              </div>
              <div className="ml-auto pl-3">
                <div className="-mx-1.5 -my-1.5">
                  <button
                    onClick={clearError}
                    className="inline-flex bg-red-50 rounded-md p-1.5 text-red-500 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-red-50 focus:ring-red-600"
                  >
                    <span className="sr-only">Dismiss</span>
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {renderCurrentStep()}
      </div>
    </div>
  );
}

export default App;