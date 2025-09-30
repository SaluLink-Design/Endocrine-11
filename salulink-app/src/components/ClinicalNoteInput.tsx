import React from 'react';

interface ClinicalNoteInputProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const ClinicalNoteInput: React.FC<ClinicalNoteInputProps> = ({
  value,
  onChange,
  onAnalyze,
  isLoading
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
        <label className="block text-lg font-medium text-gray-900 mb-4">
          Patient Notes:
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter clinical notes here..."
          className="w-full h-40 p-4 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          disabled={isLoading}
        />
        <div className="mt-4 flex justify-end">
          <button
            onClick={onAnalyze}
            disabled={!value.trim() || isLoading}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyse Note'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClinicalNoteInput;
