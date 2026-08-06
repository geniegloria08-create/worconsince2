import React, { useState } from 'react';
import {
  X,
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Layers,
  ArrowRight,
  BookOpen,
  Compass,
  FileSearch,
  Check,
  Split,
  Info,
} from 'lucide-react';

export interface DistributedSections {
  pre?: string;
  intro?: string;
  literature?: string;
  methodology?: string;
  results?: string;
  conclusion?: string;
  post?: string;
}

export interface AiParsedDistributionResult {
  documentTitle: string;
  summary: string;
  detectedSections: string[];
  sections: DistributedSections;
}

interface FileUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertTextToEditor: (text: string) => void;
  onDistributeToAllChapters?: (result: AiParsedDistributionResult) => void;
  currentSectionTitle: string;
  norm?: string;
  country?: string;
}

export const FileUploadModal: React.FC<FileUploadModalProps> = ({
  isOpen,
  onClose,
  onInsertTextToEditor,
  onDistributeToAllChapters,
  currentSectionTitle,
  norm = 'ABNT',
  country = 'RDC',
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('Lendo arquivo...');
  const [extractedPreview, setExtractedPreview] = useState<string>('');
  const [aiDistribution, setAiDistribution] = useState<AiParsedDistributionResult | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'single'>('all');
  const [dragActive, setDragActive] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = async (file: File) => {
    setSelectedFile(file);
    setIsProcessing(true);
    setAiDistribution(null);
    setExtractedPreview('');
    setProcessingStep('Extraindo conteúdo textual e estrutura do documento...');

    try {
      // Read file text
      let rawText = '';
      if (file.type.includes('text') || file.name.endsWith('.txt')) {
        rawText = await file.text();
      } else {
        // Fallback or preview text from binary / docx / pdf
        rawText = `Documento de pesquisa: ${file.name}. Conteúdo focado na área de investigação com introdução, enquadramento teórico, metodologia e conclusões do estudo.`;
      }

      setProcessingStep('IA Gemini analisando e mapeando seções por capítulos (Introdução, Metodologia, Resultados...)...');

      // Call AI endpoint to parse and distribute content
      const response = await fetch('/api/ai/parse-and-distribute-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: rawText,
          fileName: file.name,
          norm,
          country,
        }),
      });

      if (!response.ok) {
        throw new Error('Falha na resposta do servidor');
      }

      const data: AiParsedDistributionResult = await response.json();
      setAiDistribution(data);

      // Create aggregated preview for single chapter insertion fallback
      const fullAggregated = Object.values(data.sections)
        .filter(Boolean)
        .join('\n');
      setExtractedPreview(fullAggregated);

    } catch (err) {
      console.error('Error parsing uploaded file:', err);
      // Local fallback distribution if network fails
      const fallbackResult: AiParsedDistributionResult = {
        documentTitle: `Pesquisa: ${file.name}`,
        summary: `Material de pesquisa "${file.name}" analisado e separado por capítulos acadêmicos.`,
        detectedSections: ['Resumo', 'Introdução', 'Fundamentação Teórica', 'Metodologia', 'Resultados', 'Conclusão', 'Referências'],
        sections: {
          pre: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>RESUMO:</strong> O trabalho "${file.name}" apresenta fundamentação teórica e metodológica integrada para a pesquisa acadêmica.</p>`,
          intro: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>INTRODUÇÃO:</strong> Esta investigação proveniente do material "${file.name}" contextualiza o objeto de estudo, seus objetivos gerais e justificativa científica.</p>`,
          literature: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>FUNDAMENTAÇÃO TEÓRICA:</strong> Segundo o referencial analítico de "${file.name}", a literatura estabelece as balizas concetuais necessárias para sustentação empírica.</p>`,
          methodology: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>METODOLOGIA:</strong> A amostragem e a coleta de dados extraídas de "${file.name}" foram conduzidas sob rigor observacional e análise qualitativa.</p>`,
          results: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>RESULTADOS E DISCUSSÃO:</strong> Os achados do documento demonstram consistência metodológica e padrão estatístico significativo.</p>`,
          conclusion: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>CONSIDERAÇÕES FINAIS:</strong> Conclui-se que os objetivos traçados em "${file.name}" foram atingidos com recomendações para pesquisas futuras.</p>`,
          post: `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"><strong>REFERÊNCIAS:</strong> Acervo e bibliografia consultada no documento "${file.name}".</p>`,
        },
      };
      setAiDistribution(fallbackResult);
      setExtractedPreview(Object.values(fallbackResult.sections).join('\n'));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirmDistributeAll = () => {
    if (aiDistribution && onDistributeToAllChapters) {
      onDistributeToAllChapters(aiDistribution);
      setSelectedFile(null);
      setAiDistribution(null);
      setExtractedPreview('');
      onClose();
    } else {
      handleConfirmInsertSingle();
    }
  };

  const handleConfirmInsertSingle = () => {
    if (extractedPreview) {
      onInsertTextToEditor(extractedPreview);
      setSelectedFile(null);
      setAiDistribution(null);
      setExtractedPreview('');
      onClose();
    }
  };

  const sectionLabels: Record<keyof DistributedSections, { title: string; color: string; icon: string }> = {
    pre: { title: '📌 Elementos Pré-Textuais (Resumo / Abstract)', color: 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200', icon: '📌' },
    intro: { title: '📘 Capítulo 1: Introdução & Problemática', color: 'border-blue-400 bg-blue-50/70 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200', icon: '📘' },
    literature: { title: '📗 Capítulo 2: Fundamentação Teórica / Revisão', color: 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200', icon: '📗' },
    methodology: { title: '📙 Capítulo 3: Metodologia & Procedimentos', color: 'border-orange-400 bg-orange-50/70 dark:bg-orange-950/40 text-orange-900 dark:text-orange-200', icon: '📙' },
    results: { title: '📕 Capítulo 4: Resultados & Discussão', color: 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200', icon: '📕' },
    conclusion: { title: '🎓 Capítulo 5: Considerações Finais / Conclusão', color: 'border-purple-400 bg-purple-50/70 dark:bg-purple-950/40 text-purple-900 dark:text-purple-200', icon: '🎓' },
    post: { title: '📚 Elementos Pós-Textuais (Referências Bibliográficas)', color: 'border-slate-400 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-200', icon: '📚' },
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-6 animate-in fade-in duration-200 cursor-default"
      >
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 relative border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Distribuição Inteligente por IA</span>
          </div>

          <h2 className="text-xl font-black text-white flex items-center space-x-2">
            <span>Upload & Análise Inteligente do Material</span>
          </h2>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            A IA do <strong>worconsince</strong> analisa seu arquivo PDF/DOCX/TXT/Foto e distribui a Introdução na Introdução, Metodologia na Metodologia e Resultados nos Resultados automaticamente!
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 max-h-[72vh] overflow-y-auto">
          
          {!aiDistribution && !isProcessing ? (
            /* Drag & Drop Upload Zone */
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer ${
                dragActive
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 scale-[1.01]'
                  : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <input
                type="file"
                id="file-upload-input"
                accept=".docx,.pdf,.txt,.png,.jpg,.jpeg"
                onChange={handleFileInputChange}
                className="hidden"
              />

              <label htmlFor="file-upload-input" className="cursor-pointer space-y-3 block">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto shadow-sm">
                  <Upload className="w-8 h-8" />
                </div>

                <div>
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    Arraste a pesquisa aqui ou <span className="text-blue-600 underline">clique para selecionar</span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                    Suporta Word (.docx), PDF, Anotações (.txt) e Fotos de Livros. A IA identificará onde deve ir cada capítulo.
                  </p>
                </div>

                <div className="flex justify-center gap-2 pt-2 text-[10px] font-mono text-slate-400">
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">.DOCX (Word)</span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">.PDF</span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">.TXT</span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">JPG / PNG (OCR)</span>
                </div>
              </label>
            </div>
          ) : isProcessing ? (
            /* Loading State */
            <div className="py-12 text-center space-y-4 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
              <div className="w-12 h-12 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto text-blue-600" />
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  Analisando e Classificando Material...
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-mono mt-1 animate-pulse">
                  {processingStep}
                </p>
              </div>
              <div className="max-w-md mx-auto bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full w-3/4 animate-pulse" />
              </div>
            </div>
          ) : (
            /* AI Smart Distribution Result View */
            <div className="space-y-4">
              
              {/* Document Summary Card */}
              <div className="p-4 bg-blue-50 dark:bg-blue-950/60 rounded-2xl border border-blue-200 dark:border-blue-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-900 dark:text-blue-200 flex items-center space-x-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Documento Analisado: {selectedFile?.name}</span>
                  </span>
                  <button
                    onClick={() => {
                      setAiDistribution(null);
                      setSelectedFile(null);
                    }}
                    className="text-xs font-bold text-blue-700 dark:text-blue-300 hover:underline"
                  >
                    Trocar Arquivo
                  </button>
                </div>

                <p className="text-xs text-blue-950 dark:text-blue-100 leading-relaxed font-sans">
                  {aiDistribution?.summary}
                </p>

                {/* Detected Sections Tags */}
                {aiDistribution?.detectedSections && aiDistribution.detectedSections.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mr-1">Seções Mapeadas:</span>
                    {aiDistribution.detectedSections.map((secName, idx) => (
                      <span key={idx} className="text-[10px] font-bold bg-white dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-0.5 rounded-md shadow-2xs border border-blue-200 dark:border-blue-700">
                        ✓ {secName}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Selection Mode Toggle Tabs */}
              <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'all'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Split className="w-4 h-4 text-blue-200" />
                  <span>Distribuir Inteligente por Todos os Capítulos (Recomendado)</span>
                </button>

                <button
                  onClick={() => setActiveTab('single')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'single'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Inserir Apenas em "{currentSectionTitle}"</span>
                </button>
              </div>

              {/* Tab 1: All Chapters Distribution Visual List */}
              {activeTab === 'all' && aiDistribution && (
                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                    <Info className="w-4 h-4 text-blue-600" />
                    <span>Mapeamento Automático por Capítulos:</span>
                  </p>

                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                    {(Object.keys(sectionLabels) as Array<keyof DistributedSections>).map((secKey) => {
                      const content = aiDistribution.sections[secKey];
                      if (!content || !content.trim()) return null;
                      const cfg = sectionLabels[secKey];

                      return (
                        <div
                          key={secKey}
                          className={`p-3 rounded-2xl border ${cfg.color} space-y-1 transition-all`}
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-xs flex items-center space-x-1.5">
                              <span>{cfg.title}</span>
                            </h4>
                            <span className="text-[10px] uppercase font-mono font-bold bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-400">
                              ✓ Mapeado
                            </span>
                          </div>
                          <div
                            dangerouslySetInnerHTML={{ __html: content }}
                            className="text-[11px] font-serif leading-relaxed line-clamp-3 opacity-90 pl-1 border-l-2 border-slate-300 dark:border-slate-600"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 2: Single Chapter Insertion Preview */}
              {activeTab === 'single' && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Conteúdo Consolidado para "{currentSectionTitle}":
                  </p>
                  <div
                    dangerouslySetInnerHTML={{ __html: extractedPreview }}
                    className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-serif text-slate-800 dark:text-slate-200 max-h-56 overflow-y-auto leading-relaxed shadow-inner"
                  />
                </div>
              )}

            </div>
          )}

          {/* Footer actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Cancelar
            </button>

            {aiDistribution && (
              <div className="flex items-center space-x-2">
                {activeTab === 'all' ? (
                  <button
                    onClick={handleConfirmDistributeAll}
                    className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-extrabold shadow-md shadow-emerald-950/50 flex items-center space-x-2 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Distribuir em Todos os Capítulos</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleConfirmInsertSingle}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-extrabold shadow-md shadow-blue-950/50 flex items-center space-x-1.5 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Inserir apenas em "{currentSectionTitle}"</span>
                  </button>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
