/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Page } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Settings2, 
  BarChart3, 
  Users, 
  Zap, 
  Cpu, 
  Leaf, 
  TrendingUp, 
  CheckCircle2, 
  FileText 
} from 'lucide-react';

interface LandingPageProps {
  setCurrentPage: (page: Page) => void;
}

export default function LandingPage({ setCurrentPage }: LandingPageProps) {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    },
  };

  return (
    <div id="landing-page" className="relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-200">
      {/* Ambient background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden opacity-40 dark:opacity-20">
        <div className="absolute -top-40 left-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl mix-blend-multiply animate-pulse" />
        <div className="absolute -top-32 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl mix-blend-multiply animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            {/* Pill Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/50 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 animate-spin" style={{ animationDuration: '3s' }} />
              Introducing ImpactAI Layout Engine
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight"
            >
              Align your projects with{' '}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
                Actionable AI-Driven
              </span>{' '}
              Impact Audits
            </motion.h1>

            {/* Supporting Subheading */}
            <motion.p 
              variants={itemVariants}
              className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto"
            >
              Generate comprehensive feasibility reports, ESG compliance evaluations, and ROI projections in under 60 seconds. Customize with professional typography and rich visualization settings.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={() => setCurrentPage('dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Launch Dashboard Workspace
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('features-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800/80 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-transparent dark:border-gray-800"
              >
                Explore SaaS Features
              </button>
            </motion.div>

            {/* Floating Live Preview Mockup */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 sm:mt-20 relative p-2 bg-gray-100/80 dark:bg-gray-900/50 rounded-3xl border border-gray-200/50 dark:border-gray-800/50 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-emerald-500/10 rounded-3xl blur-xl opacity-50 pointer-events-none" />
              <div className="relative bg-white dark:bg-gray-950 rounded-2xl overflow-hidden border border-gray-200/80 dark:border-gray-900 shadow-inner">
                {/* Header Mock */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-900 bg-gray-50/50 dark:bg-gray-900/20">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1 bg-white dark:bg-gray-900 px-3 py-1 rounded-md text-[10px] text-gray-400 font-mono border border-gray-100 dark:border-gray-800">
                    impactai.app/workspace/sandbox
                  </div>
                  <span className="w-5" />
                </div>

                {/* Dashboard Frame Mock */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 text-left">
                  {/* Mock Sidebar */}
                  <div className="md:col-span-3 space-y-3 hidden md:block border-r border-gray-100 dark:border-gray-900 pr-4">
                    <div className="h-6 w-24 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
                    <div className="space-y-2 pt-2">
                      <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded-md" />
                      <div className="h-4 w-4/5 bg-gray-50 dark:bg-gray-900 rounded-md" />
                      <div className="h-4 w-full bg-blue-50/50 dark:bg-blue-950/20 border-l-2 border-blue-500 pl-2 text-[10px] font-semibold text-blue-600 dark:text-blue-400 py-0.5 rounded-r">
                        Active Project Draft
                      </div>
                      <div className="h-4 w-3/4 bg-gray-50 dark:bg-gray-900 rounded-md" />
                    </div>
                  </div>

                  {/* Mock Workspace Content */}
                  <div className="md:col-span-9 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <div className="h-5 w-32 bg-gray-900 dark:bg-white rounded" />
                        <div className="h-3.5 w-48 bg-gray-400 dark:bg-gray-500 rounded" />
                      </div>
                      <div className="flex gap-2">
                        <span className="h-7 w-16 bg-blue-100 dark:bg-blue-900/30 rounded-md" />
                        <span className="h-7 w-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-md" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Metric Box 1 */}
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                        <div className="text-[10px] font-mono text-gray-400 dark:text-gray-500">ENVIRONMENTAL SCORE</div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-xl font-bold text-gray-900 dark:text-white">92</span>
                          <span className="text-[10px] text-emerald-500">/ 100</span>
                        </div>
                      </div>
                      {/* Metric Box 2 */}
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                        <div className="text-[10px] font-mono text-gray-400 dark:text-gray-500">SOCIAL COMPLIANCE</div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-xl font-bold text-gray-900 dark:text-white">88%</span>
                          <span className="text-[10px] text-emerald-500">High</span>
                        </div>
                      </div>
                      {/* Metric Box 3 */}
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                        <div className="text-[10px] font-mono text-gray-400 dark:text-gray-500">CONFIDENCE RANGE</div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-xl font-bold text-gray-900 dark:text-white">Optimal</span>
                          <span className="text-[10px] text-blue-500">±2%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 space-y-3">
                      <div className="h-4 w-1/4 bg-gray-900 dark:bg-white rounded" />
                      <div className="space-y-1.5">
                        <div className="h-2.5 w-full bg-gray-200 dark:bg-gray-800 rounded" />
                        <div className="h-2.5 w-full bg-gray-200 dark:bg-gray-800 rounded" />
                        <div className="h-2.5 w-2/3 bg-gray-200 dark:bg-gray-800 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Light Gray Section with Professional SaaS Logos */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900/50 border-y border-gray-100 dark:border-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold tracking-wider text-gray-400 dark:text-gray-500 uppercase font-mono">
            Trusted by modern leaders at forward-thinking companies
          </p>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-5 items-center justify-items-center opacity-60 dark:opacity-40 filter grayscale select-none">
            <span className="font-sans font-extrabold text-xl tracking-tight text-gray-700 dark:text-gray-300">Stripe-style</span>
            <span className="font-sans font-bold text-xl tracking-wide text-gray-700 dark:text-gray-300">Linear-like</span>
            <span className="font-mono font-medium text-lg text-gray-700 dark:text-gray-300">Notion_UI</span>
            <span className="font-sans italic font-black text-xl text-gray-700 dark:text-gray-300">Vercel</span>
            <span className="font-sans font-semibold text-lg tracking-widest text-gray-700 dark:text-gray-300">ImpactCorp</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="py-20 md:py-28 bg-white dark:bg-gray-950 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase font-mono">
              Enterprise Grade Blueprint
            </h2>
            <p className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Powering Impact Audits from Idea to Scale
            </p>
            <p className="mt-4 text-base md:text-lg text-gray-500 dark:text-gray-400">
              No complex configurations. Input your mission goal once, customize your report styles, and access rich metric insights in real-time.
            </p>
          </div>

          {/* Features Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Feature 1 */}
            <div className="md:col-span-1 flex flex-col justify-between p-6 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-900/80 hover:border-blue-500/20 dark:hover:border-blue-400/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                  High-Stakes Compliance
                </h3>
                <p className="mt-2.5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Evaluate projects against strict ESG codes, environmental regulations, and local mandates to assure compliance safety.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>View guidelines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Feature 2 - Wide Feature Card */}
            <div className="md:col-span-2 flex flex-col justify-between p-6 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-900/80 hover:border-blue-500/20 dark:hover:border-blue-400/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5">
                  <Settings2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                  Customizable AI Settings
                </h3>
                <p className="mt-2.5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Adapt depth levels from standard summaries to full academic and enterprise-grade deep deep-dive analysis. Fine-tune tones, focal points, and reference benchmarks to fit specific board presentations perfectly.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-gray-950 p-3 rounded-xl border border-gray-100 dark:border-gray-900/60">
                <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>ESG Metrics</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Tone Tuning</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Chart Feeds</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Academic Tone</span>
                </div>
              </div>
            </div>

            {/* Feature 3 - Wide Feature Card */}
            <div className="md:col-span-2 flex flex-col justify-between p-6 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-900/80 hover:border-blue-500/20 dark:hover:border-blue-400/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                  Dynamic Chart Projection
                </h3>
                <p className="mt-2.5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Leverage Recharts integration to dynamically chart and evaluate structural sectors. Observe how changes in your project goals and stage parameters alter environmental impact, tech adaptability, and social equity profiles in real time.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="px-2.5 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md font-mono">Radial Spans</span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md font-mono">Area Density</span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md font-mono">Recharts Engine</span>
                <span className="px-2.5 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md font-mono">SVG Grids</span>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="md:col-span-1 flex flex-col justify-between p-6 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-900/80 hover:border-blue-500/20 dark:hover:border-blue-400/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                  Collaborative Sharing
                </h3>
                <p className="mt-2.5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Export your compiled draft reports to PDF, print, or instantly share live links with stakeholders. Keep cross-functional teams perfectly synced.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span>Configure links</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero CTA Block */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900/40 border-t border-gray-100 dark:border-gray-900 transition-colors duration-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-tr from-blue-600 to-blue-700 dark:from-blue-950 dark:to-blue-900 text-white shadow-xl overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.15),transparent_60%)] pointer-events-none" />
            
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
                Ready to draft your first project report?
              </h2>
              <p className="text-blue-100 dark:text-blue-200 text-sm md:text-base">
                Try the interactive sandbox right now. Build, fine-tune, and analyze reports dynamically. No account required for sandbox layouts.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 font-bold rounded-xl text-gray-900 bg-white hover:bg-gray-50 active:bg-gray-100 shadow-md transition-all hover:scale-102 duration-150"
                >
                  Get Started with Dashboard
                  <ArrowRight className="w-4 h-4 text-blue-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
