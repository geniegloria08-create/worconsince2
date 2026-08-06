import React, { useState } from 'react';
import {
  X,
  ListOrdered,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  FileText,
  ArrowRight,
  Info,
  Sliders,
  Check,
} from 'lucide-react';
import { Chapter } from '../types';
import { generateTocEntries, generateTocHTML, TocEntry } from '../lib/tocGenerator';

interface TableOfContentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapters: Chapter[];
  norm: string;
  onInjectToc: (tocHtml: string, targetChapterId: string) => void;
}

export const TableOfContentsModal: React.FC<TableOfContentsModalProps> = ({
  isOpen,
  onClose,
  chapters,
  norm,
  onInjectToc,
}) => {
  if (!isOpen) return null;

  const [entries, setEntries] = useState<TocEntry[]>(() => generateTocEntries(chapters));
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Identify pre-textual chapter to insert into, or find/create Sumário chapter
  const sumarioChapter = chapters.find(
    (c) =>
      c.title.toUpperCase().includes('SUMÁRIO') ||
      c.title.toUpperCase().includes('ÍNDICE') ||
      c.title.toUpperCase().includes('TABLE OF CONTENTS')
  ) || chapters.find((c) => c.type === 'pre') || chapters[0];

  const handleRecalculate = () => {
    setEntries(generateTocEntries(chapters));
  };

  const handleInject = () => {
    const tocHtml = generateTocHTML(entries, norm);
    onInjectToc(tocHtml, sumarioChapter.id);
    setSuccessMsg(`Sumário automático atualizado e inserido com sucesso na seção "${sumarioChapter.title}"!`);
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 2000);
  };

  const generatedHtml = generateTocHTML(entries, norm);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 cursor-pointer overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto animate-in zoom-in-95 duration-200 cursor-default"
      >
        
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white p-6 relative border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
              <ListOrdered className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-0.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Rigor Acadêmico Universal</span>
              </div>
              <h3 className="font-extrabold text-lg text-white">Gerador de Sumário / Índice Automático</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 dark:bg-blue-950/40 p-4 border-b border-blue-200 dark:border-blue-900 flex items-center justify-between text-xs text-blue-900 dark:text-blue-200">
          <div className="flex items-center space-x-2">
            <Info className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              O sistema lê a estrutura de capítulos e subtítulos (H1, H2, H3), calcula a numeração pontilhada e atribui o número estimado de páginas segundo a norma <strong>{norm}</strong>.
            </span>
          </div>

          <button
            onClick={handleRecalculate}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold flex items-center space-x-1 shrink-0 transition-all active:scale-95 ml-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Recalcular</span>
          </button>
        </div>

        {/* Success Toast */}
        {successMsg && (
          <div className="bg-emerald-600 text-white p-3 text-xs font-bold text-center flex items-center justify-center space-x-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Main Grid: Entries List + Live Preview */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-h-[65vh] overflow-y-auto custom-scrollbar">
          
          {/* Left Column: Entries Hierarchy Table */}
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Seções Detectadas ({entries.length}):
              </span>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-mono font-bold text-slate-600 dark:text-slate-400">
                Alvo: {sumarioChapter.title}
              </span>
            </div>

            <div className="space-y-1.5 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 bg-slate-50 dark:bg-slate-850 max-h-[380px] overflow-y-auto">
              {entries.length === 0 ? (
                <p className="text-slate-500 italic text-center py-6">Nenhum capítulo ou título detectado no momento.</p>
              ) : (
                entries.map((entry) => (
                  <div
                    key={entry.id}
                    className={`p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs font-serif ${
                      entry.level === 1 ? 'font-bold' : entry.level === 2 ? 'pl-4' : 'pl-7 italic text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2 truncate">
                      {entry.numberPrefix && (
                        <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">{entry.numberPrefix}</span>
                      )}
                      <span className="truncate">{entry.title}</span>
                    </div>

                    <span className="font-mono text-[11px] font-bold text-slate-500 shrink-0 ml-2">
                      Pág. {entry.pageEstimate}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Live Formatted Preview */}
          <div className="lg:col-span-7 bg-slate-100 dark:bg-slate-950 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span>Pré-visualização do Sumário Impresso:</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded">
                  Líderes Pontilhados Ativos
                </span>
              </div>

              <div
                dangerouslySetInnerHTML={{ __html: generatedHtml }}
                className="transform scale-95 origin-top transition-all"
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={handleInject}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-extrabold text-xs shadow-lg flex items-center justify-center space-x-2 transition-all active:scale-95"
              >
                <Check className="w-4 h-4" />
                <span>Injetar / Atualizar Sumário no Documento</span>
              </button>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            Destino da inserção: <strong className="text-slate-900 dark:text-white">{sumarioChapter.title}</strong>
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
