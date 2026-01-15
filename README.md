# SecurUX Analyst

SecurUX Analyst is an intelligent cybersecurity and secure UI/UX audit tool designed to evaluate websites and HTML snippets for security vulnerabilities, phishing patterns, and usability risks. Powered by Google's Gemini 3 Flash model, it provides real-time risk scoring, categorized findings, and actionable remediation plans.

## Features

- **Dual Mode Analysis**: Analyze live URLs or raw HTML/text content.
- **AI-Powered Audits**: Uses Gemini 3 Flash to detect sophisticated threats (phishing patterns, dark patterns) and design flaws.
- **Risk Scoring**: Visual gauge showing an overall risk score (0-100) and risk level (Low/Medium/High).
- **Categorized Findings**:
  - **Security Risks**: SSL issues, sensitive data handling, suspicious scripts.
  - **UI/UX Friction**: Deceptive CTAs, poor contrast, accessibility failures.
- **Remediation Plans**: Actionable suggestions for improvement.
- **Audit History**: Session-based history log with delete functionality.
- **Safe Browsing Interceptor**: A warning system that intercepts navigation to historically high-risk URLs to prevent accidental exposure.
- **Responsive UI**: Glassmorphism design with dynamic background effects based on risk levels.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **Visualization**: Recharts
- **Icons**: Lucide React
- **Bundler**: Vite (Implied)

## Component Architecture

### Core Components

1.  **`App.tsx`**
    - The main controller managing global state (input, analysis results, history).
    - Handles the API call orchestration and dynamic background theming (Red/Amber/Green) based on risk scores.
    - Manages the modal state for high-risk URL warnings.

2.  **`services/geminiService.ts`**
    - Interfaces with the Google Gemini API.
    - Defines a **Strict JSON Schema** to ensure the AI returns structured data (titles, descriptions, scores) rather than unstructured text.
    - Prompts the model to act as a security expert and UI/UX analyst.

3.  **`components/ResultSection.tsx`**
    - Renders the findings (Security/UIUX/Improvements) in a responsive grid.
    - Features expandable "Widget" cards with hover-to-reveal descriptions.
    - Implements **Dynamic Icon Logic**: Automatically assigns icons (e.g., Lock for SSL, Eye for visibility) based on keyword matching in the issue title.

4.  **`components/RiskGauge.tsx`**
    - Visualizes the overall risk score using a semi-circle pie chart (Recharts).
    - Dynamically colors the gauge (Green < 30, Amber < 70, Red > 70).

5.  **`components/HistoryLog.tsx`**
    - Displays a list of previous analyses with timestamps and risk levels.
    - Provides controls to delete records or revisit the analyzed URL.

6.  **`components/WarningModal.tsx`**
    - A critical safety component that overlays the screen when a user attempts to visit a URL flagged as "High Risk" from their history.
    - Forces a "Proceed with Caution" interaction.

## Logic Flow

1.  **Input**: User selects "Analyze URL" or "Analyze Code" and submits content.
2.  **Processing**:
    - The `analyzeContent` service constructs a prompt with specific security/UX criteria.
    - Content is sent to the Gemini model with a `responseSchema` constraint to ensure JSON output.
3.  **Response Handling**:
    - The AI returns a structured object containing the score, risk level, and lists of issues.
    - `App.tsx` updates the background theme to match the risk level.
4.  **Visualization**:
    - Results are populated into the dashboard widgets.
    - An entry is added to the local history state.
5.  **Safety Interception**:
    - If a user clicks a link in `HistoryLog`, the app checks the `RiskLevel`.
    - If `RiskLevel === HIGH`, `App.tsx` triggers the `WarningModal` instead of opening the window immediately.

## Setup

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set your Google Gemini API Key in the environment variables (or metadata config).
4.  Run the development server.
