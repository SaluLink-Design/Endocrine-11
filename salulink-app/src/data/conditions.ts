import { Condition, ICDCode, TreatmentBasket, Procedure } from '../types';

// ICD-10 codes for each condition
export const CONDITIONS_DATA: Record<string, Condition> = {
  "Addison's disease": {
    name: "Addison's disease",
    icdCodes: [
      { code: "E27.1", description: "Primary adrenocortical insufficiency" }
    ]
  },
  "Diabetes insipidus": {
    name: "Diabetes insipidus",
    icdCodes: [
      { code: "E23.2", description: "Diabetes insipidus" },
      { code: "N25.1", description: "Nephrogenic diabetes insipidus" }
    ]
  },
  "Diabetes mellitus type 1": {
    name: "Diabetes mellitus type 1",
    icdCodes: [
      { code: "E10.0", description: "Insulin-dependent diabetes mellitus with coma" },
      { code: "E10.1", description: "Insulin-dependent diabetes mellitus with ketoacidosis" },
      { code: "E10.2", description: "Insulin-dependent diabetes mellitus with renal complications" },
      { code: "E10.3", description: "Insulin-dependent diabetes mellitus with ophthalmic complications" },
      { code: "E10.4", description: "Insulin-dependent diabetes mellitus with neurological complications" },
      { code: "E10.5", description: "Insulin-dependent diabetes mellitus with peripheral circulatory complications" },
      { code: "E10.6", description: "Insulin-dependent diabetes mellitus with other specified complications" },
      { code: "E10.7", description: "Insulin-dependent diabetes mellitus with multiple complications" },
      { code: "E10.8", description: "Insulin-dependent diabetes mellitus with unspecified complications" },
      { code: "E10.9", description: "Insulin-dependent diabetes mellitus without complications" }
    ]
  },
  "Diabetes mellitus type 2": {
    name: "Diabetes mellitus type 2",
    icdCodes: [
      { code: "E11.0", description: "Non-insulin-dependent diabetes mellitus with coma" },
      { code: "E11.1", description: "Non-insulin-dependent diabetes mellitus with ketoacidosis" },
      { code: "E11.2", description: "Non-insulin-dependent diabetes mellitus with renal complications" },
      { code: "E11.3", description: "Non-insulin-dependent diabetes mellitus with ophthalmic complications" },
      { code: "E11.4", description: "Non-insulin-dependent diabetes mellitus with neurological complications" },
      { code: "E11.5", description: "Non-insulin-dependent diabetes mellitus with peripheral circulatory complications" },
      { code: "E11.6", description: "Non-insulin-dependent diabetes mellitus with other specified complications" },
      { code: "E11.7", description: "Non-insulin-dependent diabetes mellitus with multiple complications" },
      { code: "E11.8", description: "Non-insulin-dependent diabetes mellitus with unspecified complications" },
      { code: "E11.9", description: "Non-insulin-dependent diabetes mellitus without complications" }
    ]
  },
  "Hypothyroidism": {
    name: "Hypothyroidism",
    icdCodes: [
      { code: "E03.0", description: "Congenital hypothyroidism with diffuse goitre" },
      { code: "E03.1", description: "Congenital hypothyroidism without goitre" },
      { code: "E03.2", description: "Hypothyroidism due to medicaments and other exogenous substances" },
      { code: "E03.3", description: "Postinfectious hypothyroidism" },
      { code: "E03.4", description: "Atrophy of thyroid (acquired)" },
      { code: "E03.5", description: "Myxoedema coma" },
      { code: "E03.8", description: "Other specified hypothyroidism" },
      { code: "E03.9", description: "Hypothyroidism, unspecified" },
      { code: "E89.0", description: "Postprocedural hypothyroidism" }
    ]
  }
};

// Treatment baskets for each condition
export const TREATMENT_BASKETS: Record<string, { diagnostic: TreatmentBasket; ongoing: TreatmentBasket }> = {
  "Addison's disease": {
    diagnostic: {
      type: 'diagnostic',
      procedures: [
        { description: "U & E only", code: "4171", coveredCount: 1 },
        { description: "Creatinine", code: ["4032", "4221", "4223"], coveredCount: 1 },
        { description: "Cortisol level", code: "4499", coveredCount: 1 },
        { description: "ACTH stimulation testing", code: "4523", coveredCount: 1 }
      ]
    },
    ongoing: {
      type: 'ongoing_management',
      procedures: [
        { description: "U & E only", code: "4171", coveredCount: 3 },
        { description: "Creatinine", code: ["4032", "4221", "4223"], coveredCount: 3 }
      ]
    }
  },
  "Diabetes insipidus": {
    diagnostic: {
      type: 'diagnostic',
      procedures: [
        { description: "U & E only", code: "4171", coveredCount: 1 },
        { description: "Creatinine", code: ["4032", "4221", "4223"], coveredCount: 1 },
        { description: "Osmolality: Serum or urine", code: "4093", coveredCount: 1 }
      ]
    },
    ongoing: {
      type: 'ongoing_management',
      procedures: [
        { description: "U & E only", code: "4171", coveredCount: 3 },
        { description: "Creatinine", code: ["4032", "4221", "4223"], coveredCount: 3 },
        { description: "Osmolality: Serum or urine", code: "4093", coveredCount: 1 }
      ]
    }
  },
  "Diabetes mellitus type 1": {
    diagnostic: {
      type: 'diagnostic',
      procedures: [
        { description: "ECG – Electrocardiogram", code: ["1232", "1233", "1236"], coveredCount: 1 },
        { description: "Microalbuminuria", code: ["4261", "4262"], coveredCount: 1 },
        { description: "Urine analysis (dipstick)", code: "4188", coveredCount: 1 },
        { description: "LDL cholesterol", code: "4026", coveredCount: 1 },
        { description: "HDL cholesterol", code: "4028", coveredCount: 1 },
        { description: "Total cholesterol", code: "4027", coveredCount: 1 },
        { description: "Triglycerides", code: "4147", coveredCount: 1 },
        { description: "U & E only", code: "4171", coveredCount: 1 },
        { description: "Serum creatinine", code: ["4032", "4223"], coveredCount: 1 },
        { description: "Urine creatinine", code: "4221", coveredCount: 1 },
        { description: "Two-hour glucose- OGTT", code: "4049", coveredCount: 1 },
        { description: "Glucose – random/fasting", code: "4057", coveredCount: 1 }
      ]
    },
    ongoing: {
      type: 'ongoing_management',
      procedures: [
        { description: "ECG – Electrocardiogram", code: ["1232", "1233", "1236"], coveredCount: 1 },
        { description: "Microalbuminuria", code: ["4261", "4262"], coveredCount: 2 },
        { description: "Urine analysis (dipstick)", code: "4188", coveredCount: 4 },
        { description: "LDL cholesterol", code: "4026", coveredCount: 1 },
        { description: "HDL cholesterol", code: "4028", coveredCount: 1 },
        { description: "Total cholesterol", code: "4027", coveredCount: 1 },
        { description: "Triglycerides", code: "4147", coveredCount: 1 },
        { description: "U & E only", code: "4171", coveredCount: 1 },
        { description: "Serum creatinine", code: ["4032", "4223"], coveredCount: 1 },
        { description: "Urine creatinine", code: "4221", coveredCount: 1 },
        { description: "HbA1c", code: "4064", coveredCount: 4 },
        { description: "Tonometry", code: "3014", coveredCount: 1 },
        { description: "Basic capital equipped in own rooms by ophthalmologists", code: "3009", coveredCount: 1 },
        { description: "Fundus examination", code: ["3003", "3004", "3027"], coveredCount: 1 },
        { description: "Dietitian", code: ["84200", "84201", "84202", "84203", "84204", "84205"], coveredCount: 1 },
        { description: "Podiatrist", code: ["68301", "68302", "68303", "68304"], coveredCount: 1 },
        { description: "Diabetes Educator", code: ["DFSC1", "DEDUT", "DEDU1"], coveredCount: 2 }
      ]
    }
  },
  "Diabetes mellitus type 2": {
    diagnostic: {
      type: 'diagnostic',
      procedures: [
        { description: "ECG – Electrocardiogram", code: ["1232", "1233", "1236"], coveredCount: 1 },
        { description: "Microalbuminuria", code: ["4261", "4262"], coveredCount: 1 },
        { description: "HDL cholesterol", code: "4028", coveredCount: 1 },
        { description: "Total cholesterol", code: "4027", coveredCount: 1 },
        { description: "LDL cholesterol", code: "4026", coveredCount: 1 },
        { description: "Triglycerides", code: "4147", coveredCount: 1 },
        { description: "Urine analysis (dipstick)", code: "4188", coveredCount: 1 },
        { description: "U & E only", code: "4171", coveredCount: 1 },
        { description: "Urine creatinine", code: "4221", coveredCount: 1 },
        { description: "Glucose – random/fasting", code: "4057", coveredCount: 1 },
        { description: "Serum creatinine", code: ["4032", "4223"], coveredCount: 1 },
        { description: "Two-hour glucose- OGTT", code: "4049", coveredCount: 1 }
      ]
    },
    ongoing: {
      type: 'ongoing_management',
      procedures: [
        { description: "ECG – Electrocardiogram", code: ["1232", "1233", "1236"], coveredCount: 1 },
        { description: "Microalbuminuria", code: ["4261", "4262"], coveredCount: 2 },
        { description: "HDL cholesterol", code: "4028", coveredCount: 1 },
        { description: "Total cholesterol", code: "4027", coveredCount: 1 },
        { description: "LDL cholesterol", code: "4026", coveredCount: 1 },
        { description: "Triglycerides", code: "4147", coveredCount: 1 },
        { description: "Urine analysis (dipstick)", code: "4188", coveredCount: 4 },
        { description: "U & E only", code: "4171", coveredCount: 1 },
        { description: "Urine creatinine", code: "4221", coveredCount: 1 },
        { description: "HbA1c", code: "4064", coveredCount: 4 },
        { description: "Serum creatinine", code: ["4032", "4223"], coveredCount: 1 },
        { description: "Tonometry", code: "3014", coveredCount: 1 },
        { description: "Basic capital equipped in own rooms by ophthalmologists", code: "3009", coveredCount: 1 },
        { description: "Fundus examination", code: ["3003", "3004", "3027"], coveredCount: 1 },
        { description: "Podiatrist", code: ["68301", "68302", "68303", "68304"], coveredCount: 1 },
        { description: "Diabetes Educator", code: "DFSC1", coveredCount: 1 },
        { description: "Dietitian", code: ["84200", "84201", "84202", "84203", "84204", "84205"], coveredCount: 1 }
      ]
    }
  },
  "Hypothyroidism": {
    diagnostic: {
      type: 'diagnostic',
      procedures: [
        { description: "Free thyroxine (FT4)", code: "4482", coveredCount: 1 },
        { description: "Thyrotropin (TSH)", code: "4507", coveredCount: 1 },
        { description: "Total cholesterol", code: "4027", coveredCount: 1 }
      ]
    },
    ongoing: {
      type: 'ongoing_management',
      procedures: [
        { description: "Free thyroxine (FT4)", code: "4482", coveredCount: 2 },
        { description: "Thyrotropin (TSH)", code: "4507", coveredCount: 2 }
      ]
    }
  }
};
