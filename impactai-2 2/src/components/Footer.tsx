/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Page } from '../types';
import { Sparkles } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="w-full border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <button
              onClick={() => setCurrentPage('landing')}
              className="flex items-center gap-2 group text-left focus:outline-none"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <span className="font-sans font-bold text-lg text-gray-900 dark:text-white">
                ImpactAI
              </span>
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
              Leading the future of rapid, structured project impact analysis. Optimize compliance, sustainability metrics, and resource allocations with custom configurations.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider font-mono">Workspace</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <button
                  onClick={() => setCurrentPage('landing')}
                  className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Landing Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Interactive Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Sandbox */}
          <div>
            <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider font-mono">Platform</h4>
            <ul className="mt-4 space-y-2">
              <li className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                Version 1.2.0 (Stable)
              </li>
              <li className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                Environment: SPA Sandbox
              </li>
              <li className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                Built with React & TS
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-gray-400 dark:text-gray-500 font-sans">
            &copy; {currentYear} ImpactAI Inc. All rights reserved. Built using standard compliance standards.
          </p>
          <div className="flex gap-4 text-[11px] text-gray-400 dark:text-gray-500">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms of Service</a>
            <a href="#compliance" className="hover:underline">ESG Compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
