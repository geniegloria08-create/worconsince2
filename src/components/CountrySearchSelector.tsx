import React, { useState, useRef, useEffect } from 'react';
import { CountryCode, RegionalConfig } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { Search, Globe, Check, ChevronDown, Sparkles, Lock } from 'lucide-react';
import { getTranslation } from '../lib/translations';

interface CountrySearchSelectorProps {
  selectedCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
  selectedNorm: string;
  onSelectNorm: (norm: string) => void;
  isLocked?: boolean;
}

export const CountrySearchSelector: React.FC<CountrySearchSelectorProps> = ({
  selectedCountry,
  onSelectCountry,
  selectedNorm,
  onSelectNorm,
  isLocked = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = getTranslation(selectedCountry);

  const currentConfig: RegionalConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allConfigs = Object.values(REGIONAL_CONFIGS);

  const filteredConfigs = allConfigs.filter((cfg) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      cfg.name.toLowerCase().includes(term) ||
      cfg.code.toLowerCase().includes(term) ||
      cfg.officialLanguage.toLowerCase().includes(term) ||
      cfg.currency.toLowerCase().includes(term) ||
      cfg.defaultNorm.toLowerCase().includes(term) ||
      cfg.norms.some((n) => n.toLowerCase().includes(term))
    );
  });

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={isLocked}
        onClick={() => !isLocked && setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 text-xs px-3 py-1.5 rounded-xl border transition-all shadow-xs ${
          isLocked
            ? 'bg-slate-900/80 text-slate-400 border-slate-800 opacity-90 cursor-not-allowed select-none'
            : 'bg-slate-800/90 hover:bg-slate-700/90 text-slate-100 border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-blue-500'
        }`}
        title={isLocked ? t.countryLockedNotice : "Selecione o País e Adaptação de Idioma / IA"}
      >
        <span className="text-base leading-none">{currentConfig.flag}</span>
        <span className="font-semibold text-white">{currentConfig.name}</span>
        {isLocked ? (
          <span className="hidden sm:inline-flex items-center space-x-1 text-[10px] text-amber-400 font-semibold bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800/50">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Bloqueado</span>
          </span>
        ) : (
          <>
            <span className="hidden md:inline-block text-[10px] text-blue-300 bg-blue-950/80 px-1.5 py-0.5 rounded border border-blue-800/50 font-mono">
              {currentConfig.officialLanguage}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </>
        )}
      </button>

      {/* Popover Dropdown (Only when not locked) */}
      {!isLocked && isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          
          {/* Header & Quick Search Bar */}
          <div className="p-3.5 bg-slate-950/90 border-b border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-200 flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>Selecione seu País & Língua</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>IA Adaptativa</span>
              </span>
            </div>

            {/* Quick Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.searchCountryPlaceholder}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                autoFocus
              />
            </div>
          </div>

          {/* Country List */}
          <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/60 custom-scrollbar">
            {filteredConfigs.length === 0 ? (
              <div className="p-4 text-center text-slate-400 text-xs">
                Nenhum país encontrado para "{searchTerm}"
              </div>
            ) : (
              filteredConfigs.map((cfg) => {
                const isSelected = selectedCountry === cfg.code;
                return (
                  <button
                    key={cfg.code}
                    type="button"
                    onClick={() => {
                      onSelectCountry(cfg.code);
                      onSelectNorm(cfg.defaultNorm);
                      setIsOpen(false);
                      setSearchTerm('');
                    }}
                    className={`w-full text-left p-3 flex items-center justify-between hover:bg-slate-800/80 transition-colors ${
                      isSelected ? 'bg-blue-950/60 border-l-4 border-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{cfg.flag}</span>
                      <div className="flex flex-col">
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs font-bold ${isSelected ? 'text-blue-300' : 'text-slate-200'}`}>
                            {cfg.name}
                          </span>
                          <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono">
                            {cfg.officialLanguage}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 mt-0.5">
                          {cfg.defaultNorm}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/50">
                        {cfg.currencySymbol}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-blue-400" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer note */}
          <div className="p-2.5 bg-slate-950 text-center text-[10px] text-slate-300 border-t border-slate-800 flex items-center justify-center space-x-1.5 font-medium">
            <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Suporta 100% das Universidades Públicas & Privadas do país</span>
          </div>
        </div>
      )}
    </div>
  );
};
