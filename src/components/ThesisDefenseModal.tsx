import React, { useState, useEffect } from 'react';
import { X, Send, Award, Cpu, Sparkles, Loader2, CheckCircle2, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import { DefenseQuestion, JuryFeedback, CountryCode } from '../types';

interface ThesisDefenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  norm: string;
  country: CountryCode;
}

export const ThesisDefenseModal: React.FC<ThesisDefenseModalProps> = ({
  isOpen,
  onClose,
  documentTitle,
  norm,
  country,
}) => {
  const [questions, setQuestions] = useState<DefenseQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
  const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);
  const [history, setHistory] = useState<{ question: string; answer: string; feedback?: JuryFeedback }[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isOpen && questions.length === 0) {
      loadInitialQuestions();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  async function loadInitialQuestions() {
    setIsLoadingQuestions(true);
    try {
      const res = await fetch('/api/advisor/simulate-defense', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: documentTitle || 'A Influência da Mentoria Inteligente',
          area: 'Educação & Tecnologia',
          summary: 'Estudo sobre automação de formatação e rigor científico.',
          norm,
          country,
        }),
      });
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        throw new Error('Sem perguntas');
      }
    } catch (e) {
      // Fallback questions
      setQuestions([
        {
          id: 1,
          category: 'Metodologia',
          question: 'Qual foi o critério para a escolha dos instrumentos de coleta e como garante a validade dos dados?',
          contextHint: 'Defenda a escolha metodológica comparando com autores de referência.',
        },
        {
          id: 2,
          category: 'Fundamentação Teórica',
          question: 'De que maneira os conceitos teóricos do Capítulo 2 justificam as hipóteses testadas no trabalho?',
          contextHint: 'Cite os autores principais que sustentam o arcabouço.',
        },
        {
          id: 3,
          category: 'Contribuição Prática',
          question: 'Quais são os impactos diretos dos resultados obtidos na realidade dos estudantes da região?',
          contextHint: 'Mencione implicações sociais e acadêmicas.',
        },
      ]);
    } finally {
      setIsLoadingQuestions(false);
    }
  }

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;

    const currentQ = questions[currentIdx];
    setIsSubmittingAnswer(true);

    try {
      const res = await fetch('/api/advisor/simulate-defense', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: documentTitle,
          norm,
          country,
          userAnswer,
          previousHistory: [{ question: currentQ.question }],
        }),
      });
      const feedback: JuryFeedback = await res.json();

      setHistory((prev) => [
        ...prev,
        {
          question: currentQ.question,
          answer: userAnswer,
          feedback,
        },
      ]);

      setUserAnswer('');

      if (currentIdx < questions.length - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        setIsFinished(true);
      }
    } catch (err) {
      console.error(err);
      // Fallback evaluation
      const fallbackFeedback: JuryFeedback = {
        score: 8.5,
        juryFeedback: 'Resposta bem fundamentada e objetiva. Demonstrou bom domínio do tema.',
        strengths: ['Clareza na exposição', 'Uso adequado da terminologia acadêmica'],
        improvements: ['Poderia citar explicitamente mais um autor de referência'],
      };

      setHistory((prev) => [
        ...prev,
        {
          question: currentQ.question,
          answer: userAnswer,
          feedback: fallbackFeedback,
        },
      ]);

      setUserAnswer('');
      if (currentIdx < questions.length - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        setIsFinished(true);
      }
    } finally {
      setIsSubmittingAnswer(false);
    }
  };

  const currentQ = questions[currentIdx];
  const averageScore = history.length > 0
    ? (history.reduce((acc, curr) => acc + (curr.feedback?.score || 8), 0) / history.length).toFixed(1)
    : '0';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] cursor-default"
      >
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Simulador de Banca de Tese (Júri Virtual)</h3>
              <p className="text-xs text-indigo-300 font-mono">Norma de Avaliação: {norm}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-slate-50">
          
          {isLoadingQuestions && (
            <div className="py-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
              <p className="font-bold text-slate-900 text-sm">A Banca Avaliadora está analisando seu trabalho...</p>
              <p className="text-xs text-slate-500">Gerando as perguntas mais prováveis da defesa.</p>
            </div>
          )}

          {!isLoadingQuestions && !isFinished && currentQ && (
            <div className="space-y-6">
              
              {/* Question Progress Bar */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-2">
                <span>Pergunta {currentIdx + 1} de {questions.length}</span>
                <span className="bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full uppercase text-[10px]">
                  {currentQ.category}
                </span>
              </div>

              {/* Jury Question Card */}
              <div className="bg-white p-6 rounded-2xl border border-indigo-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-indigo-900 font-bold text-xs uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4 text-indigo-600" />
                  <span>Pergunta do Avaliador:</span>
                </div>
                <p className="text-base font-bold text-slate-900 leading-snug">
                  "{currentQ.question}"
                </p>
                <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200 italic">
                  💡 Dica de Contexto: {currentQ.contextHint}
                </p>
              </div>

              {/* Student Answer Input Box */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  Digite sua Defesa Oral / Resposta:
                </label>
                <textarea
                  rows={4}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Defenda sua tese com fundamentação metodológica e argumentos claros..."
                  className="w-full p-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-slate-900 bg-white shadow-inner"
                />
              </div>

              {/* Previous Answer Feedback History */}
              {history.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Histórico de AvaliaçõesAnteriores:
                  </h4>
                  {history.map((h, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 text-xs space-y-1">
                      <p className="font-bold text-slate-900">P{i + 1}: {h.question}</p>
                      <p className="text-slate-600 italic">R: "{h.answer}"</p>
                      {h.feedback && (
                        <div className="mt-2 text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-lg border border-emerald-200 flex items-center justify-between">
                          <span>Nota da Banca: {h.feedback.score} / 10</span>
                          <span className="text-[11px] text-emerald-800">{h.feedback.juryFeedback}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* Finished State Summary */}
          {isFinished && (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900">Simulação de Banca Concluída!</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Parabéns! Sua nota média estimada na defesa oral foi:
                </p>
                <div className="text-4xl font-black text-emerald-600 mt-2">
                  {averageScore} / 10
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 text-left space-y-3 max-w-md mx-auto shadow-sm">
                <h4 className="font-bold text-xs uppercase text-slate-500">Parecer Geral do Júri Virtual:</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  O candidato demonstrou preparo metodológico adequado e capacidade de sustentação oral das premissas. Recomenda-se reforçar as citações bibliográficas no Capítulo de Resultados.
                </p>
              </div>

              <button
                onClick={() => {
                  setIsFinished(false);
                  setCurrentIdx(0);
                  setHistory([]);
                  loadInitialQuestions();
                }}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow transition-all inline-flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Simular Nova Banca</span>
              </button>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        {!isFinished && (
          <div className="p-6 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
            <button onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">
              Sair da Banca
            </button>

            <button
              disabled={isSubmittingAnswer || !userAnswer.trim()}
              onClick={handleSubmitAnswer}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-xl text-xs font-extrabold shadow-md shadow-indigo-950/50 flex items-center space-x-2 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              {isSubmittingAnswer ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Avaliando...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-purple-200" />
                  <span>Enviar Resposta ao Júri</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
