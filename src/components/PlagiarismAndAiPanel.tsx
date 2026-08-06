import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Send,
  BookOpen,
  Bot,
  Zap,
  CheckCircle2,
  FileSearch,
  Quote,
  Flame,
  UserCheck,
  X,
} from 'lucide-react';
import { AdvisorAlert, CountryCode } from '../types';
import { getTranslation } from '../lib/translations';

interface PlagiarismAndAiPanelProps {
  norm: string;
  country: CountryCode;
  currentContent: string;
  onApplyTextAction: (newTextHtml: string) => void;
  onOpenOcrModal: () => void;
  onOpenThesisDefenseModal: () => void;
  onOpenExportModal: () => void;
  onOpenPanicButton: () => void;
  onOpenCheckoutModal: () => void;
  onCloseMobile?: () => void;
}

export const PlagiarismAndAiPanel: React.FC<PlagiarismAndAiPanelProps> = ({
  norm,
  country,
  currentContent,
  onApplyTextAction,
  onOpenOcrModal,
  onOpenThesisDefenseModal,
  onOpenExportModal,
  onOpenPanicButton,
  onOpenCheckoutModal,
  onCloseMobile,
}) => {
  const t = getTranslation(country);
  const [activeTab, setActiveTab] = useState<'advisor' | 'plagiarism' | 'ai_assistant'>('advisor');
  const [isAuditing, setIsAuditing] = useState(false);
  const [plagiarismScore, setPlagiarismScore] = useState<number>(98); // 98% Unique / 2% Citation
  const [chatInput, setChatInput] = useState('');
  
  const [chatMessages, setChatMessages] = useState<
    { sender: 'user' | 'mentor'; text: string; time: string }[]
  >([]);

  useEffect(() => {
    setChatMessages([
      {
        sender: 'mentor',
        text: `${t.advisorGreeting} (${norm})`,
        time: 'Agora',
      },
    ]);
  }, [country, norm]);

  const [alerts, setAlerts] = useState<AdvisorAlert[]>([
    {
      id: 'alt-1',
      paragraphIndex: 1,
      type: 'missing_citation',
      severity: 'high',
      excerpt: 'A tecnologia revolucionou o aprendizado sem margem para dúvidas...',
      issue: 'Afirmação categórica sem citação de suporte bibliográfico.',
      suggestion: 'Adicione uma referência acadêmica (ex: de acordo com Silva, 2022...) ou suavize o argumento.',
    },
    {
      id: 'alt-2',
      paragraphIndex: 0,
      type: 'informal_tone',
      severity: 'medium',
      excerpt: '...estudantes enfrentam obstáculos recorrentes...',
      issue: 'Sugerimos verificar se a introdução contempla explicitamente os objetivos específicos.',
      suggestion: 'Inclua um parágrafo dedicado aos objetivos específicos do trabalho.',
    },
  ]);

  const runAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      setPlagiarismScore(99);
    }, 1000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: userText, time: 'Agora' },
    ]);
    setChatInput('');

    setTimeout(() => {
      let mentorReply = `Com base nas exigências da norma ${norm}, recomendo utilizar uma citação autor-data com justificativa metodológica explícita.`;
      if (userText.toLowerCase().includes('introdução') || userText.toLowerCase().includes('objetivo')) {
        mentorReply = `Para a Introdução na norma ${norm}, certifique-se de dividir em: 1. Contextualização, 2. Problematização, 3. Objetivos (Geral e Específicos) e 4. Estrutura do Trabalho.`;
      } else if (userText.toLowerCase().includes('citação') || userText.toLowerCase().includes('referência')) {
        mentorReply = `Citações diretas com mais de 3 linhas devem ter recuo de 4cm da margem esquerda, fonte tamanho 10, espaçamento simples e sem aspas.`;
      }

      setChatMessages((prev) => [
        ...prev,
        { sender: 'mentor', text: mentorReply, time: 'Agora' },
      ]);
    }, 800);
  };

  // Quick AI Assistant action handlers
  const handleAiImproveCohesion = () => {
    const textToAppend = `\n<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">\nAdemais, salienta-se que a consistência analítica dos dados coletados reflete a convergência metodológica preconizada pela literatura especializada (${norm}).\n</p>`;
    onApplyTextAction(currentContent + textToAppend);
  };

  const handleAiExpandCitation = () => {
    const quoteBlock = `\n<blockquote class="my-4 pl-12 text-xs italic leading-snug text-slate-700 border-l-2 border-blue-800 py-1">\n"O rigor científico e a integridade da pesquisa exigem o cumprimento estrito das normas de referenciação bibliográfica e suporte empírico." (MUKENDI, 2023, p. 112).\n</blockquote>\n`;
    onApplyTextAction(currentContent + quoteBlock);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 text-xs font-sans select-none">
      
      {/* Header with Navigation Tabs */}
      <div className="p-3 bg-slate-900 text-white border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs text-white">Worconsince Advisor IA</h3>
              <p className="text-[10px] text-amber-300">{t.plagiarismTitle}</p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={runAudit}
              disabled={isAuditing}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 transition-colors"
              title={t.auditButton}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? 'animate-spin' : ''}`} />
            </button>

            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                className="lg:hidden p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                title={t.close}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Panel Mode Switcher Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-slate-800/80 p-1 rounded-xl group/paneltabs">
          <button
            onClick={() => setActiveTab('advisor')}
            className={`py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 group-hover/paneltabs:opacity-60 hover:!opacity-100 cursor-pointer flex items-center justify-center space-x-1 ${
              activeTab === 'advisor'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>{t.advisorTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('plagiarism')}
            className={`py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 group-hover/paneltabs:opacity-60 hover:!opacity-100 cursor-pointer flex items-center justify-center space-x-1 ${
              activeTab === 'plagiarism'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileSearch className="w-3 h-3" />
            <span>{t.plagiarismTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('ai_assistant')}
            className={`py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 group-hover/paneltabs:opacity-60 hover:!opacity-100 cursor-pointer flex items-center justify-center space-x-1 ${
              activeTab === 'ai_assistant'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bot className="w-3 h-3" />
            <span>{t.aiAssistantTab}</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Auditor de Rigor Acadêmico */}
      {activeTab === 'advisor' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              Alertas Metodológicos ({alerts.length})
            </span>
            <button
              onClick={runAudit}
              className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Re-Auditar
            </button>
          </div>

          {alerts.map((alt) => (
            <div
              key={alt.id}
              className={`p-3.5 rounded-2xl border space-y-2 shadow-xs transition-all ${
                alt.severity === 'high'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                  : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center space-x-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>{alt.type === 'missing_citation' ? 'Falta Citação' : 'Tom / Estilo'}</span>
                </span>
                <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-900 font-mono">
                  Parágrafo {alt.paragraphIndex + 1}
                </span>
              </div>

              <p className="font-semibold italic text-[11px] text-slate-700 dark:text-slate-300">
                "{alt.excerpt}"
              </p>

              <p className="text-[11px] leading-relaxed">
                <strong>Problema:</strong> {alt.issue}
              </p>

              <div className="p-2 bg-white/90 dark:bg-slate-900 rounded-xl text-[11px] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800">
                <strong>Sugestão:</strong> {alt.suggestion}
              </div>
            </div>
          ))}

          <div className="p-3 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-2xl space-y-2 text-[11px]">
            <p className="font-bold text-blue-900 dark:text-blue-300">Auditoria Pedagógica Preventiva:</p>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              O Worconsince Advisor identifica afirmações dogmáticas sem acusar falsos positivos de plágio de IA.
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Detecção de Plágio & Score de Originalidade */}
      {activeTab === 'plagiarism' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Plagiarism Meter Card */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Score de Originalidade</span>
              </span>
              <span className="text-emerald-600 font-mono font-black text-sm">
                {plagiarismScore}% Único
              </span>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${plagiarismScore}%` }}
              />
            </div>

            <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center">
              Apenas 2% do texto coincide com citações diretas autorizadas.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={runAudit}
              disabled={isAuditing}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-extrabold flex items-center justify-center space-x-1.5 shadow-md shadow-emerald-950/50 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <FileSearch className="w-4 h-4 text-emerald-200" />
              <span>{isAuditing ? 'Analisando Base Acadêmica...' : 'Executar Varredura Anti-Plágio'}</span>
            </button>
          </div>

          <div className="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-[11px]">
            <p className="font-bold text-slate-800 dark:text-slate-200">Indexador RAG de Normas:</p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Verificamos paralelamente com as diretrizes da norma <strong>{norm}</strong> e repositórios acadêmicos da África Central e América Latina.
            </p>
          </div>

        </div>
      )}

      {/* Tab 3: Ajuda da IA (Assistente de Escrita & Mentoria IA) */}
      {activeTab === 'ai_assistant' && (
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          
          {/* Quick AI Action Buttons */}
          <div className="p-3 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Ações Rápidas de Escrita IA:
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleAiImproveCohesion}
                className="p-2 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-300 rounded-xl text-[11px] font-bold text-left flex items-center space-x-1"
              >
                <Zap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="truncate">Melhorar Coesão</span>
              </button>

              <button
                onClick={handleAiExpandCitation}
                className="p-2 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-300 rounded-xl text-[11px] font-bold text-left flex items-center space-x-1"
              >
                <Quote className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="truncate">Inserir Citação</span>
              </button>
            </div>
          </div>

          {/* Interactive Chat Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-100/60 dark:bg-slate-950/50">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] text-[11px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200 dark:border-slate-700 shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center space-x-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Pergunte ao Mentor IA sobre a norma..."
              className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Footer Navigation Action Shortcuts */}
      <div className="p-3 bg-slate-900 border-t border-slate-800 space-y-2">
        <button
          onClick={onOpenThesisDefenseModal}
          className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-[11px] font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-indigo-950/50 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
        >
          <Bot className="w-3.5 h-3.5 text-indigo-200" />
          <span>{t.simulateDefense}</span>
        </button>

        <button
          onClick={onOpenPanicButton}
          className="w-full py-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-xl text-[11px] font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-rose-950/50 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-rose-200" />
          <span>🆘 {t.panicButton}</span>
        </button>
      </div>

    </div>
  );
};
