import jsPDF from 'jspdf';
import { ClaimDocument } from '../types';

export class PDFExportService {
  private static instance: PDFExportService;

  public static getInstance(): PDFExportService {
    if (!PDFExportService.instance) {
      PDFExportService.instance = new PDFExportService();
    }
    return PDFExportService.instance;
  }

  /**
   * Generates a PDF claim document from the claim data
   * @param claimDocument The claim document data
   * @returns Promise that resolves when PDF is generated
   */
  async generateClaimPDF(claimDocument: ClaimDocument): Promise<void> {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - (margin * 2);
    let yPosition = margin;

    // Helper function to add text with word wrapping
    const addWrappedText = (text: string, fontSize: number = 10, isBold: boolean = false) => {
      doc.setFontSize(fontSize);
      if (isBold) {
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setFont('helvetica', 'normal');
      }
      
      const lines = doc.splitTextToSize(text, contentWidth);
      doc.text(lines, margin, yPosition);
      yPosition += lines.length * (fontSize * 0.4) + 5;
      
      // Check if we need a new page
      if (yPosition > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        yPosition = margin;
      }
    };

    // Header
    doc.setFillColor(59, 130, 246); // Blue background
    doc.rect(0, 0, pageWidth, 30, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('SaluLink PMB Claim Document', margin, 20);
    
    yPosition = 40;
    doc.setTextColor(0, 0, 0);

    // Document Information
    addWrappedText('PMB COMPLIANCE CLAIM DOCUMENT', 16, true);
    addWrappedText(`Generated: ${claimDocument.timestamp.toLocaleDateString()} at ${claimDocument.timestamp.toLocaleTimeString()}`, 10);
    addWrappedText('', 5); // Spacing

    // Original Clinical Note
    addWrappedText('ORIGINAL CLINICAL NOTE', 14, true);
    addWrappedText(`Date: ${claimDocument.originalNote.timestamp.toLocaleDateString()}`, 10);
    addWrappedText('', 5);
    addWrappedText(claimDocument.originalNote.text, 10);
    addWrappedText('', 10);

    // Confirmed Condition
    addWrappedText('CONFIRMED CONDITION', 14, true);
    addWrappedText(claimDocument.confirmedCondition, 12, true);
    addWrappedText('', 10);

    // Selected ICD-10 Codes
    addWrappedText('SELECTED ICD-10 CODES', 14, true);
    claimDocument.selectedICDCodes.forEach((code, index) => {
      addWrappedText(`${index + 1}. ${code.code} - ${code.description}`, 10);
    });
    addWrappedText('', 10);

    // Diagnostic Procedures
    if (claimDocument.selectedDiagnosticProcedures.length > 0) {
      addWrappedText('DIAGNOSTIC BASKET PROCEDURES', 14, true);
      claimDocument.selectedDiagnosticProcedures.forEach((procedure, index) => {
        const codeText = Array.isArray(procedure.code) ? procedure.code.join(' or ') : procedure.code;
        addWrappedText(`${index + 1}. ${procedure.description}`, 11, true);
        addWrappedText(`   Code: ${codeText}`, 10);
        addWrappedText(`   Covered: ${procedure.coveredCount} per year`, 10);
        
        if (procedure.evidence && procedure.evidence.length > 0) {
          addWrappedText(`   Evidence: ${procedure.evidence.map(f => f.name).join(', ')}`, 9);
        }
        addWrappedText('', 5);
      });
      addWrappedText('', 10);
    }

    // Ongoing Management Procedures
    if (claimDocument.selectedOngoingProcedures.length > 0) {
      addWrappedText('ONGOING MANAGEMENT BASKET PROCEDURES', 14, true);
      claimDocument.selectedOngoingProcedures.forEach((procedure, index) => {
        const codeText = Array.isArray(procedure.code) ? procedure.code.join(' or ') : procedure.code;
        addWrappedText(`${index + 1}. ${procedure.description}`, 11, true);
        addWrappedText(`   Code: ${codeText}`, 10);
        addWrappedText(`   Covered: ${procedure.coveredCount} per year`, 10);
        
        if (procedure.evidence && procedure.evidence.length > 0) {
          addWrappedText(`   Evidence: ${procedure.evidence.map(f => f.name).join(', ')}`, 9);
        }
        addWrappedText('', 5);
      });
      addWrappedText('', 10);
    }

    // PMB Compliance Statement
    addWrappedText('PMB COMPLIANCE STATEMENT', 14, true);
    addWrappedText('This claim has been prepared using SaluLink Specialist Aid Documentation App.', 10);
    addWrappedText('The condition and selected procedures are PMB eligible according to the Prescribed Minimum Benefits.', 10);
    addWrappedText('All supporting evidence has been attached as required for medical scheme compliance.', 10);
    addWrappedText('', 10);

    // Footer
    const footerY = doc.internal.pageSize.getHeight() - 20;
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text('Generated by SaluLink Specialist Aid Documentation App', margin, footerY);
    doc.text('This document does not submit requests to medical aids', margin, footerY + 8);

    // Save the PDF
    const fileName = `PMB_Claim_${claimDocument.confirmedCondition.replace(/\s+/g, '_')}_${claimDocument.timestamp.toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  }

  /**
   * Generates a summary report PDF
   * @param claimDocument The claim document data
   * @returns Promise that resolves when PDF is generated
   */
  async generateSummaryReport(claimDocument: ClaimDocument): Promise<void> {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text
    const addText = (text: string, fontSize: number = 10, isBold: boolean = false) => {
      doc.setFontSize(fontSize);
      if (isBold) {
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setFont('helvetica', 'normal');
      }
      doc.text(text, margin, yPosition);
      yPosition += fontSize * 0.4 + 5;
    };

    // Header
    doc.setFillColor(59, 130, 246);
    doc.rect(0, 0, pageWidth, 30, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('SaluLink PMB Summary Report', margin, 20);
    
    yPosition = 40;
    doc.setTextColor(0, 0, 0);

    // Summary
    addText('PMB CLAIM SUMMARY', 16, true);
    addText(`Condition: ${claimDocument.confirmedCondition}`, 12, true);
    addText(`ICD-10 Codes: ${claimDocument.selectedICDCodes.length}`, 10);
    addText(`Diagnostic Procedures: ${claimDocument.selectedDiagnosticProcedures.length}`, 10);
    addText(`Ongoing Procedures: ${claimDocument.selectedOngoingProcedures.length}`, 10);
    addText(`Generated: ${claimDocument.timestamp.toLocaleString()}`, 10);

    // Save the PDF
    const fileName = `PMB_Summary_${claimDocument.confirmedCondition.replace(/\s+/g, '_')}_${claimDocument.timestamp.toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  }
}

export const pdfExportService = PDFExportService.getInstance();
