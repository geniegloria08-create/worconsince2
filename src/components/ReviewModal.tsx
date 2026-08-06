import React, { useState } from 'react';
import { CountryCode, UserReview } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { Star, X, MessageSquare, Send, Sparkles } from 'lucide-react';
import { getTranslation } from '../lib/translations';

interface ReviewModalProps {
  selectedCountry: CountryCode;
  onClose: () => void;
  onSubmitReview: (review: Omit<UserReview, 'id' | 'date'>) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  selectedCountry,
  onClose,
  onSubmitReview,
}) => {
  const t = getTranslation(selectedCountry);
  const currentConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState('Estudante de Graduação');
  const [institution, setInstitution] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;

    onSubmitReview({
      authorName,
      role,
      institution: institution || 'Universidade Local',
      countryCode: selectedCountry,
      rating,
      comment,
      verifiedStudent: true,
    });

    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-slate-950 rounded-3xl shadow-2xl border border-slate-800/90 overflow-hidden cursor-default text-white"
      >
        {/* Glow ambient background effect */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-950/80 text-amber-400 border border-amber-800/60 shadow-inner">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-black text-base text-white">{t.leaveReview}</h3>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-800/50">
                  {currentConfig.flag} {currentConfig.code}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Compartilhe sua experiência e contribua com a comunidade acadêmica
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 font-sans text-xs relative z-10">
          
          {/* Rating Stars Selection */}
          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
            <label className="block font-extrabold text-slate-200 mb-2 uppercase tracking-wide text-[10px]">
              Sua Avaliação da Plataforma (1 a 5 estrelas):
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const isFilled = (hoverRating || rating) >= star;
                return (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-none transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        isFilled
                          ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                          : 'text-slate-700'
                      }`}
                    />
                  </button>
                );
              })}
              <span className="font-extrabold text-amber-300 ml-3 text-sm font-mono bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-800">
                {rating}.0 / 5.0
              </span>
            </div>
          </div>

          {/* Name & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-300 mb-1 text-[11px]">
                Seu Nome Completo *
              </label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ex: Manuel Kanga"
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1 text-[11px]">
                Nível Acadêmico
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-semibold cursor-pointer"
              >
                <option value="Estudante de Graduação">Estudante de Graduação</option>
                <option value="Mestrando">Estudante de Mestrado</option>
                <option value="Doutorando">Doutorando / Doutor</option>
                <option value="Professor / Orientador">Professor / Orientador</option>
                <option value="Pesquisador">Pesquisador Independente</option>
              </select>
            </div>
          </div>

          {/* Institution */}
          <div>
            <label className="block font-bold text-slate-300 mb-1 text-[11px]">
              Universidade / Instituição de Ensino
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="Ex: UNIKIN, UMNG, UEM, USP, UAN, UOB..."
              className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-semibold"
            />
          </div>

          {/* Comment */}
          <div>
            <label className="block font-bold text-slate-300 mb-1 text-[11px]">
              Seu Depoimento ou Sugestão *
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Conte como o worconsince ajudou na sua formatação, citação ou defesa de tese..."
              className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-normal custom-scrollbar leading-relaxed"
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-emerald-950/50 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar Avaliação</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
