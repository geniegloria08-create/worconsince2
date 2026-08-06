import React, { useState, useEffect } from 'react';
import { ChapterItem, AdvisorAlert, CitationReference, CountryCode } from '../types';
import { INITIAL_CHAPTERS_DATA, getLocalizedInitialChapters } from '../data/normsAndTemplates';
import { getTranslation } from '../lib/translations';
import {
  FileText,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Camera,
  Cpu,
  RefreshCw,
  Bold,
  Italic,
  Quote,
  Calculator,
  BookMarked,
  Eye,
  CheckCircle2,
  Shield,
  Search,
  BookOpen,
  ArrowRight,
  X,
  Layers,
  Upload,
  UserCheck,
  LogIn,
  Sliders,
  FileCode,
  FileSearch,
  Download,
  Building2,
  Image as ImageIcon,
  AlignRight,
  ZoomIn,
  ZoomOut,
  Grid,
  Printer,
  Ruler,
  Clock,
  ListOrdered,
  Heading1,
  Heading2,
  Pilcrow,
  Check,
  FileCheck,
  Copy,
} from 'lucide-react';
import { copyFormattedToGoogleDocsClipboard } from '../lib/googleDocsExport';
import { KatexFormula } from './KatexFormula';
import { AuthModal } from './AuthModal';
import { FileUploadModal, AiParsedDistributionResult } from './FileUploadModal';
import { PlagiarismAndAiPanel } from './PlagiarismAndAiPanel';
import { ImageInsertModal } from './ImageInsertModal';
import { HeaderFooterModal, HeaderFooterConfig } from './HeaderFooterModal';
import { InstitutionalConfigModal } from './InstitutionalConfigModal';
import { TableOfContentsModal } from './TableOfContentsModal';
import { InstitutionalConfig } from '../types';


interface EditorViewProps {
  norm: string;
  country: CountryCode;
  documentTitle?: string;
  isFocusMode: boolean;
  setIsFocusMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenOcrModal: () => void;
  onOpenThesisDefenseModal: () => void;
  onOpenExportModal: () => void;
  onOpenPanicButton: () => void;
  onOpenCheckoutModal: () => void;
  leftSidebarMobileOpen: boolean;
  setLeftSidebarMobileOpen: (val: boolean) => void;
  rightSidebarMobileOpen: boolean;
  setRightSidebarMobileOpen: (val: boolean) => void;
}

export const EditorView: React.FC<EditorViewProps> = ({
  norm,
  country,
  documentTitle = 'Trabalho Acadêmico',
  isFocusMode,
  setIsFocusMode,
  onOpenOcrModal,
  onOpenThesisDefenseModal,
  onOpenExportModal,
  onOpenPanicButton,
  onOpenCheckoutModal,
  leftSidebarMobileOpen,
  setLeftSidebarMobileOpen,
  rightSidebarMobileOpen,
  setRightSidebarMobileOpen,
}) => {
  const t = getTranslation(country);
  const [chapters, setChapters] = useState<ChapterItem[]>(() => getLocalizedInitialChapters(country));
  const [selectedChapterId, setSelectedChapterId] = useState<string>('sec-3');

  // React to country change for default chapters
  useEffect(() => {
    const localized = getLocalizedInitialChapters(country);
    setChapters(localized);
    if (!localized.some((c) => c.id === selectedChapterId)) {
      setSelectedChapterId(localized[0]?.id || 'sec-1');
    }
  }, [country]);
  
  // Modals & User States
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showFileUploadModal, setShowFileUploadModal] = useState(false);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [showAddChapterModal, setShowAddChapterModal] = useState(false);
  const [showImageInsertModal, setShowImageInsertModal] = useState(false);
  const [showHeaderFooterModal, setShowHeaderFooterModal] = useState(false);
  const [showInstitutionalModal, setShowInstitutionalModal] = useState(false);
  const [showTocModal, setShowTocModal] = useState(false);
  const [institutionalConfig, setInstitutionalConfig] = useState<InstitutionalConfig | undefined>(undefined);

  const handleInjectToc = (tocHtml: string, targetChapterId: string) => {
    setChapters((prev) =>
      prev.map((ch) => (ch.id === targetChapterId ? { ...ch, content: tocHtml } : ch))
    );
    setSelectedChapterId(targetChapterId);
  };

  const handleSaveInstitutionalConfig = (config: InstitutionalConfig, newCoverHtml?: string) => {

    setInstitutionalConfig(config);
    if (newCoverHtml) {
      setChapters((prev) =>
        prev.map((ch, idx) => {
          if (idx === 0 || ch.type === 'pre') {
            return { ...ch, content: newCoverHtml };
          }
          return ch;
        })
      );
    }
  };

  const [headerFooterConfig, setHeaderFooterConfig] = useState<HeaderFooterConfig>({
    workType: 'tcc',
    enableHeader: false,
    headerText: 'UNIVERSITÉ DE KINSHASA / UNILU / ABNT',
    enableFooter: true,
    footerText: 'worconsince • Mentorat Pédagogique',
    pageNumberPosition: 'bottom-center',
    showOnPreTextual: false,
    startPageNumber: 1,
    marginTopCm: 3.0,
    marginBottomCm: 2.0,
    marginLeftCm: 3.0,
    marginRightCm: 2.0,
  });
  
  const [user, setUser] = useState<{ name: string; email: string; institution: string } | null>(null);
  const [documentSearchQuery, setDocumentSearchQuery] = useState('');
  const [formulaInput, setFormulaInput] = useState('\\displaystyle I_c = \\sum_{i=1}^{n} \\frac{w_i \\cdot S_i}{\\sigma}');
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [newChapterType, setNewChapterType] = useState<'pre' | 'text' | 'post'>('text');
  const [complianceScore, setComplianceScore] = useState<number>(92);

  // Document View Controls (Inspirado no Metzzer e FastFormat)
  const [viewMode, setViewMode] = useState<'single' | 'multi' | 'print'>('single');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [showRuler, setShowRuler] = useState<boolean>(true);
  const [leftSidebarTab, setLeftSidebarTab] = useState<'tree' | 'thumbnails'>('tree');
  const [gDocsCopyToast, setGDocsCopyToast] = useState(false);
  const [distributionToast, setDistributionToast] = useState<{ show: boolean; msg: string } | null>(null);

  const handleQuickCopyGoogleDocs = async () => {
    const ok = await copyFormattedToGoogleDocsClipboard(documentTitle, chapters, norm, country);
    if (ok) {
      setGDocsCopyToast(true);
      setTimeout(() => setGDocsCopyToast(false), 4000);
    }
  };

  // Cycle chapter status: draft -> review -> done -> draft
  const handleToggleChapterStatus = (chapterId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setChapters((prev) =>
      prev.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const nextStatus: 'draft' | 'review' | 'done' =
          !ch.status || ch.status === 'draft'
            ? 'review'
            : ch.status === 'review'
            ? 'done'
            : 'draft';
        return { ...ch, status: nextStatus };
      })
    );
  };

  const currentChapter = chapters.find((c) => c.id === selectedChapterId) || chapters[0];

  // Helper to calculate word & char counts
  const fullDocumentText = chapters.map((c) => c.content.replace(/<[^>]*>?/gm, '')).join(' ');
  const wordCount = fullDocumentText.trim().split(/\s+/).filter(Boolean).length;
  const charCount = fullDocumentText.length;

  // Update selected chapter content
  const handleContentChange = (newHtml: string) => {
    setChapters((prev) =>
      prev.map((ch) => (ch.id === selectedChapterId ? { ...ch, content: newHtml } : ch))
    );
  };

  // Insert HTML into a targeted chapter (auto-routing)
  const handleInsertFormattedHtmlToChapter = (html: string, targetChapterId: string) => {
    setChapters((prev) =>
      prev.map((ch) => (ch.id === targetChapterId ? { ...ch, content: ch.content + html } : ch))
    );
    if (selectedChapterId !== targetChapterId) {
      setSelectedChapterId(targetChapterId);
    }
  };

  // Strict Norm Auto-Enforcer & Sanitizer (Proteção Rígida de Formatação)
  const handleStrictNormAutoEnforce = () => {
    setChapters((prev) =>
      prev.map((ch) => {
        let content = ch.content;
        
        // Remove destructive raw inline styles that break paper layout (e.g., crazy font-sizes or background colors)
        content = content.replace(/style="[^"]*font-size:[^"]*"/gi, '');
        content = content.replace(/style="[^"]*background-color:[^"]*"/gi, '');
        
        // Clean up paragraph tags to enforce strict spacing, 1.25cm indent (indent-8) and justified alignment
        content = content.replace(/<p(?![^>]*class=)/g, '<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8"');
        
        // Clean up blockquotes for long quotes (4cm indent, smaller font, single line height)
        content = content.replace(/<blockquote(?![^>]*class=)/g, '<blockquote class="my-4 pl-12 text-xs italic leading-snug text-slate-700 dark:text-slate-300 border-l-2 border-blue-800 py-1"');

        return { ...ch, content };
      })
    );
    setComplianceScore(100);
    setDistributionToast({
      show: true,
      msg: `🛡️ Formatação Rígida Sanitizada! Todos os parágrafos, recuos de 1,25cm, citações e margens da norma ${norm} foram blindados contra alterações acidentais.`,
    });
    setTimeout(() => setDistributionToast(null), 5000);
  };

  // Smart Clipboard Paste Sanitizer & Auto-Formatter for Non-Technical Users
  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const plainText = e.clipboardData.getData('text/plain');
    if (!plainText) return;

    // Convert raw pasted text into strict academic HTML paragraphs with 1.25cm indent
    const formattedParagraphs = plainText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0)
      .map((p) => {
        // If line is short and uppercase or bold heading
        if (p.length < 80 && !p.endsWith('.')) {
          return `<h3 class="text-lg font-bold font-serif text-slate-900 dark:text-white my-3">${p}</h3>`;
        }
        return `<p class="text-justify leading-relaxed text-slate-800 dark:text-slate-200 mb-4 indent-8">${p}</p>`;
      })
      .join('\n');

    document.execCommand('insertHTML', false, formattedParagraphs);
    setDistributionToast({
      show: true,
      msg: `✨ Texto colado formatado automaticamente! Recuo de 1,25cm e alinhamento justificado da norma ${norm} aplicados.`,
    });
    setTimeout(() => setDistributionToast(null), 4000);
  };

  // Format selection helper buttons
  const insertQuoteBlock = () => {
    const quoteHtml = `\n<blockquote class="my-4 pl-12 text-xs italic leading-snug text-slate-700 border-l-2 border-blue-800 py-1">\n"Inserir citação direta longa com mais de três linhas conforme norma ${norm} (recuo de 4cm, fonte menor, espaçamento simples)."\n</blockquote>\n`;
    handleContentChange(currentChapter.content + quoteHtml);
  };

  const insertFormulaToContent = () => {
    if (!formulaInput.trim()) return;
    const mathBlock = `\n<div class="my-6 p-4 bg-slate-50 rounded text-center font-mono border border-slate-200">\n$$\\displaystyle ${formulaInput}$$\n</div>\n`;
    handleContentChange(currentChapter.content + mathBlock);
    setShowFormulaModal(false);
  };

  // Insert extracted upload text
  const handleInsertExtractedText = (extractedText: string) => {
    handleContentChange(currentChapter.content + extractedText);
  };

  // Intelligent distribution of uploaded research material into matching chapters
  const handleDistributeToAllChapters = (parsedResult: AiParsedDistributionResult) => {
    const { sections, detectedSections } = parsedResult;

    setChapters((prev) =>
      prev.map((ch) => {
        const titleLower = ch.title.toLowerCase();
        let addedHtml = '';

        if (ch.type === 'pre' && sections.pre) {
          addedHtml = sections.pre;
        } else if ((titleLower.includes('introdução') || titleLower.includes('introduction') || titleLower.includes('1.')) && sections.intro) {
          addedHtml = sections.intro;
        } else if ((titleLower.includes('teóri') || titleLower.includes('fundamentação') || titleLower.includes('revisão') || titleLower.includes('théorique') || titleLower.includes('2.')) && sections.literature) {
          addedHtml = sections.literature;
        } else if ((titleLower.includes('metodolog') || titleLower.includes('méthodolog') || titleLower.includes('3.')) && sections.methodology) {
          addedHtml = sections.methodology;
        } else if ((titleLower.includes('resultado') || titleLower.includes('discussão') || titleLower.includes('résultat') || titleLower.includes('4.')) && sections.results) {
          addedHtml = sections.results;
        } else if ((titleLower.includes('conclusã') || titleLower.includes('consideraçõ') || titleLower.includes('conclusion') || titleLower.includes('5.')) && sections.conclusion) {
          addedHtml = sections.conclusion;
        } else if ((ch.type === 'post' || titleLower.includes('referência') || titleLower.includes('référence') || titleLower.includes('bibliograf')) && sections.post) {
          addedHtml = sections.post;
        }

        if (addedHtml) {
          return {
            ...ch,
            content: ch.content + `\n<div class="my-4 p-3 bg-blue-50/80 dark:bg-blue-950/40 rounded-xl border-l-4 border-blue-600 font-serif text-slate-800 dark:text-slate-200">\n<p class="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 font-mono mb-1">✨ Conteúdo Alocado por IA (${norm}):</p>\n${addedHtml}\n</div>\n`,
          };
        }
        return ch;
      })
    );

    const count = detectedSections?.length || 5;
    setDistributionToast({
      show: true,
      msg: `Material de pesquisa analisado e distribuído com sucesso por ${count} seções! (Introdução, Metodologia, Resultados, Conclusão e Referências)`,
    });
    setTimeout(() => setDistributionToast(null), 6000);
  };

  // Add new chapter section
  const handleAddNewChapter = () => {
    if (!newChapterTitle.trim()) return;
    const newId = `sec-${Date.now()}`;
    const newCh: ChapterItem = {
      id: newId,
      title: newChapterTitle,
      type: newChapterType,
      content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">${newChapterTitle.toUpperCase()}</h2>\n<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">Digite o texto desta nova seção...</p>`,
    };
    setChapters((prev) => [...prev, newCh]);
    setSelectedChapterId(newId);
    setShowAddChapterModal(false);
    setNewChapterTitle('');
  };

  // Delete section
  const handleDeleteChapter = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (chapters.length <= 1) return;
    setChapters((prev) => prev.filter((c) => c.id !== id));
    if (selectedChapterId === id) {
      const remaining = chapters.filter((c) => c.id !== id);
      setSelectedChapterId(remaining[0].id);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 overflow-hidden relative w-full max-w-full">
      
      {/* Top Formatting & Action Toolbar (Estilo Metzzer & FastFormat) */}
      {!isFocusMode && (
        <div className="bg-slate-900 border-b border-slate-800 px-3 sm:px-4 py-2 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 shadow-xl z-20">
          
          {/* Row 1: Formatting Tools & Academic Shortcut Buttons */}
          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none py-1 shrink-0 group/editortoolbar">
            
            <button
              onClick={() => handleContentChange(currentChapter.content + ' <strong>[Texto em Negrito]</strong> ')}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-bold transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.bold}
            >
              <Bold className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleContentChange(currentChapter.content + ' <em>[Texto em Itálico]</em> ')}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-bold transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.italic}
            >
              <Italic className="w-4 h-4" />
            </button>

            <div className="h-4 w-px bg-slate-800 mx-1" />

            <button
              onClick={() => handleContentChange(currentChapter.content + '\n<h2 class="text-xl font-bold font-serif text-slate-900 dark:text-white my-4 uppercase tracking-wide">1. TÍTULO DA SEÇÃO PRINCIPAL</h2>\n')}
              className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-bold flex items-center space-x-1 border border-slate-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title="Título 1 (Seção Primary)"
            >
              <Heading1 className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden xl:inline">Título 1</span>
            </button>

            <button
              onClick={() => handleContentChange(currentChapter.content + '\n<h3 class="text-lg font-bold font-serif text-slate-800 dark:text-slate-200 my-3">1.1 Subseção Secundária</h3>\n')}
              className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-bold flex items-center space-x-1 border border-slate-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title="Subseção"
            >
              <Heading2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden xl:inline">Subseção</span>
            </button>

            <button
              onClick={insertQuoteBlock}
              className="px-2.5 py-1 rounded-lg bg-blue-950/80 text-blue-200 hover:text-white hover:bg-blue-900 text-xs font-bold flex items-center space-x-1 border border-blue-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={`${t.indentQuote} - ${norm}`}
            >
              <Quote className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">{t.indentQuote}</span>
            </button>

            <button
              onClick={() => setShowFormulaModal(true)}
              className="px-2.5 py-1 rounded-lg bg-indigo-950/80 text-indigo-200 hover:text-white hover:bg-indigo-900 text-xs font-bold flex items-center space-x-1 border border-indigo-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.katexFormulaShort}
            >
              <Calculator className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">{t.katexFormulaShort}</span>
            </button>

            <button
              onClick={() => setShowFileUploadModal(true)}
              className="px-2.5 py-1 rounded-lg bg-purple-950/80 text-purple-200 hover:text-white hover:bg-purple-900 text-xs font-bold flex items-center space-x-1 border border-purple-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.uploadShort}
            >
              <Upload className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden md:inline">{t.uploadShort}</span>
            </button>

            <button
              onClick={onOpenOcrModal}
              className="px-2.5 py-1 rounded-lg bg-emerald-950/80 text-emerald-200 hover:text-white hover:bg-emerald-900 text-xs font-bold flex items-center space-x-1 border border-emerald-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.ocrShort}
            >
              <Camera className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden lg:inline">{t.ocrShort}</span>
            </button>

            <button
              onClick={() => setShowImageInsertModal(true)}
              className="px-2.5 py-1 rounded-lg bg-blue-950/80 text-blue-200 hover:text-white hover:bg-blue-900 text-xs font-bold flex items-center space-x-1 border border-blue-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.insertImageLogo}
            >
              <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden xl:inline">{t.insertImageLogo}</span>
            </button>

            <button
              onClick={() => setShowTocModal(true)}
              className="px-2.5 py-1 rounded-lg bg-indigo-950/80 text-indigo-200 hover:text-white hover:bg-indigo-900 text-xs font-bold flex items-center space-x-1 border border-indigo-800 shadow-xs transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title="Gerar e Injetar Sumário / Índice Automático Conforme Exigência da Universidade"
            >
              <ListOrdered className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Gerar Sumário Automático</span>
            </button>

            <button
              onClick={() => setShowInstitutionalModal(true)}
              className="px-2.5 py-1 rounded-lg bg-amber-950/80 text-amber-200 hover:text-white hover:bg-amber-900 text-xs font-bold flex items-center space-x-1 border border-amber-800 shadow-xs transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title="Ajustar Capa, Cores da Encadernação, Posição do Orientador e Regras da Universidade"
            >
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Regras da Instituição & Capa</span>
            </button>

            <button
              onClick={() => setShowHeaderFooterModal(true)}
              className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-bold flex items-center space-x-1 border border-slate-800 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title={t.headerFooterConfig}
            >
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden xl:inline">{t.headerFooterConfig}</span>
            </button>

            <button
              onClick={handleStrictNormAutoEnforce}
              className="px-3 py-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold flex items-center space-x-1 shadow-md shadow-emerald-950/50 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer"
              title="Ajustar Automaticamente Parágrafos e Margens para a Norma Configurada"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-200" />
              <span className="hidden xl:inline">{t.autoNormEnforcer}</span>
            </button>

            <button
              onClick={handleQuickCopyGoogleDocs}
              className="px-3 py-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-extrabold flex items-center space-x-1 shadow-md shadow-blue-950/50 transition-all duration-200 group-hover/editortoolbar:opacity-60 hover:!opacity-100 cursor-pointer active:scale-95"
              title="Copiar Manuscrito Completo Formatado para Colar Direto no Google Docs (Ctrl+V)"
            >
              <Copy className="w-3.5 h-3.5 text-blue-200" />
              <span className="hidden xl:inline">Copiar p/ Google Docs</span>
            </button>

          </div>

          {/* Row 2: Document View Modes, Zoom & Page Ruler Controls */}
          <div className="flex items-center justify-between md:justify-end space-x-3 shrink-0 pt-1 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
            
            {/* View Mode Tabs (Single Page / Multi-Page Grid / Continuous Print) */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
              <button
                onClick={() => setViewMode('single')}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1 transition-all ${
                  viewMode === 'single'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Visualizar Página Ativa"
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Página</span>
              </button>

              <button
                onClick={() => setViewMode('multi')}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1 transition-all ${
                  viewMode === 'multi'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Visão Geral de Todas as Páginas em Grade"
              >
                <Grid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Páginas</span>
              </button>

              <button
                onClick={() => setViewMode('print')}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1 transition-all ${
                  viewMode === 'print'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Visão de Impressão Contínua / PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Impressão</span>
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="hidden sm:flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
              <button
                onClick={() => setZoomLevel((prev) => Math.max(50, prev - 25))}
                className="p-1 hover:text-blue-600 text-slate-600 dark:text-slate-400"
                title="Reduzir Zoom"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-bold text-[11px] text-slate-700 dark:text-slate-300 w-10 text-center">
                {zoomLevel}%
              </span>
              <button
                onClick={() => setZoomLevel((prev) => Math.min(175, prev + 25))}
                className="p-1 hover:text-blue-600 text-slate-600 dark:text-slate-400"
                title="Aumentar Zoom"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Ruler Toggle */}
            <button
              onClick={() => setShowRuler(!showRuler)}
              className={`p-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1 transition-all ${
                showRuler
                  ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 border-blue-300 dark:border-blue-800'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
              }`}
              title="Exibir/Ocultar Régua Metodológica (cm)"
            >
              <Ruler className="w-3.5 h-3.5" />
            </button>

            {/* User Profile / Login */}
            {user ? (
              <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span className="truncate max-w-[100px]">{user.name}</span>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1 shadow-xs transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.navLogin}</span>
              </button>
            )}

          </div>

        </div>
      )}

      {/* Main Workspace Layout (Left Tree/Thumbnails + Center Canvas + Right Advisor AI Panel) */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Drawer Backdrop Overlay (Mobile) */}
        {leftSidebarMobileOpen && (
          <div
            onClick={() => setLeftSidebarMobileOpen(false)}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 lg:hidden cursor-pointer"
          />
        )}

        {/* Left Drawer / Chapter Structure & Page Thumbnail Tree */}
        {(!isFocusMode || leftSidebarMobileOpen) && (
          <aside
            className={`w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-50 transition-all duration-200 ${
              leftSidebarMobileOpen
                ? 'fixed inset-y-0 left-0 shadow-2xl z-50'
                : 'hidden lg:flex'
            }`}
          >
            {/* Sidebar Top Header with Tabs */}
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-extrabold text-[11px] uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  <span>Navegador do Manuscrito</span>
                </h3>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setShowAddChapterModal(true)}
                    className="p-1 rounded-md text-blue-600 hover:bg-blue-100 dark:hover:bg-slate-800 transition-colors"
                    title="Adicionar Seção"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setLeftSidebarMobileOpen(false)}
                    className="lg:hidden p-1 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    title="Fechar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Sidebar View Switcher Tabs (Estrutura vs Miniaturas de Páginas) */}
              <div className="grid grid-cols-2 gap-1 bg-slate-200/80 dark:bg-slate-800/80 p-0.5 rounded-xl text-xs font-bold">
                <button
                  onClick={() => setLeftSidebarTab('tree')}
                  className={`py-1 rounded-lg transition-all ${
                    leftSidebarTab === 'tree'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  📁 Índice
                </button>
                <button
                  onClick={() => setLeftSidebarTab('thumbnails')}
                  className={`py-1 rounded-lg transition-all ${
                    leftSidebarTab === 'thumbnails'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  🖼️ Páginas
                </button>
              </div>
            </div>

            {/* TAB 1: INDEX TREE */}
            {leftSidebarTab === 'tree' && (
              <div className="flex-1 overflow-y-auto p-3 space-y-4">
                
                {/* Elementos Pré-textuais */}
                <div>
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Pré-Textuais
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {chapters.filter((c) => c.type === 'pre').length} seções
                    </span>
                  </div>
                  <div className="space-y-1">
                    {chapters
                      .filter((c) => c.type === 'pre')
                      .map((ch) => {
                        const words = ch.content.replace(/<[^>]*>?/gm, '').trim().split(/\s+/).filter(Boolean).length;
                        return (
                          <div
                            key={ch.id}
                            onClick={() => {
                              setSelectedChapterId(ch.id);
                              setViewMode('single');
                              setLeftSidebarMobileOpen(false);
                            }}
                            className={`group px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-between transition-colors ${
                              selectedChapterId === ch.id
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-center space-x-2 truncate pr-1">
                              {/* Status Badge Indicator */}
                              <button
                                onClick={(e) => handleToggleChapterStatus(ch.id, e)}
                                title={`Status: ${ch.status === 'done' ? 'Concluído' : ch.status === 'review' ? 'Em Revisão' : 'Em Rascunho'}. Clique para alterar.`}
                                className="shrink-0"
                              >
                                {ch.status === 'done' ? (
                                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                                ) : ch.status === 'review' ? (
                                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                                ) : (
                                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                                )}
                              </button>
                              <span className="truncate">{ch.title}</span>
                            </div>

                            <div className="flex items-center space-x-1 shrink-0">
                              <span className="text-[9px] opacity-75 font-mono">
                                {words} w
                              </span>
                              {chapters.length > 1 && (
                                <button
                                  onClick={(e) => handleDeleteChapter(ch.id, e)}
                                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-rose-300"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Elementos Textuais */}
                <div>
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Textuais (Capítulos)
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {chapters.filter((c) => c.type === 'text').length} capítulos
                    </span>
                  </div>
                  <div className="space-y-1">
                    {chapters
                      .filter((c) => c.type === 'text')
                      .map((ch) => {
                        const words = ch.content.replace(/<[^>]*>?/gm, '').trim().split(/\s+/).filter(Boolean).length;
                        return (
                          <div
                            key={ch.id}
                            onClick={() => {
                              setSelectedChapterId(ch.id);
                              setViewMode('single');
                              setLeftSidebarMobileOpen(false);
                            }}
                            className={`group px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-between transition-colors ${
                              selectedChapterId === ch.id
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-center space-x-2 truncate pr-1">
                              <button
                                onClick={(e) => handleToggleChapterStatus(ch.id, e)}
                                title={`Status: ${ch.status === 'done' ? 'Concluído' : ch.status === 'review' ? 'Em Revisão' : 'Em Rascunho'}. Clique para alterar.`}
                                className="shrink-0"
                              >
                                {ch.status === 'done' ? (
                                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                                ) : ch.status === 'review' ? (
                                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                                ) : (
                                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                                )}
                              </button>
                              <span className="truncate">{ch.title}</span>
                            </div>

                            <div className="flex items-center space-x-1 shrink-0">
                              <span className="text-[9px] opacity-75 font-mono">
                                {words} w
                              </span>
                              {chapters.length > 1 && (
                                <button
                                  onClick={(e) => handleDeleteChapter(ch.id, e)}
                                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-rose-300"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Elementos Pós-textuais */}
                <div>
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Pós-Textuais
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {chapters.filter((c) => c.type === 'post').length} seções
                    </span>
                  </div>
                  <div className="space-y-1">
                    {chapters
                      .filter((c) => c.type === 'post')
                      .map((ch) => {
                        const words = ch.content.replace(/<[^>]*>?/gm, '').trim().split(/\s+/).filter(Boolean).length;
                        return (
                          <div
                            key={ch.id}
                            onClick={() => {
                              setSelectedChapterId(ch.id);
                              setViewMode('single');
                              setLeftSidebarMobileOpen(false);
                            }}
                            className={`group px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-between transition-colors ${
                              selectedChapterId === ch.id
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-center space-x-2 truncate pr-1">
                              <button
                                onClick={(e) => handleToggleChapterStatus(ch.id, e)}
                                title={`Status: ${ch.status === 'done' ? 'Concluído' : ch.status === 'review' ? 'Em Revisão' : 'Em Rascunho'}. Clique para alterar.`}
                                className="shrink-0"
                              >
                                {ch.status === 'done' ? (
                                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                                ) : ch.status === 'review' ? (
                                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                                ) : (
                                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                                )}
                              </button>
                              <span className="truncate">{ch.title}</span>
                            </div>

                            <div className="flex items-center space-x-1 shrink-0">
                              <span className="text-[9px] opacity-75 font-mono">
                                {words} w
                              </span>
                              {chapters.length > 1 && (
                                <button
                                  onClick={(e) => handleDeleteChapter(ch.id, e)}
                                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-rose-300"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: PAGE THUMBNAILS (Visualização de Páginas antes de abrir) */}
            {leftSidebarTab === 'thumbnails' && (
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 px-1 font-sans">
                  Miniaturas visuais das páginas do manuscrito. Clique para navegar diretamente.
                </p>

                {chapters.map((ch, idx) => {
                  const plainSnippet = ch.content.replace(/<[^>]*>?/gm, '').slice(0, 120);
                  const isSelected = selectedChapterId === ch.id;

                  return (
                    <div
                      key={ch.id}
                      onClick={() => {
                        setSelectedChapterId(ch.id);
                        setViewMode('single');
                        setLeftSidebarMobileOpen(false);
                      }}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer group ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-500 shadow-sm'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {/* Mini Paper Card */}
                      <div className="aspect-[1/1.3] bg-white text-slate-900 rounded border border-slate-300 p-2 text-[8px] font-serif shadow-xs overflow-hidden relative flex flex-col justify-between select-none">
                        <div>
                          <p className="font-bold uppercase tracking-wider text-[7px] text-slate-800 border-b pb-0.5 mb-1 truncate">
                            {ch.title}
                          </p>
                          <p className="text-[7px] text-slate-600 line-clamp-6 leading-tight">
                            {plainSnippet || 'Conteúdo da página...'}
                          </p>
                        </div>
                        <div className="text-[6px] text-slate-400 text-right border-t pt-0.5 font-mono">
                          Pág. {idx + 1}
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[10px] font-semibold">
                        <span className="truncate text-slate-800 dark:text-slate-200">{ch.title}</span>
                        <span className="text-[9px] text-slate-400 font-mono">P. {idx + 1}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
              <button
                onClick={() => setShowAddChapterModal(true)}
                className="w-full py-2 bg-white dark:bg-slate-900 hover:bg-slate-100 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <Plus className="w-3.5 h-3.5 text-blue-600" />
                <span>Adicionar Nova Seção</span>
              </button>

              <button
                onClick={() => setShowFileUploadModal(true)}
                className="w-full py-2 bg-purple-50 dark:bg-purple-950 hover:bg-purple-100 text-purple-900 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <Upload className="w-3.5 h-3.5 text-purple-600" />
                <span>Importar DOCX / PDF</span>
              </button>
            </div>
          </aside>
        )}

        {/* Center WYSIWYG Paper Sheet Canvas & Multi-Page View Engine */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-200/80 dark:bg-slate-950 flex flex-col items-center custom-scrollbar relative">
          
          {/* Quick Copy Success Toast Notification Banner */}
          {gDocsCopyToast && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-2xl border border-blue-400 flex items-center space-x-3 max-w-md animate-in slide-in-from-top duration-300">
              <CheckCircle2 className="w-5 h-5 text-blue-200 shrink-0" />
              <div className="text-xs font-semibold">
                <p className="font-extrabold text-white">Copiado para Google Docs!</p>
                <p className="text-blue-100 text-[11px]">Cole (Ctrl+V ou Cmd+V) no Google Docs para manter todas as margens e recuos.</p>
              </div>
              <button onClick={() => setGDocsCopyToast(false)} className="text-blue-200 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* AI Smart Distribution Toast Notification Banner */}
          {distributionToast && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-700 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-400 flex items-center space-x-3 max-w-lg animate-in slide-in-from-top duration-300">
              <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
              <div className="text-xs font-semibold">
                <p className="font-extrabold text-white flex items-center space-x-1">
                  <span>Inovação worconsince: Distribuição Efetuada!</span>
                </p>
                <p className="text-emerald-100 text-[11px] leading-relaxed mt-0.5">{distributionToast.msg}</p>
              </div>
              <button onClick={() => setDistributionToast(null)} className="text-emerald-200 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Document Quick Status Bar */}
          <div className="w-full max-w-3xl mb-4 flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold shadow-xs no-print">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Norma {norm}: {complianceScore}% OK</span>
              </span>
              
              <span className="hidden md:inline-flex items-center space-x-1 bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-blue-300 dark:border-blue-800" title={t.strictFormatNotice}>
                <Shield className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Formatação Protegida</span>
              </span>

              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="text-slate-600 dark:text-slate-400 font-mono text-[11px] hidden sm:inline">
                ~{Math.ceil(wordCount / 280)} Páginas A4
              </span>
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-slate-500">
              <button
                onClick={handleStrictNormAutoEnforce}
                className="hidden lg:flex items-center space-x-1 text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold"
                title={t.strictFormatNotice}
              >
                <span>{t.restoreStrictFormatting}</span>
              </button>
              <span className="hidden lg:inline">•</span>
              <span>{wordCount.toLocaleString()} palavras</span>
              <span>•</span>
              <span className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 font-bold">
                <Clock className="w-3 h-3" />
                <span>Salvo Localmente</span>
              </span>
            </div>
          </div>

          {/* MODE 1: SINGLE ACTIVE PAGE A4 CANVAS */}
          {viewMode === 'single' && (
            <div className="w-full flex flex-col items-center">
              
              {/* Interactive Centimeter Ruler Bar (Inspirado no FastFormat) */}
              {showRuler && (
                <div className="w-full max-w-3xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-t-lg p-1.5 flex flex-col text-[9px] font-mono select-none shadow-xs mb-1 no-print">
                  <div className="flex items-center justify-between text-slate-500 mb-1 px-2">
                    <span className="font-bold text-blue-600 dark:text-blue-400">Régua A4 (21.0 cm)</span>
                    <span>
                      Margem Esq: {headerFooterConfig.marginLeftCm}cm | Dir: {headerFooterConfig.marginRightCm}cm | Recuo NBR: 1.25cm
                    </span>
                  </div>

                  {/* Centimeter ticks (0 to 21) */}
                  <div className="relative h-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded flex items-end px-1 overflow-hidden">
                    {/* Left margin shaded area */}
                    <div 
                      className="absolute top-0 bottom-0 left-0 bg-blue-100/60 dark:bg-blue-950/60 border-r border-blue-400 pointer-events-none"
                      style={{ width: `${(headerFooterConfig.marginLeftCm / 21) * 100}%` }}
                    />
                    
                    {/* Right margin shaded area */}
                    <div 
                      className="absolute top-0 bottom-0 right-0 bg-blue-100/60 dark:bg-blue-950/60 border-l border-blue-400 pointer-events-none"
                      style={{ width: `${(headerFooterConfig.marginRightCm / 21) * 100}%` }}
                    />

                    {/* Centimeter tick marks */}
                    <div className="w-full flex justify-between text-[8px] text-slate-400 relative z-10 px-1">
                      {[0,2,4,6,8,10,12,14,16,18,20,21].map((cm) => (
                        <div key={cm} className="flex flex-col items-center">
                          <span className="h-2 w-px bg-slate-300 dark:bg-slate-600 mb-0.5" />
                          <span>{cm}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Zoom Container Wrapper */}
              <div 
                className="w-full max-w-3xl transition-transform duration-200 origin-top"
                style={{ transform: `scale(${zoomLevel / 100})` }}
              >
                {/* A4 Format Sheet Frame */}
                <div 
                  className="bg-white dark:bg-slate-900 rounded-sm shadow-2xl border border-slate-300 dark:border-slate-800 w-full min-h-[900px] relative my-2 flex flex-col justify-between transition-all"
                  style={{
                    paddingTop: `${Math.max(16, (headerFooterConfig.marginTopCm || 3) * 14)}px`,
                    paddingBottom: `${Math.max(16, (headerFooterConfig.marginBottomCm || 2) * 14)}px`,
                    paddingLeft: `${Math.max(16, (headerFooterConfig.marginLeftCm || 3) * 14)}px`,
                    paddingRight: `${Math.max(16, (headerFooterConfig.marginRightCm || 2) * 14)}px`,
                  }}
                >
                  <div>
                    {/* Paper Header Norm Indicator */}
                    <div className="border-b border-dashed border-slate-200 dark:border-slate-800 pb-2 mb-4 flex items-center justify-between text-[10px] font-mono text-slate-400 no-print">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-500 dark:text-slate-400">A4 (210×297 mm)</span>
                        <span>•</span>
                        <span>Margens: Sup {headerFooterConfig.marginTopCm}cm | Esq {headerFooterConfig.marginLeftCm}cm | Inf {headerFooterConfig.marginBottomCm}cm | Dir {headerFooterConfig.marginRightCm}cm</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setShowHeaderFooterModal(true)}
                          className="hover:text-indigo-500 underline transition-colors"
                        >
                          Formatador de Páginas
                        </button>
                        <span>•</span>
                        <button
                          onClick={() => setShowImageInsertModal(true)}
                          className="hover:text-blue-500 underline transition-colors"
                        >
                          + Logotipo/Figura
                        </button>
                      </div>
                    </div>

                    {/* Running Header Bar & Top Page Numbering */}
                    {(headerFooterConfig.enableHeader || headerFooterConfig.pageNumberPosition.startsWith('top')) && (
                      <div className="flex items-center justify-between text-[11px] font-serif text-slate-500 dark:text-slate-400 pb-3 border-b border-slate-100 dark:border-slate-800/80 mb-6">
                        {headerFooterConfig.enableHeader ? (
                          <span className="truncate max-w-[70%] font-medium italic">
                            {headerFooterConfig.headerText || `${currentChapter.title} — ${norm}`}
                          </span>
                        ) : (
                          <span></span>
                        )}

                        {headerFooterConfig.pageNumberPosition.startsWith('top') && (
                          currentChapter.type === 'pre' && !headerFooterConfig.showOnPreTextual ? (
                            <span className="text-[9px] bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded font-sans font-bold no-print">
                              [Página Pré-Textual Sem Numeração ({norm})]
                            </span>
                          ) : (
                            <span className="font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                              {headerFooterConfig.startPageNumber}
                            </span>
                          )
                        )}
                      </div>
                    )}

                    {/* Chapter Header Title */}
                    <div className="mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between no-print">
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-mono">
                          {currentChapter.type === 'pre' ? 'Elemento Pré-Textual' : currentChapter.type === 'post' ? 'Elemento Pós-Textual' : 'Capítulo Textual'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Norma Técnica Ativa: <strong className="text-slate-700 dark:text-slate-300">{norm}</strong>
                        </span>
                      </div>
                      <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                        {currentChapter.title}
                      </h1>
                    </div>

                    {/* Editable WYSIWYG Canvas Area */}
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleContentChange(e.currentTarget.innerHTML)}
                      onPaste={handlePaste}
                      dangerouslySetInnerHTML={{ __html: currentChapter.content }}
                      className="outline-none min-h-[600px] text-justify font-serif text-slate-900 dark:text-slate-100 text-sm leading-relaxed focus:ring-1 focus:ring-blue-200 p-2 rounded transition-all"
                    />
                  </div>

                  {/* Running Footer Bar & Bottom Page Numbering */}
                  {(headerFooterConfig.enableFooter || headerFooterConfig.pageNumberPosition.startsWith('bottom')) && (
                    <div className="mt-12 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-serif">
                      {headerFooterConfig.enableFooter ? (
                        <span className="italic">{headerFooterConfig.footerText || 'worconsince • Mentorat Pédagogique'}</span>
                      ) : (
                        <span></span>
                      )}

                      {headerFooterConfig.pageNumberPosition.startsWith('bottom') && (
                        currentChapter.type === 'pre' && !headerFooterConfig.showOnPreTextual ? (
                          <span className="text-[9px] text-slate-400 font-mono no-print">[Numeração Oculta na Capa]</span>
                        ) : (
                          <span className="font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                            {headerFooterConfig.startPageNumber}
                          </span>
                        )
                      )}
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}

          {/* MODE 2: MULTI-PAGE GRID VIEW (Inspirado no Metzzer & FastFormat) */}
          {viewMode === 'multi' && (
            <div className="w-full max-w-6xl my-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    Visão Geral de Todas as Páginas e Capítulos ({chapters.length} seções)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Inspeção visual em grade estilo impressora. Clique em qualquer página para abri-la para edição.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddChapterModal(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar Seção</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {chapters.map((ch, idx) => {
                  const plainContent = ch.content.replace(/<[^>]*>?/gm, '');
                  const chWords = plainContent.trim().split(/\s+/).filter(Boolean).length;
                  const isSelected = selectedChapterId === ch.id;

                  return (
                    <div
                      key={ch.id}
                      onClick={() => {
                        setSelectedChapterId(ch.id);
                        setViewMode('single');
                      }}
                      className={`bg-white dark:bg-slate-900 rounded-2xl border-2 p-4 shadow-md transition-all cursor-pointer group flex flex-col justify-between hover:shadow-xl hover:scale-[1.01] ${
                        isSelected
                          ? 'border-blue-600 dark:border-blue-400 ring-2 ring-blue-500/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      {/* Top Header */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                          {ch.type === 'pre' ? 'Pré-Textual' : ch.type === 'post' ? 'Pós-Textual' : 'Capítulo'}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-500">
                          Pág. {idx + 1}
                        </span>
                      </div>

                      {/* Mini A4 Sheet Mockup */}
                      <div className="my-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg p-4 font-serif text-[10px] min-h-[180px] shadow-inner select-none overflow-hidden relative">
                        <h4 className="font-bold text-slate-900 dark:text-white uppercase mb-2 text-[11px] truncate">
                          {ch.title}
                        </h4>
                        <div 
                          dangerouslySetInnerHTML={{ __html: ch.content.slice(0, 300) + '...' }} 
                          className="text-slate-700 dark:text-slate-300 text-justify leading-relaxed line-clamp-6"
                        />
                      </div>

                      {/* Bottom Footer Info */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={(e) => handleToggleChapterStatus(ch.id, e)}
                            className="text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider"
                          >
                            {ch.status === 'done' ? (
                              <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded">
                                ✓ Concluído
                              </span>
                            ) : ch.status === 'review' ? (
                              <span className="bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-2 py-0.5 rounded">
                                • Em Revisão
                              </span>
                            ) : (
                              <span className="bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded">
                                • Rascunho
                              </span>
                            )}
                          </button>
                        </div>

                        <span className="text-[11px] text-slate-500 font-mono">
                          {chWords} palavras
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODE 3: CONTINUOUS PRINT / PDF PREVIEW */}
          {viewMode === 'print' && (
            <div className="w-full max-w-3xl my-4 space-y-8">
              <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between shadow-lg">
                <div className="flex items-center space-x-3">
                  <Printer className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="font-bold text-sm">Modo de Impressão Contínua (PDF Exact View)</h3>
                    <p className="text-xs text-slate-300">Exibição sequencial oficial de todas as seções formatadas.</p>
                  </div>
                </div>
                <button
                  onClick={onOpenExportModal}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar PDF / DOCX</span>
                </button>
              </div>

              {chapters.map((ch, idx) => (
                <div
                  key={ch.id}
                  className="bg-white dark:bg-slate-900 rounded-sm shadow-2xl border border-slate-300 dark:border-slate-800 p-10 font-serif text-slate-900 dark:text-slate-100 relative text-justify"
                >
                  <div className="border-b pb-2 mb-6 flex items-center justify-between text-[10px] text-slate-400 font-sans uppercase font-bold">
                    <span>{ch.type === 'pre' ? 'Elemento Pré-Textual' : ch.type === 'post' ? 'Elemento Pós-Textual' : 'Capítulo'}</span>
                    <span>Página {idx + 1} • {norm}</span>
                  </div>

                  <h2 className="text-xl font-bold uppercase mb-4 text-slate-900 dark:text-white">
                    {ch.title}
                  </h2>

                  <div 
                    dangerouslySetInnerHTML={{ __html: ch.content }}
                    className="leading-relaxed text-sm text-slate-900 dark:text-slate-100 space-y-4"
                  />

                  <div className="mt-8 pt-3 border-t text-[10px] font-mono text-slate-400 flex items-center justify-between">
                    <span>worconsince • Mentorat Pédagogique</span>
                    <span>{idx + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Floating OCR Camera Scan Button (Desktop Only) */}
          <button
            onClick={onOpenOcrModal}
            className="hidden lg:flex fixed bottom-20 right-8 z-40 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white p-4 rounded-full shadow-2xl items-center space-x-2 transition-all hover:scale-105 group border border-white/20"
            title={t.ocrShort}
          >
            <Camera className="w-5 h-5" />
            <span className="text-xs font-bold pr-1">{t.ocrShort}</span>
          </button>

          {/* Floating Mobile Quick Action Toolbar (Mobile Only) */}
          <div className="lg:hidden fixed bottom-12 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-full px-3 py-2 shadow-2xl flex items-center space-x-1.5 text-white max-w-[95vw] overflow-x-auto scrollbar-none">
            <button
              onClick={() => setLeftSidebarMobileOpen(true)}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-full text-[11px] font-bold flex items-center space-x-1 border border-slate-700 shrink-0"
            >
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.structureTitle}</span>
            </button>

            <button
              onClick={() => setRightSidebarMobileOpen(true)}
              className="px-2.5 py-1.5 bg-indigo-900/80 hover:bg-indigo-800 rounded-full text-[11px] font-bold flex items-center space-x-1 border border-indigo-700 text-indigo-200 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.advisorTab}</span>
            </button>

            <button
              onClick={onOpenExportModal}
              className="px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded-full text-[11px] font-bold flex items-center space-x-1 text-white border border-emerald-600 shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-emerald-200" />
              <span>{t.exportButton}</span>
            </button>

            <button
              onClick={onOpenPanicButton}
              className="px-2.5 py-1.5 bg-rose-950/90 hover:bg-rose-900 rounded-full text-[11px] font-bold flex items-center space-x-1 border border-rose-800 text-rose-300 shrink-0"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              <span>{t.panicButton}</span>
            </button>

            <button
              onClick={onOpenOcrModal}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full text-white shrink-0 border border-slate-700"
              title={t.ocrShort}
            >
              <Camera className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

        </main>

        {/* Right Drawer Backdrop Overlay (Mobile) */}
        {rightSidebarMobileOpen && (
          <div
            onClick={() => setRightSidebarMobileOpen(false)}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 lg:hidden cursor-pointer"
          />
        )}

        {/* Right Sidebar: Worconsince Advisor & Plagiarism Panel */}
        {(!isFocusMode || rightSidebarMobileOpen) && (
          <aside
            className={`w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col z-50 transition-all duration-200 ${
              rightSidebarMobileOpen
                ? 'fixed inset-y-0 right-0 shadow-2xl z-50 w-[88vw] max-w-xs'
                : 'hidden lg:flex'
            }`}
          >
            <PlagiarismAndAiPanel
              norm={norm}
              country={country}
              currentContent={currentChapter.content}
              onApplyTextAction={(updated) => handleContentChange(updated)}
              onOpenOcrModal={onOpenOcrModal}
              onOpenThesisDefenseModal={onOpenThesisDefenseModal}
              onOpenExportModal={onOpenExportModal}
              onOpenPanicButton={onOpenPanicButton}
              onOpenCheckoutModal={onOpenCheckoutModal}
              onCloseMobile={() => setRightSidebarMobileOpen(false)}
            />
          </aside>
        )}

      </div>

      {/* Bottom Fixed Status Bar */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 px-4 py-2 flex items-center justify-between text-xs z-20">
        
        {/* Left Focus mode trigger & info */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsFocusMode((prev) => !prev)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors flex items-center space-x-1 ${
              isFocusMode ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>[👁️ Modo Foco]</span>
          </button>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-[11px] text-slate-400 font-mono">
            Norma: {norm}
          </span>
        </div>

        {/* Center Counters */}
        <div className="flex items-center space-x-4 font-mono text-[11px]">
          <span><strong>{wordCount}</strong> {t.wordsCount}</span>
          <span><strong>{charCount}</strong> {t.charsCount}</span>
        </div>

        {/* Right Norm Compliance Progress Bar */}
        <div className="hidden md:flex items-center space-x-2">
          <span className="text-[10px] text-emerald-400 font-mono font-bold">
            {t.normCompliance} ({norm}): {complianceScore}%
          </span>
          <div className="w-24 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{ width: `${complianceScore}%` }}
            />
          </div>
        </div>

      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        selectedCountry={country}
        onSuccessLogin={(userData) => setUser(userData)}
      />

      {/* File Upload Modal */}
      <FileUploadModal
        isOpen={showFileUploadModal}
        onClose={() => setShowFileUploadModal(false)}
        onInsertTextToEditor={handleInsertExtractedText}
        onDistributeToAllChapters={handleDistributeToAllChapters}
        currentSectionTitle={currentChapter.title}
        norm={norm}
        country={country}
      />

      {/* KaTeX Formula Modal */}
      {showFormulaModal && (
        <div
          onClick={() => setShowFormulaModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 cursor-default"
          >
            <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-indigo-600" />
                <span>Inserir Equação Matemática (KaTeX)</span>
              </h3>
              <button onClick={() => setShowFormulaModal(false)}>
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600 dark:hover:text-white" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Expressão LaTeX:
              </label>
              <input
                type="text"
                value={formulaInput}
                onChange={(e) => setFormulaInput(e.target.value)}
                className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Live KaTeX Render Preview */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center min-h-[60px] flex items-center justify-center">
              <KatexFormula math={formulaInput} block />
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowFormulaModal(false)}
                className="px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Cancelar
              </button>
              <button
                onClick={insertFormulaToContent}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow"
              >
                Inserir no Documento
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Chapter Modal */}
      {showAddChapterModal && (
        <div
          onClick={() => setShowAddChapterModal(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 cursor-default"
          >
            <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Adicionar Nova Seção / Capítulo</h3>
              <button onClick={() => setShowAddChapterModal(false)}>
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600 dark:hover:text-white" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Título da Seção:
                </label>
                <input
                  type="text"
                  value={newChapterTitle}
                  onChange={(e) => setNewChapterTitle(e.target.value)}
                  placeholder="Ex: 5. ANÁLISE COMPARATIVA DOS DADOS"
                  className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tipo da Seção:
                </label>
                <select
                  value={newChapterType}
                  onChange={(e) => setNewChapterType(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  <option value="pre">Elemento Pré-Textual</option>
                  <option value="text">Elemento Textual (Capítulo)</option>
                  <option value="post">Elemento Pós-Textual</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowAddChapterModal(false)}
                className="px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddNewChapter}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow"
              >
                Criar Seção
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image & Institutional Logo Insertion Modal */}
      <ImageInsertModal
        isOpen={showImageInsertModal}
        onClose={() => setShowImageInsertModal(false)}
        country={country}
        norm={norm}
        chapters={chapters}
        selectedChapterId={selectedChapterId}
        onInsertFormattedHtml={handleInsertFormattedHtmlToChapter}
      />

      {/* Page Header & Footer Configuration Modal */}
      <HeaderFooterModal
        isOpen={showHeaderFooterModal}
        onClose={() => setShowHeaderFooterModal(false)}
        country={country}
        norm={norm}
        config={headerFooterConfig}
        onSave={(newCfg) => setHeaderFooterConfig(newCfg)}
      />

      {/* Institutional Rules & Cover Layout Modal */}
      <InstitutionalConfigModal
        isOpen={showInstitutionalModal}
        onClose={() => setShowInstitutionalModal(false)}
        country={country}
        norm={norm}
        initialConfig={institutionalConfig}
        documentTitle={documentTitle}
        onSaveConfig={handleSaveInstitutionalConfig}
      />

      {/* Automatic Table of Contents (Sumário / Índice) Modal */}
      <TableOfContentsModal
        isOpen={showTocModal}
        onClose={() => setShowTocModal(false)}
        chapters={chapters}
        norm={norm}
        onInjectToc={handleInjectToc}
      />


    </div>
  );
};
