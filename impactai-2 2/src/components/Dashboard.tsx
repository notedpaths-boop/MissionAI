/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ProjectInfo, 
  ReportSettings, 
  ProjectSector, 
  ReportDepth, 
  ReportTone 
} from '../types';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  FileText, 
  Sparkles, 
  Activity, 
  Sliders, 
  Check, 
  Download, 
  Share2, 
  Layers, 
  MessageSquareCode, 
  Scale, 
  TrendingUp, 
  Building2, 
  CheckCircle2, 
  HelpCircle,
  Clock,
  Coins
} from 'lucide-react';

export default function Dashboard() {
  // 1. Initial State for Project Information
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>({
    name: 'EcoSphere Platform',
    sector: 'climate',
    mission: 'A digital marketplace empowering smallholder farmers to sell tokenized carbon offsets directly to corporate sustainability buyers with verified transparency.',
    audience: 'Corporate Sustainability Teams & Sustainable Farmers',
    budgetRange: 'medium',
    stage: 'mvp',
  });

  // 2. Initial State for AI Report Settings
  const [settings, setSettings] = useState<ReportSettings>({
    depth: 'standard',
    tone: 'professional',
    metrics: {
      environmental: true,
      social: true,
      economic: true,
      tech: true,
      compliance: true,
    },
    comparison: 'industry',
    showCharts: true,
    showRecommendations: true,
  });

  // Action states
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'metrics' | 'document'>('metrics');

  // Handle Project Form Changes
  const handleProjectChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProjectInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle Sector Click
  const handleSectorClick = (sector: ProjectSector) => {
    setProjectInfo(prev => ({ ...prev, sector }));
  };

  // Handle Metric Toggles
  const handleMetricToggle = (key: keyof ReportSettings['metrics']) => {
    setSettings(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        [key]: !prev.metrics[key]
      }
    }));
  };

  // Handle Select Settings
  const handleSettingChange = (name: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 3. Dynamic Score Calculation based on Form & Settings (Simulating Backend Logic)
  const reportMetrics = useMemo(() => {
    // Base scores
    let env = 65;
    let soc = 60;
    let eco = 55;
    let tec = 50;
    let com = 45;

    // Adjust based on Sector
    if (projectInfo.sector === 'climate') {
      env += 28;
      com += 15;
    } else if (projectInfo.sector === 'technology') {
      tec += 35;
      eco += 15;
    } else if (projectInfo.sector === 'healthcare') {
      soc += 25;
      com += 20;
    } else if (projectInfo.sector === 'education') {
      soc += 30;
      tec += 10;
    } else if (projectInfo.sector === 'finance') {
      eco += 35;
      com += 15;
    }

    // Adjust based on Stage
    if (projectInfo.stage === 'idea') {
      tec -= 10;
      com -= 15;
    } else if (projectInfo.stage === 'mvp') {
      tec += 10;
      eco += 5;
    } else if (projectInfo.stage === 'scaling') {
      tec += 15;
      eco += 20;
      com += 10;
    } else if (projectInfo.stage === 'mature') {
      tec += 20;
      eco += 25;
      com += 25;
    }

    // Adjust based on settings selection
    if (settings.depth === 'deep') {
      com += 10;
      tec += 5;
    }

    // Limit between 0 and 100
    const limit = (v: number) => Math.min(100, Math.max(10, v));

    return [
      { subject: 'Environmental Impact', A: limit(env), fullMark: 100 },
      { subject: 'Social Compliance', A: limit(soc), fullMark: 100 },
      { subject: 'Economic Viability', A: limit(eco), fullMark: 100 },
      { subject: 'Tech Adaptability', A: limit(tec), fullMark: 100 },
      { subject: 'Standard Compliance', A: limit(com), fullMark: 100 },
    ];
  }, [projectInfo.sector, projectInfo.stage, settings.depth]);

  // Overall Impact Score
  const overallImpactScore = useMemo(() => {
    const sum = reportMetrics.reduce((acc, m) => acc + m.A, 0);
    return Math.round(sum / reportMetrics.length);
  }, [reportMetrics]);

  // Dynamic Text Generator based on Inputs
  const reportDraftText = useMemo(() => {
    const { name, sector, stage } = projectInfo;
    const { tone, depth } = settings;

    let leadText = '';
    let bodyText = '';
    let recommendationList: string[] = [];

    // Tone variations
    if (tone === 'professional') {
      leadText = `This document provides a highly structured impact appraisal for "${name || 'Unnamed Project'}".`;
      bodyText = `Our metrics evaluate the development stage [${stage.toUpperCase()}] against contemporary ESG guidelines in the [${sector.toUpperCase()}] vertical. The assessment reveals an overall impact index of ${overallImpactScore}/100, indicating a highly viable trajectory.`;
    } else if (tone === 'technical') {
      leadText = `Executing validation pipeline for "${name || 'Unnamed Project'}" on sector model [${sector.toUpperCase()}].`;
      bodyText = `Analysis of target architecture indicates robust telemetry alignment. Stage status flags [${stage.toUpperCase()}] with a confidence interval variance of ±2.4%. Compliance thresholds are rated nominal with overall score weight at ${overallImpactScore}%.`;
    } else if (tone === 'academic') {
      leadText = `This study reviews the systemic outcomes and sustainable viability of the proposed project titled "${name || 'Unnamed Project'}".`;
      bodyText = `Applying a multi-dimensional criteria framework of structural constraints, the empirical results confirm significant positive externalities within the ${sector} domain. The current MVP/conceptual progression of stage [${stage}] exhibits substantial academic rigor with an aggregated structural impact quotient computed at ${overallImpactScore}%.`;
    } else {
      leadText = `✨ Imagine a world optimized by "${name || 'Unnamed Project'}"! ✨`;
      bodyText = `In the vibrant landscape of ${sector} evolution, this initiative aims to spark true, delightful transformation. Taking off from the ${stage} stage, we are aiming high, weaving a narrative that hits an overall impact factor of ${overallImpactScore}/100!`;
    }

    // Recommendation variations
    if (sector === 'climate') {
      recommendationList = [
        'Establish direct integrations with blockchain-based or verified carbon registries.',
        'Implement native real-time geospatial validation layers for agricultural nodes.',
        'Adopt voluntary carbon standard (VCS) verification protocols early.'
      ];
    } else if (sector === 'technology') {
      recommendationList = [
        'Enforce strict zero-knowledge encryption patterns to elevate trust indices.',
        'Design local-first client database layers to limit cloud dependencies.',
        'Optimize compute architectures to reduce server-side load emissions.'
      ];
    } else if (sector === 'healthcare') {
      recommendationList = [
        'Formulate end-to-end HIPAA/GDPR clinical compliance frameworks.',
        'Deploy offline synchronization mechanisms for underserved regional clinics.',
        'Ensure decentralized user control over health metrics storage.'
      ];
    } else if (sector === 'education') {
      recommendationList = [
        'Formulate screen-reader and accessibility compliance (WCAG 2.1 AA) layers.',
        'Optimize low-bandwidth mode configurations for rural community routers.',
        'Integrate interactive, modular learning models based on standard APIs.'
      ];
    } else {
      recommendationList = [
        'Adopt automated audit trails for transaction validations.',
        'Implement modern multi-signature compliance schemes for reserve pools.',
        'Conduct periodic risk modeling against global market micro-movements.'
      ];
    }

    return { leadText, bodyText, recommendations: recommendationList };
  }, [projectInfo, settings, overallImpactScore]);

  // Trigger Fake Export
  const triggerExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3500);
    }, 1200);
  };

  return (
    <div id="dashboard-workspace" className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8 transition-colors duration-200">
      
      {/* Top Welcome & Summary Header Bar */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-900 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono tracking-wider uppercase">Sandbox Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white mt-1">
              Impact appraisal hub
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Customize settings to watch the audit scores update with high fidelity.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-medium text-gray-400 dark:text-gray-500 uppercase">Impact Rating</div>
                <div className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                  {overallImpactScore}% <span className="text-xs font-semibold text-emerald-500">Tier A</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-medium text-gray-400 dark:text-gray-500 uppercase">ETA for Complete PDF</div>
                <div className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Instant Draft</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
                <Coins className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-mono font-medium text-gray-400 dark:text-gray-500 uppercase">Tokens Reserved</div>
                <div className="text-lg font-bold text-gray-900 dark:text-white leading-tight">100% Free</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* =========================================================================
            LEFT COLUMN: Project Information Form
           ========================================================================= */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-900 shadow-sm transition-all">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Project Information</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Define the core goals, sector, and lifecycle phase.</p>
              </div>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              
              {/* Project Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-sans flex items-center gap-1">
                  Project Title
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={projectInfo.name}
                  onChange={handleProjectChange}
                  placeholder="Enter descriptive project title"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
                />
              </div>

              {/* Sector / Vertical Selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-sans flex items-center justify-between">
                  <span>Industry / Sector</span>
                  <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-semibold">Select One</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'technology', label: 'Tech Stack', emoji: '💻' },
                    { id: 'healthcare', label: 'Health Hub', emoji: '🏥' },
                    { id: 'education', label: 'Ed Tech', emoji: '🎓' },
                    { id: 'climate', label: 'Climate / ESG', emoji: '🌱' },
                    { id: 'finance', label: 'FinTech', emoji: '🏦' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSectorClick(s.id as ProjectSector)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all text-left border ${
                        projectInfo.sector === s.id
                          ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300'
                          : 'border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="text-sm leading-none">{s.emoji}</span>
                      <span className="truncate">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Goal & Mission */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-sans flex items-center justify-between">
                  <span>Mission Statement & Goals</span>
                  <span className="text-[10px] text-gray-400 font-mono">Supports paragraphs</span>
                </label>
                <textarea
                  name="mission"
                  value={projectInfo.mission}
                  onChange={handleProjectChange}
                  rows={4}
                  placeholder="Describe what the project builds, who it serves, and its environmental or social goals..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans leading-relaxed"
                />
              </div>

              {/* Target Audience */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-sans">
                  Target Demographics / Audience
                </label>
                <input
                  type="text"
                  name="audience"
                  value={projectInfo.audience}
                  onChange={handleProjectChange}
                  placeholder="e.g. Local developers, remote workers, public hospitals"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
                />
              </div>

              {/* Two Column details: Budget and Stage */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Budget Range */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-sans">
                    Budget Tier
                  </label>
                  <select
                    name="budgetRange"
                    value={projectInfo.budgetRange}
                    onChange={handleProjectChange}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
                  >
                    <option value="micro">Micro (&lt;$20K)</option>
                    <option value="medium">Medium (&lt;$250K)</option>
                    <option value="enterprise">Enterprise ($250K+)</option>
                  </select>
                </div>

                {/* Development Stage */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-sans">
                    Launch Phase
                  </label>
                  <select
                    name="stage"
                    value={projectInfo.stage}
                    onChange={handleProjectChange}
                    className="w-full px-3 py-2 rounded-xl text-xs border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
                  >
                    <option value="idea">Conceptual Idea</option>
                    <option value="mvp">MVP Sandbox / Beta</option>
                    <option value="scaling">Scaling / Growth</option>
                    <option value="mature">Stable Production</option>
                  </select>
                </div>

              </div>

            </form>
          </div>

          {/* Prompt/Guide Box */}
          <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/50 dark:border-blue-900/40 rounded-2xl flex gap-3">
            <Sparkles className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300">Sandbox Auto-Save Active</h4>
              <p className="text-[11px] text-blue-700/80 dark:text-blue-400/80 leading-relaxed">
                As you type, our sandbox calculates custom metrics. We use React state to project standard scores instantly.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN: AI Report Settings & Real-Time Visualization/Appraisal
           ========================================================================= */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* AI Report Settings Card */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-900 shadow-sm transition-all">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">AI Report Settings</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Fine-tune the output formatting, standard references, and criteria parameters.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Report Depth Selection */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 block">Report Depth</span>
                <div className="flex gap-1 bg-gray-50 dark:bg-gray-950 p-1 rounded-xl border border-gray-100 dark:border-gray-800">
                  {['summary', 'standard', 'deep'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleSettingChange('depth', d)}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all ${
                        settings.depth === d
                          ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style & Tone selection */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 block">Tone & Style</span>
                <select
                  value={settings.tone}
                  onChange={(e) => handleSettingChange('tone', e.target.value as ReportTone)}
                  className="w-full px-3 py-1.5 rounded-xl text-xs border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
                >
                  <option value="professional">Professional / Concise</option>
                  <option value="technical">Engineering / Technical</option>
                  <option value="academic">Academic / Empirical</option>
                  <option value="creative">Creative / Visionary</option>
                </select>
              </div>

              {/* Checkboxes for Focus Dimensions */}
              <div className="space-y-3 md:col-span-2">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 block">Key Focus Dimensions</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'environmental', label: 'Environmental Impact' },
                    { key: 'social', label: 'Social Compliance' },
                    { key: 'economic', label: 'Economic Viability' },
                    { key: 'tech', label: 'Tech Adaptability' },
                    { key: 'compliance', label: 'Regulatory Code' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleMetricToggle(item.key as keyof ReportSettings['metrics'])}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 border transition-all ${
                        settings.metrics[item.key as keyof ReportSettings['metrics']]
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-800/80 dark:text-emerald-400'
                          : 'bg-white border-gray-200 text-gray-500 dark:bg-gray-950 dark:border-gray-800 dark:text-gray-400 hover:bg-gray-50'
                      }`}
                    >
                      {settings.metrics[item.key as keyof ReportSettings['metrics']] && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comparison Standard Option */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 block">Comparison Standard</span>
                <select
                  value={settings.comparison}
                  onChange={(e) => handleSettingChange('comparison', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl text-xs border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
                >
                  <option value="none">No External Benchmarks</option>
                  <option value="industry">Industry Average (Nominal)</option>
                  <option value="competitors">Peer Competitors Track</option>
                </select>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-4 pt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.showCharts}
                    onChange={(e) => handleSettingChange('showCharts', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-600 dark:text-gray-300">Visualize Charts</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.showRecommendations}
                    onChange={(e) => handleSettingChange('showRecommendations', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-600 dark:text-gray-300">Generate Advice</span>
                </label>
              </div>

            </div>
          </div>

          {/* =========================================================================
              LIVE DRAFT & METRICS PREVIEW BOX (High Fidelity Output Sandbox)
             ========================================================================= */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-900 shadow-sm overflow-hidden transition-all">
            
            {/* Header Tabs */}
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-900 bg-gray-50/50 dark:bg-gray-900/10 px-6 py-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-gray-900 dark:text-white">Generated Appraisal Preview</span>
                <div className="flex gap-1 bg-gray-200/50 dark:bg-gray-800/80 p-0.5 rounded-lg border border-gray-200 dark:border-gray-800">
                  <button
                    onClick={() => setActiveTab('metrics')}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${
                      activeTab === 'metrics'
                        ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                    }`}
                  >
                    Metrics Visualizer
                  </button>
                  <button
                    onClick={() => setActiveTab('document')}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-md transition-all ${
                      activeTab === 'document'
                        ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900'
                    }`}
                  >
                    Draft Document
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={triggerExport}
                  disabled={isExporting}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  {isExporting ? 'Exporting...' : 'Export PDF'}
                </button>
              </div>
            </div>

            {/* Notification Toast Simulator */}
            <AnimatePresence>
              {exportSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 flex items-center justify-between border-b border-emerald-600"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Success! ImpactAI Report downloaded to simulated PDF draft repository successfully.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Preview Box Content */}
            <div className="p-6">
              {activeTab === 'metrics' ? (
                /* =================== METRICS VISUALS TAB =================== */
                <div className="space-y-6">
                  {settings.showCharts ? (
                    <div className="bg-gray-50 dark:bg-gray-950 p-4 rounded-xl border border-gray-100 dark:border-gray-900 flex flex-col items-center">
                      <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider font-mono self-start mb-4">
                        Multi-dimensional impact quotient
                      </h4>

                      {/* Radar Chart Container */}
                      <div className="w-full h-[260px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={reportMetrics}>
                            <PolarGrid stroke="#cbd5e1" strokeDasharray="3 3" />
                            <PolarAngleAxis 
                              dataKey="subject" 
                              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }}
                            />
                            <PolarRadiusAxis 
                              angle={30} 
                              domain={[0, 100]} 
                              tick={{ fill: '#64748b', fontSize: 8 }}
                            />
                            <Radar
                              name={projectInfo.name || 'Draft Spec'}
                              dataKey="A"
                              stroke="#2563EB"
                              fill="#3b82f6"
                              fillOpacity={0.25}
                            />
                            <Tooltip 
                              contentStyle={{ 
                                background: '#1e293b', 
                                border: 'none', 
                                borderRadius: '8px', 
                                color: '#f8fafc',
                                fontSize: '11px'
                              }}
                            />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Info standard comparison block */}
                      {settings.comparison !== 'none' && (
                        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-800 w-full flex items-center justify-between text-[11px] text-gray-500">
                          <span>Comparison: <strong>{settings.comparison === 'industry' ? 'Nominal Industry Standard' : 'Competitor Targets'}</strong></span>
                          <span className="text-blue-600 dark:text-blue-400 font-semibold font-mono">System Delta: +{(overallImpactScore - 58) > 0 ? `+${overallImpactScore - 58}` : overallImpactScore - 58}% Over Base</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-8 text-center bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-900 border-dashed text-gray-400 dark:text-gray-500">
                      <Sliders className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                      <p className="text-xs">Charts hidden by settings configuration.</p>
                      <button 
                        onClick={() => handleSettingChange('showCharts', true)}
                        className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Enable Visuals
                      </button>
                    </div>
                  )}

                  {/* Individual Progress Bars for granular score inspect */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {reportMetrics.map((item, idx) => {
                      // Skip if the respective dimension is unchecked in report settings
                      const keyMap: Record<string, keyof ReportSettings['metrics']> = {
                        'Environmental Impact': 'environmental',
                        'Social Compliance': 'social',
                        'Economic Viability': 'economic',
                        'Tech Adaptability': 'tech',
                        'Standard Compliance': 'compliance'
                      };
                      const settingKey = keyMap[item.subject];
                      const isEnabled = settings.metrics[settingKey];

                      return (
                        <div 
                          key={idx} 
                          className={`p-3.5 rounded-xl border transition-all ${
                            isEnabled 
                              ? 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800/80' 
                              : 'bg-gray-50 dark:bg-gray-950/40 border-gray-100 dark:border-gray-900/50 opacity-40'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-gray-700 dark:text-gray-300">{item.subject}</span>
                            <span className="text-gray-900 dark:text-white font-mono">{item.A}%</span>
                          </div>
                          <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full mt-2 overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                item.A > 80 ? 'bg-emerald-500' : item.A > 55 ? 'bg-blue-500' : 'bg-amber-500'
                              }`}
                              style={{ width: `${item.A}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* =================== DOCUMENT FORMAT TAB =================== */
                <div className="space-y-6">
                  {/* Mock Draft Document Sheet */}
                  <div className="p-6 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-900 space-y-4 font-sans text-left max-h-[380px] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-800">
                      <div>
                        <h3 className="text-base font-bold text-gray-900 dark:text-white">{projectInfo.name || 'Untitled Draft Project'}</h3>
                        <p className="text-[10px] text-gray-400 font-mono">GEN: IMPACTAI APPRAISAL ENGINE v1.2</p>
                      </div>
                      <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 rounded uppercase">
                        {settings.depth} Deep-Dive
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-gray-900 dark:text-white leading-relaxed">
                      {reportDraftText.leadText}
                    </p>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      {reportDraftText.bodyText}
                    </p>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-mono italic bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900">
                      &quot;The project vertical aligns with standard benchmarks in {projectInfo.sector}. Based on current development benchmarks, risk ratios remain low with sustainable longevity potential.&quot;
                    </p>

                    {/* AI Generated recommendations block */}
                    {settings.showRecommendations && (
                      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                        <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                          AI Recommendations & Adaptations
                        </h4>
                        <ul className="space-y-2">
                          {reportDraftText.recommendations.map((rec, i) => (
                            <li key={i} className="flex gap-2 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                              <span className="text-emerald-500 font-bold font-mono">0{i+1}.</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Footer block inside report wrapper */}
            <div className="bg-gray-50/50 dark:bg-gray-900/10 border-t border-gray-100 dark:border-gray-900 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-400 dark:text-gray-500 font-mono">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Format validation passed</span>
              </div>
              <span>Report Reference: EXP-{(overallImpactScore * 142) + 942}-A</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
