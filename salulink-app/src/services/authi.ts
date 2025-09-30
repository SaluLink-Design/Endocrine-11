import { Condition, ICDCode, TreatmentBasket, SupportedCondition } from '../types';
import { CONDITIONS_DATA, TREATMENT_BASKETS } from '../data/conditions';

// Authi 1.0 service for ICD-10 code mapping and PMB treatment basket matching
export class AuthiService {
  private static instance: AuthiService;

  public static getInstance(): AuthiService {
    if (!AuthiService.instance) {
      AuthiService.instance = new AuthiService();
    }
    return AuthiService.instance;
  }

  /**
   * Matches detected condition with ICD-10 codes and treatment baskets
   * @param condition The detected condition from ClinicalBERT
   * @returns Complete analysis with ICD codes and treatment baskets
   */
  async matchConditionToICDAndTreatment(condition: SupportedCondition): Promise<{
    condition: Condition;
    diagnosticBasket: TreatmentBasket;
    ongoingManagementBasket: TreatmentBasket;
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const conditionData = CONDITIONS_DATA[condition];
    const treatmentBaskets = TREATMENT_BASKETS[condition];

    if (!conditionData || !treatmentBaskets) {
      throw new Error(`No data found for condition: ${condition}`);
    }

    return {
      condition: conditionData,
      diagnosticBasket: treatmentBaskets.diagnostic,
      ongoingManagementBasket: treatmentBaskets.ongoing
    };
  }

  /**
   * Validates selected ICD codes against the condition
   * @param condition The confirmed condition
   * @param selectedCodes The ICD codes selected by the user
   * @returns Validation result with any issues
   */
  async validateICDCodes(condition: SupportedCondition, selectedCodes: ICDCode[]): Promise<{
    isValid: boolean;
    issues: string[];
    recommendations: string[];
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const conditionData = CONDITIONS_DATA[condition];
    const validCodes = conditionData.icdCodes.map(code => code.code);
    const selectedCodeStrings = selectedCodes.map(code => code.code);

    const issues: string[] = [];
    const recommendations: string[] = [];

    // Check if all selected codes are valid for the condition
    const invalidCodes = selectedCodeStrings.filter(code => !validCodes.includes(code));
    if (invalidCodes.length > 0) {
      issues.push(`Invalid ICD codes for ${condition}: ${invalidCodes.join(', ')}`);
    }

    // Check if at least one code is selected
    if (selectedCodes.length === 0) {
      issues.push('At least one ICD-10 code must be selected');
      recommendations.push('Please select the most appropriate ICD-10 code for the patient\'s condition');
    }

    // Provide recommendations based on condition
    switch (condition) {
      case "Addison's disease":
        recommendations.push('Consider E27.1 for primary adrenocortical insufficiency');
        break;
      case "Diabetes insipidus":
        recommendations.push('Select E23.2 for central diabetes insipidus or N25.1 for nephrogenic diabetes insipidus');
        break;
      case "Diabetes mellitus type 1":
        recommendations.push('Select appropriate E10.x code based on complications present');
        break;
      case "Diabetes mellitus type 2":
        recommendations.push('Select appropriate E11.x code based on complications present');
        break;
      case "Hypothyroidism":
        recommendations.push('Select appropriate E03.x code based on etiology and complications');
        break;
    }

    return {
      isValid: issues.length === 0,
      issues,
      recommendations
    };
  }

  /**
   * Validates treatment selections against PMB requirements
   * @param condition The confirmed condition
   * @param diagnosticProcedures Selected diagnostic procedures
   * @param ongoingProcedures Selected ongoing management procedures
   * @returns Validation result with compliance information
   */
  async validateTreatmentSelection(
    condition: SupportedCondition,
    diagnosticProcedures: any[],
    ongoingProcedures: any[]
  ): Promise<{
    isCompliant: boolean;
    issues: string[];
    recommendations: string[];
    pmbEligibility: boolean;
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const treatmentBaskets = TREATMENT_BASKETS[condition];
    const issues: string[] = [];
    const recommendations: string[] = [];

    // All conditions are PMB eligible
    const pmbEligibility = true;

    // Check if diagnostic procedures are selected
    if (diagnosticProcedures.length === 0) {
      issues.push('No diagnostic procedures selected');
      recommendations.push('Select at least one diagnostic procedure to establish the diagnosis');
    }

    // Check if ongoing management procedures are selected
    if (ongoingProcedures.length === 0) {
      issues.push('No ongoing management procedures selected');
      recommendations.push('Select appropriate ongoing management procedures for long-term care');
    }

    // Validate procedure codes against PMB requirements
    const allValidDiagnosticCodes = treatmentBaskets.diagnostic.procedures.map(p => 
      Array.isArray(p.code) ? p.code : [p.code]
    ).flat();
    
    const allValidOngoingCodes = treatmentBaskets.ongoing.procedures.map(p => 
      Array.isArray(p.code) ? p.code : [p.code]
    ).flat();

    const selectedDiagnosticCodes = diagnosticProcedures.map(p => 
      Array.isArray(p.code) ? p.code : [p.code]
    ).flat();
    
    const selectedOngoingCodes = ongoingProcedures.map(p => 
      Array.isArray(p.code) ? p.code : [p.code]
    ).flat();

    const invalidDiagnosticCodes = selectedDiagnosticCodes.filter(code => 
      !allValidDiagnosticCodes.includes(code)
    );
    
    const invalidOngoingCodes = selectedOngoingCodes.filter(code => 
      !allValidOngoingCodes.includes(code)
    );

    if (invalidDiagnosticCodes.length > 0) {
      issues.push(`Invalid diagnostic procedure codes: ${invalidDiagnosticCodes.join(', ')}`);
    }

    if (invalidOngoingCodes.length > 0) {
      issues.push(`Invalid ongoing management procedure codes: ${invalidOngoingCodes.join(', ')}`);
    }

    // Provide condition-specific recommendations
    switch (condition) {
      case "Addison's disease":
        recommendations.push('Ensure cortisol level testing is included in diagnostic procedures');
        recommendations.push('Include U & E monitoring in ongoing management');
        break;
      case "Diabetes insipidus":
        recommendations.push('Include osmolality testing in diagnostic procedures');
        recommendations.push('Monitor fluid balance in ongoing management');
        break;
      case "Diabetes mellitus type 1":
        recommendations.push('Include HbA1c monitoring in ongoing management');
        recommendations.push('Consider ophthalmology referral for fundus examination');
        break;
      case "Diabetes mellitus type 2":
        recommendations.push('Include HbA1c monitoring in ongoing management');
        recommendations.push('Consider dietitian and diabetes educator services');
        break;
      case "Hypothyroidism":
        recommendations.push('Include TSH and T4 monitoring in ongoing management');
        recommendations.push('Consider cholesterol monitoring if indicated');
        break;
    }

    return {
      isCompliant: issues.length === 0,
      issues,
      recommendations,
      pmbEligibility
    };
  }

  /**
   * Generates PMB compliance report
   * @param condition The confirmed condition
   * @param selectedICDCodes Selected ICD-10 codes
   * @param diagnosticProcedures Selected diagnostic procedures
   * @param ongoingProcedures Selected ongoing management procedures
   * @returns Comprehensive compliance report
   */
  async generateComplianceReport(
    condition: SupportedCondition,
    selectedICDCodes: ICDCode[],
    diagnosticProcedures: any[],
    ongoingProcedures: any[]
  ): Promise<{
    condition: string;
    pmbEligibility: boolean;
    icdCompliance: boolean;
    treatmentCompliance: boolean;
    evidenceRequirements: string[];
    summary: string;
  }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const evidenceRequirements = [
      'Clinical notes supporting the diagnosis',
      'Laboratory results confirming the condition',
      'Treatment plan documentation',
      'Follow-up appointment records'
    ];

    const icdCompliance = selectedICDCodes.length > 0;
    const treatmentCompliance = diagnosticProcedures.length > 0 && ongoingProcedures.length > 0;

    let summary = `PMB Compliance Report for ${condition}:\n\n`;
    summary += `✓ Condition is PMB eligible\n`;
    summary += `${icdCompliance ? '✓' : '✗'} ICD-10 coding: ${icdCompliance ? 'Compliant' : 'Non-compliant'}\n`;
    summary += `${treatmentCompliance ? '✓' : '✗'} Treatment selection: ${treatmentCompliance ? 'Compliant' : 'Non-compliant'}\n\n`;
    
    if (icdCompliance && treatmentCompliance) {
      summary += 'This claim meets PMB requirements and should be approved for medical scheme coverage.';
    } else {
      summary += 'This claim requires additional information to meet PMB requirements.';
    }

    return {
      condition,
      pmbEligibility: true, // All supported conditions are PMB eligible
      icdCompliance,
      treatmentCompliance,
      evidenceRequirements,
      summary
    };
  }
}

export const authiService = AuthiService.getInstance();
