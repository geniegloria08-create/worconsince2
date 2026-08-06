import React from 'react';
import { CountryCode } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { getTranslation } from '../lib/translations';
import {
  BookOpen,
  ShieldCheck,
  Globe,
  Sparkles,
  Lock,
  GraduationCap,
  Cpu,
} from 'lucide-react';

interface FooterProps {
  selectedCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
  onNavigate: (view: 'home' | 'my-docs' | 'templates' | 'admin') => void;
}

export const Footer: React.FC<FooterProps> = ({
  selectedCountry,
  onSelectCountry,
  onNavigate,
}) => {
  const currentConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;
  const t = getTranslation(selectedCountry);

  return (
    <footer className="relative bg-slate-950 text-slate-300 pt-16 pb-12 overflow-hidden border-t border-slate-800/80 font-sans">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-emerald-400 p-0.5 shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white tracking-tight">
                  worconsince
                </span>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest -mt-1">
                  {t.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md font-light">
              {t.heroSubtitle}
            </p>

            <div className="pt-2 flex flex-wrap gap-2 items-center">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-950/80 text-blue-300 border border-blue-800/60">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Google Drive (`drive.file`)</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                <span>Gemini 1.5 Pro Advisor</span>
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 mb-4 flex items-center space-x-2">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.navHome}</span>
            </h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-blue-400 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>{t.navHome}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('my-docs')}
                  className="hover:text-blue-400 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>{t.navMyDocs}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('templates')}
                  className="hover:text-blue-400 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>{t.navTemplates}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="hover:text-rose-400 transition-colors flex items-center space-x-1.5 font-bold text-rose-300 cursor-pointer"
                >
                  <span>🛡️ Admin</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Supported Norms */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 mb-4 flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.appliedNorm}</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li className="flex items-center space-x-1.5 text-emerald-400 font-bold">
                <span>✓ ABNT NBR 14724</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span>✓ CAMES Afrique</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span>✓ UNIKIN / UMNG / UOB / UEM</span>
              </li>
              <li className="flex items-center space-x-1.5 text-blue-400 font-bold">
                <span>✓ {t.vancouverNormLabel}</span>
              </li>
            </ul>
          </div>

          {/* Regional Country Switcher */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 mb-4 flex items-center space-x-2">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>{currentConfig.flag} {currentConfig.name}</span>
            </h4>
            
            <p className="text-[11px] text-slate-400 mb-3 font-light">
              {t.searchCountryPlaceholder}
            </p>

            <select
              value={selectedCountry}
              onChange={(e) => onSelectCountry(e.target.value as CountryCode)}
              className="w-full bg-slate-900 border border-slate-700 text-xs font-bold text-white rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
            >
              {Object.values(REGIONAL_CONFIGS).map((cfg) => (
                <option key={cfg.code} value={cfg.code}>
                  {cfg.flag} {cfg.name} ({cfg.currency})
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium gap-4">
          <div className="flex items-center space-x-2">
            <span>© 2026 worconsince. All rights reserved.</span>
            <span className="text-slate-700">•</span>
            <span className="text-slate-400 font-mono text-[11px]">v2.5.0 Universal Edge</span>
          </div>

          <div className="flex items-center space-x-4 text-slate-400 text-xs">
            <span className="flex items-center space-x-1">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>Google Drive API (`drive.file`)</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
