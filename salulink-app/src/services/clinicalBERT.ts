import { SUPPORTED_CONDITIONS, SupportedCondition } from '../types';

// Mock ClinicalBERT implementation
// In a real implementation, this would connect to a ClinicalBERT model
export class ClinicalBERTService {
  private static instance: ClinicalBERTService;

  public static getInstance(): ClinicalBERTService {
    if (!ClinicalBERTService.instance) {
      ClinicalBERTService.instance = new ClinicalBERTService();
    }
    return ClinicalBERTService.instance;
  }

  /**
   * Analyzes clinical notes to detect one of the five supported conditions
   * @param clinicalNote The clinical note text to analyze
   * @returns Promise with the detected condition and confidence score
   */
  async analyzeClinicalNote(clinicalNote: string): Promise<{
    condition: SupportedCondition | null;
    confidence: number;
    keywords: string[];
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Convert to lowercase for analysis
    const note = clinicalNote.toLowerCase();

    // Define keywords for each condition
    const conditionKeywords = {
      "Addison's disease": [
        'addison', 'adrenal insufficiency', 'adrenocortical', 'cortisol', 'aldosterone',
        'hyperpigmentation', 'hypotension', 'fatigue', 'weight loss', 'nausea', 'vomiting',
        'salt craving', 'postural hypotension', 'adrenal crisis'
      ],
      "Diabetes insipidus": [
        'diabetes insipidus', 'polyuria', 'polydipsia', 'vasopressin', 'adh', 'antidiuretic',
        'urine output', 'dehydration', 'hypernatremia', 'thirst', 'nocturia'
      ],
      "Diabetes mellitus type 1": [
        'type 1 diabetes', 'insulin dependent', 'diabetic ketoacidosis', 'dka', 'autoimmune',
        'pancreatic beta cells', 'juvenile diabetes', 'insulin therapy', 'blood glucose',
        'hyperglycemia', 'ketones', 'weight loss', 'polyuria', 'polydipsia'
      ],
      "Diabetes mellitus type 2": [
        'type 2 diabetes', 'non-insulin dependent', 'niddm', 'insulin resistance',
        'metabolic syndrome', 'obesity', 'family history', 'hba1c', 'oral hypoglycemic',
        'metformin', 'glucose intolerance', 'prediabetes'
      ],
      "Hypothyroidism": [
        'hypothyroidism', 'underactive thyroid', 'tsh', 'thyroid stimulating hormone',
        't4', 'thyroxine', 'fatigue', 'weight gain', 'cold intolerance', 'constipation',
        'dry skin', 'hair loss', 'depression', 'myxedema', 'goiter'
      ]
    };

    // Calculate confidence scores for each condition
    const scores: Array<{ condition: SupportedCondition; score: number; keywords: string[] }> = [];

    for (const [condition, keywords] of Object.entries(conditionKeywords)) {
      const matchedKeywords = keywords.filter(keyword => 
        note.includes(keyword.toLowerCase())
      );
      
      const score = matchedKeywords.length / keywords.length;
      
      if (matchedKeywords.length > 0) {
        scores.push({
          condition: condition as SupportedCondition,
          score,
          keywords: matchedKeywords
        });
      }
    }

    // Sort by confidence score (highest first)
    scores.sort((a, b) => b.score - a.score);

    // Return the condition with the highest confidence if above threshold
    const threshold = 0.1; // 10% keyword match threshold
    if (scores.length > 0 && scores[0].score >= threshold) {
      return {
        condition: scores[0].condition,
        confidence: Math.min(scores[0].score * 100, 95), // Cap at 95% for realism
        keywords: scores[0].keywords
      };
    }

    // No condition detected
    return {
      condition: null,
      confidence: 0,
      keywords: []
    };
  }

  /**
   * Get detailed analysis of the clinical note
   * @param clinicalNote The clinical note text
   * @param detectedCondition The condition detected by the initial analysis
   * @returns Detailed analysis with relevant medical terms and symptoms
   */
  async getDetailedAnalysis(
    clinicalNote: string, 
    detectedCondition: SupportedCondition
  ): Promise<{
    relevantTerms: string[];
    symptoms: string[];
    severity: 'mild' | 'moderate' | 'severe';
    recommendations: string[];
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const note = clinicalNote.toLowerCase();
    
    // Define condition-specific analysis
    const analysisData = {
      "Addison's disease": {
        relevantTerms: ['cortisol', 'aldosterone', 'adrenal', 'hypotension', 'hyperpigmentation'],
        symptoms: ['fatigue', 'weight loss', 'nausea', 'vomiting', 'salt craving'],
        severity: note.includes('crisis') || note.includes('emergency') ? 'severe' as const : 
                 note.includes('severe') || note.includes('marked') ? 'moderate' as const : 'mild' as const,
        recommendations: [
          'Consider cortisol level testing',
          'Evaluate adrenal function',
          'Monitor blood pressure',
          'Assess for adrenal crisis risk'
        ]
      },
      "Diabetes insipidus": {
        relevantTerms: ['polyuria', 'polydipsia', 'vasopressin', 'adh', 'urine output'],
        symptoms: ['excessive thirst', 'frequent urination', 'dehydration'],
        severity: note.includes('severe') || note.includes('marked') ? 'severe' as const : 'moderate' as const,
        recommendations: [
          'Measure urine osmolality',
          'Assess fluid balance',
          'Consider vasopressin testing',
          'Monitor sodium levels'
        ]
      },
      "Diabetes mellitus type 1": {
        relevantTerms: ['insulin', 'ketoacidosis', 'dka', 'autoimmune', 'beta cells'],
        symptoms: ['weight loss', 'polyuria', 'polydipsia', 'fatigue'],
        severity: note.includes('dka') || note.includes('ketoacidosis') ? 'severe' as const :
                 note.includes('severe') ? 'moderate' as const : 'mild' as const,
        recommendations: [
          'Check blood glucose levels',
          'Assess for diabetic ketoacidosis',
          'Evaluate insulin requirements',
          'Monitor for complications'
        ]
      },
      "Diabetes mellitus type 2": {
        relevantTerms: ['insulin resistance', 'metabolic syndrome', 'hba1c', 'glucose'],
        symptoms: ['weight gain', 'fatigue', 'increased thirst', 'frequent urination'],
        severity: note.includes('severe') || note.includes('uncontrolled') ? 'severe' as const :
                 note.includes('moderate') ? 'moderate' as const : 'mild' as const,
        recommendations: [
          'Check HbA1c levels',
          'Assess cardiovascular risk',
          'Evaluate lifestyle factors',
          'Consider medication review'
        ]
      },
      "Hypothyroidism": {
        relevantTerms: ['tsh', 'thyroxine', 't4', 'thyroid', 'myxedema'],
        symptoms: ['fatigue', 'weight gain', 'cold intolerance', 'constipation', 'dry skin'],
        severity: note.includes('myxedema') || note.includes('coma') ? 'severe' as const :
                 note.includes('severe') ? 'moderate' as const : 'mild' as const,
        recommendations: [
          'Check TSH and T4 levels',
          'Assess thyroid function',
          'Evaluate for complications',
          'Consider thyroid replacement therapy'
        ]
      }
    };

    const analysis = analysisData[detectedCondition];
    
    // Filter relevant terms and symptoms found in the note
    const relevantTerms = analysis.relevantTerms.filter(term => note.includes(term));
    const symptoms = analysis.symptoms.filter(symptom => note.includes(symptom));

    return {
      relevantTerms,
      symptoms,
      severity: analysis.severity,
      recommendations: analysis.recommendations
    };
  }
}

export const clinicalBERTService = ClinicalBERTService.getInstance();
