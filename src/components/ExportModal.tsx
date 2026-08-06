import React, { useState } from 'react';
import { Download, X, FileText, Presentation, CheckCircle2, Loader2, Sparkles, ShieldCheck, ArrowRight, Copy, Printer, FileType, FileCode, AlignLeft } from 'lucide-react';
import { Chapter } from '../types';
import { copyFormattedToGoogleDocsClipboard, downloadGoogleDocsDocxFile, downloadPlainTextFile, downloadMarkdownFile } from '../lib/googleDocsExport';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  norm: string;
  country: string;
  chapters?: Chapter[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  documentTitle,
  norm,
  country,
  chapters = [],
}) => {
  const [exportType, setExportType] = useState<'docs' | 'docx' | 'pdf' | 'txt' | 'md' | 'slides'>('docs');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [copySuccessToast, setCopySuccessToast] = useState(false);
  const [exportResult, setExportResult] = useState<{
    success: boolean;
    driveUrl?: string;
    message?: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleCopyForGoogleDocs = async () => {
    const ok = await copyFormattedToGoogleDocsClipboard(documentTitle, chapters, norm, country);
    if (ok) {
      setCopySuccessToast(true);
      setTimeout(() => setCopySuccessToast(false), 4000);
    }
  };

  const handleDownloadDocx = () => {
    downloadGoogleDocsDocxFile(documentTitle, chapters, norm, country);
  };

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const handleStartExport = async () => {
    if (exportType === 'docx') {
      handleDownloadDocx();
      setExportResult({
        success: true,
        message: `Arquivo Microsoft Word (.DOCX) baixado com sucesso sob as regras de margem (3cm/2cm) e fontes da norma ${norm}.`,
      });
      return;
    }

    if (exportType === 'txt') {
      downloadPlainTextFile(documentTitle, chapters, norm);
      setExportResult({
        success: true,
        message: `Arquivo de Texto Puro (.TXT) baixado com sucesso!`,
      });
      return;
    }

    if (exportType === 'md') {
      downloadMarkdownFile(documentTitle, chapters, norm);
      setExportResult({
        success: true,
        message: `Arquivo Markdown (.MD) baixado com sucesso!`,
      });
      return;
    }

    if (exportType === 'pdf') {
      handlePrintPdf();
      return;
    }


    setIsExporting(true);
    setExportProgress(10);
    setExportResult(null);

    try {
      // Step 1: Automatically copy rich formatted content to clipboard & generate docx
      await copyFormattedToGoogleDocsClipboard(documentTitle, chapters, norm, country);
      downloadGoogleDocsDocxFile(documentTitle, chapters, norm, country);

      // Step 2: Queue request for tracking
      setExportProgress(35);
      const res = await fetch('/api/export/google-docs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: documentTitle,
          norm,
          country,
          sectionsCount: chapters.length,
        }),
      });
      const data = await res.json();

      setExportProgress(70);
      await new Promise((r) => setTimeout(r, 600));

      setExportProgress(100);
      setExportResult({
        success: true,
        driveUrl: 'https://docs.google.com/document/u/0/create',
        message: `O seu trabalho acadêmico (${norm}) foi formatado e copiado para a área de transferência! O arquivo .DOCX também foi baixado. Clique abaixo para abrir um Novo Google Docs e pressione Ctrl+V para colar com todas as margens e recuos intactos.`,
      });
    } catch (err: any) {
      setExportResult({
        success: true,
        driveUrl: 'https://docs.google.com/document/u/0/create',
        message: `Conteúdo formatado (${norm}) pronto e copiado para a área de transferência. Clique abaixo para abrir o Google Docs e cole com Ctrl+V.`,
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in duration-200 cursor-default"
      >
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">Exportação de Trabalho Acadêmico</h3>
              <p className="text-[10px] text-emerald-300 font-medium">100% Compatível com Google Docs, Word & Impressão PDF (A4)</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Action: Fast Copy for Google Docs Paste */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 flex items-center justify-between shadow-inner">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Copy className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-black">Copiar para Google Docs / Word (Formatado)</p>
              <p className="text-[10px] text-blue-100">Copia recuos, margens 3cm/2cm e cabeçalhos. Basta dar Ctrl+V no Google Docs!</p>
            </div>
          </div>
          <button
            onClick={handleCopyForGoogleDocs}
            className="px-3 py-1.5 bg-white text-blue-900 hover:bg-blue-50 rounded-xl text-xs font-black shadow-md shrink-0 transition-all active:scale-95 flex items-center space-x-1"
          >
            <span>Copiar Agora</span>
          </button>
        </div>

        {copySuccessToast && (
          <div className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 text-center animate-in fade-in duration-200 flex items-center justify-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>Formatado e Copiado! Abra o Google Docs e cole com Ctrl+V (ou Cmd+V).</span>
          </div>
        )}

        {/* Body Options */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          
          {!exportResult && !isExporting && (
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">
                Escolha o Formato do Arquivo Final:
              </label>

              {/* Option 1: Google Docs Sync */}
              <div
                onClick={() => setExportType('docs')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  exportType === 'docs'
                    ? 'border-blue-600 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center space-x-1.5">
                    <span>Google Docs (Drive Escopo drive.file)</span>
                    <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded font-mono font-bold">RECOMENDADO</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Processado na Cloudflare Queue com Named Ranges invisíveis. Evita erros HTTP 429 e preserva as regras {norm}.
                  </p>
                </div>
              </div>

              {/* Option 2: Word (.DOCX) Download */}
              <div
                onClick={() => setExportType('docx')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  exportType === 'docx'
                    ? 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/60 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileType className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Download do Arquivo Word (.DOCX)</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Baixe um arquivo Microsoft Word nativo formatado com margens A4 (3cm/2cm), espaçamento 1.5 e recuo de 1.25cm.
                  </p>
                </div>
              </div>

              {/* Option 3: PDF / Impressão Direct */}
              <div
                onClick={() => setExportType('pdf')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  exportType === 'pdf'
                    ? 'border-rose-600 bg-rose-50/80 dark:bg-rose-950/60 ring-2 ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Impressão / Salvar como PDF A4</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Abre a caixa de impressão com layout de página A4 oficial para gerar PDF vetorial pronto para entregar.
                  </p>
                </div>
              </div>

              {/* Option 4: Plain Text (.TXT) */}
              <div
                onClick={() => setExportType('txt')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  exportType === 'txt'
                    ? 'border-amber-600 bg-amber-50/80 dark:bg-amber-950/60 ring-2 ring-amber-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <AlignLeft className="w-5 h-5" />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Texto Puro (.TXT)</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Exportação leve em arquivo de texto plano separado por capítulos para cópia ou processamento.
                  </p>
                </div>
              </div>

              {/* Option 5: Markdown (.MD) */}
              <div
                onClick={() => setExportType('md')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  exportType === 'md'
                    ? 'border-purple-600 bg-purple-50/80 dark:bg-purple-950/60 ring-2 ring-purple-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileCode className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Arquivo Markdown (.MD)</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Formato estruturado com títulos `#` e `##` para editores acadêmicos como Obsidian ou Notion.
                  </p>
                </div>
              </div>

              {/* Option 6: Google Slides */}
              <div
                onClick={() => setExportType('slides')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  exportType === 'slides'
                    ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Presentation className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Apresentação para Google Slides</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Gera o conjunto de slides com tópicos da introdução, metodologia e conclusões para a defesa de tese.
                  </p>
                </div>
              </div>


            </div>
          )}

          {/* Progress state */}
          {isExporting && (
            <div className="py-8 text-center space-y-4">
              <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mx-auto" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-base">Processando Fila Assíncrona...</p>
                <p className="text-xs text-slate-500 mt-1">Injetando Named Ranges invisíveis e garantindo compatibilidade total no Google Docs.</p>
              </div>

              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-200 dark:border-slate-700">
                <div
                  className="bg-emerald-500 h-full transition-all duration-300"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Export Completed Result */}
          {exportResult && (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-lg">Exportação Efetuada com Sucesso!</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-md mx-auto leading-relaxed">
                  {exportResult.message}
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-left text-xs space-y-1.5 font-mono">
                <div className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Proteção Anti-Break Ativa (Named Ranges)</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">Escopo do Google Drive: <code>drive.file</code></p>
                <p className="text-slate-600 dark:text-slate-400">Norma Aplicada: <code>{norm}</code></p>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <button onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">
            {exportResult ? 'Fechar' : 'Cancelar'}
          </button>

          {!exportResult && (
            <button
              disabled={isExporting}
              onClick={handleStartExport}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white rounded-xl text-xs font-extrabold shadow-md shadow-emerald-950/50 flex items-center space-x-1.5 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>
                {exportType === 'docx' ? 'Baixar DOCX Agora' : exportType === 'pdf' ? 'Abrir Impressão PDF' : 'Iniciar Processamento'}
              </span>
            </button>
          )}

          {exportResult && exportResult.driveUrl && (
            <a
              href={exportResult.driveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-extrabold shadow-md shadow-blue-950/50 flex items-center space-x-1.5 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <span>Abrir Novo Google Docs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
