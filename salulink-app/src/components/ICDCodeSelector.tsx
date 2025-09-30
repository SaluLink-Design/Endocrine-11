import React from 'react';
import { ICDCode } from '../types';

interface ICDCodeSelectorProps {
  icdCodes: ICDCode[];
  selectedCodes: ICDCode[];
  onSelectionChange: (codes: ICDCode[]) => void;
  onConfirm: () => void;
}

const ICDCodeSelector: React.FC<ICDCodeSelectorProps> = ({
  icdCodes,
  selectedCodes,
  onSelectionChange,
  onConfirm
}) => {
  const handleCodeToggle = (code: ICDCode) => {
    const isSelected = selectedCodes.some(selected => selected.code === code.code);
    
    if (isSelected) {
      onSelectionChange(selectedCodes.filter(selected => selected.code !== code.code));
    } else {
      onSelectionChange([...selectedCodes, code]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">ICD-CODE Match</h3>
        
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {icdCodes.map((code, index) => {
            const isSelected = selectedCodes.some(selected => selected.code === code.code);
            
            return (
              <div
                key={code.code}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleCodeToggle(code)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                    isSelected
                      ? 'border-primary-500 bg-primary-500'
                      : 'border-gray-300'
                  }`}>
                    {isSelected && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{code.code}</div>
                    <div className="text-sm text-gray-600 mt-1">{code.description}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {selectedCodes.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-600 mb-3">
              Selected {selectedCodes.length} ICD-10 code{selectedCodes.length !== 1 ? 's' : ''}:
            </div>
            <div className="space-y-2">
              {selectedCodes.map((code) => (
                <div key={code.code} className="text-sm bg-gray-50 p-2 rounded">
                  <span className="font-medium">{code.code}</span> - {code.description}
                </div>
              ))}
            </div>
            <button
              onClick={onConfirm}
              className="mt-4 w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Confirm Selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ICDCodeSelector;
