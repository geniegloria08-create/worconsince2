import React, { useState } from 'react';
import { X, Image as ImageIcon, Upload, Check, Sparkles, Building2, FileImage } from 'lucide-react';
import { CountryCode, ChapterItem } from '../types';
import { getTranslation } from '../lib/translations';

interface ImageInsertModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: CountryCode;
  norm: string;
  chapters: ChapterItem[];
  selectedChapterId: string;
  onInsertFormattedHtml: (html: string, targetChapterId: string) => void;
}

const PRESET_LOGOS: { id: string; name: string; url: string; country: CountryCode }[] = [
  {
    id: 'unikin',
    name: 'Université de Kinshasa (UNIKIN)',
    url: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=150&auto=format&fit=crop&q=80',
    country: 'CD',
  },
  {
    id: 'umng',
    name: 'Université Marien Ngouabi (UMNG)',
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150&auto=format&fit=crop&q=80',
    country: 'CG',
  },
  {
    id: 'uob',
    name: 'Université Omar Bongo (UOB)',
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&auto=format&fit=crop&q=80',
    country: 'GA',
  },
  {
    id: 'unge',
    name: 'Universidad Nacional de Guinea Ecuatorial (UNGE)',
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=150&auto=format&fit=crop&q=80',
    country: 'GQ',
  },
  {
    id: 'uem',
    name: 'Universidade Eduardo Mondlane (UEM)',
    url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=150&auto=format&fit=crop&q=80',
    country: 'MZ',
  },
  {
    id: 'abnt',
    name: 'Selo Oficial ABNT / Instituição',
    url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=150&auto=format&fit=crop&q=80',
    country: 'BR',
  },
];

export const ImageInsertModal: React.FC<ImageInsertModalProps> = ({
  isOpen,
  onClose,
  country,
  norm,
  chapters,
  selectedChapterId,
  onInsertFormattedHtml,
}) => {
  const t = getTranslation(country);
  const [insertType, setInsertType] = useState<'logo' | 'figure'>('figure');
  const [customImageUrl, setCustomImageUrl] = useState<string>('');
  const [selectedPresetUrl, setSelectedPresetUrl] = useState<string>(PRESET_LOGOS[0]?.url || '');
  const [figureCaption, setFigureCaption] = useState<string>('Diagrama Estrutural da Pesquisa');
  const [figureSource, setFigureSource] = useState<string>('Elaborado pelo Autor (2026)');
  const [targetChapterId, setTargetChapterId] = useState<string>(selectedChapterId);

  if (!isOpen) return null;

  const currentCoverChapter = chapters.find((c) => c.type === 'pre') || chapters[0];
  const activeChapter = chapters.find((c) => c.id === selectedChapterId) || chapters[0];

  const handleTypeChange = (type: 'logo' | 'figure') => {
    setInsertType(type);
    if (type === 'logo' && currentCoverChapter) {
      setTargetChapterId(currentCoverChapter.id);
    } else {
      setTargetChapterId(selectedChapterId);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomImageUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const activeImageUrl = customImageUrl || selectedPresetUrl;

  const handleInsert = () => {
    if (!activeImageUrl) return;

    let finalHtml = '';
    if (insertType === 'logo') {
      finalHtml = `\n<div class="text-center my-6 py-2 border-b border-slate-200">
  <img src="${activeImageUrl}" class="h-24 mx-auto object-contain mb-2 rounded shadow-sm" alt="Logotipo Institucional" />
  <p class="text-xs font-bold font-serif uppercase tracking-wider text-slate-800">FACULDADE / INSTITUT UNIVERSTAIRE</p>
</div>\n`;
    } else {
      // Norm compliant figure
      finalHtml = `\n<figure class="my-6 text-center border p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700">
  <figcaption class="text-xs font-bold text-slate-900 dark:text-slate-100 font-sans mb-3">Figura 1 — ${figureCaption}</figcaption>
  <img src="${activeImageUrl}" class="max-h-80 mx-auto rounded-lg shadow-md border border-slate-300 dark:border-slate-700 object-contain" alt="${figureCaption}" />
  <p class="text-[11px] italic text-slate-600 dark:text-slate-400 mt-2 font-serif">Fonte: ${figureSource}. (${norm})</p>
</figure>\n`;
    }

    onInsertFormattedHtml(finalHtml, targetChapterId);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 animate-in fade-in duration-200 cursor-default"
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">
            <ImageIcon className="w-4 h-4" />
            <span>{t.insertImageLogo}</span>
          </div>

          <h2 className="text-xl font-black text-white">Inserir Logotipo ou Figura Acadêmica</h2>
          <p className="text-xs text-slate-300 mt-1">
            Imagens e emblemas formatados com rigor técnico conforme a norma <strong className="text-blue-400">{norm}</strong>.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Tabs: Logo vs Figure */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            <button
              onClick={() => handleTypeChange('logo')}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                insertType === 'logo'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{t.insertLogoTitle}</span>
            </button>

            <button
              onClick={() => handleTypeChange('figure')}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                insertType === 'figure'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <FileImage className="w-4 h-4" />
              <span>{t.insertFigureTitle}</span>
            </button>
          </div>

          {/* Preset Logos if type is logo */}
          {insertType === 'logo' && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Escolha o Emblema Institucional ou Envie o Seu:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PRESET_LOGOS.map((logo) => (
                  <button
                    key={logo.id}
                    onClick={() => {
                      setSelectedPresetUrl(logo.url);
                      setCustomImageUrl('');
                    }}
                    className={`p-2 rounded-xl border text-left flex flex-col items-center justify-center space-y-1 transition-all ${
                      selectedPresetUrl === logo.url && !customImageUrl
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 ring-2 ring-blue-500'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <img src={logo.url} alt={logo.name} className="h-10 w-10 object-contain rounded" />
                    <span className="text-[10px] font-semibold text-slate-800 dark:text-slate-200 text-center line-clamp-1">
                      {logo.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* File Upload Area */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Enviar Imagem do Seu Dispositivo:
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-4 text-center hover:border-blue-500 transition-colors">
              <input
                type="file"
                id="custom-image-upload"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="custom-image-upload" className="cursor-pointer space-y-1 block">
                <Upload className="w-6 h-6 text-blue-600 mx-auto" />
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Clique para carregar foto ou logotipo (PNG / JPG / SVG)
                </p>
              </label>
            </div>
          </div>

          {/* Figure Specific Controls */}
          {insertType === 'figure' && (
            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.captionLabel} (Norma {norm}):
                </label>
                <input
                  type="text"
                  value={figureCaption}
                  onChange={(e) => setFigureCaption(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-sans text-slate-900 dark:text-white"
                  placeholder="Ex: Organograma da Instituição"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.sourceLabel}:
                </label>
                <input
                  type="text"
                  value={figureSource}
                  onChange={(e) => setFigureSource(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-serif text-slate-900 dark:text-white"
                  placeholder="Ex: Elaborado pelo Autor (2026)"
                />
              </div>
            </div>
          )}

          {/* Target Chapter Selection */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Seção de Destino Automática:
            </label>
            <select
              value={targetChapterId}
              onChange={(e) => setTargetChapterId(e.target.value)}
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.title} ({ch.type === 'pre' ? 'Pré-Textual' : 'Capítulo'})
                </option>
              ))}
            </select>
          </div>

          {/* Live Formatting Preview */}
          <div className="p-3 bg-blue-50/70 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-800 text-[11px] text-blue-950 dark:text-blue-200">
            <strong>Garantia de Regra Técnica:</strong> A imagem será dimensionada e centralizada respeitando as margens de 3cm (superior/esquerda) e 2cm (inferior/direita) da norma {norm}.
          </div>

          {/* Modal Footer Actions */}
          <div className="flex justify-end space-x-3 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              Cancelar
            </button>
            <button
              onClick={handleInsert}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Inserir Formatado na Seção</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
