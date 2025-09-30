# SaluLink Specialist Aid Documentation App

A comprehensive application designed to assist medical specialists and their assistant teams in accurately documenting endocrine and metabolic disorder cases for Prescribed Minimum Benefit (PMB) compliance.

## Features

### Core Functionality
- **Clinical Note Analysis**: Uses ClinicalBERT Master to analyze free-text clinical notes
- **Condition Detection**: Identifies one of five specific endocrine/metabolic conditions
- **ICD-10 Code Mapping**: Maps detected conditions to appropriate ICD-10 codes
- **PMB Treatment Basket Mapping**: Links conditions to diagnostic and ongoing management baskets
- **Evidence Upload**: Supports file uploads for supporting documentation
- **PDF Export**: Generates comprehensive PMB-compliant claim documents

### Supported Conditions
1. Addison's disease
2. Diabetes insipidus
3. Diabetes mellitus type 1
4. Diabetes mellitus type 2
5. Hypothyroidism

### Workflow
1. **Input Stage**: Specialist pastes or types clinical notes
2. **Analysis**: ClinicalBERT processes the text to detect conditions
3. **Confirmation**: Authi 1.0 matches conditions with ICD-10 codes
4. **Treatment Selection**: Choose diagnostic and ongoing management procedures
5. **Evidence Upload**: Attach supporting documentation
6. **Export**: Generate PMB-compliant PDF claim document

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **File Upload**: React Dropzone
- **PDF Generation**: jsPDF
- **State Management**: Custom React hooks

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd salulink-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/          # React components
│   ├── Sidebar.tsx
│   ├── ClinicalNoteInput.tsx
│   ├── ICDCodeSelector.tsx
│   ├── TreatmentBasketSelector.tsx
│   ├── AuthiLogo.tsx
│   └── Disclaimer.tsx
├── data/               # Static data and configurations
│   └── conditions.ts
├── hooks/              # Custom React hooks
│   └── useAppState.ts
├── services/           # Business logic and API services
│   ├── clinicalBERT.ts
│   ├── authi.ts
│   └── pdfExport.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main application component
└── index.css           # Global styles
```

## Key Components

### ClinicalBERT Service
- Analyzes clinical notes using keyword matching
- Detects conditions with confidence scores
- Provides detailed analysis with relevant terms and symptoms

### Authi 1.0 Service
- Maps conditions to ICD-10 codes
- Validates treatment selections against PMB requirements
- Generates compliance reports

### PDF Export Service
- Creates comprehensive claim documents
- Includes all required PMB information
- Supports evidence attachments

## Usage

1. **Enter Clinical Notes**: Paste or type patient notes in the text area
2. **Analyze**: Click "Analyse Note" to process the text
3. **Select ICD Codes**: Choose appropriate ICD-10 codes for the detected condition
4. **Choose Treatments**: Select diagnostic and ongoing management procedures
5. **Upload Evidence**: Attach supporting documentation for each procedure
6. **Export**: Generate and download the PMB-compliant PDF

## PMB Compliance

The application ensures PMB compliance by:
- Validating condition eligibility
- Mapping to correct ICD-10 codes
- Providing appropriate treatment baskets
- Requiring evidence for all procedures
- Generating standardized claim documents

## Important Notice

This application does not submit requests to medical aids. It is designed to assist with documentation and compliance preparation only.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.