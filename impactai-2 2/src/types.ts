/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page = 'landing' | 'dashboard';

export type ProjectSector = 'technology' | 'healthcare' | 'education' | 'climate' | 'finance';

export interface ProjectInfo {
  name: string;
  sector: ProjectSector;
  mission: string;
  audience: string;
  budgetRange: 'micro' | 'medium' | 'enterprise';
  stage: 'idea' | 'mvp' | 'scaling' | 'mature';
}

export type ReportDepth = 'summary' | 'standard' | 'deep';
export type ReportTone = 'professional' | 'technical' | 'academic' | 'creative';

export interface ReportSettings {
  depth: ReportDepth;
  tone: ReportTone;
  metrics: {
    environmental: boolean;
    social: boolean;
    economic: boolean;
    tech: boolean;
    compliance: boolean;
  };
  comparison: 'competitors' | 'industry' | 'none';
  showCharts: boolean;
  showRecommendations: boolean;
}

export interface MetricData {
  label: string;
  score: number;
  fullMark: number;
}
