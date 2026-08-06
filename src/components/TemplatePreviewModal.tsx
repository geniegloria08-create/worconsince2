import React, { useState } from 'react';
import { AcademicTemplate, CountryCode } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { X, CheckCircle, FileText, Layout, ArrowRight, Eye, BookOpen, Ruler, ShieldCheck } from 'lucide-react';
import { getTranslation } from '../lib/translations';

interface TemplatePreviewModalProps {
  template: AcademicTemplate | null;
  selectedCountry: CountryCode;
  onClose: () => void;
  onSelectTemplate: (template: AcademicTemplate) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  selectedCountry,
  onClose,
  onSelectTemplate,
}) => {
  const [activeTab, setActiveTab] = useState<'cover' | 'structure' | 'rules'>('cover');
  const t = getTranslation(selectedCountry);
  const regionalConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;

  if (!template) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-slate-950 rounded-3xl shadow-2xl border border-slate-800/90 overflow-hidden my-auto cursor-default text-white"
      >
        
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-800/50">
                  {template.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {template.pageEstimate}
                </span>
              </div>
              <h2 className="text-lg font-black text-white mt-0.5">
                {template.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Subnav Tabs */}
        <div className="flex items-center space-x-1 px-6 pt-3 bg-slate-900/60 border-b border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('cover')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 flex items-center space-x-1.5 transition-colors cursor-pointer ${
              activeTab === 'cover'
                ? 'border-emerald-500 text-emerald-400 bg-slate-950 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Prévia Visual (Folha A4)</span>
          </button>

          <button
            onClick={() => setActiveTab('structure')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 flex items-center space-x-1.5 transition-colors cursor-pointer ${
              activeTab === 'structure'
                ? 'border-emerald-500 text-emerald-400 bg-slate-950 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>Estrutura dos Capítulos</span>
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className={`px-4 py-2.5 rounded-t-xl border-b-2 flex items-center space-x-1.5 transition-colors cursor-pointer ${
              activeTab === 'rules'
                ? 'border-emerald-500 text-emerald-400 bg-slate-950 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Ruler className="w-4 h-4" />
            <span>Regras & Margens ({regionalConfig.defaultNorm})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 bg-slate-950 max-h-[60vh] overflow-y-auto custom-scrollbar">
          
          {/* TAB 1: Visual A4 Sheet Preview */}
          {activeTab === 'cover' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Simulated Paper Canvas */}
              <div className="md:col-span-7 bg-white text-slate-900 p-8 sm:p-10 rounded-xl shadow-2xl border border-slate-300 relative min-h-[480px] flex flex-col justify-between font-serif text-center select-none transform hover:scale-[1.01] transition-transform">
                
                {/* Visual Margin Indicators */}
                <div className="absolute top-2 left-2 text-[9px] font-mono text-slate-400">
                  Margem Sup: 3cm | Esq: 3cm
                </div>
                <div className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-400">
                  Margem Inf: 2cm | Dir: 2cm
                </div>

                {/* Cover Top Institution */}
                <div className="uppercase tracking-wider font-bold text-xs sm:text-sm text-slate-800 space-y-1">
                  <p>UNIVERSIDADE NACIONAL DE PESQUISA</p>
                  <p className="text-[11px] font-sans text-slate-500 capitalize">
                    {regionalConfig.defaultNorm}
                  </p>
                  <p className="text-xs text-slate-700">FACULDADE DE CIÊNCIAS E TECNOLOGIA</p>
                </div>

                {/* Cover Middle Title */}
                <div className="my-8">
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 uppercase tracking-wide leading-snug">
                    O IMPACTO DA MENTORIA INTELIGENTE NA ESCRITA ACADÊMICA
                  </h3>
                  <p className="text-xs font-sans italic text-slate-600 mt-2 capitalize">
                    {template.description}
                  </p>
                </div>

                {/* Cover Bottom Author & City */}
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-slate-800 uppercase tracking-widest">
                    AUTOR: [SEU NOME COMPLETO AQUI]
                  </div>
                  <div className="border-t border-slate-200 pt-3 text-xs text-slate-600 uppercase font-sans">
                    CIDADE DA INSTITUIÇÃO — 2026
                  </div>
                </div>
              </div>

              {/* Template Properties Summary */}
              <div className="md:col-span-5 space-y-4 font-sans text-xs">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Conformidade com Norma Local</span>
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                    Este modelo vem pré-configurado com os estilos e recuos oficiais exigidos por{' '}
                    <strong className="text-blue-600 dark:text-blue-400">{regionalConfig.defaultNorm}</strong>.
                  </p>
                  
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Fonte Principal:</span>
                      <strong className="text-slate-800 dark:text-slate-200">Times / Arial 12pt</strong>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Espaçamento:</span>
                      <strong className="text-slate-800 dark:text-slate-200">1,5 linhas</strong>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Recuo de Parágrafo:</span>
                      <strong className="text-slate-800 dark:text-slate-200">1,25 cm</strong>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>Citações Longas (&gt;3 linhas):</span>
                      <strong className="text-slate-800 dark:text-slate-200">Recuo 4cm, 10pt</strong>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-xl border border-blue-200 dark:border-blue-800/50 text-blue-900 dark:text-blue-200">
                  <p className="font-semibold mb-1">💡 Dica de Utilização:</p>
                  <p className="text-[11px] text-blue-700 dark:text-blue-300 leading-relaxed">
                    Você pode alterar os capítulos no editor a qualquer momento. O Worconsince Advisor auditará automaticamente se você esquecer alguma citação obrigatoria.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Chapter Structure Breakdown */}
          {activeTab === 'structure' && (
            <div className="space-y-3 font-sans">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                Capítulos Pré-carregados neste modelo:
              </h3>
              <div className="space-y-2">
                {template.sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start justify-between"
                  >
                    <div className="flex items-start space-x-3">
                      <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {sec.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-mono bg-slate-50 dark:bg-slate-900 p-2 rounded border border-slate-100 dark:border-slate-800">
                          "{sec.previewSnippet}"
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        sec.type === 'pre'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : sec.type === 'text'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {sec.type === 'pre' ? 'Pré-textual' : sec.type === 'text' ? 'Textual' : 'Pós-textual'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Specific Rules for the Region */}
          {activeTab === 'rules' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">
                  Norma {regionalConfig.defaultNorm} ({regionalConfig.name})
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  O Worconsince pré-configurou todas as margens, numerações de página e ordenações bibliográficas conforme exigido na norma institucional de {regionalConfig.name}.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block mb-1">Capa & Folha de Rosto:</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      Centralizado, CAIXA ALTA, sem pontuação final no título.
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block mb-1">Citações Autor-Data:</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      (SOBRENOME, Ano, p. XX) em caixa alta dentro de parênteses.
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block mb-1">Referências:</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      Alinhamento à esquerda, espaçamento simples, ordenação alfabética.
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block mb-1">Paginação:</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      Canto superior direito a partir da Introdução (3cm da borda).
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Action Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/90 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {t.cancel}
          </button>

          <button
            onClick={() => {
              onSelectTemplate(template);
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white flex items-center space-x-2 shadow-lg shadow-emerald-950/50 transition-all transform hover:scale-105 cursor-pointer"
          >
            <span>{t.useTemplate}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
