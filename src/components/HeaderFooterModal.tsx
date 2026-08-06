import React, { useState } from 'react';
import { X, Check, AlignRight, AlignCenter, AlignLeft, Sliders, Layout, Scissors, ShieldCheck, Ruler } from 'lucide-react';
import { CountryCode } from '../types';
import { getTranslation } from '../lib/translations';

export interface HeaderFooterConfig {
  workType: 'tcc' | 'thesis' | 'dissertation' | 'monograph' | 'article' | 'report' | 'project';
  enableHeader: boolean;
  headerText: string;
  enableFooter: boolean;
  footerText: string;
  pageNumberPosition: 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center' | 'none';
  showOnPreTextual: boolean;
  startPageNumber: number;
  marginTopCm: number;
  marginBottomCm: number;
  marginLeftCm: number;
  marginRightCm: number;
}

interface HeaderFooterModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: CountryCode;
  norm: string;
  config: HeaderFooterConfig;
  onSave: (newConfig: HeaderFooterConfig) => void;
}

export const HeaderFooterModal: React.FC<HeaderFooterModalProps> = ({
  isOpen,
  onClose,
  country,
  norm,
  config,
  onSave,
}) => {
  const t = getTranslation(country);
  const [workType, setWorkType] = useState<HeaderFooterConfig['workType']>(config.workType || 'tcc');
  const [enableHeader, setEnableHeader] = useState<boolean>(config.enableHeader ?? false);
  const [headerText, setHeaderText] = useState<string>(config.headerText || 'UNIVERSITÉ DE KINSHASA / UNILU / ABNT');
  const [enableFooter, setEnableFooter] = useState<boolean>(config.enableFooter ?? true);
  const [footerText, setFooterText] = useState<string>(config.footerText || 'worconsince • Mentorat Pédagogique');
  
  const [pageNumberPosition, setPageNumberPosition] = useState<HeaderFooterConfig['pageNumberPosition']>(
    config.pageNumberPosition || 'bottom-center'
  );
  const [showOnPreTextual, setShowOnPreTextual] = useState<boolean>(config.showOnPreTextual || false);
  const [startPageNumber, setStartPageNumber] = useState<number>(config.startPageNumber || 1);

  // Margins in CM
  const [marginTopCm, setMarginTopCm] = useState<number>(config.marginTopCm || 3.0);
  const [marginBottomCm, setMarginBottomCm] = useState<number>(config.marginBottomCm || 2.0);
  const [marginLeftCm, setMarginLeftCm] = useState<number>(config.marginLeftCm || 3.0);
  const [marginRightCm, setMarginRightCm] = useState<number>(config.marginRightCm || 2.0);

  if (!isOpen) return null;

  const handleApplyPresetMargins = (preset: 'norm' | 'narrow' | 'moderate') => {
    if (preset === 'norm') {
      setMarginTopCm(3.0);
      setMarginBottomCm(2.0);
      setMarginLeftCm(3.0);
      setMarginRightCm(2.0);
    } else if (preset === 'narrow') {
      setMarginTopCm(1.5);
      setMarginBottomCm(1.5);
      setMarginLeftCm(1.5);
      setMarginRightCm(1.5);
    } else if (preset === 'moderate') {
      setMarginTopCm(2.5);
      setMarginBottomCm(2.5);
      setMarginLeftCm(3.0);
      setMarginRightCm(3.0);
    }
  };

  const handleSave = () => {
    onSave({
      workType,
      enableHeader,
      headerText,
      enableFooter,
      footerText,
      pageNumberPosition,
      showOnPreTextual,
      startPageNumber,
      marginTopCm,
      marginBottomCm,
      marginLeftCm,
      marginRightCm,
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 animate-in fade-in duration-200 cursor-default max-h-[90vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 relative border-b border-slate-800 shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sliders className="w-4 h-4" />
            <span>Formatador de Trabalhos Acadêmicos</span>
          </div>

          <h2 className="text-xl font-black text-white">Configuração Completa do Documento ({norm})</h2>
          <p className="text-xs text-slate-300 mt-1">
            Ajuste o tipo de trabalho, cabeçalhos, rodapés, numeração de páginas e margens em centímetros.
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">

          {/* 1. Tipo de Trabalho Acadêmico */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-1.5">
              <Layout className="w-4 h-4 text-indigo-600" />
              <span>1. Tipo de Trabalho Acadêmico</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'tcc', label: 'TCC / Monografia' },
                { id: 'dissertation', label: 'Dissertação Mestrado' },
                { id: 'thesis', label: 'Tese Doutoramento' },
                { id: 'article', label: 'Artigo Científico' },
                { id: 'report', label: 'Relatório Técnico' },
                { id: 'project', label: 'Projeto de Pesquisa' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setWorkType(item.id as HeaderFooterConfig['workType'])}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                    workType === item.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Cabeçalho & Rodapé Toggles & Content */}
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-1.5">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <span>2. Presença de Cabeçalho e Rodapé</span>
            </label>

            {/* Layout Presets Selection */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => { setEnableHeader(false); setEnableFooter(true); }}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                  !enableHeader && enableFooter
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="block font-bold">Apenas Rodapé</span>
                <span className="text-[10px] text-slate-500 font-normal">Mais comum em TCCs/Teses</span>
              </button>

              <button
                type="button"
                onClick={() => { setEnableHeader(true); setEnableFooter(false); }}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                  enableHeader && !enableFooter
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="block font-bold">Apenas Cabeçalho</span>
                <span className="text-[10px] text-slate-500 font-normal">Estilo institucional</span>
              </button>

              <button
                type="button"
                onClick={() => { setEnableHeader(true); setEnableFooter(true); }}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                  enableHeader && enableFooter
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="block font-bold">Ambos (Dois)</span>
                <span className="text-[10px] text-slate-500 font-normal">Cabeçalho + Rodapé</span>
              </button>

              <button
                type="button"
                onClick={() => { setEnableHeader(false); setEnableFooter(false); }}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                  !enableHeader && !enableFooter
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="block font-bold">Nenhum</span>
                <span className="text-[10px] text-slate-500 font-normal">Sem moldura</span>
              </button>
            </div>

            {/* Header Text Details */}
            {enableHeader && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 animate-in fade-in">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  Texto do Cabeçalho Superior:
                </label>
                <input
                  type="text"
                  value={headerText}
                  onChange={(e) => setHeaderText(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-sans text-slate-900 dark:text-white"
                  placeholder="Ex: UNIVERSITÉ DE KINSHASA - FACULTÉ DES SCIENCES"
                />
              </div>
            )}

            {/* Footer Text Details */}
            {enableFooter && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 animate-in fade-in">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  Texto do Rodapé Inferior:
                </label>
                <input
                  type="text"
                  value={footerText}
                  onChange={(e) => setFooterText(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-sans text-slate-900 dark:text-white"
                  placeholder="Ex: worconsince • Edição Científica"
                />
              </div>
            )}
          </div>

          {/* 3. Posição da Numeração de Páginas */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block">
              3. Numeração de Páginas
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'top-right', label: 'Superior Direita', icon: AlignRight, desc: 'Padrão ABNT / CAMES' },
                { id: 'top-center', label: 'Superior Centro', icon: AlignCenter, desc: 'Centralizado no topo' },
                { id: 'bottom-right', label: 'Inferior Direita', icon: AlignRight, desc: 'Rodapé à direita' },
                { id: 'bottom-center', label: 'Inferior Centro', icon: AlignCenter, desc: 'Artigos / Ensaios' },
                { id: 'bottom-left', label: 'Inferior Esquerda', icon: AlignLeft, desc: 'Rodapé à esquerda' },
                { id: 'none', label: 'Ocultar Número', icon: X, desc: 'Sem numeração' },
              ].map((pos) => {
                const IconComp = pos.icon;
                return (
                  <button
                    key={pos.id}
                    type="button"
                    onClick={() => setPageNumberPosition(pos.id as HeaderFooterConfig['pageNumberPosition'])}
                    className={`p-2.5 rounded-2xl border text-left flex items-center space-x-2 transition-all ${
                      pageNumberPosition === pos.id
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/80 ring-2 ring-indigo-500 text-indigo-950 dark:text-indigo-200 font-bold'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <IconComp className="w-4 h-4 text-indigo-600 shrink-0" />
                    <div className="text-xs">
                      <p>{pos.label}</p>
                      <span className="text-[10px] text-slate-500 font-normal block">{pos.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between p-3 bg-indigo-50/80 dark:bg-indigo-950/40 rounded-2xl border border-indigo-200 dark:border-indigo-800">
              <div>
                <span className="text-xs font-bold text-indigo-950 dark:text-indigo-200 block">
                  Omitir Número na Capa / Elementos Pré-Textuais
                </span>
                <span className="text-[10px] text-indigo-800 dark:text-indigo-300">
                  Exigência {norm}: A capa conta mas a numeração só aparece a partir da Introdução.
                </span>
              </div>
              <input
                type="checkbox"
                checked={!showOnPreTextual}
                onChange={(e) => setShowOnPreTextual(!e.target.checked)}
                className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
            </div>
          </div>

          {/* 4. Configuração Personalizada de Margens (cm) */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-1.5">
                <Ruler className="w-4 h-4 text-indigo-600" />
                <span>4. Margens da Folha A4 (em cm)</span>
              </label>

              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => handleApplyPresetMargins('norm')}
                  className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white rounded text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-colors"
                >
                  Padrão {norm}
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPresetMargins('narrow')}
                  className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white rounded text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-colors"
                >
                  Estreitas (1.5cm)
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPresetMargins('moderate')}
                  className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 hover:bg-indigo-600 hover:text-white rounded text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-colors"
                >
                  Moderada
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Superior:</label>
                <div className="flex items-center space-x-1">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="6"
                    value={marginTopCm}
                    onChange={(e) => setMarginTopCm(parseFloat(e.target.value) || 3.0)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-center"
                  />
                  <span className="text-xs text-slate-500 font-mono">cm</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Esquerda:</label>
                <div className="flex items-center space-x-1">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="6"
                    value={marginLeftCm}
                    onChange={(e) => setMarginLeftCm(parseFloat(e.target.value) || 3.0)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-center"
                  />
                  <span className="text-xs text-slate-500 font-mono">cm</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Inferior:</label>
                <div className="flex items-center space-x-1">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="6"
                    value={marginBottomCm}
                    onChange={(e) => setMarginBottomCm(parseFloat(e.target.value) || 2.0)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-center"
                  />
                  <span className="text-xs text-slate-500 font-mono">cm</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Direita:</label>
                <div className="flex items-center space-x-1">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="6"
                    value={marginRightCm}
                    onChange={(e) => setMarginRightCm(parseFloat(e.target.value) || 2.0)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-center"
                  />
                  <span className="text-xs text-slate-500 font-mono">cm</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 flex justify-end space-x-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-1.5"
          >
            <Check className="w-4 h-4 text-emerald-300" />
            <span>Aplicar Formatação de Página</span>
          </button>
        </div>
      </div>
    </div>
  );
};

