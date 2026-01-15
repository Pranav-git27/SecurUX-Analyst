export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface IssueItem {
  title: string;
  description: string;
}

export interface AnalysisResult {
  overallRiskScore: number;
  riskLevel: RiskLevel;
  securityIssues: IssueItem[];
  uiUxIssues: IssueItem[];
  securityImprovementSuggestions: IssueItem[];
  uiUxImprovementGuidelines: IssueItem[];
  summary: string;
}

export interface AnalysisRequest {
  content: string;
  type: 'url' | 'html';
}

export interface HistoryItem {
  id: string;
  target: string; // URL or "Snippet"
  score: number;
  level: RiskLevel;
  timestamp: number;
}
