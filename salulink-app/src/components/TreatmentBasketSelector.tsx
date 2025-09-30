import React, { useState } from 'react';
import { TreatmentBasket, Procedure } from '../types';
import { useDropzone } from 'react-dropzone';

interface TreatmentBasketSelectorProps {
  diagnosticBasket: TreatmentBasket;
  ongoingBasket: TreatmentBasket;
  selectedDiagnosticProcedures: Procedure[];
  selectedOngoingProcedures: Procedure[];
  onDiagnosticSelectionChange: (procedures: Procedure[]) => void;
  onOngoingSelectionChange: (procedures: Procedure[]) => void;
  onExport: () => void;
}

const TreatmentBasketSelector: React.FC<TreatmentBasketSelectorProps> = ({
  diagnosticBasket,
  ongoingBasket,
  selectedDiagnosticProcedures,
  selectedOngoingProcedures,
  onDiagnosticSelectionChange,
  onOngoingSelectionChange,
  onExport
}) => {
  const [activeTab, setActiveTab] = useState<'diagnostic' | 'ongoing'>('diagnostic');

  const handleProcedureToggle = (procedure: Procedure, type: 'diagnostic' | 'ongoing') => {
    const currentSelection = type === 'diagnostic' ? selectedDiagnosticProcedures : selectedOngoingProcedures;
    const onSelectionChange = type === 'diagnostic' ? onDiagnosticSelectionChange : onOngoingSelectionChange;
    
    const isSelected = currentSelection.some(selected => 
      selected.description === procedure.description && selected.code === procedure.code
    );
    
    if (isSelected) {
      onSelectionChange(currentSelection.filter(selected => 
        !(selected.description === procedure.description && selected.code === procedure.code)
      ));
    } else {
      onSelectionChange([...currentSelection, { ...procedure, evidence: [] }]);
    }
  };

  const handleFileUpload = (procedure: Procedure, files: File[], type: 'diagnostic' | 'ongoing') => {
    const currentSelection = type === 'diagnostic' ? selectedDiagnosticProcedures : selectedOngoingProcedures;
    const onSelectionChange = type === 'diagnostic' ? onDiagnosticSelectionChange : onOngoingSelectionChange;
    
    const updatedSelection = currentSelection.map(selected => {
      if (selected.description === procedure.description && selected.code === procedure.code) {
        return { ...selected, evidence: [...(selected.evidence || []), ...files] };
      }
      return selected;
    });
    
    onSelectionChange(updatedSelection);
  };

  const ProcedureCard: React.FC<{ procedure: Procedure; type: 'diagnostic' | 'ongoing' }> = ({ procedure, type }) => {
    const currentSelection = type === 'diagnostic' ? selectedDiagnosticProcedures : selectedOngoingProcedures;
    const isSelected = currentSelection.some(selected => 
      selected.description === procedure.description && selected.code === procedure.code
    );
    
    const selectedProcedure = currentSelection.find(selected => 
      selected.description === procedure.description && selected.code === procedure.code
    );

    const { getRootProps, getInputProps } = useDropzone({
      onDrop: (files) => handleFileUpload(procedure, files, type),
      accept: {
        'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
        'application/pdf': ['.pdf'],
        'text/*': ['.txt', '.doc', '.docx']
      },
      multiple: true
    });

    return (
      <div className={`p-4 rounded-xl border-2 transition-all ${
        isSelected
          ? 'border-primary-500 bg-primary-50'
          : 'border-gray-200 hover:border-gray-300'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 cursor-pointer ${
            isSelected
              ? 'border-primary-500 bg-primary-500'
              : 'border-gray-300'
          }`}
          onClick={() => handleProcedureToggle(procedure, type)}
          >
            {isSelected && (
              <div className="w-2 h-2 bg-white rounded-full" />
            )}
          </div>
          <div className="flex-1">
            <div className="font-medium text-gray-900">{procedure.description}</div>
            <div className="text-sm text-gray-600 mt-1">
              Code: {Array.isArray(procedure.code) ? procedure.code.join(' or ') : procedure.code}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              Covered: {procedure.coveredCount} per year
            </div>
            
            {isSelected && (
              <div className="mt-3">
                <div className="text-sm font-medium text-gray-700 mb-2">Upload Evidence:</div>
                <div
                  {...getRootProps()}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-3 text-center cursor-pointer hover:border-primary-500 transition-colors"
                >
                  <input {...getInputProps()} />
                  <div className="text-sm text-gray-600">
                    Click to upload or drag and drop files
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Images, PDFs, or documents
                  </div>
                </div>
                
                {selectedProcedure?.evidence && selectedProcedure.evidence.length > 0 && (
                  <div className="mt-2">
                    <div className="text-xs text-gray-600 mb-1">Uploaded files:</div>
                    {selectedProcedure.evidence.map((file, index) => (
                      <div key={index} className="text-xs text-gray-500 bg-gray-100 p-1 rounded">
                        {file.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg">
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`px-4 py-2 font-medium text-sm ${
              activeTab === 'diagnostic'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Diagnostic Basket
          </button>
          <button
            onClick={() => setActiveTab('ongoing')}
            className={`px-4 py-2 font-medium text-sm ${
              activeTab === 'ongoing'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Ongoing Management Basket
          </button>
        </div>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          {activeTab === 'diagnostic' ? (
            diagnosticBasket.procedures.map((procedure, index) => (
              <ProcedureCard key={index} procedure={procedure} type="diagnostic" />
            ))
          ) : (
            ongoingBasket.procedures.map((procedure, index) => (
              <ProcedureCard key={index} procedure={procedure} type="ongoing" />
            ))
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Selected {selectedDiagnosticProcedures.length + selectedOngoingProcedures.length} procedures
            </div>
            <button
              onClick={onExport}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Export to PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentBasketSelector;
